/** How the whole web looks from where a line stands: what is its own, what one mutation could buy, what is closed for good. */
import { hypot } from '../../core/exact';
import { CLASSES, classOf } from '../classes';
import { isClosed } from '../genome';
import { ahead, arrival, past, treeOf, type Line } from '../heritage';
import { LINEAGES } from '../lineages';
import { openRoads, readyRoads } from '../run';
import { TREES, type LineageId } from '../trees';
import { formOf, holds, isLetter, keyOf, nextSteps, WEB, type Lap } from './rules';
import type { Bond, Spot } from './build';

/** How a spot stands. */
export const Is = { closed: 0, later: 1, near: 2, own: 3, born: 4, fresh: 5, gift: 6 } as const;
export type Stand = (typeof Is)[keyof typeof Is];
/** A strand: closed, not yet, within reach, one's own. */
export type Link = 0 | 1 | 2 | 3;
export interface Standing { spots: Map<string, Stand>; bonds: Map<Bond, Link>; reach: Set<LineageId> }

const ALL = Object.keys(TREES) as LineageId[];
const spotsOf = Object.fromEntries(ALL.map((l) => [l, [...WEB.spots.values()].filter((s) => s.lineage === l)])) as Record<LineageId, Spot[]>;

/** What of one body plan's part can still be got to, now or later. */
function open(line: Line, roads: readonly string[]): Set<string> {
  const { lineage } = line, tree = treeOf(line), seen = new Set<string>(), queue = [formOf(lineage), ...spotsOf[lineage].filter((s) => holds(line, s.id)).map((s) => s.key)];
  const shut = new Set(tree.nodes.filter((m) => !line.genome.includes(m.id) && isClosed(tree, line.genome, m)).map((m) => keyOf(lineage, m.id)));
  for (const key of queue) for (const next of WEB.near.get(key) ?? []) {
    const s = WEB.spots.get(next)!;
    if (seen.has(next) || s.lineage !== lineage || shut.has(next) || (s.tier === 'end' && !roads.includes(s.id))) continue;
    seen.add(next);
    queue.push(next);
  }
  return seen;
}

/** `was`: the same line before the changes the player is only trying out. */
export function standing(line: Line, was: Line = line): Standing {
  const spots = new Map<string, Stand>(), behind = past(line), roads = openRoads(line), here = line.lineage;
  const reach = new Set<LineageId>([here, ...roads.flatMap((t) => (t.to ? [t.to, ...ahead({ lineage: t.to })] : []))]), ready = readyRoads(line).map((t) => t.id);
  /** Arms a line has gone all the way. */
  const gone = new Set<string>();
  for (const l of ALL) {
    const old = behind.find((c) => c.lineage === l);
    if (old) {
      const mine: Line = { ...old }, road = classOf(l, old.genome)?.road, last = road ? LINEAGES[l].transitions.find((t) => t.id === road)! : null, held = (s: Spot) => holds(mine, s.id);
      for (const s of spotsOf[l]) spots.set(s.key, s.tier === 'form' ? Is.own : !held(s) ? Is.closed : (old.born ?? 0) > old.genome.indexOf(s.id) && !isLetter(s.id) ? Is.born : Is.own);
      // From its last gene on, the arm was the way to the next body plan.
      if (last?.to) for (const [, b] of armFrom(l, last.id)) {
        gone.add(b);
        if (WEB.spots.get(b)!.lineage === l) spots.set(b, Is.own);
      }
      continue;
    }
    if (!reach.has(l)) {
      for (const s of spotsOf[l]) spots.set(s.key, Is.closed);
      continue;
    }
    const now = l === here ? line : arrival(line, l), can = open(now, (l === here ? roads : openRoads(now)).map((t) => t.id)), next = new Set(l === here ? nextSteps(line) : []);
    for (const s of spotsOf[l]) {
      if (s.tier === 'form') spots.set(s.key, l === here ? Is.own : roads.some((t) => t.to === l && ready.includes(t.id)) ? Is.near : Is.later);
      else if (s.tier === 'end') spots.set(s.key, !can.has(s.key) ? Is.closed : l === here && ready.includes(s.id) ? Is.near : Is.later);
      else if (holds(now, s.id)) spots.set(s.key, l !== here ? Is.gift : !holds(was, s.id) ? Is.fresh : !isLetter(s.id) && now.genome.indexOf(s.id) < (now.born ?? 0) ? Is.born : Is.own);
      else spots.set(s.key, next.has(s.id) ? Is.near : can.has(s.key) ? Is.later : Is.closed);
    }
  }
  const mine = (key: string) => [Is.own, Is.born, Is.fresh].includes(spots.get(key) as 3), bonds = new Map<Bond, Link>();
  for (const b of WEB.bonds) {
    const p = spots.get(b.a)!, q = spots.get(b.b)!;
    bonds.set(b, (gone.has(b.a) || gone.has(b.b)) && mine(b.a) && mine(b.b) ? 3 : p === Is.closed || q === Is.closed ? 0 : mine(b.a) && mine(b.b) ? 3 : (mine(b.a) && q === Is.near) || (mine(b.b) && p === Is.near) ? 2 : 1);
  }
  return { spots, bonds, reach };
}

/** From the last gene a road takes, spot by spot to where the road leads. */
export function armFrom(l: LineageId, road: string): [string, string][] {
  const t = LINEAGES[l].transitions.find((q) => q.id === road)!, goal = t.to ? formOf(t.to) : keyOf(l, `=${road}`), sign = CLASSES[l]!.find((c) => c.road === road)!.sign;
  // The outermost of the genes it takes.
  const hub = WEB.spots.get(formOf(l))!, far = (id: string) => hypot(WEB.spots.get(keyOf(l, id))!.x - hub.x, WEB.spots.get(keyOf(l, id))!.y - hub.y);
  const start = keyOf(l, t.needs.filter((id) => WEB.spots.get(keyOf(l, id))!.road === road).sort((a, b) => far(b) - far(a))[0] ?? sign), from = new Map<string, string>([[start, '']]), queue = [start];
  for (const key of queue) for (const next of WEB.near.get(key) ?? []) {
    const s = WEB.spots.get(next)!;
    if (from.has(next) || (next !== goal && (s.lineage !== l || s.road !== road))) continue;
    from.set(next, key);
    queue.push(next);
  }
  const out: [string, string][] = [];
  for (let at = goal; from.get(at); at = from.get(at)!) out.unshift([from.get(at)!, at]);
  return out;
}

/** The strands a journey runs along, one after the other. Steps that branch off begin where they branch. */
export function wayOf(laps: readonly Lap[], goal: string): [string, string][] {
  const out: [string, string][] = [];
  laps.forEach((lap, i) => {
    const l = lap.lineage, seen = new Set([formOf(l), ...lap.has.map((id) => keyOf(l, id))]);
    for (const id of lap.steps) {
      const key = keyOf(l, id), near = WEB.near.get(key) ?? [], from = out.length && near.includes(out.at(-1)![1]) ? out.at(-1)![1] : near.find((k) => seen.has(k));
      if (from) out.push([from, key]);
      seen.add(key);
    }
    // Out of this body plan along the arm that leads on, or to the end of it.
    const end = WEB.spots.get(goal)!, next = laps[i + 1]?.lineage ?? (end.tier === 'form' ? end.lineage : null);
    const road = next ? LINEAGES[l].transitions.find((q) => q.to === next)?.id : end.tier === 'end' ? end.id : null;
    if (road) out.push(...armFrom(l, road));
  });
  return out;
}
