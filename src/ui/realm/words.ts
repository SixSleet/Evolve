/** What the map says about genes and places. */
import { say } from '../../lang';
import { changes, compare, type Clade } from '../../sim/realm/clade';
import type { Run } from '../../sim/run';
import { powerOf, powersOf } from '../../sim/realm/powers';
import type { Realm } from '../../sim/realm/realm';
import { fit, has, NEED, STAT, type Need } from '../../sim/realm/stats';

export interface Effect {
  text: string;
  good: boolean;
}
export interface Worth {
  /** What changes, the most important first. */
  list: Effect[];
  /** A power that comes with it. */
  power: string | null;
  /** Places you know that would feed at least twice as many of you. */
  opens: number[];
  /** What it is good for, where nothing on this map asks for it yet. */
  later: string | null;
}
const NEEDS = Object.keys(NEED) as Need[];

/** What a gene, with everything on the way to it, would mean for a species on this map. `as`: the line with it, if that has given something up for it. */
export function worthOf(r: Realm, c: Clade, id: string, as?: Run): Worth {
  const { stats, traits } = as ? compare(c, as) : changes(c, id), list: (Effect & { w: number })[] = [];
  let later: string | null = null;
  for (const { key, by } of stats) list.push({ text: `${STAT[key]} ${by < 0 ? '−' : '+'}${Math.round(Math.abs(by) * 100)}%`, good: by > 0, w: Math.abs(by) });
  // Only what some place here asks for matters.
  for (const k of NEEDS) {
    const by = has(traits, k) - has(c.traits, k);
    if (Math.abs(by) < (k === 'heat' ? 1 : 0.03)) continue;
    if (!r.places.some((p) => p.asks[k] !== undefined)) {
      if (by > 0) later ??= NEED[k].name;
      continue;
    }
    list.push({ text: k === 'heat' ? say('Lives in up to {heat}', { heat: NEED[k].show(has(traits, k)) }) : `${NEED[k].name} ${NEED[k].show(has(traits, k))}`, good: by > 0, w: 0.4 + Math.abs(by) / NEED[k].slack });
  }
  const had = powersOf(c.lineage, c.run.genome), gives = powerOf(c.lineage, id), power = gives && !had.some((q) => q.kind === gives.kind) ? gives.label : null;
  const opens = r.places.filter((p) => r.known[p.i] && fit(r.asks(p), traits) >= Math.max(0.4, 2 * Math.max(0, r.fits[c.i]![p.i]!))).map((p) => p.i);
  // The good it does and what it costs, both.
  const good = list.filter((e) => e.good).sort((a, b) => b.w - a.w).slice(0, 3), bad = list.filter((e) => !e.good).sort((a, b) => b.w - a.w).slice(0, good.length > 2 ? 1 : 2);
  return { list: [...good, ...bad].map(({ text, good }) => ({ text, good })), power, opens, later: good.length || power || opens.length ? null : later };
}
