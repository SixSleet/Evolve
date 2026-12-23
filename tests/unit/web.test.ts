import { describe, expect, it } from 'vitest';
import { CLASSES } from '../../src/sim/classes';
import { pathTo } from '../../src/sim/genome';
import { LINEAGES } from '../../src/sim/lineages';
import { lettersOf, newRun, openRoads, parse, take, type Run } from '../../src/sim/run';
import { applyFx } from '../../src/sim/traits';
import { TREES, type LineageId } from '../../src/sim/trees';
import type { Line } from '../../src/sim/heritage';
import { canTake, circuits, isLetter, journey, lengthOf, nextSteps, route, spotOf, supply, WEB } from '../../src/sim/web/rules';
import { armFrom, Is, standing, wayOf } from '../../src/sim/web/standing';

const IDS = Object.keys(LINEAGES) as LineageId[], ALL = Object.values(LINEAGES), spots = [...WEB.spots.values()];
const at = (lineage: LineageId): Run => ({ ...newRun(1), lineage, points: 999 });
/** Points along every strand. */
const dots = WEB.bonds.flatMap((b) => {
  const q = b.curve, n = Math.max(1, Math.round(Math.hypot(q[6] - q[0], q[7] - q[1]) / 20));
  return Array.from({ length: n }, (_, i) => {
    const t = (i + 1) / (n + 1), u = 1 - t, p = (k: number) => u ** 3 * q[k]! + 3 * u * u * t * q[k + 2]! + 3 * u * t * t * q[k + 4]! + t ** 3 * q[k + 6]!;
    return { b, x: p(0), y: p(1) };
  });
});

describe('the web', () => {
  it('holds every gene there is, every body plan, and everything alive today', () => {
    for (const l of IDS) for (const n of TREES[l].nodes) expect(spotOf(l, n.id), `${l} ${n.id}`).toMatchObject({ tier: CLASSES[l]!.some((c) => c.sign === n.id) ? 'class' : 'gene' });
    expect(spots.filter((s) => s.tier === 'form')).toHaveLength(12);
    expect(spots.filter((s) => s.tier === 'end')).toHaveLength(25);
  });
  it('is mostly made of small things', () => {
    const n = (t: string) => spots.filter((s) => s.tier === t).length;
    expect(n('letter')).toBeGreaterThan(2 * (n('gene') + n('class')));
    expect(n('gene')).toBeGreaterThan(5 * n('class'));
  });
  it('has room for everything', () => {
    for (const [i, a] of spots.entries()) for (const b of spots.slice(i + 1)) expect(Math.hypot(a.x - b.x, a.y - b.y) - a.r - b.r, `${a.key} and ${b.key}`).toBeGreaterThan(13);
    for (const p of dots) for (const s of spots) if (s.key !== p.b.a && s.key !== p.b.b && Math.hypot(s.x - p.x, s.y - p.y) < s.r + 8) expect.fail(`${p.b.a} to ${p.b.b} runs into ${s.key}`);
  });
  it('is one piece', () => {
    const seen = new Set(['luca/']), queue = ['luca/'];
    for (const k of queue) for (const n of WEB.near.get(k) ?? []) if (!seen.has(n)) {
      seen.add(n);
      queue.push(n);
    }
    expect(seen.size).toBe(spots.length);
  });
  it('joins body plans exactly where one leads to the other', () => {
    for (const l of ALL) for (const t of l.transitions) {
      const end = WEB.spots.get(t.to ? `${t.to}/` : `${l.id}/=${t.id}`)!;
      expect(WEB.near.get(end.key)!.some((k) => WEB.spots.get(k)!.road === t.id && WEB.spots.get(k)!.lineage === l.id), `${l.id} ${t.id}`).toBe(true);
    }
  });
});

describe('letters', () => {
  it('all change something in the body they belong to', () => {
    for (const s of spots) if (s.letter) {
      const base = LINEAGES[s.lineage].base, now = applyFx(base, [s.letter.fx]);
      expect(now[s.letter.trait], `${s.key} ${s.letter.trait}`).not.toBeCloseTo(base[s.letter.trait], 5);
      expect(s.letter.was, s.key).not.toBe(s.letter.is);
    }
  });
  it('count twice in a complete ring', () => {
    const run = at('luca'), ring = WEB.rings.find((r) => r.lineage === 'luca')!;
    for (const id of ring.letters.slice(0, 5)) take(run, id);
    expect(circuits(run)).toEqual([]);
    expect(lettersOf(run)).toHaveLength(5);
    take(run, ring.letters[5]!);
    expect(circuits(run)).toEqual([ring]);
    expect(lettersOf(run)).toHaveLength(12);
  });
  it('make a visible difference together, but none of them alone', () => {
    const run = at('protist'), base = LINEAGES.protist.base;
    for (let i = 0; i < 20; i++) take(run, nextSteps(run).find(isLetter)!);
    const now = applyFx(base, lettersOf(run)), better = (['sense', 'speed', 'uptake', 'yield', 'repair', 'storage', 'growth'] as const).filter((k) => now[k] > base[k] * 1.04);
    expect(better.length).toBeGreaterThan(2);
    for (const s of spots) if (s.letter) for (const [k, v] of Object.entries(s.letter.fx)) if (k.endsWith('*')) expect(Math.abs(v - 1), s.key).toBeLessThan(0.08);
  });
});

describe('routes', () => {
  it('lead to every gene, one step at a time', () => {
    for (const l of IDS) for (const n of TREES[l].nodes) {
      const run = at(l), steps = route(run, n.id)!;
      expect(steps, `${l} ${n.id}`).not.toBeNull();
      for (const id of steps) {
        expect(canTake(run, id), `${l} ${n.id}: ${id}`).toBe(true);
        take(run, id);
      }
      expect(run.genome).toContain(n.id);
      expect(steps.at(-1)).toBe(n.id);
      expect(steps.length, `${l} ${n.id}`).toBeLessThan(22);
    }
  });
  it('lead to every way on, and closing nothing on the way that it needs', () => {
    for (const l of ALL) for (const t of l.transitions) {
      const run = at(l.id), steps = route(run, t.needs)!;
      for (const id of steps) take(run, id);
      expect(t.needs.every((id) => run.genome.includes(id)), `${l.id} ${t.id}`).toBe(true);
      expect(openRoads(run).map((r) => r.id)).toEqual([t.id]);
      // A few generations each.
      expect(steps.length, `${l.id} ${t.id}`).toBeGreaterThanOrEqual(5);
      expect(steps.length, `${l.id} ${t.id}`).toBeLessThanOrEqual(24);
    }
  });
  it('take no gene nobody asked for, unless there is no way around it', () => {
    for (const l of IDS) for (const n of TREES[l].nodes) {
      const asked = pathTo(TREES[l], [n.id]), arm = (id: string) => spotOf(l, id)!.road, shared = (id: string) => WEB.near.get(`${l}/`)!.includes(`${l}/${id}`);
      // On an arm everything lies in one line, and some arms share the gene they begin with.
      for (const id of route(at(l), n.id)!) if (!isLetter(id) && !shared(id) && !(arm(id) && arm(id) === arm(n.id))) expect(asked, `${l} ${n.id} by way of ${id}`).toContain(id);
    }
  });
  it('end where the line has closed the door', () => {
    const run = at('luca');
    for (const id of route(run, 'etherLipids')!) take(run, id);
    expect(route(run, 'esterLipids')).toBeNull();
    expect(route(run, 'photosystem')).toBeNull();
    expect(route(run, 'etherLipids')).toEqual([]);
  });
  it('are shorter from an island', () => {
    const run = at('fish'), far = TREES.fish.nodes.map((n) => ({ id: n.id, steps: route(run, n.id)! })).sort((a, b) => b.steps.length - a.steps.length)[0]!;
    const half = far.steps.filter((id) => !isLetter(id))[0]!;
    if (half !== far.id) expect(route({ ...run, genome: [half] }, far.id)!.length).toBeLessThan(far.steps.length);
  });
});

describe('mutations', () => {
  it('come in greater numbers to larger populations, within reason', () => {
    expect(supply(1, 1)).toBeGreaterThanOrEqual(2);
    expect(supply(100, 1)).toBeGreaterThan(supply(20, 1));
    expect(supply(100, 9)).toBeLessThanOrEqual(7);
  });
  it('are given back for letters whose place is gone', () => {
    const run = at('luca');
    take(run, nextSteps(run).find(isLetter)!);
    const kept = parse(JSON.stringify(run))!, odd = parse(JSON.stringify({ ...run, points: 3, letters: [...run.letters, 'z.77', 'a.99'] }))!;
    expect(kept.letters).toEqual(run.letters);
    expect(odd).toMatchObject({ letters: run.letters, points: 5 });
  });
});

describe('a journey through the web', () => {
  const start = (l: LineageId = 'luca'): Line => ({ lineage: l, genome: [], letters: [], path: [] });
  it('leads from the first cell to everything that is alive today', () => {
    for (const s of WEB.spots.values()) if (s.tier === 'end') {
      const way = journey(start(), s.key), laps = way!.laps;
      expect(way, s.key).not.toBeNull();
      expect(laps[0]!.lineage).toBe('luca');
      expect(laps.at(-1)!.lineage).toBe(s.lineage);
      expect(lengthOf(laps), s.key).toBeGreaterThan(5);
    }
  });
  it('stays in the body plan it is in when the goal is there', () => {
    expect(journey(start(), 'luca/pili')).toEqual({ laps: [{ lineage: 'luca', has: [], steps: route(start(), 'pili') }], shut: null });
    expect(journey(start(), 'luca/')).toEqual({ laps: [], shut: null });
  });
  it('knows what lies behind for good', () => {
    expect(journey(start('fish'), 'luca/pili')).toBeNull();
    expect(journey(start('cyano'), 'animal/gut')).toBeNull();
    // A class that rules the road out closes everything that lies beyond it.
    expect(journey({ ...start(), genome: ['esterLipids'] }, 'fish/')).toBeNull();
  });
  it('says when the straight way would close the class it leads to', () => {
    const shut = [...WEB.spots.values()].filter((s) => s.tier === 'end').map((s) => journey(start(), s.key)!.shut).filter((x) => !!x);
    expect(shut.length).toBeGreaterThan(0);
    for (const x of shut) expect(LINEAGES[x.lineage].transitions.some((t) => t.id === x.road)).toBe(true);
  });
});

describe('how the web stands', () => {
  const start = (l: LineageId = 'luca', genome: string[] = [], letters: string[] = []): Line => ({ lineage: l, genome, letters, path: [] });
  it('is all open at the beginning, with a few steps within reach', () => {
    const { spots: s, reach } = standing(start());
    expect(reach.size).toBe(12);
    const near = [...s].filter(([, v]) => v === Is.near).map(([k]) => k);
    expect(near.sort()).toEqual(nextSteps(start()).map((id) => `luca/${id}`).sort());
    expect([...s].filter(([, v]) => v === Is.closed)).toEqual([]);
  });
  it('knows what is new, what is old and what was there from birth', () => {
    const was: Line = { lineage: 'fish', genome: ['lungs'], born: 1, letters: ['a.0'], path: [] }, now = { ...was, letters: ['a.0', 'a.1'] };
    const { spots: s } = standing(now, was);
    expect(s.get('fish/lungs')).toBe(Is.born);
    expect(s.get('fish/a.0')).toBe(Is.own);
    expect(s.get('fish/a.1')).toBe(Is.fresh);
    expect(s.get('fish/')).toBe(Is.own);
  });
  it('closes the other arms, and all that lies beyond them, as soon as a class is chosen', () => {
    const { spots: s, reach } = standing(start('luca', ['etherLipids']));
    expect(s.get('luca/esterLipids')).toBe(Is.closed);
    expect(s.get('cyano/')).toBe(Is.closed);
    expect(s.get('alga/=toPlants')).toBe(Is.closed);
    expect(reach.has('tetrapod')).toBe(true);
    expect(s.get('tetrapod/')).toBe(Is.later);
  });
  it('lights the way a line has come, and closes what it left behind', () => {
    const path = [{ lineage: 'luca' as const, genome: ['pili', 'etherLipids', 'skeleton', 'granules'], born: 0, letters: ['a.0'] }];
    const { spots: s, bonds } = standing({ lineage: 'archaeon', genome: [], letters: [], path });
    for (const [a, b] of armFrom('luca', 'toArchaeon')) expect([s.get(a), s.get(b)], `${a} ${b}`).toEqual([Is.own, Is.own]);
    expect(s.get('luca/hydFast')).toBe(Is.closed);
    const last = WEB.bonds.find((b) => b.b === 'archaeon/')!;
    expect(bonds.get(last)).toBe(3);
  });
  it('draws every step of a journey next to something that is there already', () => {
    for (const s of WEB.spots.values()) {
      const line = start(), way = journey(line, s.key);
      expect(way, s.key).not.toBeNull();
      const seen = new Set(['luca/', ...way!.laps.flatMap((l) => l.has.map((id) => `${l.lineage}/${id}`))]);
      for (const [a, b] of wayOf(way!.laps, s.key)) {
        expect(WEB.near.get(a), `${s.key}: ${a} to ${b}`).toContain(b);
        expect(seen.has(a), `${s.key}: ${a} comes before ${b}`).toBe(true);
        seen.add(b);
      }
      expect(seen.has(s.key), s.key).toBe(true);
    }
  });
});
