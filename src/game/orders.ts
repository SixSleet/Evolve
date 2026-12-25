/** What the player has picked and where they want it to go. Knows nothing of screens: it gets points on the map. */
import { wrap } from '../sim/layout';
import type { Act } from '../sim/realm/acts';
import type { Power } from '../sim/realm/powers';
import type { Realm, Unit } from '../sim/realm/realm';
import { whose } from '../sim/realm/split';

/** What lies under the pointer: a place, one of your groups in the open, or bare ground. */
export interface Spotted {
  place: number;
  band: number;
  ground: { x: number; z: number } | null;
}
export const NOTHING: Spotted = { place: -1, band: -1, ground: null };
export type Share = 0.25 | 0.5 | 1;

/** A group in the open: on its way, or camped. */
export interface Band {
  id: number;
  c: number;
  n: number;
  /** Somewhere in the middle of it. */
  x: number;
  z: number;
  to: number;
  tx: number;
  tz: number;
}
/** Those of a species who are between places, group by group. */
export function bandsOf(r: Realm, only: (c: number) => boolean): Band[] {
  const all = new Map<number, { first: Unit; list: Unit[] }>();
  for (const u of r.units) if (!u.dead && u.band >= 0 && (u.go || u.at < 0) && only(u.c)) {
    const b = all.get(u.band);
    if (b) b.list.push(u);
    else all.set(u.band, { first: u, list: [u] });
  }
  return [...all].map(([id, { first, list }]) => {
    // Around the one in front: the map has no edge to measure from.
    let x = 0, z = 0;
    for (const u of list) [x, z] = [x + near(u.x - first.x, r.size) + u.vx * r.ahead, z + near(u.z - first.z, r.size) + u.vz * r.ahead];
    return { id, c: first.c, n: list.length, x: first.x + x / list.length, z: first.z + z / list.length, to: first.at, tx: first.tx, tz: first.tz };
  });
}
const near = (d: number, size: number) => d - size * Math.round(d / size);

/** So many of each species. */
export type Troop = ReadonlyMap<number, number>;
/** How a fight would most likely go: over 1 in favour of those who come. Two against one is four times as good, not twice. */
export function odds(r: Realm, who: Troop, place: number): number {
  const p = r.places[place]!, mine = r.clades.reduce((s, k) => s + (r.mine(k.i) ? r.might(k.i, (who.get(k.i) ?? 0) + r.n[k.i]![place]!) : 0), 0);
  let against = 0;
  r.clades.forEach((k, i) => {
    const m = r.n[i]![place]!;
    if (r.mine(k.i) || !m) return;
    const home = r.owner[place] === i ? 1.15 * (p.perk === 'cover' ? 1.4 : 1) : 1, bold = k.side === 'rival' ? r.level.vigour ** 0.5 : 1;
    against += m * Math.sqrt(k.stats.attack * bold * k.stats.defence * home);
  });
  return against ? (mine / against) ** 2 : Infinity;
}

export class Orders {
  readonly places = new Set<number>();
  readonly bands = new Set<number>();
  share: Share = 0.5;
  over: Spotted = NOTHING;
  /** Drawn from what was under the pointer when the button went down. */
  drag: { places: number[]; bands: number[] } | null = null;
  /** A frame drawn on the ground, in pixels. */
  box: { x0: number; y0: number; x1: number; y1: number } | null = null;
  /** Waits for a place to be used on. */
  aiming: Power | null = null;
  private from: Spotted = NOTHING;
  private start: [number, number] = [0, 0];

  constructor(public realm: Realm, private readonly hands: {
    /** Asks for it. False: that is not possible. */
    ask(a: Act): boolean;
    /** So many left for there. */
    sent(n: number, to: Spotted, share: number): void;
    /** With the place that was touched last, or -1. */
    picked(place: number): void;
    /** A power was used on a place, or could not be. */
    used(p: Power, place: number): void;
    /** What a frame on the screen holds. */
    within(x0: number, y0: number, x1: number, y1: number): { places: number[]; bands: number[] };
  }) {}

  /** On to another map: nothing is picked there. */
  reset(r: Realm): void {
    this.realm = r;
    this.clear();
    this.over = NOTHING;
  }
  clear(): void {
    this.places.clear();
    this.bands.clear();
    this.drag = this.box = this.aiming = null;
  }
  get any(): boolean {
    return this.places.size + this.bands.size > 0;
  }
  /** Some of yours live there, whichever species. */
  mine(place: number): boolean {
    return place >= 0 && this.realm.our[place]! > 0;
  }
  /** Those who left or died are no longer picked. */
  tidy(): void {
    for (const p of this.places) if (!this.mine(p)) this.places.delete(p);
    if (!this.bands.size) return;
    const there = new Set(this.realm.units.filter((u) => this.realm.mine(u.c) && (u.go || u.at < 0)).map((u) => u.band));
    for (const b of this.bands) if (!there.has(b)) this.bands.delete(b);
  }
  shareOf(m: { shift: boolean; ctrl: boolean }): Share {
    return m.shift ? 1 : m.ctrl ? 0.25 : this.share;
  }
  /** How many of each species would go right now. */
  going(from: { places: readonly number[]; bands: readonly number[] }, share: number, to = -1): Map<number, number> {
    const { realm: r } = this, all = new Map<number, number>(), add = (c: number, n: number) => all.set(c, (all.get(c) ?? 0) + n);
    for (const { i } of r.line) for (const p of from.places) if (p !== to && r.n[i]![p]) add(i, Math.max(1, Math.round(r.n[i]![p]! * share)));
    if (from.bands.length) for (const u of r.units) if (r.mine(u.c) && !u.dead && from.bands.includes(u.band) && (u.go || u.at < 0)) add(u.c, 1);
    return all;
  }

  press(at: Spotted, x: number, y: number): void {
    this.from = at;
    this.start = [x, y];
  }
  draw(at: Spotted, x: number, y: number): void {
    this.over = at;
    const { from } = this, own = this.mine(from.place);
    if (this.aiming) return;
    if (own || from.band >= 0) {
      // Another species of yours lives there: it is the one to look at now.
      if (!this.drag && own && whose(this.realm, from.place) !== this.realm.you) this.hands.picked(from.place);
      // From one that is picked, everything that is picked goes along.
      const all = own ? this.places.has(from.place) : this.bands.has(from.band);
      this.drag ??= all ? { places: [...this.places], bands: [...this.bands] } : own ? { places: [from.place], bands: [] } : { places: [], bands: [from.band] };
    } else this.box = { x0: Math.min(this.start[0], x), y0: Math.min(this.start[1], y), x1: Math.max(this.start[0], x), y1: Math.max(this.start[1], y) };
  }
  release(at: Spotted, m: { shift: boolean; ctrl: boolean }, drawn: boolean): void {
    const { drag, box, from } = this;
    this.drag = this.box = null;
    this.over = at;
    if (this.aiming) {
      const p = this.aiming;
      this.aiming = null;
      return at.place >= 0 ? this.hands.used(p, at.place) : undefined;
    }
    if (drag) return void (at.place === from.place && at.place >= 0 ? undefined : this.go(drag, at, this.shareOf(m)));
    if (box) {
      const got = this.hands.within(box.x0, box.y0, box.x1, box.y1);
      if (!m.shift) this.clear();
      for (const p of got.places) this.places.add(p);
      for (const b of got.bands) this.bands.add(b);
      return this.hands.picked(-1);
    }
    if (drawn) return;
    this.click(at, m);
  }
  private click(at: Spotted, m: { shift: boolean; ctrl: boolean }): void {
    const own = this.mine(at.place);
    if (own || at.band >= 0) {
      const set = own ? this.places : this.bands, id = own ? at.place : at.band, had = set.has(id);
      if (!m.shift) this.clear();
      if (had) set.delete(id);
      else set.add(id);
      this.hands.picked(own ? at.place : -1);
    } else if (at.place >= 0 && this.any) this.order(at, m);
    else if (this.any) {
      this.clear();
      this.hands.picked(-1);
    }
  }
  /** What is picked goes there. */
  order(at: Spotted, m: { shift: boolean; ctrl: boolean }): void {
    if (this.aiming) return void (this.aiming = null);
    if (this.any) this.go({ places: [...this.places], bands: [...this.bands] }, at, this.shareOf(m));
  }
  private go(from: { places: number[]; bands: number[] }, at: Spotted, share: Share): void {
    const { realm: r } = this, { ground } = at;
    // Whoever is sent into the dark settles if there is a place.
    const dark = at.place < 0 && ground ? r.places.find((p) => r.apart(p, ground) < p.r) : undefined, to = dark ? dark.i : at.place >= 0 ? at.place : ground;
    if (to === null) return;
    const n = [...this.going(from, share, dark ? dark.i : at.place).values()].reduce((a, b) => a + b, 0), spot = typeof to === 'number' ? to : { x: wrap(to.x, r.size), z: wrap(to.z, r.size) };
    if (n && this.hands.ask({ do: 'go', ...from, to: spot, share })) this.hands.sent(n, at, share);
  }
  /** The next of your places, the largest first. */
  next(step = 1): number {
    const list = this.realm.places.filter((p) => this.mine(p.i)).sort((a, b) => this.realm.our[b.i]! - this.realm.our[a.i]!).map((p) => p.i);
    if (!list.length) return -1;
    const at = this.places.size === 1 ? list.indexOf([...this.places][0]!) : -1, to = list[(at + step + list.length) % list.length]!;
    this.clear();
    this.places.add(to);
    this.hands.picked(to);
    return to;
  }
  everyone(): void {
    this.clear();
    for (const p of this.realm.places) if (this.mine(p.i)) this.places.add(p.i);
    for (const b of bandsOf(this.realm, (c) => this.realm.mine(c))) this.bands.add(b.id);
    this.hands.picked(-1);
  }
  cancel(): void {
    this.drag = this.box = null;
  }
}
