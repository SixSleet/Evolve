import { newRun, type Run } from '../../src/sim/run';
import { Realm, type News, type Options, type Unit } from '../../src/sim/realm/realm';
import type { LineageId } from '../../src/sim/trees';

export const STEP = 1 / 30;
type Setup = Partial<Omit<Options, 'run'>> & { run?: Partial<Run>; quiet?: boolean };
/** A habitat. `quiet`: no rivals, no events and no hunters. */
export function make(lineage: LineageId = 'luca', { run, seed = 5, quiet, ...rest }: Setup = {}): Realm {
  const r = new Realm({ run: { ...newRun(seed * 7919), lineage, ...run }, seed, ...(quiet && { rivals: 0 }), ...rest });
  if (quiet) r.turns.next = r.hunters.next = Infinity;
  return r;
}
/** Lets time pass. Returns everything that was told meanwhile. */
export function live(r: Realm, secs: number, each?: () => void): News[] {
  const all: News[] = [];
  for (let k = 0; k < Math.round(secs / STEP) && !r.over; k++) {
    each?.();
    r.step(STEP);
    all.push(...r.news.splice(0));
  }
  return all;
}
/** From now on so many of a species live in a place, in the best of health. The others there are gone. */
export function put(r: Realm, place: number, c: number, n: number, alone = true): Unit[] {
  const p = r.places[place]!, born = Array.from({ length: n }, (_, i): Unit => ({
    id: 1e6 + r.units.length + i, c, x: p.x + Math.cos(i * 2.4) * Math.sqrt((i + 0.5) / n) * p.r * 0.7, z: p.z + Math.sin(i * 2.4) * Math.sqrt((i + 0.5) / n) * p.r * 0.7, vx: 0, vz: 0, h: 0, lift: 0.5, seed: (i * 0.618) % 1,
    hp: 1, at: place, go: false, band: -1, tx: p.x, tz: p.z, wait: 0, foe: null, born: r.time - 9, hit: -9, ill: 0, shut: 0, dead: false,
  }));
  const rest = r.units.filter((u) => u.at !== place || (!alone && u.c !== c));
  r.units.splice(0, Infinity, ...rest, ...born);
  if (alone) r.owner[place] = c;
  return born;
}
export const home = (r: Realm, c = 0): number => r.owner.indexOf(c);
export const count = (r: Realm, c: number, place: number): number => r.units.filter((u) => u.c === c && u.at === place && !u.go && !u.dead).length;
/** The nearest place to another one that fits. */
export const next = (r: Realm, to: number, ok: (i: number) => boolean = () => true): number =>
  r.places.filter((p) => p.i !== to && ok(p.i)).sort((a, b) => r.apart(a, r.places[to]!) - r.apart(b, r.places[to]!))[0]!.i;
