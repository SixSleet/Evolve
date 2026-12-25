import { describe, expect, it } from 'vitest';
import { kinById, sprout, twig } from '../../src/sim/branches';
import { LINEAGES } from '../../src/sim/lineages';
import { part, settle } from '../../src/sim/realm/legacy';
import { sprouts } from '../../src/sim/realm/split';
import { cross, leadOn, newRun, parse, stay } from '../../src/sim/run';
import { home, live, make, next, put } from './realm';
import { grow } from './grow';

/** You lead two species, and two rivals live beside them. */
function two(seed = 3) {
  const r = make('luca', { seed, quiet: true, rivals: 2, run: { points: 9 } }), a = home(r), b = next(r, a);
  put(r, b, 0, 14);
  r.plant();
  live(r, 0.2);
  const s = sprouts(r, b).find((q) => q.steps.length <= 9)!, c = r.branch(b, s)!;
  return { r, c, s };
}
const LEAVE = LINEAGES.luca.transitions[0]!;

describe('what becomes of a habitat', () => {
  it('everyone but the one you go on with is alive today, as something else', () => {
    const { r, c } = two(), fates = part(r, LEAVE), { tree } = r.you.run;
    expect(fates.map((f) => f.twig.id)).toContain(c.twig);
    expect(fates.map((f) => f.twig.id)).not.toContain(r.you.twig);
    expect(new Set(fates.map((f) => f.kin.id)).size).toBe(fates.length);
    for (const f of fates) {
      expect(f.twig.till).toBe(0);
      expect(kinById(f.twig.kin)?.kin).toBe(f.kin);
    }
    // Yours come first, and only yours can be led on.
    expect(fates[0]!.twig.own).toBe(true);
    for (const t of tree) expect(!!t.left).toBe(t.id === c.twig);
    expect(twig(tree, r.you.twig)!.till).toBeNull();
  });
  it('whoever has died out stays dead', () => {
    const { r } = two(), foe = r.clades.find((c) => c.side === 'rival')!;
    for (const u of r.units) if (u.c === foe.i) u.hp = -1;
    live(r, 1);
    const died = twig(r.you.run.tree, foe.twig)!.till;
    expect(died).toBeGreaterThan(3000);
    expect(part(r, LEAVE).some((f) => f.twig.id === foe.twig)).toBe(false);
    expect(twig(r.you.run.tree, foe.twig)!.till).toBe(died);
  });
  it('a second look changes nothing', () => {
    const { r } = two();
    part(r, LEAVE);
    expect(part(r, LEAVE)).toEqual([]);
  });
  it('a sister can be led on from where she was left, and you can come back', () => {
    const { r, c } = two(), genes = [...c.run.genome], run = r.you.run, me = run.twig, mine = [...run.genome];
    part(r, null, true);
    expect(twig(run.tree, me)!.left).toBeDefined();
    expect(leadOn(run, c.twig)).toBe(true);
    expect(run.genome).toEqual(genes);
    expect(run.twig).toBe(c.twig);
    expect(twig(run.tree, c.twig)).toMatchObject({ till: null, kin: null });
    // It is saved like any other life.
    expect(parse(JSON.stringify(run))).toMatchObject({ twig: c.twig, genome: genes });
    expect(leadOn(run, me)).toBe(true);
    expect(run.genome).toEqual(mine);
    // Nobody can be led who was not left.
    expect(leadOn(run, 999)).toBe(false);
    expect(leadOn(run, me)).toBe(false);
  });
  it('a line that ends is something that lives today, and nobody else in the tree is', () => {
    const run = newRun(5);
    grow(run, 'gyrase', 'sulfur');
    sprout(run.tree, { from: 0, own: false, name: 'Red clan', at: 0, lineage: 'luca', gene: null, since: 4100 });
    const t = LINEAGES.luca.transitions.find((q) => q.id === 'stayVent' || q.ending)!;
    cross(run, t);
    const kin = settle(run)!;
    expect(kinById(kin.id)?.ending).toBe(run.ending);
    expect(twig(run.tree, run.twig)).toMatchObject({ till: 0, kin: kin.id });
  });
  it('one that stays as it is lives on as well, but is nothing new', () => {
    const run = newRun(5);
    grow(run, 'gyrase');
    stay(run);
    expect(settle(run)).toBeNull();
    expect(twig(run.tree, run.twig)!.till).toBe(0);
    expect(kinById(twig(run.tree, run.twig)!.kin)).not.toBeNull();
  });
});
