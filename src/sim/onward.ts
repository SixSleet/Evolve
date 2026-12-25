/**
 * From one habitat into the next when several play together. Nobody is left behind: whoever was not ready in time is
 * carried along by a close relative that was, and whoever took a road that ends goes on with a sister that did not.
 */
import { later } from '../lang';
import { sprout, twig, twigAt } from './branches';
import { classOf } from './classes';
import { inherited, kinOf, whole } from './heritage';
import { LINEAGES, type Transition } from './lineages';
import { offers } from './offers';
import { cross, newRun, readyRoads, startOf, yearOf, type Run } from './run';
import type { LineageId } from './trees';
import { without } from './realm/split';
import { isLetter, route } from './web/rules';

/** Gives a line what it still needs to go on, for free, in the direction that it has taken. Returns the great step it is ready for. */
export function help(run: Run, to: (t: Transition) => boolean = (t) => !!t.to): Transition | null {
  const mine = classOf(run.lineage, run.genome)?.road, { support } = inherited(run);
  const roads = LINEAGES[run.lineage].transitions.filter(to).sort((a, b) => Number(b.id === mine) - Number(a.id === mine) || support[b.id]! - support[a.id]!);
  for (const t of roads) {
    let r: Run | null = run;
    for (const need of t.needs) {
      if (!r || r.genome.includes(need)) continue;
      const free: ReturnType<typeof without> = without(r, need), steps: string[] | null = free && route(free.run, need);
      r = steps ? { ...free!.run, genome: [...free!.run.genome, ...steps.filter((s) => !isLetter(s))], letters: [...free!.run.letters, ...steps.filter(isLetter)] } : null;
    }
    if (!r || !readyRoads(r).includes(t)) continue;
    Object.assign(run, { genome: r.genome, letters: r.letters });
    return t;
  }
  return null;
}
/** Enough mutations for a first gene, so that there is something to decide at once. */
export function welcome(run: Run): void {
  run.points = Math.max(run.points, Math.min(9, ...offers(run).map((o) => o.steps)));
}

/** The body plan with which a line comes to the next habitat when its own does not lead there: that of its closest relatives who did go. */
const COUSINS: Partial<Record<LineageId, LineageId>> = { alga: 'animal' };
/** The road from the first cell to a body plan. */
function wayTo(l: LineageId, from: LineageId = 'luca'): Transition[] | null {
  if (from === l) return [];
  for (const t of LINEAGES[from].transitions) {
    const rest = t.to && wayTo(l, t.to);
    if (rest) return [t, ...rest];
  }
  return null;
}
/** On with relatives that left the common trunk long ago. What was found and learnt stays, and so do the mutations that were not used. */
function cousins(run: Run, l: LineageId): void {
  const other = newRun(run.seed);
  for (const t of wayTo(l)!) {
    help(other, (x) => x === t);
    cross(other, t);
  }
  const { lineage, genome, born, letters, path } = other;
  // They split off where the two roads part.
  const at = run.path.findIndex((c, i) => c.lineage !== path[i]?.lineage), fork = at < 0 ? 0 : at, since = startOf(run, fork, path[fork]!.lineage), trunk = twigAt(run.tree, run.twig, since) ?? run.tree[0]!;
  run.twig = sprout(run.tree, { from: trunk.id, own: true, name: later('Distant relatives'), at: fork, lineage: path[fork]!.lineage, gene: null, since }).id;
  Object.assign(run, { lineage, genome, born, letters, path });
}

/** Takes a line on into the next habitat. `t`: the great step it has taken there, or null if it was not ready. Returns the step that it took in the end. */
export function goOn(run: Run, t: Transition | null): Transition | null {
  if (t?.ending) {
    // It stays, and is alive today. Its sisters go on.
    const old = twig(run.tree, run.twig), since = yearOf(run), kin = kinOf(t.ending, whole(run));
    if (old) Object.assign(old, { till: 0, kin: kin.id });
    run.twig = sprout(run.tree, { from: run.twig, own: true, name: old?.name ?? later('First line'), at: run.path.length, lineage: run.lineage, gene: null, since }).id;
  }
  const road = t?.to ? t : help(run);
  if (road) cross(run, road);
  else cousins(run, COUSINS[run.lineage]!);
  run.aim = null;
  welcome(run);
  return road;
}
