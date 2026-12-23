import { beforeEach, describe, expect, it } from 'vitest';
import { LINEAGES, LINEAGE_LIST } from '../../src/sim/lineages';
import { conceive, cross, die, keyMutations, legacyOf, load, newRun, openRoads, parse, readyRoads, reproduce, roadsClosedBy, save, stay, stayedAs, yearOf, type Store } from '../../src/sim/run';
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
    expect(openRoads(run).map((t) => t.id).sort()).toEqual(['toArchaeon', 'toCyano']);
    expect(roadsClosedBy(run, 'etherLipids').map((t) => t.id)).toEqual(['toCyano']);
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
    expect(run.genome).toEqual([]);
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

it('connects all lineages into one tree with six endings', () => {
  const seen = new Set<string>(), ends = new Set<string>();
  const walk = (id: string) => {
    if (seen.has(id)) return;
    seen.add(id);
    for (const t of LINEAGES[id as 'luca'].transitions) t.to ? walk(t.to) : ends.add(t.ending!);
  };
  walk('luca');
  expect(seen.size).toBe(LINEAGE_LIST.length);
  expect(ends.size).toBe(6);
});
