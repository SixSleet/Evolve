/**
 * How a family moves. Everyone keeps to a place of its own around the one that leads, snaps at what
 * drifts past, shies away from harmful water, and jumps aside when a hunter shoots through: on its
 * own a little too late. Whoever leads can call the others close, and make all of them fly apart.
 */
import { wrap } from './layout';
import { idle, type Creature, type Input, type Player, type World } from './world';

/** Seconds of flying apart, and until they have the strength to do it again. */
const APART = 1.5;
export const BREATH = 3.2;
/** Beyond this distance one of them has lost the others for good. */
export const LOST = 58;
const cl = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);

export class Flock {
  /** 0 loose, 1 as close as they can get. */
  tight = 0;
  /** 1 at the moment they fly apart, 0 once they are back together. */
  apart = 0;
  /** Seconds until they can fly apart again. */
  wait = 0;
  private readonly out = idle();

  constructor(private readonly w: World) {}

  /** How far the family spreads around the one that leads when nothing is going on, in sizes of the body. */
  get loose(): number {
    const { w } = this, n = w.family.length;
    return w.stage.micro ? 2.25 * Math.cbrt(n) : w.crawls(w.you) ? 0.3 + 0.82 * Math.sqrt(n) : 0.3 + 0.86 * Math.cbrt(n);
  }
  /** The same at this moment, in world units. */
  get radius(): number {
    return this.w.traits.size * this.loose * (1 - 0.42 * this.tight) * (1 + 1.2 * this.apart);
  }
  /** How well the outer ones shelter the inner ones, 0..1. */
  get shelter(): number {
    return this.tight * cl((this.w.family.length - 1) / 11);
  }

  /** `close`: they are being called together. Returns true when they have just flown apart. */
  step(close: boolean, dt: number): void {
    this.wait = Math.max(0, this.wait - dt);
    this.apart = Math.max(0, this.apart - dt / APART);
    this.tight = cl(this.tight + (close ? dt / 0.4 : -dt / 0.7));
  }

  /** A place in the ball that is not taken yet: x, y and z between -1 and 1. */
  place(p: Player): void {
    const { rng, stage, family } = this.w, low = stage.micro ? 0.72 : 0.42;
    let best = -1;
    for (let k = 0; k < 7; k++) {
      const a = rng.range(0, 6.283), up = rng.range(-1, 1), r = 0.34 + 0.66 * Math.cbrt(rng.next()), flat = Math.sqrt(1 - up * up);
      const x = Math.cos(a) * flat * r, y = up * r, z = Math.sin(a) * flat * r;
      let room = 9;
      for (const o of family) if (o !== p) room = Math.min(room, Math.hypot(o.place.x - x, o.place.y / low - y, o.place.z - z));
      if (room > best) {
        best = room;
        Object.assign(p.place, { x, y: y * low, z });
      }
    }
    p.shift = rng.range(3, 9);
  }

  /** What one of the others wants to do at this moment. */
  steer(p: Player, dt: number): Input {
    const { w, out: i } = this, { you, traits: t, tile } = w, { micro } = w.stage, flat = w.crawls(p);
    i.mx = i.my = i.mz = 0;
    i.burst = false;
    if (w.fold > 0.35) return i;
    if ((p.shift -= dt) <= 0) this.place(p);
    const R = this.radius, dx = wrap(you.x + you.vx * 0.25 + p.place.x * R - p.x, tile), dy = flat ? 0 : you.y + you.vy * 0.25 + p.place.y * R - p.y, dz = wrap(you.z + you.vz * 0.25 + p.place.z * R - p.z, tile);
    const off = Math.hypot(dx, dy, dz), slack = t.size * (micro ? 0.45 : 0.22);
    // Along with the one that leads, and closing the gap.
    const pull = off < slack ? 0 : (micro ? 1.7 : 1.15) * (1 + this.tight) * (1 - slack / off);
    let vx = you.vx * 0.9 + dx * pull, vy = you.vy * 0.9 + dy * pull, vz = you.vz * 0.9 + dz * pull;

    const go = (to: { x: number; y: number; z: number }, speed: number, keep: number) => {
      const x = wrap(to.x - p.x, tile), y = flat ? 0 : to.y - p.y, z = wrap(to.z - p.z, tile), k = speed / (Math.hypot(x, y, z) || 1);
      [vx, vy, vz] = [vx * keep + x * k, vy * keep + y * k, vz * keep + z * k];
    };
    const foe = this.foe(p, off, R);
    if (foe) go(foe, t.speed * 1.5, 0.15);
    else if (w.quarry && w.dist(p, w.quarry) < 30 + w.quarry.size) go(w.quarry, t.speed * 1.5, 0.15);
    else if (p.food && this.tight < 0.6 && off < R + (micro ? 8 : t.size * 3)) go(p.food, t.speed * (you.effort > 1.1 && micro ? 0.35 : 'sp' in p.food ? 1.6 : 0.95), 0.35);

    // Hunters: the closer, the more it wants to be somewhere else.
    for (const c of w.hunters) {
      const x = wrap(p.x - c.x, tile), y = p.y - c.y, z = wrap(p.z - c.z, tile), d = Math.hypot(x, y, z) || 1, fear = micro ? c.size + 6 : c.size * 0.45 + t.size * 1.6;
      if (d > fear || w.quarry === c) continue;
      const k = (t.speed * 1.7 * (1 - d / fear)) / d;
      [vx, vy, vz] = [vx + x * k, vy + (flat ? 0 : y * k), vz + z * k];
    }
    // Harmful water ahead: it hangs back, and looks for a way round.
    if ((p.wits -= dt) <= 0) this.feel(p, vx, vy, vz);
    const s = p.shun;
    [vx, vy, vz] = [vx + s.x * t.speed, vy + (flat ? 0 : s.y * t.speed), vz + s.z * t.speed];

    const v = Math.hypot(vx, vy, vz);
    if (v > t.speed * 0.05) {
      const k = Math.min(1, v / t.speed) / v;
      [i.mx, i.my, i.mz] = [vx * k, vy * k, vz * k];
    }
    i.burst = v > t.speed * 1.25 && p.stamina > (p.effort > 1.1 ? 0.05 : 0.3);
    return i;
  }

  /** Which cell of another family it goes for: the nearest one, on order or because they are at your throat. */
  private foe(p: Player, off: number, R: number): Creature | null {
    const { w } = this, { traits: t } = w, l = w.rivals?.clans;
    if (!l?.length || this.apart > 0) return null;
    const told = w.quarry?.sp.id === 'rival' ? w.rivals!.of(w.quarry) : undefined;
    if (told) {
      // Side by side they only take on what is right in front of them, so nobody is alone among the others.
      const c = w.rivals!.closest(p, told), far = this.tight > 0.5 ? t.size * 3.2 : 26;
      return c && w.dist(p, c) < far ? c : null;
    }
    // On its own it only defends the place it has. Led away by hand it goes along.
    if (off > R + 3 || w.you.effort > 1.15) return null;
    for (const q of l) {
      const c = q.mood === 'flee' || q.calm > 0 ? null : w.rivals!.closest(p, q);
      if (c && w.dist(p, c) < 4.2) return c;
    }
    return null;
  }

  /** Tastes the water around it, now and then. */
  private feel(p: Player, vx: number, vy: number, vz: number): void {
    const { w } = this, { shun } = p, r = 2 + w.traits.size;
    p.wits = 0.2 + 0.1 * w.rng.next();
    shun.x = shun.y = shun.z = 0;
    const n = Math.hypot(vx, vy, vz) || 1, here = w.harms(p.x, p.y, p.z), there = w.harms(p.x + (vx / n) * r, p.y + (vy / n) * r, p.z + (vz / n) * r);
    if (here <= 0 && there <= 0) return;
    for (let k = 0; k < 6; k++) {
      const x = k < 4 ? Math.cos(k * 1.571) : 0, z = k < 4 ? Math.sin(k * 1.571) : 0, y = k < 4 ? 0 : k === 4 ? 1 : -1, bad = w.harms(p.x + x * r, p.y + y * r, p.z + z * r);
      shun.x -= x * bad;
      shun.y -= y * bad;
      shun.z -= z * bad;
    }
    const m = Math.hypot(shun.x, shun.y, shun.z) || 1, k = Math.min(1.9, 0.9 + 1.2 * Math.max(here, there)) / m;
    shun.x *= k;
    shun.y *= k;
    shun.z *= k;
  }

  /** Nobody is in the same place as somebody else. */
  part(dt: number): void {
    const { family, traits, tile, stage } = this.w, r = traits.size * (stage.micro ? 2.12 : 0.5) * (1 - 0.06 * this.tight), k = Math.min(1, dt * 9) * 0.5;
    for (let a = 0; a < family.length; a++)
      for (let b = a + 1; b < family.length; b++) {
        const p = family[a]!, q = family[b]!, dx = wrap(q.x - p.x, tile), dz = wrap(q.z - p.z, tile);
        if (dx > r || dx < -r || dz > r || dz < -r) continue;
        const dy = q.y - p.y, d = Math.hypot(dx, dy, dz) || 1e-3;
        if (d >= r) continue;
        // The one that leads goes where it is sent, and the others make way.
        const push = ((r - d) / d) * k, own = a ? 1 : 0.15, other = a ? 1 : 1.85;
        p.x -= dx * push * own;
        p.y -= dy * push * own;
        p.z -= dz * push * own;
        q.x += dx * push * other;
        q.y += dy * push * other;
        q.z += dz * push * other;
      }
  }

  /** The hunter that is about to strike, or the one that is closest to it. */
  private menace(): Creature | null {
    const { w } = this;
    let best: Creature | null = null, near = 1e9;
    for (const c of w.hunters) {
      const d = w.dist(c, w.you) - c.size - (c.lunge > 0 || c.poise > 0 ? 100 : 0);
      if (d < near) [near, best] = [d, c];
    }
    return best && near < 34 ? best : null;
  }
  /** Everyone at once, each in another direction: out of the line of a hunter if there is one. Returns false while they are out of breath. */
  scatter(): boolean {
    if (this.wait > 0) return false;
    const { w } = this, { family, tile, traits: t, rng } = w, { micro } = w.stage, c = this.menace();
    this.wait = BREATH;
    this.apart = 1;
    this.tight = 0;
    let mx = 0, my = 0, mz = 0;
    for (const p of family) {
      mx += wrap(p.x - w.you.x, tile) / family.length;
      my += (p.y - w.you.y) / family.length;
      mz += wrap(p.z - w.you.z, tile) / family.length;
    }
    for (const p of family) {
      let x = wrap(p.x - w.you.x, tile) - mx, y = p.y - w.you.y - my, z = wrap(p.z - w.you.z, tile) - mz;
      if (c) {
        // Sideways out of its path.
        const rx = wrap(p.x - c.x, tile), ry = p.y - c.y, rz = wrap(p.z - c.z, tile), along = rx * c.hx + ry * c.hy + rz * c.hz, n = Math.hypot(rx, ry, rz) || 1;
        [x, y, z] = [((rx - c.hx * along) / n) * 3 + (x / (Math.hypot(x, y, z) || 1)) * 0.5, ((ry - c.hy * along) / n) * 3 + 0.2, ((rz - c.hz * along) / n) * 3 + (z / (Math.hypot(x, y, z) || 1)) * 0.5];
      }
      if (Math.hypot(x, z) < 0.05) [x, z] = [-p.hz, p.hx];
      x += rng.range(-0.25, 0.25);
      z += rng.range(-0.25, 0.25);
      if (w.crawls(p)) y = 0;
      const v = (t.speed * (micro ? 3.1 : 2.6)) / (Math.hypot(x, y, z) || 1);
      Object.assign(p.rush, { t: micro ? 0.5 : 0.42, x: x * v, y: y * v, z: z * v });
      p.bend = (p.hx * z - p.hz * x > 0 ? 1 : -1) * 8;
      p.shift = rng.range(1.5, 4);
    }
    return true;
  }
}
