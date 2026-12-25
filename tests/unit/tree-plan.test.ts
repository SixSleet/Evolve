import { describe, expect, it } from 'vitest';
import { DAWN, root, sprout, type Twig } from '../../src/sim/branches';
import { Rng } from '../../src/core/rng';
import { along, planTree, sideAt, wayTo, type Limb } from '../../src/ui/tree-plan';

const BOX = { left: 100, right: 1300, top: 150, bottom: 1000 };
/** A tree as a long game would leave it. */
function wild(seed: number, n: number): { tree: Twig[]; me: number } {
  const g = new Rng(seed), r = () => g.next(), tree = [root()];
  const years = [[4200, 3500, 'luca'], [2450, 1900, 'archaeon'], [1600, 750, 'protist'], [635, 550, 'animal'], [530, 500, 'chordate'], [425, 385, 'fish'], [385, 365, 'tetrapod']] as const;
  let me = 0;
  for (let i = 0; i < n; i++) {
    const at = Math.floor((i / n) * years.length), [a, b, lineage] = years[at]!, own = r() < 0.3, since = a - (a - b) * r() * 0.8;
    const t = sprout(tree, { from: own && r() < 0.3 ? tree.filter((x) => x.own && x.since > since)[0]?.id ?? 0 : me, own, name: `n${i}`, at, lineage, gene: null, since: Math.min(since, tree.find((x) => x.id === me)!.since - 1) });
    if (own && r() < 0.4) me = t.id;
    else t.till = r() < 0.4 ? t.since * 0.9 : 0;
  }
  return { tree, me };
}
const crossing = (a: Limb, b: Limb): boolean => {
  const p = along(a), q = along(b);
  for (let i = 1; i < p.length; i++) for (let k = 1; k < q.length; k++) {
    const [ax, ay] = p[i - 1]!, [bx, by] = p[i]!, [cx, cy] = q[k - 1]!, [dx, dy] = q[k]!;
    const side = (x0: number, y0: number, x1: number, y1: number, x: number, y: number) => (x1 - x0) * (y - y0) - (y1 - y0) * (x - x0);
    const e = 0.5, s1 = side(ax, ay, bx, by, cx, cy), s2 = side(ax, ay, bx, by, dx, dy), s3 = side(cx, cy, dx, dy, ax, ay), s4 = side(cx, cy, dx, dy, bx, by);
    if (s1 * s2 < -e && s3 * s4 < -e) return true;
  }
  return false;
};

describe('the tree on the page', () => {
  it('older years lie further down, and everything stays on the page', () => {
    const { tree, me } = wild(3, 30), p = planTree(tree, me, 370, ['luca'], BOX);
    let last = Infinity;
    for (let y = DAWN; y >= 0; y -= 20) {
      expect(p.y(y)).toBeLessThanOrEqual(last);
      last = p.y(y);
    }
    expect(p.y(DAWN)).toBeCloseTo(BOX.bottom);
    expect(p.y(0)).toBeCloseTo(BOX.top);
    for (const l of p.limbs) {
      expect(l.x).toBeGreaterThan(BOX.left - 1);
      expect(l.x).toBeLessThan(BOX.right + 1);
      expect(l.high).toBeLessThan(l.low);
      expect(l.high).toBeGreaterThan(BOX.top - 7);
    }
  });
  it('everyone has a place of their own', () => {
    for (const seed of [1, 2, 3, 4]) {
      const { tree, me } = wild(seed, 40), { limbs } = planTree(tree, me, 370, [], BOX);
      expect(limbs).toHaveLength(tree.length);
      for (let i = 1; i < limbs.length; i++) expect(limbs[i]!.x - limbs[i - 1]!.x).toBeGreaterThan((limbs[i]!.wide + limbs[i - 1]!.wide) / 2 - 0.01);
    }
  });
  it('a branch begins on the one it grows out of', () => {
    const { tree, me } = wild(5, 40), p = planTree(tree, me, 370, [], BOX);
    for (const l of p.limbs) {
      const mother = p.by.get(l.t.from);
      if (!mother) continue;
      const [x, y] = along(l)[0]!;
      expect(y).toBeCloseTo(l.low);
      expect(x).toBeCloseTo(sideAt(mother, l.low), 3);
    }
  });
  it('no branch crosses another', () => {
    for (let seed = 1; seed <= 12; seed++) {
      const { tree, me } = wild(seed, 30), { limbs } = planTree(tree, me, 370, [], BOX);
      for (const a of limbs) for (const b of limbs) if (a.t.id < b.t.id && a.t.from !== b.t.id && b.t.from !== a.t.id) expect(crossing(a, b), `${seed}: ${a.t.name} and ${b.t.name}`).toBe(false);
    }
  });
  it('the way to a species runs upwards from the first cell', () => {
    const { tree, me } = wild(7, 30), p = planTree(tree, me, 370, [], BOX), way = wayTo(p, me);
    expect(way[0]![1]).toBeCloseTo(BOX.bottom);
    for (let i = 1; i < way.length; i++) expect(way[i]![1]).toBeLessThanOrEqual(way[i - 1]![1] + 1e-6);
    expect(way.at(-1)![1]).toBeCloseTo(p.by.get(me)!.high);
  });
  it('a tree of one line is fine as well', () => {
    const p = planTree([root()], 0, 4190, ['luca'], BOX);
    expect(p.limbs).toHaveLength(1);
    expect(wayTo(p, 0).length).toBeGreaterThan(1);
  });
});
