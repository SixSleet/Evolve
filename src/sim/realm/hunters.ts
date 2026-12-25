/** Large hunters. They go where most animals are, take one after another, and move on. Enough of you together can bring one down. */
import { atan2, cos, hypot, sin } from '../../core/exact';
import { told } from '../../lang';
import { wrap } from '../layout';
import type { StageId } from '../stages';
import type { Realm, Unit } from './realm';

export interface HunterKind {
  id: string;
  /** As it is called inside a sentence. */
  name: string;
  /** How long its body is, world units. */
  size: number;
  speed: number;
  /** How many of an ordinary body's lives it has. */
  health: number;
  /** Seconds between two bites, and how long it stays in one place. */
  bite: number;
  stay: number;
}

/** Who comes, the smaller ones first. */
const ALL: Record<StageId, HunterKind[]> = {
  vent: [],
  mat: [],
  sand: [
    { id: 'ciliate', name: 'a ciliate', size: 4, speed: 9, health: 9, bite: 1.5, stay: 12 },
    { id: 'amoeba', name: 'a giant amoeba', size: 7.5, speed: 5.5, health: 15, bite: 1.9, stay: 18 },
  ],
  seafloor: [{ id: 'hunterWorm', name: 'a hunting worm', size: 8.5, speed: 7, health: 10, bite: 1.8, stay: 14 }],
  cambrian: [
    { id: 'opabinia', name: 'an Opabinia', size: 7, speed: 9, health: 8, bite: 1.7, stay: 11 },
    { id: 'anomalocaris', name: 'an Anomalocaris', size: 34, speed: 11, health: 24, bite: 1.25, stay: 14 },
  ],
  reef: [
    { id: 'cladoselache', name: 'a Cladoselache', size: 13, speed: 14, health: 12, bite: 1.6, stay: 10 },
    { id: 'dunkleosteus', name: 'a Dunkleosteus', size: 34, speed: 11, health: 30, bite: 1.2, stay: 14 },
  ],
  delta: [
    { id: 'landScorpion', name: 'an early scorpion', size: 7, speed: 8, health: 10, bite: 1.7, stay: 12 },
    { id: 'hyneria', name: 'a Hyneria', size: 16, speed: 12, health: 22, bite: 1.3, stay: 14 },
  ],
};
export const HUNTERS = Object.fromEntries(Object.entries(ALL).map(([id, list]) => [id, list.map((k) => told(k, 'name'))])) as Record<StageId, HunterKind[]>;

export interface Hunter {
  id: number;
  kind: HunterKind;
  x: number;
  z: number;
  vx: number;
  vz: number;
  h: number;
  /** Share of its health. */
  hp: number;
  /** Where it is or where it goes. */
  at: number;
  state: 'come' | 'hunt' | 'leave' | 'dead';
  timer: number;
  bite: number;
  prey: Unit | null;
  hit: number;
  /** Harm done to it by each species. */
  blame: number[];
  /** When it died or last bit, for the picture. */
  since: number;
}

/** So many together turn against it by themselves. */
export const BRAVE = 7;

export class Hunters {
  readonly list: Hunter[] = [];
  next = Infinity;
  private id = 1;
  private readonly kinds: readonly HunterKind[];

  constructor(private readonly r: Realm) {
    this.kinds = HUNTERS[r.stage.id];
    this.wait();
  }
  /** None for a while. */
  wait(): void {
    this.next = this.kinds.length ? this.r.time + this.r.rng.range(34, 46) : Infinity;
  }

  /** The same to the last digit, for another computer. JSON has no word for never, which it turns into null. */
  copy() {
    return { next: this.next as number | null, id: this.id, list: this.list.map((h) => ({ ...h, kind: h.kind.id, prey: h.prey && !h.prey.dead ? h.prey.id : 0 })) };
  }
  become(d: ReturnType<Hunters['copy']>, who: ReadonlyMap<number, Unit>): void {
    [this.next, this.id] = [d.next ?? Infinity, d.id];
    this.list.splice(0, Infinity, ...d.list.map((h) => ({ ...h, blame: h.blame.map((v) => v ?? 0), kind: this.kinds.find((k) => k.id === h.kind)!, prey: who.get(h.prey) ?? null })));
  }

  step(dt: number): void {
    const { r } = this;
    if (r.time >= this.next && this.list.length < 2) {
      this.come();
      this.next = r.time + r.rng.range(40, 60);
    }
    for (const h of this.list) this.live(h, dt);
    for (let i = this.list.length - 1; i >= 0; i--) {
      const h = this.list[i]!;
      if ((h.state === 'dead' && r.time - h.since > 9) || (h.state === 'leave' && h.timer <= 0)) this.list.splice(i, 1);
    }
  }
  /** The place with most to eat, seen from here. */
  private feast(x: number, z: number, not = -1): number {
    const { r } = this;
    let best = 0, top = -1;
    for (const p of r.places) {
      if (p.i === not) continue;
      const n = r.clades.reduce((s, c) => s + r.n[c.i]![p.i]! * (c.side === 'wild' ? 0.5 : 1), 0);
      const s = (n + 2) / (1 + r.apart(p, { x, z }) / 70) * r.rng.range(0.6, 1.4);
      if (s > top) [top, best] = [s, p.i];
    }
    return best;
  }
  come(id?: string): Hunter {
    const { r } = this, kind = this.kinds.find((k) => k.id === id) ?? (r.time < 80 ? this.kinds[0]! : r.rng.pick(this.kinds));
    const a = r.rng.range(0, 6.28), from = r.places[r.rng.int(r.places.length)]!, x = wrap(from.x + cos(a) * 60, r.size), z = wrap(from.z + sin(a) * 60, r.size);
    const h: Hunter = { id: this.id++, kind, x, z, vx: 0, vz: 0, h: a + Math.PI, hp: 1, at: this.feast(x, z), state: 'come', timer: 60, bite: 1, prey: null, hit: -9, blame: [0], since: r.time };
    this.list.push(h);
    r.news.push({ t: 'hunter', hunter: h, what: 'comes' });
    return h;
  }
  private live(h: Hunter, dt: number): void {
    const { r } = this;
    if (h.state === 'dead') return;
    h.timer -= dt;
    const p = r.places[h.at]!, reach = 2 + h.kind.size * 0.3;
    let tx = p.x, tz = p.z, pace = h.kind.speed;
    if (h.state === 'come') {
      if (r.apart(h, p) < p.r + reach * 0.5) [h.state, h.timer, h.bite] = ['hunt', h.kind.stay, 0.8];
    } else if (h.state === 'hunt') {
      if (!h.prey || h.prey.dead || h.prey.go || h.prey.at !== h.at) h.prey = this.near(h);
      if (h.prey) {
        [tx, tz] = [h.prey.x, h.prey.z];
        if ((h.bite -= dt) <= 0 && r.apart(h, h.prey) < reach + 1.5) {
          h.bite = h.kind.bite;
          h.since = r.time;
          if (h.prey.shut < r.time) {
            const tough = r.clades[h.prey.c]!.stats.defence;
            h.prey.hp -= 1.35 / Math.sqrt(tough);
            h.prey.hit = r.time;
          }
          h.prey = null;
        }
      } else h.timer = Math.min(h.timer, 1.5);
      pace *= 0.75;
      if (h.timer <= 0) {
        h.at = this.feast(h.x, h.z, h.at);
        // Full after two rounds.
        if (h.blame.length && r.rng.chance(0.35)) [h.state, h.timer] = ['leave', 9];
        else [h.state, h.timer] = ['come', 60];
      }
      this.beset(h, dt);
    } else [tx, tz] = [h.x + cos(h.h) * 40, h.z + sin(h.h) * 40];
    const dx = wrap(tx - h.x, r.size), dz = wrap(tz - h.z, r.size), d = hypot(dx, dz) || 1, ease = Math.min(1, dt * 1.6), go = d < reach * 0.4 ? 0 : pace;
    h.vx += ((dx / d) * go - h.vx) * ease;
    h.vz += ((dz / d) * go - h.vz) * ease;
    h.x = wrap(h.x + h.vx * dt, r.size);
    h.z = wrap(h.z + h.vz * dt, r.size);
    if (hypot(h.vx, h.vz) > 0.3) h.h += wrap(atan2(h.vz, h.vx) - h.h, Math.PI * 2) * Math.min(1, dt * 2.4);
  }
  private near(h: Hunter): Unit | null {
    const { r } = this;
    let best: Unit | null = null, top = 1e9;
    for (const u of r.units) {
      if (u.at !== h.at || u.go || u.dead || u.shut > r.time) continue;
      const d = r.apart(u, h) * (0.7 + 0.6 * r.rng.next()) + (1 - u.hp) * -4;
      if (d < top) [top, best] = [d, u];
    }
    return best;
  }
  /** Those who live there fight back once there are enough of them. */
  private beset(h: Hunter, dt: number): void {
    const { r } = this;
    for (const c of r.clades) {
      const n = r.n[c.i]![h.at]!;
      if (!n || (r.seats[c.seat]?.our[h.at] ?? n) < BRAVE || c.side === 'wild') continue;
      const harm = (Math.min(n, 26) * 0.052 * c.stats.attack * dt) / h.kind.health;
      h.hp -= harm;
      h.blame[c.i] = (h.blame[c.i] ?? 0) + harm;
      h.hit = r.time;
    }
    if (h.hp > 0) return;
    h.state = 'dead';
    h.since = r.time;
    const by = r.clades.reduce((a, c) => ((h.blame[c.i] ?? 0) > (h.blame[a] ?? 0) ? c.i : a), 0);
    r.news.push({ t: 'hunter', hunter: h, what: 'felled', by });
    r.earn(r.clades[by]!, 3, 'hunter', h.at);
    // There is a lot to eat now.
    r.feast(h.at, 1.8, 28);
  }
}
