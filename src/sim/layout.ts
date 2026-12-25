/** Where the fixed things are. Shared by collision, cover and the renderer, so they always agree. */
import { cos, hypot, pow, sin } from '../core/exact';
import { Heightfield } from '../core/heightfield';
import { Rng } from '../core/rng';
import { PLACES, type Site } from './sites';
import { STAGES, type StageId } from './stages';

export interface Rock {
  kind: string;
  x: number;
  y: number;
  z: number;
  /** Overall size and collision radius, world units. */
  size: number;
  r: number;
  spin: number;
  variant: number;
}

export interface Plume {
  x: number;
  z: number;
  width: number;
  phase: number;
  /** Seconds between flare-ups. */
  period: number;
}

export interface Layout {
  field: Heightfield;
  rocks: Rock[];
  plumes: Plume[];
  /** Landmarks, and where they are. */
  sites: Site[];
  /** Ground on which nothing stands or grows, so that whoever lives there can be seen. */
  clear?: readonly { x: number; z: number; r: number }[];
}
/** Whether something of this width would stand on ground that is kept clear. */
export const onClear = (l: Layout, x: number, z: number, wide = 0): boolean => !!l.clear?.some((c) => hypot(wrap(c.x - x, l.field.size), wrap(c.z - z, l.field.size)) < c.r + wide);

/** So many ways to lay out the landmarks of a stage. */
export const MAPS = 12;
const cache = new Map<string, Layout>();

type Kind = [kind: string, count: number, size: [number, number], sink: number, radius: number, floor?: [number, number]];
/** kind, count, size, how deep it sits (in sizes), collision radius (in sizes), allowed floor heights */
const KINDS: Partial<Record<StageId, Kind[]>> = {
  sand: [['grain', 30, [15, 34], 0.16, 0.44]],
  cambrian: [
    ['sponge', 26, [5, 14], 0.02, 0.12],
    ['rock', 14, [3, 8], 0.2, 0.36],
    ['tube', 30, [3, 7], 0.02, 0],
  ],
  reef: [
    ['rock', 26, [5, 15], 0.2, 0.38],
    ['dome', 26, [4, 13], 0.02, 0.42],
    ['stromatoporoid', 18, [6, 17], 0.03, 0.44],
    ['horn', 40, [1.8, 4], 0.02, 0.1],
    ['crinoid', 34, [5, 13], 0.01, 0],
    ['sponge', 14, [3, 7], 0.02, 0.12],
  ],
  delta: [
    ['boulder', 16, [2.5, 7], 0.25, 0.36, [-14, 3]],
    ['log', 12, [16, 30], 0.06, 0.05, [-9, 2.5]],
    ['trunk', 36, [30, 54], 0.02, 0.028, [2.6, 20]],
  ],
};

const fields = new Map<StageId, Heightfield>();
/** Measures the ground of a place in the background, before anyone gets there. */
export async function survey(id: StageId): Promise<void> {
  if (!fields.has(id)) fields.set(id, await Heightfield.measure(STAGES[id].ground()));
}

/** The ground is the same for everyone. Where the landmarks are depends on `map`. */
export function layoutOf(id: StageId, map = 0): Layout {
  const key = `${id}:${map}`, hit = cache.get(key);
  if (hit) return hit;
  const field = fields.get(id) ?? new Heightfield(STAGES[id].ground());
  fields.set(id, field);
  const rng = new Rng(1000 + STAGES[id].index * 17);
  const half = field.size / 2;
  const rocks: Rock[] = [];
  for (const [kind, count, size, sink, radius, floor] of KINDS[id] ?? []) {
    for (let i = 0; i < count; i++) {
      let x = 0, z = 0, h = 0;
      for (let k = 0; k < 40; k++) {
        x = rng.range(-half, half);
        z = rng.range(-half, half);
        h = field.height(x, z);
        const clear = hypot(x, z) > size[1] * 0.6 + 9;
        if (clear && (!floor || (h >= floor[0] && h <= floor[1]))) break;
      }
      const s = size[0] + (size[1] - size[0]) * pow(rng.next(), 1.6);
      rocks.push({ kind, x, y: h - sink * s, z, size: s, r: radius * s, spin: rng.range(0, Math.PI * 2), variant: rng.int(1000) });
    }
  }
  const plumes: Plume[] = [];
  if (id === 'vent') {
    // Hollows between the mounds, well apart. The first is where you begin.
    for (let i = 0; i < 6; i++) {
      let best: Plume | null = null, score = -1e9;
      for (let k = 0; k < 60; k++) {
        const x = i === 0 ? rng.range(-26, 26) : rng.range(-half, half), z = i === 0 ? rng.range(-26, 26) : rng.range(-half, half);
        const apart = Math.min(120, ...plumes.map((p) => hypot(wrap(x - p.x, field.size), wrap(z - p.z, field.size))));
        const s = (i === 0 ? 0 : apart) - field.height(x, z) * 1.5;
        if (s > score) [best, score] = [{ x, z, width: rng.range(5.5, 8.5), phase: i === 0 ? 0 : rng.range(0, 6.28), period: rng.range(70, 120) }, s];
      }
      plumes.push(best!);
    }
  }
  const out = furnish({ field, rocks, plumes, sites: [] }, id, map);
  cache.set(key, out);
  return out;
}

/** Puts the landmarks far from the beginning and from each other, and what stands there on the ground. */
function furnish(l: Layout, id: StageId, map: number): Layout {
  const { field } = l, half = field.size / 2, rng = new Rng(7000 + STAGES[id].index * 131 + map * 977);
  const apart = (a: { x: number; z: number }, x: number, z: number) => hypot(wrap(a.x - x, field.size), wrap(a.z - z, field.size));
  // Whoever is hard to place goes first.
  for (const place of [...PLACES[id]].sort((a, b) => Number(!!b.floor) - Number(!!a.floor))) {
    let best = { x: 0, z: 0 }, score = -1e9;
    for (let k = 0; k < 420; k++) {
      const x = rng.range(-half, half), z = rng.range(-half, half), y = field.height(x, z);
      const home = apart({ x: 0, z: 0 }, x, z);
      // One of them is close enough to be the first thing a line comes across.
      let s = l.sites.length ? Math.min(105, home * 1.25, ...l.sites.map((q) => apart(q, x, z))) : -Math.abs(home - 54) * 2;
      if (place.floor && (y < place.floor[0] || y > place.floor[1])) s -= 200;
      // Level ground, away from scalding water.
      for (let i = 0; i < 6; i++) s -= Math.abs(field.height(x + cos(i * 1.047) * place.r * 0.7, z + sin(i * 1.047) * place.r * 0.7) - y) * 0.7;
      for (const p of l.plumes) s -= Math.max(0, 24 + place.r - apart(p, x, z)) * 6;
      if (s > score) [score, best] = [s, { x, z }];
    }
    l.sites.push({ id: place.id, place, ...best, y: field.height(best.x, best.z), r: place.r });
  }
  // Room for what belongs there.
  l.rocks = l.rocks.filter((q) => q.r <= 0 || l.sites.every((s) => apart(s, q.x, q.z) > s.r * 0.95 + q.r));
  for (const s of l.sites) {
    const stood: Rock[] = [], along = rng.range(0, Math.PI * 2);
    for (const [kind, count, size, sink, radius, from, to] of s.place.parts)
      for (let i = 0; i < count; i++) {
        const big = size[0] + (size[1] - size[0]) * pow(rng.next(), 1.4);
        if (kind === 'print') {
          // One animal, one step after another.
          const step = (i - (count - 1) / 2) * size[1] * 1.04, a = along + step * 0.011, x = s.x + cos(a) * step, z = s.z + sin(a) * step;
          stood.push({ kind, x, y: field.height(x, z), z, size: big, r: 0, spin: -a - step * 0.011, variant: i });
          continue;
        }
        let x = s.x, z = s.z, room = -1e9;
        // Of a few spots, the one with the most room.
        for (let k = 0; k < (to > 0 ? 14 : 1); k++) {
          const a = rng.range(0, Math.PI * 2), d = s.r * (from + (to - from) * Math.sqrt(rng.next())), px = s.x + cos(a) * d, pz = s.z + sin(a) * d;
          const gap = Math.min(4, ...stood.map((q) => hypot(q.x - px, q.z - pz) - (Math.max(q.r, q.size * 0.2) + Math.max(radius, 0.2) * big)));
          if (gap > room) [room, x, z] = [gap, px, pz];
        }
        stood.push({ kind, x, y: field.height(x, z) - sink * big, z, size: big, r: radius * big, spin: kind === 'orthocone' ? along + rng.gauss() * 0.16 + (rng.next() < 0.12 ? Math.PI : 0) : rng.range(0, Math.PI * 2), variant: rng.int(1000) });
      }
    l.rocks.push(...stood.map((q) => ({ ...q, x: wrap(q.x, field.size), z: wrap(q.z, field.size) })));
  }
  return l;
}

/** Shortest difference on a ring of length `size`. */
export function wrap(d: number, size: number): number {
  return d - size * Math.round(d / size);
}
