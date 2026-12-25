/** Where everything goes in the tree of life: years from the bottom up, species side by side, and no branch crosses another. */
import { DAWN, twig, type Twig } from '../sim/branches';
import { LINEAGES } from '../sim/lineages';
import { STAGE_LIST } from '../sim/stages';
import type { LineageId } from '../sim/trees';

export interface Limb {
  t: Twig;
  /** Where it stands once it has parted, and the room it has there. */
  x: number;
  wide: number;
  /** Where it leaves the other one, how far up it bends away, and where it ends. The page counts down from the top. */
  x0: number;
  low: number;
  rise: number;
  high: number;
  /** On the way from the first cell to the species you lead. */
  main: boolean;
  /** Lives today, is still being played, or is gone. */
  is: 'alive' | 'open' | 'gone';
}
export interface TreePlan {
  /** From left to right. */
  limbs: Limb[];
  by: Map<number, Limb>;
  y: (ma: number) => number;
  /** Room for one of the thin ones. */
  unit: number;
}
export interface Box { left: number; right: number; top: number; bottom: number }

/** Years are not to scale: every habitat you have seen gets the same room, and the time between them only a little. */
function scale(seen: readonly LineageId[], { top, bottom }: Box): (ma: number) => number {
  const knots: [number, number][] = [[DAWN, 0]], stages = new Set(seen.map((l) => LINEAGES[l].stage));
  let at = 0, last = DAWN;
  for (const s of STAGE_LIST.filter((q) => stages.has(q.id))) {
    const from = Math.min(s.from, last - 1), to = Math.min(s.to, from - 1);
    knots.push([from, (at += last === DAWN ? 0.12 : 0.36)], [to, (at += 1)]);
    last = to;
  }
  knots.push([0, (at += 0.9)]);
  return (ma) => {
    const i = Math.max(1, knots.findIndex(([m]) => m <= ma)), [m0, v0] = knots[i - 1]!, [m1, v1] = knots[i]!;
    return bottom - ((v0 + (v1 - v0) * Math.min(1, Math.max(0, (m0 - ma) / (m0 - m1)))) / at) * (bottom - top);
  };
}
/** Whoever parted first stands furthest out, on both sides: that way nothing has to cross. */
function abreast(tree: readonly Twig[], t: Twig): Twig[] {
  const left: Twig[][] = [], right: Twig[][] = [], size = (l: Twig[][]) => l.reduce((n, x) => n + x.length, 0);
  for (const k of tree.filter((x) => x.from === t.id).sort((a, b) => b.since - a.since || a.id - b.id)) (size(left) <= size(right) ? left : right).push(abreast(tree, k));
  return [...left.flat(), t, ...right.reverse().flat()];
}
/** The x of a limb at a height: it leaves the other one sideways and then turns up. */
export function sideAt(l: Limb, y: number): number {
  const up = l.low - y;
  return up >= l.rise ? l.x : l.x0 + (l.x - l.x0) * Math.sin(Math.acos(1 - Math.max(0, up) / l.rise));
}
/** `me`: the twig you lead, `now`: the year it has come to, `seen`: the body plans it has had. */
export function planTree(tree: readonly Twig[], me: number, now: number, seen: readonly LineageId[], box: Box): TreePlan {
  const y = scale([...seen, ...tree.map((t) => t.lineage)], box), main = new Set<number>(), by = new Map<number, Limb>();
  for (let t = twig(tree, me); t; t = twig(tree, t.from)) main.add(t.id);
  const first = tree.find((t) => t.from < 0)!, row = abreast(tree, first), need = (t: Twig) => (main.has(t.id) ? 1.7 : (t.own ? 1.35 : 1) * (t.till ? 0.8 : 1));
  const all = row.reduce((s, t) => s + need(t), 0), unit = Math.min(74, (box.right - box.left) / all);
  let x = (box.left + box.right - all * unit) / 2;
  const limbs = row.map((t): Limb => {
    const wide = need(t) * unit, low = y(t.since), high = t.till === null ? y(now) : y(t.till);
    const l: Limb = { t, x: x + wide / 2, wide, x0: 0, low, rise: 0, high: Math.min(high, low - 6), main: main.has(t.id), is: t.till === null ? 'open' : t.till ? 'gone' : 'alive' };
    x += wide;
    by.set(t.id, l);
    return l;
  });
  // Older ones first: a branch needs to know where the one stands that it leaves.
  const lay = (l: Limb) => {
    const p = by.get(l.t.from);
    l.x0 = p ? sideAt(p, l.low) : l.x;
    if (p) {
      const away = Math.abs(l.x - l.x0);
      l.rise = Math.min(20 + away * 0.3, (l.low - l.high) * 0.94);
      // It has to pass below everyone who stands in between, and they have all parted later.
      for (const m of limbs) {
        const r = (m.x - l.x0) / (l.x - l.x0);
        if (m !== p && r > 0.01 && r < 0.999) l.rise = Math.min(l.rise, Math.max(0.5, l.low - m.low - 1) / (1 - Math.sqrt(1 - r * r)));
      }
    }
    for (const k of limbs) if (k.t.from === l.t.id) lay(k);
  };
  lay(by.get(first.id)!);
  return { limbs, by, y, unit };
}
/** Points along a limb, from below. `from` and `to` are heights. */
export function along(l: Limb, from = l.low, to = l.high): [number, number][] {
  const out: [number, number][] = [], bend = Math.max(to, l.low - l.rise);
  if (l.rise && from > bend) {
    const a = (y: number) => Math.acos(1 - (l.low - y) / l.rise), a0 = a(Math.min(l.low, from)), a1 = a(bend), n = Math.max(2, Math.ceil((Math.hypot(l.x - l.x0, l.rise) * Math.abs(a1 - a0)) / 7));
    for (let i = 0; i <= n; i++) {
      const q = a0 + ((a1 - a0) * i) / n;
      out.push([l.x0 + (l.x - l.x0) * Math.sin(q), l.low - l.rise * (1 - Math.cos(q))]);
    }
  } else out.push([sideAt(l, from), from]);
  if (to < bend || out.length < 2) out.push([sideAt(l, to), to]);
  return out;
}
/** The way from the first cell to a species, from the bottom up. */
export function wayTo(p: TreePlan, id: number): [number, number][] {
  const legs: Limb[] = [];
  for (let l = p.by.get(id); l; l = p.by.get(l.t.from)) legs.unshift(l);
  return legs.flatMap((l, i) => along(l, l.low, legs[i + 1]?.low ?? l.high));
}
