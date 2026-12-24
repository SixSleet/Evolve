/**
 * What the family could aim for next: a few mutations worth wanting, to choose from while you play. As long as the
 * class is open they lie on different roads, so that choosing one is a decision. Nothing here is ever chosen for you.
 */
import { Rng } from '../core/rng';
import { classOf } from './classes';
import { isClosed, pathTo } from './genome';
import { familyOf, treeOf } from './heritage';
import type { Transition } from './lineages';
import { openRoads, roadsClosedBy, type Run } from './run';
import { keyOf, route } from './web/rules';

export interface Offer {
  /** Its spot in the web, which becomes the goal. */
  key: string;
  id: string;
  /** How many mutations it takes. */
  steps: number;
  /** The great step it brings closer, if it does. */
  to: Transition | null;
  /** Great steps that are out of reach once you have it. */
  closes: Transition[];
}

/** What lies further away than this is only offered if it is on the way to a great step. */
const FAR = 7;

/** `turn` counts how often the player has asked for others. */
export function offers(run: Run, turn = 0, most = 3): Offer[] {
  const tree = treeOf(run), open = openRoads(run), mine = classOf(run.lineage, run.genome)?.road, held = run.genome.length + run.letters.length;
  const rng = new Rng(run.seed * 977 + run.path.length * 7919 + held * 104729 + turn * 31337 + 5);
  const all = new Map<string, Offer>();
  for (const m of tree.nodes) {
    if (run.genome.includes(m.id) || isClosed(tree, run.genome, m)) continue;
    const steps = route(run, m.id)?.length ?? 0, closes = roadsClosedBy(run, m.id);
    // Never one that would leave no way on.
    if (steps && closes.length < open.length) all.set(m.id, { key: keyOf(run.lineage, m.id), id: m.id, steps, to: null, closes });
  }
  const out: Offer[] = [], fits = (o: Offer) => !out.some((q) => q.id === o.id || familyOf(run.lineage, q.id) === familyOf(run.lineage, o.id));

  // The next gene on each road that is still open, the ones that lead further first, and every time another road.
  const roads = mine ? open.filter((t) => t.id === mine) : [...open.filter((t) => t.to), ...open.filter((t) => !t.to)];
  const from = roads.length > 2 ? turn % roads.length : 0, ahead: Offer[] = [];
  for (const t of [...roads.slice(from), ...roads.slice(0, from)]) {
    const next = pathTo(tree, t.needs).map((id) => all.get(id)).filter((o): o is Offer => !!o).sort((a, b) => a.steps - b.steps)[0];
    if (next && !ahead.some((o) => o.id === next.id)) ahead.push({ ...next, to: t });
  }
  out.push(...ahead.slice(0, mine ? 1 : most - 1));

  // And something for the body you have, from another family.
  const rest = [...all.values()].filter((o) => o.steps <= FAR || held > 12).map((o) => ({ o, at: o.steps + rng.next() * 5 })).sort((a, b) => a.at - b.at).map((x) => x.o);
  for (const strict of [true, false]) for (const o of rest) if (out.length < most && (strict ? fits(o) : !out.some((q) => q.id === o.id))) out.push(o);
  return out.sort((a, b) => a.steps - b.steps);
}
