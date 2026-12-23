/** What is still out there: landmarks nobody of the line has seen, genes to pick up, and blank parts of the chart. */
import { CHART } from './chart';
import { wrap } from './layout';
import type { Site } from './sites';
import type { Find, World } from './world';

export type Stop = { site: Site; d: number; hard: boolean } | { find: Find; d: number; hard: boolean };

const flat = (w: World, o: { x: number; z: number }): number => Math.hypot(wrap(o.x - w.you.x, w.tile), wrap(o.z - w.you.z, w.tile));

/** Not yet for this body: dry land for a fish, deep water for something that breathes air. */
function hard(w: World, y: number): boolean {
  if (w.stage.id !== 'delta') return false;
  return y > 0.5 ? w.traits.support < 0.45 || w.traits.lungs < 0.4 : y < -4 && w.traits.gills < 0.3;
}

/** Landmarks still to be found, the nearest first and the ones out of reach last. */
export function hidden(w: World): { site: Site; d: number; hard: boolean }[] {
  return w.layout.sites.filter((s) => !w.found.has(s.id)).map((site) => ({ site, d: flat(w, site), hard: hard(w, site.y) }))
    .sort((a, b) => Number(a.hard) - Number(b.hard) || a.d - b.d);
}
/** Where to look next: whatever is nearest. */
export function nextStop(w: World): Stop | null {
  const finds = w.finds.filter((find) => find.going === undefined).map((find) => ({ find, d: flat(w, find), hard: hard(w, find.y) }));
  return [...hidden(w), ...finds].sort((a, b) => Number(a.hard) - Number(b.hard) || a.d - b.d)[0] ?? null;
}
/** The nearest ground that is still blank on the chart, and that this body can go to. */
export function blankSpot(w: World): { x: number; z: number } | null {
  const s = w.tile / CHART;
  let best: { x: number; z: number } | null = null, near = 1e9;
  for (let j = 0; j < CHART; j++)
    for (let i = 0; i < CHART; i++) {
      if (w.chart[j * CHART + i]) continue;
      const q = { x: wrap((i + 0.5) * s, w.tile), z: wrap((j + 0.5) * s, w.tile) }, d = flat(w, q);
      if (d < near && !hard(w, w.layout.field.height(q.x, q.z))) [near, best] = [d, q];
    }
  return best;
}
