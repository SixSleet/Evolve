/** Where the fixed things are. Shared by collision, cover and the renderer, so they always agree. */
import type { Heightfield } from '../core/heightfield';
import { Rng } from '../core/rng';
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
}

const cache = new Map<StageId, Layout>();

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

export function layoutOf(id: StageId): Layout {
  const hit = cache.get(id);
  if (hit) return hit;
  const field = STAGES[id].field();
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
        const clear = Math.hypot(x, z) > size[1] * 0.6 + 9;
        if (clear && (!floor || (h >= floor[0] && h <= floor[1]))) break;
      }
      const s = size[0] + (size[1] - size[0]) * rng.next() ** 1.6;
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
        const apart = Math.min(120, ...plumes.map((p) => Math.hypot(wrap(x - p.x, field.size), wrap(z - p.z, field.size))));
        const s = (i === 0 ? 0 : apart) - field.height(x, z) * 1.5;
        if (s > score) [best, score] = [{ x, z, width: rng.range(5.5, 8.5), phase: i === 0 ? 0 : rng.range(0, 6.28), period: rng.range(70, 120) }, s];
      }
      plumes.push(best!);
    }
  }
  const out = { field, rocks, plumes };
  cache.set(id, out);
  return out;
}

/** Shortest difference on a ring of length `size`. */
export function wrap(d: number, size: number): number {
  return d - size * Math.round(d / size);
}
