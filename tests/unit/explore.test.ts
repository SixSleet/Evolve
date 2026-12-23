import { describe, expect, it } from 'vitest';
import { Behaviour } from '../../src/sim/behaviour';
import { blankChart, pack, see, seenAt, seenShare, unpack } from '../../src/sim/chart';
import { choices, explore, labelOf } from '../../src/sim/choices';
import { CLASSES } from '../../src/sim/classes';
import { hidden, nextStop } from '../../src/sim/explore';
import { reachable } from '../../src/sim/genome';
import { treeOf } from '../../src/sim/heritage';
import { layoutOf, MAPS, wrap } from '../../src/sim/layout';
import { LINEAGES } from '../../src/sim/lineages';
import { NOTES } from '../../src/sim/notes';
import { absorb, conceive, cross, MOST_EXTRA, newRun, openRoads, parse, readyRoads, reproduce, rewind, settle, strays, take, takeOneOf } from '../../src/sim/run';
import { PART, PLACES, placeOf } from '../../src/sim/sites';
import { STAGE_LIST } from '../../src/sim/stages';
import type { LineageId } from '../../src/sim/trees';
import { World } from '../../src/sim/world';
import { Rng } from '../../src/core/rng';

const IDS = Object.keys(LINEAGES) as LineageId[];

describe('landmarks', () => {
  it('has five in every stage, each with a story of its own', () => {
    const all = STAGE_LIST.flatMap((s) => PLACES[s.id]);
    for (const s of STAGE_LIST) expect(PLACES[s.id], s.id).toHaveLength(5);
    expect(new Set(all.map((p) => p.id)).size).toBe(all.length);
    expect(new Set(all.map((p) => p.text)).size).toBe(all.length);
    for (const p of all) {
      expect(p.text.length, p.id).toBeGreaterThan(120);
      expect(placeOf(p.id)).toBe(p);
      for (const [kind] of p.parts) expect(NOTES[kind] ?? PART[kind], kind).toBeDefined();
    }
  });

  it('lies far apart, on ground that suits it, one of them close to the start', () => {
    for (const s of STAGE_LIST)
      for (let m = 0; m < MAPS; m++) {
        const { sites, field, rocks } = layoutOf(s.id, m), name = `${s.id} ${m}`;
        const far = (a: { x: number; z: number }, b: { x: number; z: number }) => Math.hypot(wrap(a.x - b.x, field.size), wrap(a.z - b.z, field.size));
        expect(sites, name).toHaveLength(5);
        for (const a of sites) {
          for (const b of sites) if (a !== b) expect(far(a, b), `${name} ${a.id} ${b.id}`).toBeGreaterThan(52);
          expect(far(a, { x: 0, z: 0 }), `${name} ${a.id}`).toBeGreaterThan(38);
          const f = a.place.floor;
          if (f) {
            expect(a.y, `${name} ${a.id}`).toBeGreaterThanOrEqual(f[0]);
            expect(a.y, `${name} ${a.id}`).toBeLessThanOrEqual(f[1]);
          }
          // Some of it may stand on the outer flank.
          const count = a.place.parts.reduce((n, p) => n + p[1], 0), reach = a.r * Math.max(1, ...a.place.parts.map((p) => p[6]));
          expect(rocks.filter((r) => far(r, a) <= reach + 0.5).length, `${name} ${a.id}`).toBeGreaterThanOrEqual(count);
        }
        expect(Math.min(...sites.map((a) => far(a, { x: 0, z: 0 }))), name).toBeLessThan(78);
      }
  });

  it('is laid out the same way every time, and differently for another line', () => {
    expect(layoutOf('reef', 3)).toBe(layoutOf('reef', 3));
    expect(layoutOf('reef', 3).sites.map((s) => s.x)).not.toEqual(layoutOf('reef', 4).sites.map((s) => s.x));
    expect(layoutOf('reef', 3).field).toBe(layoutOf('reef', 4).field);
  });
});

describe('the chart', () => {
  it('fills in around the body, also across the seam of the world', () => {
    const c = blankChart();
    expect(see(c, 240, 118, 0, 20)).toBe(true);
    expect(see(c, 240, 118, 0, 20)).toBe(false);
    expect(seenAt(c, 240, 118, 0)).toBe(true);
    expect(seenAt(c, 240, -118, 0)).toBe(true);
    expect(seenAt(c, 240, 0, 0)).toBe(false);
    expect(seenShare(c)).toBeGreaterThan(0.01);
    expect(seenShare(c)).toBeLessThan(0.05);
  });
  it('survives being saved, and ignores nonsense', () => {
    const c = blankChart();
    see(c, 240, 40, -70, 24);
    expect(unpack(pack(c))).toEqual(c);
    for (const bad of [undefined, 7, '', 'xyz', 'z'.repeat(256)]) expect(seenShare(unpack(bad))).toBe(0);
  });
});

describe('setting out', () => {
  // One lineage of each stage, and both that share the hard ones.
  it.each(IDS)('%s finds its first landmark by itself', (id) => {
    const w = new World({ lineage: id, genome: [], seed: 21, age: 0.1, map: 2, harm: 0.75, start: id === 'archaeon' ? 0.85 : 0.3 });
    const r = new Rng(3), b = new Behaviour(() => r.next()), first = hidden(w)[0]!.site.id, told: string[] = [];
    b.give(explore(w).order!);
    for (let i = 0; i < 60 * 75 && w.you.alive && !told.length; i++) {
      if (!b.order) b.give(explore(w).order!);
      w.step(b.act(w));
      for (const e of w.events) if (e.type === 'place') told.push(e.id);
      w.events.length = 0;
    }
    expect(told).toEqual([first]);
    expect(w.found.has(first)).toBe(true);
    expect(seenShare(w.chart)).toBeGreaterThan(0.03);
  });

  it('leaves the land to those who can live there', () => {
    const fish = new World({ lineage: 'tetrapod', genome: [], seed: 4, age: 0 });
    const order = hidden(fish);
    expect(order.filter((s) => s.hard).map((s) => s.site.id).sort()).toEqual(['grove', 'spring']);
    expect(order[0]!.hard).toBe(false);
    for (const s of order) if (!s.hard) fish.found.add(s.site.id);
    // Blank parts of the chart are next. After that it says why there is nothing left.
    expect(explore(fish).order).toMatchObject({ kind: 'travel' });
    fish.chart.fill(1);
    expect(explore(fish).why).toMatch(/dry land/);
  });
});

describe('genes to be found', () => {
  it('passes them across to a body that stays close', () => {
    for (const id of ['luca', 'chordate'] as const) {
      const run = { ...newRun(8), lineage: id }, genes = strays(run);
      expect(genes.length, id).toBe(2);
      const w = new World({ lineage: id, genome: [], seed: 8, age: 0, strays: genes });
      expect(w.finds.map((f) => f.gene)).toEqual(genes);
      const f = w.finds[0]!;
      expect(w.dist(f, w.you)).toBeGreaterThan(30);
      expect(labelOf(w, { kind: 'find', find: f, id: f.id }).tone).toBe('gene');
      const r = new Rng(3), b = new Behaviour(() => r.next()), order = choices(w, { kind: 'find', find: f, id: f.id })[0]!.order!;
      Object.assign(w.you, { x: f.x + 9, y: f.y + 1, z: f.z, grace: 1e9 });
      for (const c of w.creatures) if (c.sp.hunts?.includes('you')) c.full = 1e9;
      b.give(order);
      let told = '';
      for (let i = 0; i < 60 * 25 && !told; i++) {
        w.step(b.act(w));
        for (const e of w.events) if (e.type === 'gene') told = e.id;
        w.events.length = 0;
      }
      expect(told, id).toBe(genes[0]);
      expect(w.carried).toEqual([genes[0]]);
      expect(w.finds).toHaveLength(1);
      expect(absorb(run, w.carried)).toEqual([genes[0]]);
      expect(run.genome).toContain(genes[0]);
    }
  });

  it('never decides anything that is for the player to decide', () => {
    for (const id of IDS)
      for (let seed = 1; seed < 9; seed++) {
        const run = { ...newRun(seed), lineage: id };
        for (let g = 0; g < 5; g++) {
          const open = openRoads(run).length, tree = treeOf(run);
          for (const s of strays(run)) {
            expect(CLASSES[id]!.map((c) => c.sign), `${id} ${s}`).not.toContain(s);
            const m = tree.nodes.find((n) => n.id === s)!;
            expect(m.excludes ?? [], s).toHaveLength(0);
          }
          absorb(run, strays(run));
          expect(openRoads(run).length, id).toBe(open);
          run.generation++;
          const next = reachable(treeOf(run), run.genome)[0];
          if (next) take(run, next.id);
        }
      }
  });

  it('is the nearest thing to go for when it is nearest', () => {
    const w = new World({ lineage: 'luca', genome: [], seed: 3, age: 0, strays: ['hami'] });
    const f = w.finds[0];
    if (!f) throw new Error('nothing laid out');
    Object.assign(f, { x: w.you.x + 5, z: w.you.z });
    expect(nextStop(w)).toMatchObject({ find: f });
    expect(explore(w).order).toEqual({ kind: 'gather', id: f.id });
  });
});

describe('what a discovery is worth', () => {
  it('gives room for one more mutation, once for each place', () => {
    const run = newRun(5);
    settle(run, 'needles');
    settle(run, 'needles');
    expect(run).toMatchObject({ places: ['needles'], extra: 1, population: 68 });
    for (const p of ['roses', 'bubbles', 'magnetite', 'raspberries']) settle(run, p);
    expect(run.extra).toBe(MOST_EXTRA);
  });

  it('lets several mutations be taken in one generation', () => {
    const run = newRun(5);
    settle(run, 'needles');
    const first = conceive(run, 1)[0]!;
    expect(takeOneOf(run, first, 1)).toBe(true);
    expect(run).toMatchObject({ extra: 0, generation: 0 });
    expect(run.genome).toContain(first);
    const second = run.offered!.find((o) => o !== first)!;
    expect(takeOneOf(run, second, 1)).toBe(false);
    reproduce(run, second);
    expect(run.generation).toBe(1);
    expect(run.genome).toEqual(expect.arrayContaining([first, second]));
  });

  it('comes along to the next stage, but the chart does not', () => {
    const run = newRun(5);
    for (let i = 0; i < 40 && !readyRoads(run).length; i++) reproduce(run, conceive(run, 3)[0] ?? null);
    const road = readyRoads(run)[0];
    if (!road) throw new Error('no road');
    settle(run, 'needles');
    run.chart = 'f'.repeat(256);
    cross(run, road);
    expect(run).toMatchObject({ chart: '', extra: 1, places: ['needles'] });
    settle(run, PLACES[LINEAGES[run.lineage].stage][0]!.id);
    rewind(run, 0);
    expect(run).toMatchObject({ places: [], extra: 0, chart: '', lineage: 'luca' });
  });

  it('loads saves from before there was anything to find', () => {
    const { places, chart, extra, ...old } = newRun(9);
    expect([places, chart, extra]).toEqual([[], '', 0]);
    expect(parse(JSON.stringify(old))).toMatchObject({ places: [], chart: '', extra: 0 });
    expect(parse(JSON.stringify({ ...old, places: ['needles', 'atlantis'], extra: 99 }))).toMatchObject({ places: ['needles'], extra: MOST_EXTRA });
  });
});
