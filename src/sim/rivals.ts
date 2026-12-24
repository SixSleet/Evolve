/**
 * Other families of cells. They drift about, eat what you eat and multiply. Cells that touch poison
 * each other, so wherever two families meet, the one that has more cells on the spot wins. Nothing
 * else decides it: no dice, no levels. What the losers were made of feeds the winners.
 */
import { wrap } from './layout';
import type { Species } from './species';
import type { Creature, Grain, World } from './world';

export interface Clan {
  id: number;
  all: Creature[];
  /** Where the middle of it is heading for, and gets to. */
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  /** After food, after you, or away from you. */
  mood: 'graze' | 'raid' | 'flee';
  goal: { x: number; y: number; z: number };
  /** Seconds until it wants something else, and until it dares to attack again. */
  t: number;
  calm: number;
  /** Meals towards one more. */
  fed: number;
  /** Seconds out of your reach. */
  off: number;
  /** You have been told of it. */
  met: boolean;
  /** How many of them you have killed, and how many of you they may still kill before they have had enough. */
  slain: number;
  greed: number;
}

/** Seconds until the first family turns up, and from the end of one to the next. */
const FIRST: [number, number] = [44, 60], PAUSE: [number, number] = [26, 48];
/** They come once there are so many of you. */
const ENOUGH = 5;
/** How often a second one cell gets its spear into another that it touches, and what that does. How far apart two cells still touch, in sizes. */
const RATE = 0.2, HIT: [number, number] = [28, 62], TOUCH = 1.24;
/** Sisters share what hits one of them. So many sizes around count, and this is how much numbers weigh there. */
const SPOT = 3.6, WEIGHT = 0.5;
/** Meals until there is one more of them, and the most there can be. */
const MEAL = 5, MOST = 38;
/** They see you from here, and have lost you for good beyond. */
export const SIGHT = 30;
const GONE = 80;
/** With so many times your number they come for you, and below that share they run. */
const BOLD = 1.2, SHY = 0.72;
const PACE = { graze: 2, raid: 5.3, flee: 4.5 } as const;
const cl = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);

export class Rivals {
  readonly clans: Clan[] = [];
  private wait: number;
  private id = 1;
  private readonly food = new Map<Creature, { x: number; y: number; z: number }>();

  constructor(private readonly w: World, private readonly sp: Species) {
    this.wait = w.rng.range(...FIRST);
  }

  /** The family that one of them belongs to. */
  of(c: Creature): Clan | undefined {
    return this.clans.find((q) => q.all.includes(c));
  }
  /** How they compare with you: above 1 there are more of them. */
  odds(q: Clan): number {
    return q.all.length / this.w.family.length;
  }
  closest(o: { x: number; y: number; z: number }, q: Clan): Creature | null {
    let best: Creature | null = null, near = 1e9;
    for (const c of q.all) {
      const d = this.w.dist(c, o);
      if (d < near) [near, best] = [d, c];
    }
    return best;
  }
  /** Everyone goes their own way. */
  clear(): void {
    for (const q of this.clans.slice()) this.end(q);
    this.wait = this.w.rng.range(...FIRST);
  }

  step(dt: number): void {
    for (const q of this.clans.slice()) this.run(q, dt);
    if (this.clans.length || this.w.family.length < ENOUGH || (this.wait -= dt) > 0) return;
    this.wait = 5;
    this.come();
  }

  /** One turns up out of sight. The first is no match for you, and each one after that is up to a little more. */
  come(n = Math.round(this.w.family.length * (this.id > 1 ? this.w.rng.range(0.55, Math.min(1.5, 1.1 + 0.08 * this.id)) : 0.55))): Clan | null {
    const { w } = this, { rng, you } = w, F = w.layout.field;
    for (let k = 0; k < 80; k++) {
      const a = rng.range(0, 6.283), d = rng.range(40, 50), x = wrap(you.x + Math.cos(a) * d, w.tile), z = wrap(you.z + Math.sin(a) * d, w.tile), y = cl(you.y + rng.range(-5, 7), F.height(x, z) + 4, w.stage.ceiling - 4);
      if (!this.fit(x, y, z)) continue;
      const q: Clan = { id: this.id++, all: [], x, y, z, vx: 0, vy: 0, vz: 0, mood: 'graze', goal: { x: you.x, y: you.y, z: you.z }, t: 7, calm: 0, fed: 0, off: 0, met: false, slain: 0, greed: 0 };
      for (let i = 0; i < cl(n, 3, MOST); i++) this.join(q, q);
      this.clans.push(q);
      return q;
    }
    return null;
  }
  /** What is good for you is good for them. */
  private fit(x: number, y: number, z: number): boolean {
    return this.w.harms(x, y, z) < 0.02 && this.w.free(x, y, z, 2);
  }
  private join(q: Clan, at: { x: number; y: number; z: number }): void {
    const { w } = this, { rng } = w, c = w.spawn(this.sp, 0, null, 0), R = this.spread(q);
    // Where it keeps to in the ball that they make.
    const a = rng.range(0, 6.283), up = rng.range(-1, 1), r = Math.cbrt(rng.next()), flat = Math.sqrt(1 - up * up);
    Object.assign(c, { gx: Math.cos(a) * flat * r, gy: up * r * 0.7, gz: Math.sin(a) * flat * r, shoal: q.id, health: this.sp.health * rng.range(0.85, 1.1) });
    Object.assign(c, at === q ? { x: wrap(q.x + c.gx * R, w.tile), y: Math.max(q.y + c.gy * R, w.layout.field.height(q.x + c.gx * R, q.z + c.gz * R) + c.size), z: wrap(q.z + c.gz * R, w.tile) } : { x: at.x, y: at.y, z: at.z });
    q.all.push(c);
    w.creatures.push(c);
  }
  private spread(q: Clan): number {
    return this.w.traits.size * 2.2 * Math.cbrt(Math.max(1, q.all.length)) * (q.mood === 'raid' ? 0.72 : 1);
  }
  private end(q: Clan): void {
    const { w } = this;
    for (const c of q.all) w.creatures.splice(w.creatures.indexOf(c), 1);
    q.all.length = 0;
    this.clans.splice(this.clans.indexOf(q), 1);
    this.wait = w.rng.range(...PAUSE);
  }

  private run(q: Clan, dt: number): void {
    const { w } = this, { you, tile } = w, D = w.dist(q, you);
    q.off = D > GONE ? q.off + dt : 0;
    if (q.off > 8) return this.end(q);
    if (!q.met && D < SIGHT + 4) {
      q.met = true;
      w.events.push({ type: 'rivals', n: q.all.length });
    }
    this.want(q, D, dt);
    // The middle moves at one speed, whoever is in it.
    const top = PACE[q.mood], dx = wrap(q.goal.x - q.x, tile), dy = q.goal.y - q.y, dz = wrap(q.goal.z - q.z, tile), d = Math.hypot(dx, dy, dz) || 1, v = Math.min(top, d * 0.8), k = Math.min(1, dt * 2.5);
    q.vx += ((dx / d) * v - q.vx) * k;
    q.vy += ((dy / d) * v - q.vy) * k;
    q.vz += ((dz / d) * v - q.vz) * k;
    q.x = wrap(q.x + q.vx * dt, tile);
    q.z = wrap(q.z + q.vz * dt, tile);
    q.y = cl(q.y + q.vy * dt, w.layout.field.height(q.x, q.z) + 2.5, w.stage.ceiling - 2);
    this.graze(q);
    for (const c of q.all.slice()) this.member(q, c, dt);
    this.part(q, dt);
  }

  /** Goes for you if it can win, runs if it cannot, and eats otherwise. */
  private want(q: Clan, D: number, dt: number): void {
    const { w } = this, { you, rng, tile } = w, k = this.odds(q);
    q.t -= dt;
    q.calm = Math.max(0, q.calm - dt);
    const raids = q.mood === 'raid' ? k > 0.85 && D < SIGHT * 1.5 && q.t > 0 && q.greed > 0 : k >= BOLD && D < SIGHT && !q.calm && w.family.length >= ENOUGH - 1 && you.grace <= 0;
    if (raids) {
      if (q.mood !== 'raid') {
        q.mood = 'raid';
        q.t = 24;
        q.greed = Math.ceil(w.family.length * 0.4);
        w.events.push({ type: 'raid', n: q.all.length });
      }
      Object.assign(q.goal, w.nearest(q).p === you ? { x: you.x, y: you.y, z: you.z } : pos(w.nearest(q).p));
      return;
    }
    // Had enough: they let go of you and leave.
    const done = q.mood === 'raid';
    if (done) q.calm = 26;
    if (done || (k < SHY && D < 15 + this.spread(q))) {
      q.mood = 'flee';
      q.t = done ? 5 : 2.5;
      const n = D || 1, x = wrap(q.x - you.x, tile) / n, z = wrap(q.z - you.z, tile) / n;
      Object.assign(q.goal, { x: wrap(q.x + x * 16 - z * 5, tile), y: q.y + ((q.y - you.y) / n) * 6, z: wrap(q.z + z * 16 + x * 5, tile) });
      return;
    }
    if (q.t > 0 && w.dist(q, q.goal) > 2) return;
    q.mood = 'graze';
    q.t = rng.range(6, 10);
    // To the feast, if there is one. Otherwise somewhere in your neighbourhood.
    const feast = w.happenings?.now.find((h) => h.kind.omen === 'good' && !h.kind.everywhere && h.kind.gene !== 'must' && w.dist(h, q) < 60);
    if (feast && rng.chance(0.7)) return void Object.assign(q.goal, pos(feast));
    for (let i = 0; i < 14; i++) {
      const a = rng.range(0, 6.283), r = q.calm ? rng.range(24, 36) : rng.range(12, 30), x = wrap(you.x + Math.cos(a) * r, tile), z = wrap(you.z + Math.sin(a) * r, tile), y = cl(you.y + rng.range(-5, 6), w.layout.field.height(x, z) + 3, w.stage.ceiling - 4);
      if (!this.fit(x, y, z)) continue;
      return void Object.assign(q.goal, { x, y, z });
    }
  }

  /** Whoever is closest to something edible sets out for it. */
  private graze(q: Clan): void {
    const { w, food } = this, { tile } = w, R = this.spread(q) + 7, grains = w.particles.length > 0, small = grains ? w.particles : w.creatures;
    for (const c of q.all) food.delete(c);
    if (q.mood === 'raid') return;
    for (let i = 0; i < small.length; i++) {
      const g = small[i]!;
      if ('sp' in g && (g as Creature).sp.id !== 'bacterium') continue;
      const dx = wrap(g.x - q.x, tile), dz = wrap(g.z - q.z, tile);
      if (dx > R || dx < -R || dz > R || dz < -R || Math.abs(g.y - q.y) > R) continue;
      const c = this.closest(g, q)!, d = w.dist(c, g), r = 'r' in g ? (g as Grain).r : (g as Creature).size;
      if (d < c.size + r + 0.15) {
        if (grains) w.particles[i] = w.scatter(w.particleKind(i), 30);
        else w.replace(g as Creature);
        c.jaw = 0.6;
        if (q.all.length < Math.min(MOST, 6 + w.family.length * 1.2)) q.fed += 1 / MEAL;
      } else if (!food.has(c) || d < w.dist(c, food.get(c)!)) food.set(c, g);
    }
    if (q.fed < 1) return;
    q.fed = 0;
    this.join(q, w.rng.pick(q.all));
  }

  private member(q: Clan, c: Creature, dt: number): void {
    // Paralysed ones neither move nor strike.
    if (c.numb > 0) return;
    const { w } = this, { tile, traits: t } = w, R = this.spread(q), { p, d } = w.nearest(c), touch = (c.size + t.size) * TOUCH;
    // They defend what they have, and themselves, but look for no quarrel right after one.
    const fights = p.alive && (q.mood === 'raid' ? d < 8 : d < 3.6 && q.mood === 'graze' && (!q.calm || (!!w.quarry && q.all.includes(w.quarry))));
    const g = fights ? p : this.food.get(c), to = g ?? { x: q.x + c.gx * R, y: q.y + c.gy * R, z: q.z + c.gz * R };
    let x = wrap(to.x - c.x, tile), y = to.y - c.y, z = wrap(to.z - c.z, tile);
    const n = Math.hypot(x, y, z) || 1, flow = g ? 0.3 : 0.9, v = Math.min(PACE[q.mood] + 1.1, (fights ? Math.max(0, n - (c.size + t.size) * 0.98) * 5 : n * 1.8));
    [x, y, z] = [(x / n) * v + q.vx * flow, (y / n) * v + q.vy * flow, (z / n) * v + q.vz * flow];
    const grip = Math.min(1, dt * 8);
    c.vx += (x - c.vx) * grip;
    c.vy += (y - c.vy) * grip;
    c.vz += (z - c.vz) * grip;
    c.x += c.vx * dt;
    c.y += c.vy * dt;
    c.z += c.vz * dt;
    w.collide(c, c.size);
    c.y = cl(c.y, w.layout.field.height(c.x, c.z) + c.size, w.stage.ceiling - 1);
    c.x = wrap(c.x, tile);
    c.z = wrap(c.z, tile);
    const s = Math.hypot(c.vx, c.vy, c.vz), look = fights ? { x: wrap(p.x - c.x, tile), y: p.y - c.y, z: wrap(p.z - c.z, tile) } : s > 0.3 ? { x: c.vx, y: c.vy, z: c.vz } : null;
    if (look) {
      const l = Math.hypot(look.x, look.y, look.z) || 1, turn = Math.min(1, dt * 5);
      const hx = c.hx + (look.x / l - c.hx) * turn, hy = c.hy + (look.y / l - c.hy) * turn, hz = c.hz + (look.z / l - c.hz) * turn, m = Math.hypot(hx, hy, hz) || 1;
      Object.assign(c, { hx: hx / m, hy: hy / m, hz: hz / m });
    }
    c.phase += dt * Math.PI * 2 * (0.6 + 0.3 * s);
    if (d < touch && p.alive) this.sting(q, c, dt);
    else c.health = Math.min(this.sp.health, c.health + 1.5 * dt);
  }
  /** Two cells touch, and each pays for it. One that is wedged in between several pays several times. */
  private sting(q: Clan, c: Creature, dt: number): void {
    const { w } = this, { traits: t, rng } = w, near = w.family.filter((p) => w.dist(p, c) < t.size * SPOT);
    let theirs = 0;
    for (const o of q.all) if (w.dist(o, c) < t.size * SPOT) theirs++;
    const k = cl((near.length / Math.max(1, theirs)) ** WEIGHT, 0.55, 2.2);
    c.jaw = 1;
    for (const p of near) {
      if (w.dist(p, c) > (c.size + t.size) * TOUCH) continue;
      if (rng.chance((RATE / k) * (1 - 0.7 * w.guard) * dt)) {
        w.hurt(rng.range(...HIT), 'rival', this.sp.id, p);
        if (!p.alive) q.greed--;
      }
      if (rng.chance(RATE * k * (1 + t.bite / 25) * dt)) c.health -= rng.range(...HIT);
    }
    if (c.health <= 0) this.fall(q, c);
  }
  /** What it was made of is in the water now. */
  private fall(q: Clan, c: Creature): void {
    const { w } = this, { rng, you } = w;
    q.all.splice(q.all.indexOf(c), 1);
    w.creatures.splice(w.creatures.indexOf(c), 1);
    this.food.delete(c);
    q.slain++;
    w.traces.push({ kind: 'spill', x: c.x, y: c.y, z: c.z, age: 0, life: 6, r: c.size * 1.8, seed: rng.next(), of: 'sap' });
    const far = (w.particles.length ? w.particles : w.creatures.filter((o) => o.sp.id === 'bacterium')).filter((g) => w.dist(g, you) > 26).slice(0, 3);
    for (const g of far) Object.assign(g, { x: wrap(c.x + rng.gauss() * 0.9, w.tile), y: c.y + rng.gauss() * 0.7, z: wrap(c.z + rng.gauss() * 0.9, w.tile) });
    w.events.push({ type: 'struck', x: c.x, y: c.y, z: c.z, left: q.all.length });
    if (q.all.length) return;
    this.end(q);
    w.happenings?.loose(c);
    w.events.push({ type: 'routed', n: q.slain });
  }
  /** Nobody is in the same place as somebody else. */
  private part(q: Clan, dt: number): void {
    const { tile } = this.w, l = q.all, k = Math.min(1, dt * 9) * 0.5;
    for (let a = 0; a < l.length; a++)
      for (let b = a + 1; b < l.length; b++) {
        const o = l[a]!, p = l[b]!, r = (o.size + p.size) * 1.05, x = wrap(p.x - o.x, tile), y = p.y - o.y, z = wrap(p.z - o.z, tile), d = Math.hypot(x, y, z) || 1e-3;
        if (d >= r) continue;
        const push = ((r - d) / d) * k;
        o.x -= x * push;
        o.y -= y * push;
        o.z -= z * push;
        p.x += x * push;
        p.y += y * push;
        p.z += z * push;
      }
  }
}
const pos = ({ x, y, z }: { x: number; y: number; z: number }) => ({ x, y, z });
