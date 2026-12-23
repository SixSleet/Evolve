import { beforeEach, describe, expect, it } from 'vitest';
import { CLASSES, classOf } from '../../src/sim/classes';
import { ENDINGS, LINEAGES, LINEAGE_LIST } from '../../src/sim/lineages';
import { aimOf, conceive, cross, die, keyMutations, legacyOf, load, newRun, openRoads, parse, readyRoads, reproduce, roadsClosedBy, save, spent, stay, stayedAs, yearOf, type Run, type Store } from '../../src/sim/run';
import { TREES } from '../../src/sim/trees';

class Memory implements Store {
  data = new Map<string, string>();
  getItem = (k: string) => this.data.get(k) ?? null;
  setItem = (k: string, v: string) => void this.data.set(k, v);
  removeItem = (k: string) => void this.data.delete(k);
}

describe('a line of descent', () => {
  let run = newRun(7);
  beforeEach(() => (run = newRun(7)));

  it('offers the same mutants when asked twice', () => {
    const a = conceive(run, 1);
    expect(a.length).toBeGreaterThanOrEqual(2);
    expect(conceive(run, 1)).toEqual(a);
    expect(new Set(a).size).toBe(a.length);
  });

  it('offers more mutants to larger populations', () => {
    const many = (p: number) => conceive({ ...newRun(3), population: p }, 1).length;
    expect(many(100)).toBeGreaterThan(many(12));
  });

  it('always offers a step towards an open road', () => {
    for (let s = 1; s < 60; s++) {
      const r = { ...newRun(s), population: 5 };
      expect(conceive(r, 1).some((m) => keyMutations(r).includes(m)), `seed ${s}`).toBe(true);
    }
  });

  it('refuses mutations that are not one step away', () => {
    expect(() => reproduce(run, 'mutator_x')).toThrow();
    const deep = TREES.luca.nodes.find((n) => n.needs?.length)!;
    expect(() => reproduce(run, deep.id)).toThrow();
  });

  it('dies out when too many die in a row, and falls back to an earlier genome', () => {
    for (const m of ['granules', 'esterLipids', 'photosystem']) reproduce(run, m);
    run.population = 60;
    expect(die(run).extinct).toBe(false);
    expect(die(run).extinct).toBe(false);
    const last = die(run);
    expect(last.extinct).toBe(true);
    expect(last.lost.length).toBeGreaterThan(0);
    expect(run.genome.length).toBeLessThan(3);
    expect(run.population).toBeGreaterThan(0);
  });

  it('knows which choice closes which road', () => {
    expect(openRoads(run).map((t) => t.id).sort()).toEqual(['toArchaeon', 'toCyano', 'toVents']);
    expect(roadsClosedBy(run, 'etherLipids').map((t) => t.id)).toEqual(['toCyano', 'toVents']);
    expect(roadsClosedBy(run, 'granules')).toEqual([]);
    reproduce(run, 'etherLipids');
    expect(openRoads(run).map((t) => t.id)).toEqual(['toArchaeon']);
  });

  it('crosses into the next lineage and keeps its history', () => {
    run.genome = ['granules', 'etherLipids', 'skeleton'];
    const t = readyRoads(run)[0]!;
    expect(t.id).toBe('toArchaeon');
    cross(run, t);
    expect(run.lineage).toBe('archaeon');
    expect(run.genome).toHaveLength(2);
    expect(run.born).toBe(2);
    expect(run.path[0]!.genome).toContain('skeleton');
    expect(legacyOf(run)).toBeInstanceOf(Array);
    expect(yearOf(run)).toBeLessThan(2600);
  });

  it('names what a stopped line became', () => {
    for (const l of LINEAGE_LIST) {
      expect(stayedAs(l.id, []).length).toBeGreaterThan(10);
      for (const n of TREES[l.id].nodes) if (n.becomes) expect(stayedAs(l.id, [n.id])).toBe(n.becomes);
    }
    stay(run);
    expect(run.ending).toBe('stayed');
  });

  it('survives saving, and rejects damaged saves', () => {
    const store = new Memory();
    run.genome = ['granules'];
    conceive(run, 1);
    save(run, store);
    expect(load(store)).toEqual(run);
    for (const bad of ['', '{', 'null', '{}', '{"v":2}', JSON.stringify({ ...run, lineage: 'dragon' }), JSON.stringify({ ...run, genome: ['wings'] }), JSON.stringify({ ...run, path: 3 })]) expect(parse(bad), bad).toBeNull();
    const broken: Store = { getItem: () => { throw new Error('blocked'); }, setItem: () => { throw new Error('blocked'); }, removeItem: () => {} };
    expect(load(broken)).toBeNull();
    expect(() => save(run, broken)).not.toThrow();
  });
});

it('connects all lineages into one tree with an ending for every class that does not lead on', () => {
  const seen = new Set<string>(), ends = new Set<string>();
  const walk = (id: string) => {
    if (seen.has(id)) return;
    seen.add(id);
    for (const t of LINEAGES[id as 'luca'].transitions) t.to ? walk(t.to) : ends.add(t.ending!);
  };
  walk('luca');
  expect(seen.size).toBe(LINEAGE_LIST.length);
  expect(ends.size).toBe(Object.keys(ENDINGS).length);
  expect(ends.size).toBe(25);
});

describe('classes', () => {
  it.each(LINEAGE_LIST)('$id has three, and only one of them can be taken', ({ id }) => {
    const classes = CLASSES[id]!, tree = TREES[id];
    expect(classes.map((c) => c.road)).toEqual(LINEAGES[id].transitions.map((t) => t.id));
    expect(classes).toHaveLength(3);
    for (const c of classes) {
      expect(c.steps.length, c.name).toBeGreaterThanOrEqual(3);
      expect(LINEAGES[id].transitions.find((t) => t.id === c.road)!.needs, c.name).toContain(c.sign);
      const run = { ...newRun(3), lineage: id, genome: [c.sign] };
      expect(classOf(id, run.genome)).toBe(c);
      expect(openRoads(run).map((t) => t.id)).toEqual([c.road]);
      // Everything after the sign belongs to this class alone.
      for (const s of c.steps.slice(c.steps.indexOf(c.sign) + 1)) expect(tree.nodes.find((n) => n.id === s)!.needs, s).toContain(c.sign);
    }
  });

  it('are all there to choose until one is taken', () => {
    const run = newRun(5);
    expect(conceive(run, 0.1)).toEqual(expect.arrayContaining(['etherLipids', 'esterLipids', 'gyrase']));
  });

  it('keeps what still fits together from a save made before there were classes', () => {
    const old = { ...newRun(9), lineage: 'protist', genome: ['whip', 'shell', 'cilia', 'mouth', 'stolen'], offered: ['glue'] };
    const now = parse(JSON.stringify(old))!;
    expect(now.genome).toEqual(['whip', 'cilia', 'mouth']);
    expect(now.offered).toBeNull();
  });
});

describe('the next step', () => {
  it('is the choice of a class at first', () => {
    expect(aimOf(newRun(1))).toEqual({ road: null, needs: [], ready: false });
  });
  it('lists what the class still needs, in the order it can be had', () => {
    const run = newRun(1);
    reproduce(run, 'etherLipids');
    const aim = aimOf(run)!;
    expect(aim.road!.id).toBe('toArchaeon');
    expect(aim.needs.filter((n) => n.done).map((n) => n.id)).toEqual(['etherLipids']);
    expect(aim.needs.filter((n) => !n.done).map((n) => n.id).sort()).toEqual(['granules', 'skeleton']);
    expect(aim.ready).toBe(false);
  });
  it('is the way on as soon as the genome allows it', () => {
    const run = { ...newRun(1), genome: ['etherLipids', 'skeleton', 'granules'] };
    expect(aimOf(run)).toMatchObject({ ready: true, road: { id: 'toArchaeon' } });
  });
  it('is always known: whoever has nothing left to take has a way on', () => {
    for (const { id } of LINEAGE_LIST)
      for (let seed = 1; seed <= 25; seed++) {
        const run: Run = { ...newRun(seed), lineage: id };
        for (let n = 0; n < 40 && !spent(run) && openRoads(run).length; n++) reproduce(run, conceive(run, 1)[(seed * 7 + n * 3) % run.offered!.length]!);
        if (!openRoads(run).length) continue;
        expect(spent(run)).toBe(true);
        expect(aimOf(run).ready, `${id} ${seed}: ${run.genome.join(' ')}`).toBe(true);
      }
  });
});
