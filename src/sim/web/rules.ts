/**
 * What can be taken in the web. One mutation buys one spot next to something the line already has: a letter, or a
 * gene whose own conditions are met. Genes that came another way, by birth or from a stranger, lie in the web like
 * islands, and the line can grow on from there as well.
 */
import { isClosed, pathTo, reachable, type Tree } from '../genome';
import { CLASSES } from '../classes';
import { arrival, inherited, treeOf, type Line } from '../heritage';
import { LINEAGES } from '../lineages';
import type { Fx } from '../traits';
import { TREES, type LineageId } from '../trees';
import { formOf, keyOf, WEB, type Ring, type Spot } from './build';

export { WEB, keyOf, formOf } from './build';

/** Letters have names of their own, such as `a.3`. Everything else is a gene. */
export const isLetter = (id: string): boolean => id.includes('.');
export const spotOf = (lineage: LineageId, id: string): Spot | undefined => WEB.spots.get(keyOf(lineage, id));

/** Every body plan's own part of the web: what lies next to what. The body plan itself is ''. */
const PARTS = Object.fromEntries((Object.keys(TREES) as LineageId[]).map((l) => {
  const own = (key: string) => key.startsWith(formOf(l)), id = (key: string) => key.slice(l.length + 1);
  return [l, new Map([...WEB.spots.values()].filter((s) => s.lineage === l && s.tier !== 'end').map((s) => [s.id, (WEB.near.get(s.key) ?? []).filter((k) => own(k) && !id(k).startsWith('=')).map(id)]))];
})) as Record<LineageId, Map<string, string[]>>;

export const holds = (line: Line, id: string): boolean => (isLetter(id) ? !!line.letters?.includes(id) : line.genome.includes(id));
/** Is it next to the body plan, or to something this line has? */
export const touches = (line: Line, id: string): boolean => !!PARTS[line.lineage].get(id)?.some((n) => n === '' || holds(line, n));

/** Everything one mutation can buy now. */
export function nextSteps(line: Line): string[] {
  const genes = new Set(reachable(treeOf(line), line.genome).map((m) => m.id));
  return [...PARTS[line.lineage].keys()].filter((id) => id && !holds(line, id) && (isLetter(id) || genes.has(id)) && touches(line, id));
}
export const canTake = (line: Line, id: string): boolean => {
  if (holds(line, id) || !PARTS[line.lineage].has(id) || !id || !touches(line, id)) return false;
  return isLetter(id) || reachable(treeOf(line), line.genome).some((m) => m.id === id);
};

/** The cheapest way from what a line has to one more spot. Genes are passed only if that does no harm to the plan. */
function way(tree: Tree, line: { lineage: LineageId; genome: string[]; has: Set<string> }, goal: string, wants: readonly string[]): string[] | null {
  const near = PARTS[line.lineage], signs = CLASSES[line.lineage]!.map((c) => c.sign), cost = new Map<string, number>(), from = new Map<string, string>(), open = new Set<string>();
  const price = (id: string): number => {
    if (id === goal || isLetter(id) || wants.includes(id)) return 1;
    const m = tree.nodes.find((n) => n.id === id)!;
    // Something on the way that is closed, that would rule out what is wanted, or that decides more than was asked for.
    if (isClosed(tree, line.genome, m) || wants.some((w) => m.excludes?.includes(w) || tree.nodes.find((n) => n.id === w)?.excludes?.includes(id))) return Infinity;
    return signs.includes(id) ? 6 : 1.6;
  };
  for (const id of ['', ...line.has]) {
    cost.set(id, 0);
    open.add(id);
  }
  while (open.size) {
    let at = '', best = Infinity;
    for (const id of open) if (cost.get(id)! < best) best = cost.get((at = id))!;
    open.delete(at);
    if (at === goal || best === Infinity) break;
    for (const next of near.get(at) ?? []) {
      if (!next) continue;
      const c = best + price(next);
      if (c < (cost.get(next) ?? Infinity)) {
        cost.set(next, c);
        from.set(next, at);
        open.add(next);
      }
    }
  }
  if (!from.has(goal)) return null;
  const out = [goal];
  for (let id = from.get(goal)!; id && !line.has.has(id); id = from.get(id)!) out.unshift(id);
  return out;
}
/** Every step it takes to have all of these, in an order that works. Null if one of them can no longer be had. */
export function route(line: Line, goals: string | readonly string[]): string[] | null {
  const tree = treeOf(line), node = (id: string) => tree.nodes.find((n) => n.id === id)!, list = typeof goals === 'string' ? [goals] : goals;
  let genes = pathTo(tree, list.filter((id) => !isLetter(id)));
  plan: for (let tries = 0; tries < 9; tries++) {
    const has = new Set([...line.genome, ...(line.letters ?? [])]), genome = [...line.genome], out: string[] = [];
    if (genes.some((id) => !has.has(id) && isClosed(tree, line.genome, node(id)))) return null;
    for (const id of [...genes, ...list.filter(isLetter)]) {
      if (has.has(id)) continue;
      const steps = way(tree, { lineage: line.lineage, genome, has }, id, genes);
      if (!steps) return null;
      for (const s of steps) {
        // A gene that only lies on the way has conditions of its own: they become part of the plan.
        if (!isLetter(s) && !(node(s).needs ?? []).every((n) => genome.includes(n))) {
          genes = [...new Set([...pathTo(tree, [s]), ...genes])];
          continue plan;
        }
        out.push(s);
        has.add(s);
        if (!isLetter(s)) genome.push(s);
      }
    }
    return out;
  }
  return null;
}

/** Letters that still hang together with the body plan or with a gene. */
export function joined(line: Line): string[] {
  const near = PARTS[line.lineage], letters = new Set(line.letters ?? []), seen = new Set<string>(), queue = ['', ...line.genome];
  for (const at of queue) for (const n of near.get(at) ?? []) if (letters.has(n) && !seen.has(n)) {
    seen.add(n);
    queue.push(n);
  }
  return (line.letters ?? []).filter((id) => seen.has(id));
}

/** The rings a line has completed. */
export const circuits = (line: Line): Ring[] => WEB.rings.filter((r) => r.lineage === line.lineage && r.letters.every((id) => line.letters?.includes(id)));
/** What a line's letters add up to. In a complete ring all six switch each other on, and count twice. */
export function smallOf(line: Line): Fx[] {
  const twice = new Set(circuits(line).flatMap((r) => r.letters));
  return (line.letters ?? []).flatMap((id) => {
    const fx = spotOf(line.lineage, id)?.letter?.fx;
    return !fx ? [] : twice.has(id) ? [fx, fx] : [fx];
  });
}

/** How many mutations worth keeping turn up in one generation: more offspring and more copying errors both bring more. */
export const supply = (population: number, variety: number): number => Math.max(2, Math.min(7, Math.round((2 + population / 40) * Math.sqrt(variety))));

/** One part of a longer way: what a line has when it comes to a body plan, and what it takes there. */
export interface Lap { lineage: LineageId; has: string[]; steps: string[] }
/** The body plans on the way from here to a later one, this one first, and the road taken out of each. Null if it cannot be reached. */
export function roadsTo(from: LineageId, to: LineageId): { lineage: LineageId; road: string }[] | null {
  if (from === to) return [];
  for (const t of LINEAGES[from].transitions) {
    const rest = t.to ? roadsTo(t.to, to) : null;
    if (rest) return [{ lineage: from, road: t.id }, ...rest];
  }
  return null;
}
export interface Journey {
  laps: Lap[];
  /** A class on the way that this line could not become if it went straight there: its genes would lie elsewhere. */
  shut: { lineage: LineageId; road: string } | null;
}
/**
 * The whole way to any spot of the web, body plan by body plan. What a line will be born with later depends on what
 * it does until then, so everything beyond the present body plan is an estimate. Null if it is out of reach for good.
 */
export function journey(line: Line, key: string): Journey | null {
  const goal = WEB.spots.get(key);
  if (!goal) return null;
  const legs = roadsTo(line.lineage, goal.lineage), laps: Lap[] = [];
  if (!legs) return null;
  let at = line, past = line, shut: Journey['shut'] = null;
  const go = (needs: string | readonly string[], road: string | null): boolean => {
    // Later on, being closed by the past is something the player can still do something about.
    if (laps.length && road && !shut && inherited(past).closed === road) shut = { lineage: at.lineage, road };
    const steps = route(at, needs);
    if (!steps) return false;
    laps.push({ lineage: at.lineage, has: [...at.genome, ...(at.letters ?? [])], steps });
    const more = { genome: [...at.genome, ...steps.filter((id) => !isLetter(id))], letters: [...(at.letters ?? []), ...steps.filter(isLetter)] };
    at = { ...at, ...more };
    past = { ...past, ...more };
    return true;
  };
  const way = (l: LineageId, road: string) => LINEAGES[l].transitions.find((t) => t.id === road)!;
  for (const leg of legs) {
    const t = way(leg.lineage, leg.road);
    if (!go(t.needs, t.id)) return null;
    past = arrival(past, t.to!);
    at = { lineage: past.lineage, genome: past.genome, born: past.genome.length };
  }
  if (goal.tier !== 'form' && !go(goal.tier === 'end' ? way(goal.lineage, goal.id).needs : goal.id, goal.road)) return null;
  return { laps, shut };
}
export const lengthOf = (laps: readonly Lap[]): number => laps.reduce((n, l) => n + l.steps.length, 0);
