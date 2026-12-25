import { describe, expect, it } from 'vitest';
import { DAWN, kinById, prune, readTree, relative, root, sprout, twig, twigAt, type Twig } from '../../src/sim/branches';
import { Rng } from '../../src/core/rng';
import { LINEAGE_LIST, LINEAGES } from '../../src/sim/lineages';
import { cross, newRun, parse, rewind, type Run } from '../../src/sim/run';
import { route } from '../../src/sim/web/rules';
import { grow, wander } from './grow';
import { make } from './realm';

const add = (tree: Twig[], from: number, own: boolean, at: number, since: number, gene: string | null = null) => sprout(tree, { from, own, name: own ? 'Line' : 'Red clan', at, lineage: 'luca', gene, since });

describe('the tree of life', () => {
  it('begins with one line', () => {
    const run = newRun(3);
    expect(run.tree).toEqual([root()]);
    expect(twig(run.tree, run.twig)!.since).toBe(DAWN);
  });
  it('knows who somebody was in any year', () => {
    const t = [root()], a = add(t, 0, true, 0, 3900, 'gyrase'), b = add(t, a.id, true, 1, 2200, 'arms');
    expect(twigAt(t, b.id, 2000)!.id).toBe(b.id);
    expect(twigAt(t, b.id, 3000)!.id).toBe(a.id);
    expect(twigAt(t, b.id, 4100)!.id).toBe(0);
  });
  it('gets a branch for each of the others when a habitat begins, once', () => {
    const r = make('luca'), { tree } = r.you.run;
    r.plant();
    r.plant();
    const others = r.clades.filter((c) => c.side === 'rival');
    expect(tree).toHaveLength(1 + others.length);
    for (const c of others) expect(twig(tree, c.twig)).toMatchObject({ from: 0, own: false, name: c.name, till: null });
    expect(new Set(tree.map((t) => t.since)).size).toBe(tree.length);
  });
  it('forgets a habitat that starts over, but not a species of yours that died out in it', () => {
    const t = [root()];
    add(t, 0, false, 0, 4210);
    const old = add(t, 0, false, 1, 2500), a = add(t, 0, true, 1, 2300, 'arms'), b = add(t, a.id, true, 1, 2200, 'coat'), c = add(t, 0, true, 1, 2250, 'coat');
    b.till = 2100;
    prune(t, 0, 1);
    expect(t.map((x) => x.id)).toEqual([0, 1, a.id, b.id]);
    // It lived at least until the other one split off.
    expect(twig(t, a.id)!.till).toBe(2200);
    expect([old.id, c.id].some((id) => twig(t, id))).toBe(false);
  });
  it('keeps the way that led to you when a habitat starts over under another species', () => {
    const t = [root()], rival = add(t, 0, false, 0, 4210), a = add(t, 0, true, 0, 3900, 'gyrase');
    twig(t, 0)!.till = 3800;
    prune(t, a.id, 0);
    expect(t.map((x) => x.id)).toEqual([0, a.id]);
    expect(rival.till).toBeNull();
  });
  it('leaves other lives alone when one is started over', () => {
    const t = [root()], then = add(t, 0, false, 1, 2400);
    then.till = 0;
    const again = add(t, 0, true, 1, 2450);
    add(t, again.id, false, 1, 2440);
    prune(t, again.id, 1);
    expect(t.map((x) => x.id)).toEqual([0, then.id, again.id]);
  });

  /** A life from the first cell to an ending, by the shortest way. */
  function whole(run: Run): Run {
    const rng = new Rng(run.seed);
    for (let k = 0; k < 9 && !run.ending; k++) {
      // The past may have closed one of them.
      const t = LINEAGES[run.lineage].transitions.find((x) => route(run, x.needs))!;
      grow(run, ...t.needs);
      wander(run, rng, 3);
      cross(run, t);
    }
    return run;
  }
  it('keeps a life you have finished as a branch when you go back', () => {
    const run = whole(newRun(11)), end = twig(run.tree, run.twig)!, chapters = run.path.length;
    end.till = 0;
    end.kin = 'human';
    rewind(run, 2);
    expect(run.tree).toHaveLength(2);
    const now = twig(run.tree, run.twig)!;
    expect(now).toMatchObject({ from: 0, own: true, at: 2, till: null });
    expect(now.since).toBeLessThan(2000);
    expect(chapters).toBeGreaterThan(5);
    // Once more, while this one is still going on: nothing to keep.
    rewind(run, 1);
    expect(run.tree).toHaveLength(2);
  });
  it('comes back from a save, without what does not belong', () => {
    const run = whole(newRun(12));
    add(run.tree, 0, false, 0, 4100).till = 0;
    const back = parse(JSON.stringify({ ...run, tree: [...run.tree, { id: 9, from: 77, lineage: 'luca' }, { id: 1, from: 0, lineage: 'luca' }, { id: 10, from: 0, lineage: 'unicorn' }, null] }))!;
    expect(back.tree).toEqual(run.tree);
    expect(back.twig).toBe(run.twig);
    expect(readTree(undefined)).toEqual([root()]);
    expect(readTree([{ id: 4, from: 2 }])).toEqual([root()]);
  });

  it.each(LINEAGE_LIST.map((l) => l.id))('finds a living species for everybody who stays behind in %s', (id) => {
    for (const t of LINEAGES[id].transitions) {
      const taken = new Set<string>();
      for (let k = 0; k < 6; k++) {
        const run: Run = { ...newRun(k * 31 + 7), lineage: id };
        wander(run, new Rng(k + 1), 5 + k);
        const kin = relative(run, t.id, taken);
        expect(taken.has(kin.id), kin.name).toBe(false);
        expect(kinById(kin.id)!.kin).toBe(kin);
        taken.add(kin.id);
      }
    }
  });
});
