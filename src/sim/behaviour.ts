/**
 * What the body does. The player leads it by hand or gives orders by pointing; the body works
 * through them one by one. Afterwards it stays where it was put and only eats what comes close.
 * Until the first order, and again when told to feed, instinct roams freely. It always keeps to
 * livable water and runs from hunters, with no better senses than the genome provides.
 */
import type { Ability } from './abilities';
import { Bot } from './bot';
import { seenAt } from './chart';
import { wrap, type Rock } from './layout';
import { idle, SHALLOW, STEP, type Creature, type Grain, type Input, type World } from './world';

export type Order =
  | { kind: 'go'; x: number; y: number; z: number; hurry?: boolean }
  /** Up or down, and stay around there afterwards. */
  | { kind: 'level'; y: number }
  | { kind: 'eat'; id: number }
  /** All of you against another family, until it is gone. */
  | { kind: 'raid'; clan: number }
  | { kind: 'take'; grain: Grain }
  /** Touch it without eating it: take in a partner, or be swallowed. */
  | { kind: 'meet'; id: number }
  | { kind: 'follow'; id: number }
  | { kind: 'avoid'; id: number }
  | { kind: 'feed' }
  | { kind: 'hide'; rock?: Rock }
  | { kind: 'rest' }
  | { kind: 'breathe' }
  /** Something a mutation made possible, on one animal if `id` is set. */
  | { kind: 'use'; ability: Ability; id?: number }
  /** Stay in touch with a neighbour until genes have passed across. */
  | { kind: 'swap'; id: number }
  /** Across the map: around hunters, eating on the way, and on again afterwards. Ends at the landmark, if it is for one. */
  | { kind: 'travel'; x: number; z: number; site?: string }
  /** Go to a find and stay until its genes have passed across. */
  | { kind: 'gather'; id: number }
  /** Go where something happens, and make the most of it until it is over. */
  | { kind: 'visit'; id: number }
  /** Work on the next step in evolution. */
  | { kind: 'deed'; id: string };

export interface Doing {
  what: Order['kind'] | 'steer' | 'flee' | 'leave' | 'wait' | 'digest' | 'stay' | 'soak';
  /** Species it is about. */
  of?: string;
  ability?: Ability;
  by: 'order' | 'instinct';
}

const CALM = new Set<Order['kind']>(['feed', 'rest', 'follow', 'level', 'take', 'swap', 'travel', 'gather', 'visit']);
/** Orders that a hunter interrupts while instinct is on. The others are carried out whatever happens. */
const calm = (o: Order): boolean => CALM.has(o.kind) || (o.kind === 'use' && !o.ability.strike && !o.ability.posture?.guard && !((o.ability.posture?.hide ?? 0) > 0.8));
/** Over in a moment and needs no target: done on the way, without giving up the present order. */
const quick = (a: Ability): boolean => !!a.strike && a.strike.kind !== 'stun' && a.strike.kind !== 'pull';
/** Two orders for the same thing. */
export const same = (a: Order | null | undefined, b: Order | null | undefined): boolean =>
  !!a && !!b && a.kind === b.kind && (a.kind !== 'use' || b.kind !== 'use' || a.ability === b.ability) && (a.kind !== 'gather' || b.kind !== 'gather' || a.id === b.id) && (a.kind !== 'level' || b.kind !== 'level' || Math.abs(a.y - b.y) < 1);

/** Whom a strike would go for: the hunter that is after you first, then the closest prey. */
export function aim(w: World, a: Ability): Creature | null {
  const far = Math.max(w.traits.sense * w.senses, w.traits.vision) + w.traits.size;
  let best: Creature | null = null, near = 1e9;
  for (const c of w.creatures) {
    if (c.state === 'dead' || c.state === 'held' || c.numb > 1 || c.sp.id === w.partnerDeed()) continue;
    const hunts = !!c.sp.hunts?.includes('you'), eats = w.edible(c) && (w.fits(c) || w.traits.bite > 0);
    if (!(eats || (hunts && a.strike?.kind === 'stun'))) continue;
    const d = w.dist(c, w.you) - w.radius(c);
    if (d > far) continue;
    const k = d - (hunts && c.state === 'hunt' && c.target === -1 ? 1000 : 0);
    if (k < near) [near, best] = [k, c];
  }
  return best;
}
/** Without orders the body is thrifty: it does not hurry, and it rests between meals. Growing fast takes orders. */
const THRIFTY = 0.72;
/** Below this share of its reserves the body goes looking for food, wherever it was told to stay. */
const STARVING = 0.15;
const cl = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const TURNS = [0, 0.35, -0.35, 0.75, -0.75, 1.2, -1.2, 1.7, -1.7, 2.3, -2.3];

/** Where the player's hand leads: a point in the water, and whoever is there. */
export interface Lead { x: number; y: number; z: number; id?: number; hurry?: boolean }

export class Behaviour {
  readonly queue: Order[] = [];
  /** Follows this point for as long as it is set. */
  hand: Lead | null = null;
  /** Calls everyone close for as long as it is set. Letting go makes all of them fly apart. */
  close = false;
  /** Where the player left the body. It stays around here. Null while it roams. */
  home: { x: number; y: number; z: number } | null = null;
  /** The present place becomes home. */
  private park = false;
  private starving = false;
  instinct = true;
  /** Height the player asked for. Feeding and instinct keep to it. */
  depth: number | null = null;
  doing: Doing = { what: 'wait', by: 'instinct' };
  private readonly bot: Bot;
  private readonly out = idle();
  /** Seconds spent on the current order. */
  private t = 0;
  private best = 1e9;
  private stall = 0;
  /** Seconds to wait after an order before instinct takes over. */
  private patience = 0;
  private alarm = 0;
  private fear: Creature | null = null;
  private look = 0;
  private turn = 0;
  private lift = 0;
  private spot: { x: number; y: number; z: number } | null = null;

  constructor(rnd: () => number) {
    this.bot = new Bot(rnd);
  }

  get order(): Order | null {
    return this.queue[0] ?? null;
  }

  /** Leads the body by hand. With null the hand lets go, and the body stays there. */
  lead(to: Lead | null): void {
    if (to && !this.hand) {
      this.queue.length = 0;
      this.shelter = this.depth = null;
      this.begin();
    }
    if (!to && this.hand) {
      this.begin();
      this.park = true;
      this.patience = 0.6;
    }
    this.hand = to;
  }

  /** Does this now, or after everything else when `later` is set. */
  give(o: Order, later = false): void {
    if (o.kind === 'use' && quick(o.ability) && !later) {
      this.snap = o.ability;
      return;
    }
    this.shelter = this.home = null;
    this.park = false;
    if (!later) this.queue.length = 0;
    else if (this.queue.length >= 6) return;
    this.queue.push(o);
    if (this.queue.length === 1) this.begin();
  }
  /** Takes one order off the list. */
  drop(i: number): void {
    this.queue.splice(i, 1);
    if (i === 0) this.begin();
    this.park = !this.queue.length;
    this.patience = 1;
  }
  /** A changed body goes on with what it was told to do, as far as it can. */
  inherit(w: World): void {
    const first = this.queue[0], keep = this.queue.filter((o) => (o.kind === 'use' ? w.abilities.includes(o.ability) : o.kind === 'deed' ? w.deeds.some((d) => d.t.id === o.id && d.progress < 1) : o.kind !== 'swap' && o.kind !== 'eat' && o.kind !== 'take'));
    this.queue.splice(0, Infinity, ...keep);
    this.shelter = this.asleep = this.snap = null;
    if (this.queue[0] !== first) this.begin();
    if (first && !this.queue.length) this.park = true;
  }
  clear(): void {
    this.queue.length = 0;
    this.shelter = null;
    this.park = true;
    this.begin();
  }
  private begin(): void {
    this.t = this.stall = this.look = this.turn = this.lift = 0;
    this.best = 1e9;
    this.there = false;
    this.spot = this.mate = null;
  }

  act(w: World): Input {
    const i = this.decide(w);
    i.eager = !!this.hand || (this.doing.by === 'order' && this.doing.what !== 'rest');
    if (this.close) i.close = true;
    if (this.snap) {
      i.use = this.snap;
      this.snap = null;
      const c = this.threat(w);
      if (c && i.use.strike!.kind === 'dash') this.away(w, c, i);
    }
    return i;
  }
  /** What to do at once, whatever else is going on. */
  private snap: Ability | null = null;
  /** Posture that instinct has taken cover in. */
  private shelter: Ability | null = null;
  private safe = 0;

  private away(w: World, c: Creature, i: Input): void {
    const p = w.you, dx = wrap(p.x - c.x, w.tile), dy = p.y - c.y, dz = wrap(p.z - c.z, w.tile), n = Math.hypot(dx, dy, dz) || 1;
    // A little to the side: a long hunter turns slowly.
    const side = c.hx * dz - c.hz * dx < 0 ? -0.6 : 0.6;
    i.mx = (dx - dz * side) / n;
    i.my = Math.max(-0.2, (dy / n) * 0.6);
    i.mz = (dz + dx * side) / n;
  }

  /** The last moment before a bite: the body uses what its genes offer. Returns true when it stays put for it. */
  private reflex(w: World, c: Creature, i: Input): boolean {
    const p = w.you, t = w.traits, d = w.between(c);
    const near = w.stage.micro ? 1.5 + c.sp.speed * 0.3 : t.size + c.sp.speed * 0.45, aims = c.poise > 0 || c.lunge > 0;
    if (!aims && d > near * 1.7) return false;
    for (const a of w.abilities) {
      if (a.reflex !== 'danger') continue;
      if (a.posture) {
        // No use running from something faster.
        if (c.sp.speed < t.speed * 0.85 || (a.posture.stifle && p.oxygen < 0.4) || (a.posture.ground && p.y > w.layout.field.height(p.x, p.z) + w.clearance() + t.size)) continue;
        this.shelter = a;
        this.safe = 0;
        return true;
      }
      // While it can still turn, jumping aside is no use.
      if ((!aims && d > near) || i.use || w.refusal(a) || (a.strike!.kind === 'dash' && c.poise > 0.25)) continue;
      if (a.strike!.kind === 'stun' && w.gap(a, c) > 0) continue;
      i.use = a;
      i.target = c.id;
      if (a.strike!.kind === 'dash') this.away(w, c, i);
    }
    return false;
  }

  private decide(w: World): Input {
    const i = this.out, p = w.you;
    i.mx = i.my = i.mz = 0;
    i.burst = i.act = false;
    i.hold = i.use = null;
    i.target = i.link = i.prey = -2;
    i.close = false;
    this.bot.depth = this.depth;
    this.bot.goal = null;
    const o = this.queue[0];
    if (this.hand) {
      this.alarm = 0;
      this.doing = { what: 'steer', by: 'order' };
      this.follow(w, this.hand, i);
      return i;
    }

    if (this.instinct) {
      const c = this.threat(w);
      if (c) {
        this.fear = c;
        this.alarm = 1.3;
      } else this.alarm = Math.max(0, this.alarm - STEP);
      if (this.shelter) {
        this.safe = c && w.dist(c, p) - w.radius(c) < w.traits.size * 6 + 6 ? 0 : this.safe + STEP;
        if (this.safe > 3.5 || (p.oxygen < 0.22 && this.shelter.posture!.stifle)) this.shelter = null;
        else {
          this.doing = { what: 'use', ability: this.shelter, by: 'instinct' };
          i.hold = this.shelter;
          return i;
        }
      }
      if (this.alarm > 0 && this.fear && (!o || calm(o))) {
        // Where it ends up is as good a place as any.
        if (this.home) this.park = true;
        this.doing = { what: 'flee', of: this.fear.sp.id, by: 'instinct' };
        this.copy(this.bot.act(w), 1, true);
        if (c && this.reflex(w, c, i)) {
          i.mx = i.my = i.mz = 0;
          i.hold = this.shelter;
        }
        return i;
      }
      // Drying out on the shore: back to the water, and that is where it stays.
      if ((!o || calm(o)) && this.thirsty(w)) {
        this.doing = { what: 'soak', by: 'instinct' };
        if (this.soak(w, i)) {
          if (this.home) this.park = true;
          return i;
        }
      }
    } else {
      this.alarm = 0;
      this.shelter = null;
    }

    if (o) {
      this.t += STEP;
      this.doing = { what: o.kind, by: 'order' };
      if (this.carry(w, o, i)) {
        this.queue.shift();
        this.begin();
        this.park = !this.queue.length;
        if (this.park && o.kind === 'go') [this.park, this.home] = [false, { x: o.x, y: o.y, z: o.z }];
        this.patience = 1;
      }
      return i;
    }
    if (this.park) {
      this.park = false;
      this.home = { x: p.x, y: this.depth ?? p.y, z: p.z };
    }
    this.doing = { what: 'wait', by: this.instinct ? 'instinct' : 'order' };
    this.patience -= STEP;
    if (!this.instinct || this.patience > 0) {
      this.hold(w, i);
      return i;
    }
    if (this.dormant(w)) {
      this.doing = { what: 'use', ability: this.asleep!, by: 'instinct' };
      i.hold = this.asleep;
      return i;
    }
    if ((this.sniff -= STEP) <= 0) {
      this.sniff = 0.25;
      this.harm = this.risk(w, p.x, p.y, p.z, false) - this.risk(w, p.x, p.y, p.z, true);
    }
    if (this.harm > 0.05) {
      this.doing.what = 'leave';
      if (this.home) this.park = true;
      return this.escape(w, i);
    }
    // Short of breath in good water: moving less is the cure.
    const breath = w.here.water ? 0.098 * w.traits.gills * w.here.oxygen > 0.0265 * w.body.scale ** 0.35 : false;
    this.winded = w.lineage.oxygen === 'need' && breath && p.oxygen < (this.winded ? 0.55 : 0.25);
    const hungry = p.energy < w.body.storage * 0.4 || p.moisture < 0.4 || (!breath && p.oxygen < 0.4);
    if (p.pool > this.pool + 0.5) this.nap = 0.8;
    this.pool = p.pool;
    this.nap -= STEP;
    if (this.winded || (this.nap > 0 && !hungry)) {
      this.doing.what = p.handling > 0.05 && p.preyKind ? 'digest' : this.winded ? 'rest' : 'wait';
      if (this.doing.what === 'digest') this.doing.of = p.preyKind;
      this.hold(w, i);
      return i;
    }
    this.starving = p.energy < w.body.storage * (this.starving ? 0.5 : STARVING);
    if (this.home && !this.starving) {
      this.doing.what = 'stay';
      this.nibble(w, i, this.home);
      return i;
    }
    this.doing.what = 'feed';
    if (this.starving) {
      this.forage(w, i);
      return i;
    }
    return this.copy(this.bot.act(w), hungry ? 1 : THRIFTY, hungry);
  }

  /** Eats what comes within easy reach of the place it was left at, and goes back there. */
  private nibble(w: World, i: Input, home: { x: number; y: number; z: number }): void {
    const p = w.you, t = w.traits, micro = w.stage.micro, leash = micro ? 4 + t.size * 2.5 : t.size * 2;
    let best: { x: number; y: number; z: number } | null = null, near = 1e9;
    for (const s of w.scents) {
      if (s.kind !== 'food' || w.dist(s, home) > leash) continue;
      const d = w.dist(s, p);
      if (d < near) [near, best] = [d, s];
    }
    if (best && p.handling <= 0.05) {
      this.steer(w, i, best.x, best.y, best.z, { k: THRIFTY });
      i.act = (micro ? t.bite > 0 && near < t.size * 1.6 : near < t.size * 1.1) && p.bite <= 0;
    } else if (w.dist(p, home) > Math.max(1.2, t.size * 0.9)) this.steer(w, i, home.x, home.y, home.z, { k: 0.6, slow: t.size * 1.5 });
  }

  /** Straight after the hand. Whatever is edible under it is hunted, and small prey on the way is snapped up. */
  private follow(w: World, to: Lead, i: Input): void {
    const p = w.you, t = w.traits, micro = w.stage.micro;
    const c = to.id === undefined ? undefined : w.creatures.find((q) => q.id === to.id && q.state !== 'dead' && q.state !== 'held');
    const m = micro ? 0.35 : 0.42;
    const gap = (q: Creature) => Math.hypot(wrap(q.x - p.x - p.hx * t.size * m, w.tile), q.y - p.y - p.hy * t.size * m, wrap(q.z - p.z - p.hz * t.size * m, w.tile)) - w.radius(q);
    if (c) this.hunt(w, c, i, !w.edible(c));
    else this.steer(w, i, to.x, to.y, to.z, { slow: t.size * (micro ? 1.2 : 0.9), brave: true, hurry: !!to.hurry });
    if (to.hurry) i.burst = true;
    if (p.bite > 0 || (micro && !(c && w.edible(c) && !w.fits(c)))) return;
    const reach = t.size * (0.3 + 0.2 * t.reach);
    i.act = c && w.edible(c) ? gap(c) < reach : w.creatures.some((q) => w.edible(q) && w.fits(q) && !q.sp.sting && gap(q) < reach * 0.8);
  }
  /** Out of reserves and nothing to eat: shuts down until things look better, or until the sun is back. */
  private dormant(w: World): boolean {
    const p = w.you, k = p.energy / w.body.storage;
    const food = w.scents.some((s) => s.kind === 'food' || s.kind === 'fuel');
    if (this.asleep) {
      if (w.lineage.light ? w.clock.sun > 0.08 : food || k < 0.03) this.asleep = null;
    } else {
      const a = w.abilities.find((q) => q.reflex === 'hunger');
      if (a && (w.lineage.light ? w.clock.sun < -0.05 && k < 0.35 : k < 0.14 && !food)) this.asleep = a;
    }
    return !!this.asleep;
  }
  private asleep: Ability | null = null;
  private sniff = 0;
  private harm = 0;
  private winded = false;
  private nap = 0;
  private pool = 0;

  /** Out of heat, poison, stale water or strong light: tries all round and takes the nearest good place. */
  private escape(w: World, i: Input): Input {
    const p = w.you, t = w.traits, F = w.layout.field, crawls = t.swim < 0.3 || p.onLand;
    // Where there is water below without oxygen, there is still some right under the surface.
    const airy = w.stage.id === 'reef' && w.lineage.oxygen === 'need';
    if (this.way <= 0 || !this.refuge) {
      this.way = 0.6;
      let least = 1e9;
      for (let k = 0; k < 16; k++)
        for (const r of [4, 10, 20, 34])
          for (const up of crawls ? [0] : airy ? [-0.6, 0, 0.6, -9, 9] : [-0.6, 0, 0.6, -9]) {
            const a = (k / 16) * Math.PI * 2, x = p.x + Math.cos(a) * r, z = p.z + Math.sin(a) * r;
            const y = cl(up === -9 ? 0 : up === 9 ? 1e9 : p.y + up * r, F.height(x, z) + w.clearance() + 0.5, w.stage.ceiling - (airy ? 2.5 : 1));
            const cost = this.risk(w, x, y, z, false) + this.risk(w, (x + p.x) / 2, (y + p.y) / 2, (z + p.z) / 2, false) * 0.5 + r * 0.02;
            if (cost < least) [least, this.refuge] = [cost, { x, y, z }];
          }
    }
    this.way -= STEP;
    const q = this.refuge!;
    this.steer(w, i, q.x, q.y, q.z, { hurry: this.harm > 0.8, brave: true });
    return i;
  }
  private way = 0;
  private refuge: { x: number; y: number; z: number } | null = null;

  private copy(b: Input, k: number, burst: boolean): Input {
    const i = this.out;
    i.mx = b.mx * k;
    i.my = b.my * k;
    i.mz = b.mz * k;
    i.act = b.act;
    i.prey = b.prey;
    // Flying apart at the right moment is up to the player, unless all of it was left to the body.
    i.close = b.close && this.bot.goal !== null;
    i.burst = b.burst && burst;
    return i;
  }

  /** After something, and the whole family with it if it is more than a mouthful. */
  private hunt(w: World, c: Creature, i: Input, touch: boolean): number {
    if (c.sp.id === 'rival' || (!touch && w.edible(c) && !w.fits(c) && w.traits.bite > 0)) i.prey = c.id;
    return this.chase(w, c, i, touch);
  }

  /** The hunter that is after you, if your senses reach that far. */
  threat(w: World): Creature | null {
    const far = Math.max(w.traits.sense, w.traits.vision) * 1.3;
    let best: Creature | null = null, near = far;
    for (const c of w.creatures) {
      if (c.state !== 'hunt' || c.target !== -1) continue;
      const d = w.dist(c, w.you) - c.size * (w.stage.micro ? 1 : 0.42);
      if (d < near) [near, best] = [d, c];
    }
    // Another family that is stronger than yours, on its way to you.
    for (const q of w.rivals?.clans ?? []) {
      if (q.mood !== 'raid' || w.rivals!.odds(q) < 1.1) continue;
      const c = w.rivals!.closest(w.you, q)!, d = w.dist(c, w.you);
      if (d < Math.min(near, 20)) [near, best] = [d, c];
    }
    return best;
  }

  /** Stays where it is, at the height that was asked for. */
  private hold(w: World, i: Input): void {
    if (this.depth === null) return;
    const d = this.depth - w.you.y;
    if (Math.abs(d) > w.traits.size * 0.6) this.climb(w, i, Math.sign(d), 0.6);
  }

  /** Straight up would stand the body on its tail, so it rises in a wide spiral. */
  private climb(w: World, i: Input, dir: number, k: number): void {
    const a = Math.atan2(w.you.hz, w.you.hx) + 0.5;
    i.mx = Math.cos(a) * 0.55 * k;
    i.mz = Math.sin(a) * 0.55 * k;
    i.my = dir * 0.83 * k;
  }

  // --- steering ------------------------------------------------------------------

  /** Heads for a point, around rocks, scalding water, poison and stingers. Returns the distance left. */
  private steer(w: World, i: Input, x: number, y: number, z: number, o: { hurry?: boolean; slow?: number; brave?: boolean; k?: number } = {}): number {
    const p = w.you, t = w.traits, crawls = t.swim < 0.3 || p.onLand;
    const dx = wrap(x - p.x, w.tile), dy = crawls ? 0 : y - p.y, dz = wrap(z - p.z, w.tile);
    const d = Math.hypot(dx, dy, dz);
    if (d < 1e-3) return 0;
    this.look -= STEP;
    if (this.look <= 0) {
      this.look = 0.12;
      // Sent somewhere harmful on purpose, it goes.
      this.around(w, dx / d, dy / d, dz / d, d, !!o.brave || this.risk(w, x, y, z, false) - this.risk(w, x, y, z, true) > 1.5, crawls);
    }
    const c = Math.cos(this.turn), s = Math.sin(this.turn);
    const ux = (dx * c - dz * s) / d, uz = (dx * s + dz * c) / d, uy = crawls ? 0 : cl(dy / d + this.lift, -1, 1);
    const n = Math.hypot(ux, uy, uz) || 1;
    // Eases off near the target, so it stops there instead of swinging past.
    const k = (o.k ?? 1) * (o.slow ? cl(d / o.slow, 0.18, 1) : 1);
    // Leans into the current, so the water does not carry it past.
    const f = (w.stage.micro ? 1 : 0.6) / t.speed, c0 = w.here;
    i.mx = (ux / n) * k - c0.flowX * f;
    i.my = crawls ? 0 : (uy / n) * k - c0.flowY * f;
    i.mz = (uz / n) * k - c0.flowZ * f;
    i.burst = !!o.hurry && k > 0.9;
    return d;
  }

  /** Picks the smallest detour that stays clear for the next few lengths. */
  private around(w: World, ux: number, uy: number, uz: number, d: number, brave: boolean, crawls: boolean): void {
    const p = w.you, r = w.body.radius;
    const near = Math.min(d, r * 1.6 + w.traits.speed * 0.25), far = Math.min(d, r * 3 + w.traits.speed * 0.9);
    let least = 1e9, turn = 0, lift = 0;
    for (const up of crawls ? [0] : [0, 0.7, -0.7])
      for (const a of TURNS) {
        // Keep going round the same side.
        let cost = Math.abs(a) * 0.8 + Math.abs(up) * 0.7 - (a * this.turn > 0 ? 0.25 : 0) - (up && up === this.lift ? 0.2 : 0);
        if (cost >= least) continue;
        const c = Math.cos(a), s = Math.sin(a);
        const vx = ux * c - uz * s, vz = ux * s + uz * c, vy = crawls ? 0 : uy + up, n = Math.hypot(vx, vy, vz) || 1;
        for (const l of [near, far]) cost += this.risk(w, p.x + (vx / n) * l, p.y + (vy / n) * l, p.z + (vz / n) * l, brave) * (l === near ? 1 : 0.6);
        if (cost < least) [least, turn, lift] = [cost, a, up];
      }
    this.turn = turn;
    this.lift = lift;
  }

  /** How bad it is to be at a point: 0 fine, 3 blocked or deadly. `brave` only minds solid things. */
  risk(w: World, x: number, y: number, z: number, brave: boolean): number {
    const t = w.traits, L = w.lineage, r = w.body.radius;
    let bad = 0;
    for (const q of w.layout.rocks) {
      if (q.r <= 0) continue;
      const dx = wrap(x - q.x, w.tile), dz = wrap(z - q.z, w.tile);
      const gap = Math.hypot(dx, y - (q.y + q.r * 0.5), dz) - q.r - r;
      if (gap < 0) bad += Math.min(3, 1.5 - gap / r);
    }
    if (brave) return bad;
    const c = w.at(x, y, z);
    if (c.temperature > t.heat - 4) bad += 1.6 + (c.temperature - t.heat) * 0.12;
    if (L.oxygen === 'poison' && c.oxygen > t.oxygen) bad += (c.oxygen - t.oxygen) * 5;
    if (w.stage.micro) bad += Math.max(0, c.uv * 15 - 1.4) * (1 - t.shade) * 0.35;
    if (L.oxygen === 'need' && c.water && c.oxygen < 0.3) bad += (0.3 - c.oxygen) * 5;
    for (const o of w.creatures) {
      const stings = o.sp.sting && o.sp.way === 'fixed', hunts = o.sp.hunts?.includes('you');
      if (!stings && !hunts) continue;
      const d = Math.hypot(wrap(x - o.x, w.tile), hunts && !stings ? y - o.y : 0, wrap(z - o.z, w.tile));
      const reach = stings ? o.size * 0.42 + r * 1.5 : w.radius(o) * 1.5 + r + 1.5;
      if (d < reach) bad += 2.5 * (1.4 - d / reach);
    }
    return bad;
  }

  // --- orders ----------------------------------------------------------------------

  /** One step of an order. Returns true when it is done, or can no longer be done. */
  private carry(w: World, o: Order, i: Input): boolean {
    const p = w.you, t = w.traits, micro = w.stage.micro;
    switch (o.kind) {
      case 'go': {
        if (this.t < STEP * 1.5) this.settle(w, o);
        const d = this.steer(w, i, o.x, o.y, o.z, { ...(o.hurry ? { hurry: true } : {}), slow: t.size * (micro ? 1 : 0.8) });
        if (this.depth !== null) this.depth = null;
        return d < t.size * (micro ? 0.55 : 0.45) || this.stuck(d);
      }
      case 'level': {
        this.depth = o.y;
        const d = o.y - p.y;
        if (Math.abs(d) < t.size * 0.8 || t.swim < 0.3 || p.onLand) return true;
        this.climb(w, i, Math.sign(d), 1);
        return this.stuck(Math.abs(d));
      }
      case 'take': {
        if (!w.particles.includes(o.grain)) return true;
        const d = this.steer(w, i, o.grain.x, o.grain.y, o.grain.z);
        return this.stuck(d);
      }
      case 'eat': case 'meet': {
        const c = w.creatures.find((q) => q.id === o.id);
        if (!c || c.state === 'dead' || c.state === 'held') return true;
        this.doing.of = c.sp.id;
        const d = this.hunt(w, c, i, o.kind === 'meet');
        if (o.kind === 'eat') {
          const m = micro ? 0.35 : 0.42;
          const gap = Math.hypot(wrap(c.x - p.x - p.hx * t.size * m, w.tile), c.y - p.y - p.hy * t.size * m, wrap(c.z - p.z - p.hz * t.size * m, w.tile)) - w.radius(c);
          i.act = p.bite <= 0 && (!micro || !w.fits(c)) && gap < t.size * (micro ? 0.95 + t.reach : 0.3 + 0.2 * t.reach);
        }
        return d > Math.max(t.sense, t.vision) * 2.5 + 20;
      }
      case 'raid': {
        const q = w.rivals?.clans.find((x) => x.id === o.clan), c = q && w.rivals!.closest(p, q);
        if (!c) return true;
        this.doing.of = 'rival';
        return this.hunt(w, c, i, true) > 70;
      }
      case 'follow': {
        const c = w.creatures.find((q) => q.id === o.id);
        if (!c || c.state === 'dead') return true;
        return this.along(w, c, i) > Math.max(t.sense, t.vision) * 2.5 + 20;
      }
      case 'use': return this.use(w, o, i);
      case 'swap': {
        const c = w.creatures.find((q) => q.id === o.id);
        if (!c || c.state === 'dead' || c.state === 'held' || w.mixedWith(c)) return true;
        this.doing.of = c.sp.id;
        i.link = c.id;
        if (w.touching(c)) return false;
        return this.chase(w, c, i, true) > Math.max(t.sense, t.vision) * 2.5 + 20;
      }
      case 'avoid': {
        const c = w.creatures.find((q) => q.id === o.id);
        if (!c || c.state === 'dead') return true;
        this.doing.of = c.sp.id;
        const d = w.dist(c, p) - w.radius(c);
        const hunting = c.state === 'hunt' && c.target === -1;
        if (hunting) this.copy(this.bot.act(w), 1, true);
        else {
          const k = 12 / Math.max(1, d);
          this.steer(w, i, p.x + wrap(p.x - c.x, w.tile) * k, p.y + (p.y - c.y) * k * 0.4, p.z + wrap(p.z - c.z, w.tile) * k);
        }
        return !hunting && d > (c.sp.hunts?.includes('you') ? c.sp.sense * 1.15 : 14) + t.size;
      }
      case 'feed': {
        // Building blocks are everywhere, but what drives the body comes out of the vents only.
        const k = p.energy / w.body.storage;
        this.starving = !!w.lineage.fuel && k < (this.starving ? 0.6 : 0.3) && !w.scents.some((s) => s.kind === 'fuel');
        if (this.starving) this.forage(w, i);
        else this.copy(this.bot.act(w), 1, false);
        return false;
      }
      case 'hide': return this.cover(w, o, i);
      case 'rest': {
        this.hold(w, i);
        const fit = p.stamina > 0.98 && p.health > w.body.maxHealth * 0.98;
        return (fit && this.t > 6) || this.t > 45 || p.energy < w.body.storage * 0.12;
      }
      case 'breathe': {
        const top = w.stage.id === 'delta' ? 0 : w.stage.ceiling;
        if (t.lungs <= 0.15 || w.here.water === 0) return true;
        const d = top - p.y;
        if (d > t.size * 0.3) this.climb(w, i, 1, 1);
        else this.steer(w, i, p.x + p.hx * 6, top, p.z + p.hz * 6, { k: 0.3 });
        return p.oxygen > 0.97 && d < t.size * 0.35;
      }
      case 'travel': return this.travel(w, o, i);
      case 'gather': {
        const f = w.finds.find((q) => q.id === o.id);
        if (!f) return true;
        const d = Math.hypot(wrap(f.x - p.x, w.tile), wrap(f.z - p.z, w.tile));
        if (d > 16 && !w.reaches(f)) {
          this.travel(w, f, i);
          return this.lost;
        }
        this.steer(w, i, f.x, f.y, f.z, { slow: t.size * (micro ? 2 : 1.2) });
        return !w.reaches(f) && this.stuck(w.dist(f, p));
      }
      case 'visit': {
        const h = w.happenings?.now.find((q) => q.id === o.id);
        if (!h) return true;
        const d = Math.hypot(wrap(h.x - p.x, w.tile), wrap(h.z - p.z, w.tile)), edge = h.r + t.size;
        // Once there it stays with it, even if that moves.
        this.there = d < edge * (this.there ? 1.5 : 0.8);
        if (!this.there) {
          this.travel(w, h, i);
          return this.lost;
        }
        this.best = 1e9;
        this.stall = 0;
        this.doing.what = 'feed';
        this.copy(this.bot.act(w), 1, false);
        return false;
      }
      case 'deed': {
        const d = w.deeds.find((q) => q.t.id === o.id);
        if (!d || d.progress >= 1) return true;
        this.bot.goal = o.id;
        this.bot.depth = null;
        this.copy(this.bot.act(w), 1, true);
        return false;
      }
    }
  }

  /** A long way: over the hills rather than into them. Hunger, breath and harmful water come first. */
  private travel(w: World, o: { x: number; z: number; site?: string }, i: Input): boolean {
    const p = w.you, t = w.traits, F = w.layout.field, micro = w.stage.micro, crawls = t.swim < 0.3 || p.onLand;
    const site = o.site === undefined ? null : w.layout.sites.find((s) => s.id === o.site) ?? null;
    if (site && w.found.has(site.id)) return true;
    const dx = wrap(o.x - p.x, w.tile), dz = wrap(o.z - p.z, w.tile), d = Math.hypot(dx, dz);
    if (d < (site ? site.r * 0.4 : t.size * 1.2 + 1)) return true;
    if (d < this.best - 0.5) [this.best, this.stall] = [d, 0];
    else this.stall += STEP;
    // Something keeps it from getting there: water it cannot live in, or no way round.
    this.lost = this.stall > 26;
    if (this.lost) return true;
    if ((this.sniff -= STEP) <= 0) {
      this.sniff = 0.25;
      this.harm = this.risk(w, p.x, p.y, p.z, false) - this.risk(w, p.x, p.y, p.z, true);
    }
    if (this.harm > 0.3) {
      this.doing.what = 'leave';
      this.escape(w, i);
      return false;
    }
    this.starving = p.energy < w.body.storage * (this.starving ? 0.45 : 0.25);
    const breath = w.here.water ? 0.098 * t.gills * w.here.oxygen > 0.0265 * w.body.scale ** 0.35 : false;
    this.winded = w.lineage.oxygen === 'need' && p.oxygen < (this.winded ? 0.8 : 0.35);
    if (this.thirsty(w) && this.soak(w, i)) return false;
    if (this.winded || this.starving) {
      this.stall = 0;
      this.doing.what = this.winded && breath ? 'rest' : 'feed';
      if (this.winded && breath) this.hold(w, i);
      else this.forage(w, i);
      return false;
    }
    // The highest ground ahead decides how high to go.
    const ux = dx / d, uz = dz / d;
    let top = F.height(p.x, p.z);
    for (const l of [5, 10, 15, 20]) if (l < d + 5) top = Math.max(top, F.height(p.x + ux * l, p.z + uz * l));
    let y = top + (micro ? 5 + t.size : t.size * 1.4 + 1);
    // What lives on light keeps up in the light until it is nearly there.
    if (w.lineage.light && d > 26) y = Math.max(y, Math.min(p.y, w.stage.ceiling * 0.5));
    y = Math.min(y, w.stage.id === 'delta' ? -t.size * 0.35 : w.stage.ceiling - 2);
    const l = Math.min(d, 22);
    this.steer(w, i, p.x + ux * l, crawls ? p.y : y, p.z + uz * l);
    if (!micro && p.bite <= 0 && p.handling <= 0) {
      const reach = t.size * (0.45 + 0.2 * t.reach);
      i.act = w.creatures.some((q) => w.edible(q) && w.fits(q) && !q.sp.sting && w.dist(q, p) - w.radius(q) < reach);
    }
    return false;
  }
  /** The last trip came to nothing. */
  lost = false;
  /** Has reached what it was sent to. */
  private there = false;

  /** Looks for food. What lives on hydrogen goes back to the nearest plume its line knows, and stays where the water is not too hot. */
  private forage(w: World, i: Input): void {
    if (!w.lineage.fuel) {
      this.copy(this.bot.act(w), 1, false);
      return;
    }
    if ((this.wind -= STEP) <= 0) {
      this.wind = 0.7;
      const p = w.you, near = w.layout.plumes.filter((q) => seenAt(w.chart, w.tile, q.x, q.z)).map((q) => ({ q, d: Math.hypot(wrap(q.x - p.x, w.tile), wrap(q.z - p.z, w.tile)) })).sort((x, y) => x.d - y.d)[0];
      this.vent = null;
      let most = 0;
      if (near)
        for (let k = 0; k < 20; k++)
          for (const r of [1.1, 1.5, 2]) {
            const x = near.q.x + Math.cos(k * 0.314) * near.q.width * r, z = near.q.z + Math.sin(k * 0.314) * near.q.width * r, y = w.layout.field.height(x, z) + 4;
            if (this.risk(w, x, y, z, false) > 0.05) continue;
            const good = w.at(x, y, z).fuel - w.dist({ x, y, z }, p) * 0.002;
            if (!this.vent || good > most) [most, this.vent] = [good, { x, y, z }];
          }
    }
    if (this.vent) this.steer(w, i, this.vent.x, this.vent.y, this.vent.z, { slow: 3 });
    else this.copy(this.bot.act(w), 1, false);
  }
  private parched = false;
  /** Too dry, or out of breath on land. Lasts until the skin is wet through again. */
  private thirsty(w: World): boolean {
    const p = w.you;
    return (this.parched = w.stage.id === 'delta' && (p.moisture < (this.parched ? 0.95 : 0.42) || (!w.here.water && p.oxygen < 0.35)));
  }
  /** Back to the nearest water before the skin dries out. */
  private soak(w: World, i: Input): boolean {
    const p = w.you, F = w.layout.field, deep = -w.clearance() - 0.15;
    if ((this.wind -= STEP) <= 0) {
      this.wind = 1;
      this.vent = null;
      for (let r = 0; r <= 90 && !this.vent; r += 5)
        for (let k = 0; k < 20 && !this.vent; k++) {
          const x = p.x + Math.cos(k * 0.314) * r, z = p.z + Math.sin(k * 0.314) * r, y = F.height(x, z);
          if (y < deep) this.vent = { x, y: y + w.clearance(), z };
        }
    }
    if (!this.vent) return false;
    this.stall = 0;
    this.doing.what = 'soak';
    this.steer(w, i, this.vent.x, this.vent.y, this.vent.z, { slow: 2 });
    return true;
  }
  private wind = 0;
  private vent: { x: number; y: number; z: number } | null = null;

  /** Keeps up with another animal, a little behind it or alongside. Returns the distance. */
  private along(w: World, c: Creature, i: Input): number {
    const p = w.you, t = w.traits;
    this.doing.of = c.sp.id;
    const want = t.size * 1.3 + c.size * (w.stage.micro ? 1.7 : 0.8) + 1;
    const d = w.dist(c, p);
    if (d > want) this.steer(w, i, c.x - c.hx * want * 0.6, c.y, c.z - c.hz * want * 0.6, { slow: want * 0.7, hurry: d > want * 4 && p.stamina > 0.6 });
    else {
      const k = cl(Math.hypot(c.vx, c.vy, c.vz) / t.speed, 0, 1);
      i.mx = c.hx * k;
      i.my = c.hy * k;
      i.mz = c.hz * k;
    }
    return d;
  }

  /** One step of something a mutation made possible. Returns true when it is over. */
  private use(w: World, o: Extract<Order, { kind: 'use' }>, i: Input): boolean {
    const p = w.you, t = w.traits, a = o.ability, u = a.posture;
    this.doing.ability = a;
    if (a.shoal) {
      // Whoever swims closest leads.
      if (!this.mate || this.mate.state === 'dead' || (this.look <= 0 && w.dist(this.mate, p) > 12)) {
        this.mate = null;
        for (const c of w.creatures) if (c.sp.id === a.shoal && c.state !== 'dead' && (!this.mate || w.dist(c, p) < w.dist(this.mate, p))) this.mate = c;
      }
      if (!this.mate) return true;
      this.along(w, this.mate, i);
      return false;
    }
    if (u) {
      const floor = w.layout.field.height(p.x, p.z) + w.clearance();
      if (u.ground && w.fold === 0 && p.y > floor + t.size * 0.5) {
        this.t = 0;
        this.steer(w, i, p.x + p.hx * 2, floor, p.z + p.hz * 2, { brave: true });
        return this.stuck(p.y - floor);
      }
      i.hold = a;
      if (u.stifle && p.oxygen < 0.18) return true;
      if (u.rise) return p.y > w.stage.ceiling - 2;
      if (u.draw || u.thrift) return false;
      if (u.sense && !u.hide) return this.t > 10;
      // Taking cover: until nothing has hunted it for a while.
      if (this.threat(w)) this.t = 0;
      return this.t > 16;
    }
    if (quick(a)) {
      i.use = a;
      return true;
    }
    const c = o.id === undefined ? aim(w, a) : w.creatures.find((q) => q.id === o.id);
    if (!c || c.state === 'dead' || c.state === 'held') return true;
    o.id = c.id;
    this.doing.of = c.sp.id;
    const no = w.refusal(a);
    if (no && (w.cool.get(a.id) ?? 0) <= 0) return true;
    const dx = wrap(c.x - p.x, w.tile), dy = c.y - p.y, dz = wrap(c.z - p.z, w.tile), d = Math.hypot(dx, dy, dz) || 1;
    const facing = a.strike!.kind === 'stun' || (dx * p.hx + dy * p.hy + dz * p.hz) / d > 0.4;
    if (!no && facing && w.gap(a, c) <= 0) {
      i.use = a;
      i.target = c.id;
      if (!w.edible(c) || !(w.fits(c) || t.bite > 0)) return true;
      // Caught or paralysed, it goes on to eat it.
      this.queue[0] = { kind: 'eat', id: c.id };
      this.begin();
      return false;
    }
    return this.chase(w, c, i, true) > Math.max(t.sense, t.vision) * 2.5 + 20;
  }
  private mate: Creature | null = null;

  /** A place inside a rock becomes the nearest place beside it. */
  private settle(w: World, o: { x: number; y: number; z: number }): void {
    const r = w.body.radius;
    for (const q of w.layout.rocks) {
      if (q.r <= 0) continue;
      const dx = wrap(o.x - q.x, w.tile), dy = o.y - (q.y + q.r * 0.5), dz = wrap(o.z - q.z, w.tile), d = Math.hypot(dx, dy, dz) || 1;
      const out = q.r + r * 1.3;
      if (d >= out) continue;
      o.x = q.x + (dx / d) * out;
      o.y = q.y + q.r * 0.5 + (dy / d) * out;
      o.z = q.z + (dz / d) * out;
    }
    o.y = Math.max(o.y, w.layout.field.height(o.x, o.z) + w.clearance());
  }

  /** No closer for a while: something is in the way, or the place is out of reach. */
  private stuck(d: number): boolean {
    if (d < this.best - 0.05) {
      this.best = d;
      this.stall = 0;
    } else this.stall += STEP;
    return this.stall > 4.5;
  }

  /** After a moving target, aiming ahead of it and sprinting for the last stretch. */
  private chase(w: World, c: Creature, i: Input, brave: boolean): number {
    const p = w.you, t = w.traits, d = w.dist(c, p);
    const lead = Math.min(0.8, d / Math.max(1, t.speed * 1.5));
    this.steer(w, i, c.x + c.vx * lead, c.y + c.vy * lead, c.z + c.vz * lead, { brave });
    const close = d < t.size * 5 + c.size;
    // Start the sprint only with breath to finish it.
    i.burst = close && p.stamina > (this.sprint ? 0.04 : 0.45);
    this.sprint = i.burst;
    return d;
  }
  private sprint = false;

  /** Water that carries this body, but is too shallow for what hunts in the river. */
  private shallows(w: World, within: number): { x: number; y: number; z: number } | null {
    const p = w.you, F = w.layout.field;
    if (w.stage.id !== 'delta' || w.traits.swim < 0.5 || p.onLand) return null;
    for (let r = 0; r < Math.min(within, 80); r += 4)
      for (let k = 0; k < 24; k++) {
        const x = wrap(p.x + Math.cos(k * 0.2618) * r, w.tile), z = wrap(p.z + Math.sin(k * 0.2618) * r, w.tile), f = F.height(x, z);
        if (f > SHALLOW + 0.4 && f < -w.clearance() - 0.15 && w.free(x, f + 0.5, z, w.body.radius)) return { x, y: f + w.clearance(), z };
      }
    return null;
  }

  /** Behind the nearest solid thing, seen from whatever is dangerous, or out of its reach. Then it keeps still. */
  private cover(w: World, o: { rock?: Rock }, i: Input): boolean {
    const p = w.you, t = w.traits, r = w.body.radius;
    if (!this.spot) {
      let rock = o.rock, near = 60;
      if (!rock)
        for (const q of w.layout.rocks) {
          if (q.r < t.size * 0.3) continue;
          const d = Math.hypot(wrap(q.x - p.x, w.tile), wrap(q.z - p.z, w.tile)) - q.r;
          if (d < near) [near, rock] = [d, q];
        }
      const c = this.threat(w) ?? w.creatures.filter((q) => q.sp.hunts?.includes('you')).sort((a, b) => w.dist(a, p) - w.dist(b, p))[0];
      const shoal = o.rock ? null : this.shallows(w, near + 30);
      if (shoal) this.spot = shoal;
      else if (rock) {
        const from = c ?? { x: rock.x * 2 - p.x, z: rock.z * 2 - p.z };
        const a = Math.atan2(wrap(rock.z - from.z, w.tile), wrap(rock.x - from.x, w.tile));
        const k = rock.r * 0.92 + r * 1.1;
        const x = rock.x + Math.cos(a) * k, z = rock.z + Math.sin(a) * k;
        this.spot = { x, z, y: Math.max(rock.y + rock.r * 0.2, w.layout.field.height(x, z) + w.clearance()) };
      } else {
        // Open ground: the lowest hollow within reach.
        let low = 1e9, x = p.x, z = p.z;
        for (let k = 0; k < 24; k++) {
          const a = k * 2.4, d = 2 + k * 0.5, h = w.layout.field.height(p.x + Math.cos(a) * d, p.z + Math.sin(a) * d) + d * 0.08;
          if (h < low) [low, x, z] = [h, p.x + Math.cos(a) * d, p.z + Math.sin(a) * d];
        }
        this.spot = { x, z, y: w.layout.field.height(x, z) + w.clearance() };
      }
    }
    const s = this.spot;
    const d = Math.hypot(wrap(s.x - p.x, w.tile), w.traits.swim < 0.3 ? 0 : s.y - p.y, wrap(s.z - p.z, w.tile));
    if (d > t.size * (micro(w) ? 0.8 : 0.5) && this.stall < 3) {
      this.steer(w, i, s.x, s.y, s.z, { slow: t.size, hurry: this.threat(w) !== null });
      this.stuck(d);
      this.t = 0;
      return false;
    }
    // Hidden. Stays until nothing has hunted it for a while.
    if (this.threat(w)) this.t = 0;
    return this.t > 14;
  }
}
const micro = (w: World): boolean => w.stage.micro;
