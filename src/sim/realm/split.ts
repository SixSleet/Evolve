/**
 * Splitting off: those who live in one place become a species of their own, set apart by one gene. Real species begin
 * the same way, with a few who are cut off from the rest and change in another direction.
 */
import { say } from '../../lang';
import { classOf, CLASSES } from '../classes';
import { blockedBy, isClosed, pathTo } from '../genome';
import { treeOf } from '../heritage';
import type { Transition } from '../lineages';
import { mutation, openRoads, type Run } from '../run';
import { isLetter, joined, keyOf, route } from '../web/rules';
import { named } from '../branches';
import { bodyOf, type Clade } from './clade';
import type { Realm } from './realm';
import { fit } from './stats';

/** So many have to live there, and you never lead more species than this at once. */
export const SPLITTERS = 8, SPECIES = 3;

export interface Sprout {
  /** Its spot in the web. */
  key: string;
  /** The gene that sets them apart. */
  id: string;
  steps: string[];
  /** Genes that they give up for it, because the two do not go together. */
  drops: string[];
  /** The great step it leads to, if it does. */
  to: Transition | null;
  /** The line as it would be after that. */
  run: Run;
}

/** The species of a player that a place belongs to when they pick it: whoever is there in the largest number. */
export function whose(r: Realm, place: number, seat = r.me): Clade | null {
  let best: Clade | null = null;
  for (const c of r.lineOf(seat)) if (r.n[c.i]![place]! > (best ? r.n[best.i]![place]! : 0)) best = c;
  return best;
}
/** Why nobody can split off there right now. Null: they can. */
export function whyNot(r: Realm, place: number, seat = r.me): string | null {
  const c = whose(r, place, seat);
  if (!c) return say('None of you live there.');
  if (r.lineOf(seat).length >= SPECIES) return say('You lead {n} species already. That is as many as you can keep an eye on.', { n: SPECIES });
  if (r.n[c.i]![place]! < SPLITTERS) return say('It takes {n} of you in one place to begin a new species.', { n: SPLITTERS });
  if (!r.places.some((p) => p.i !== place && r.n[c.i]![p.i]! >= 4)) return say('Settle in a second place first. Otherwise nobody would be left of the old species.');
  return null;
}

/** The line without whatever rules a gene out. Null if that is something it was born with. */
export function without(run: Run, id: string): { run: Run; drops: string[] } | null {
  const tree = treeOf(run), node = (g: string) => tree.nodes.find((n) => n.id === g)!, want = pathTo(tree, [id]), road = node(id).branch, mine = classOf(run.lineage, run.genome)?.road;
  if (want.some((g) => node(g).barred)) return null;
  const drops = new Set(run.genome.filter((g) => (mine && road !== mine && CLASSES[run.lineage]!.some((c) => c.road === road) && node(g).branch === mine) || want.some((w) => node(w).excludes?.includes(g) || node(g).excludes?.includes(w))));
  for (let go = true; go;) {
    go = false;
    for (const g of run.genome) if (!drops.has(g) && node(g).needs?.some((n) => drops.has(n))) go = !!drops.add(g);
  }
  if (run.genome.slice(0, run.born).some((g) => drops.has(g))) return null;
  const genome = run.genome.filter((g) => !drops.has(g)), base = { ...run, genome };
  if (want.some((g) => !genome.includes(g) && isClosed(tree, genome, node(g)))) return null;
  return { run: { ...base, letters: joined(base) }, drops: [...drops] };
}
/** What a species would be with one gene of its own. */
export function sprout(run: Run, id: string): Sprout | null {
  if (run.genome.includes(id)) return null;
  const from = without(run, id), steps = from && route(from.run, id);
  if (!steps?.length) return null;
  const next: Run = { ...from!.run, genome: [...from!.run.genome, ...steps.filter((s) => !isLetter(s))], letters: [...from!.run.letters, ...steps.filter(isLetter)] };
  if (!openRoads(next).length) return null;
  const road = CLASSES[run.lineage]!.find((c) => c.sign === id)?.road;
  return { key: keyOf(run.lineage, id), id, steps, drops: from!.drops, to: openRoads(next).find((t) => t.id === road) ?? null, run: next };
}

/** What could set those in one place apart: ways that your line itself did not take, and genes that suit the place. */
export function sprouts(r: Realm, place: number, most = 3, seat = r.me): Sprout[] {
  const c = whose(r, place, seat), { known } = r.seats[seat]!;
  if (!c) return [];
  const { run } = c, mine = classOf(run.lineage, run.genome)?.road, had = new Set(r.lineOf(seat).map((o) => classOf(o.lineage, o.run.genome)?.road));
  const signs = CLASSES[run.lineage]!.filter((k) => k.road !== mine).sort((a, b) => Number(had.has(a.road)) - Number(had.has(b.road))).flatMap((k) => sprout(run, k.sign) ?? []);
  // Of the others, those that open up most ground, here and around.
  const now = r.places.map((p) => Math.max(0, r.fits[c.i]![p.i]!));
  const rest = treeOf(run).nodes.filter((m) => m.branch === 'every' && !run.genome.includes(m.id)).flatMap((m) => sprout(run, m.id) ?? []).map((s) => {
    const body = bodyOf(s.run), gain = r.places.reduce((sum, p) => sum + (known[p.i] ? Math.max(0, fit(r.asks(p), body)) - now[p.i]! : 0) * (p.i === place ? 3 : 1), 0);
    const fork = blockedBy(treeOf(run), run.genome, mutation(run.lineage, s.id)) ? 0.6 : 0;
    return { s, at: (gain + fork + 0.6) / (2 + s.steps.length) };
  }).sort((a, b) => b.at - a.at).map((x) => x.s);
  const out = signs.slice(0, most - 1);
  for (const s of rest) if (out.length < most) out.push(s);
  return out.sort((a, b) => a.steps.length - b.steps.length);
}
/** What a species is called on the map: by its class, or by the gene that set it apart. No two of yours share a name. */
export function called(run: Pick<Run, 'lineage' | 'tree'>, id: string): string {
  const key = `=${run.lineage}.${id}`, name = named(key), n = run.tree.filter((t) => t.own && named(t.name).replace(/ \d+$/, '') === name).length;
  return n ? `${key} ${n + 1}` : key;
}
