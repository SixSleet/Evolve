import { describe, expect, it } from 'vitest';
import { Rng } from '../../src/core/rng';
import { CLASSES } from '../../src/sim/classes';
import { blockedBy, pathTo, reachable } from '../../src/sim/genome';
import { ahead, familyOf, FAMILY_IDS, forecast, genesOf, HEIRS, inherited, kinOf, outlook, past, ripples, ROOTS, strands, treeOf, whole, type Family, type Line, type Spell } from '../../src/sim/heritage';
import { ALL_KIN, found, KIN, remember } from '../../src/sim/kin';
import { ENDINGS, LINEAGES } from '../../src/sim/lineages';
import { ageOf, cross, die, legacyOf, newRun, openRoads, parse, readyRoads, rewind, spent, type Run } from '../../src/sim/run';
import { TREES, type LineageId } from '../../src/sim/trees';
import { nextSteps, WEB } from '../../src/sim/web/rules';
import { grow, wander } from './grow';

const ALL = Object.keys(TREES) as LineageId[], LATER = ALL.filter((l): l is Exclude<LineageId, 'luca'> => l !== 'luca');
const pairs = FAMILY_IDS.flatMap((a, i) => FAMILY_IDS.slice(i + 1).map((b): [Family, Family] => [a, b]));

/** Goes for one of the ways on, with a few steps to either side. */
function live(run: Run, rng: Rng): void {
  wander(run, rng, rng.int(9));
  const roads = openRoads(run);
  if (!readyRoads(run).length && roads.length) grow(run, ...rng.pick(roads).needs);
  if (!spent(run)) wander(run, rng, rng.int(9));
}

describe('gene families', () => {
  it('hold every mutation of every stage', () => {
    for (const l of ALL) for (const n of TREES[l].nodes) expect(FAMILY_IDS, `${l} ${n.id}`).toContain(familyOf(l, n.id));
  });
  it('all have a beginning in the first cell', () => {
    expect(new Set(TREES.luca.nodes.map((n) => familyOf('luca', n.id))).size).toBe(FAMILY_IDS.length);
  });
  it('hand on a gene of their own to every later stage', () => {
    for (const l of LATER) {
      for (const f of FAMILY_IDS) {
        const id = HEIRS[l][f], m = TREES[l].nodes.find((n) => n.id === id);
        expect(m, `${l} ${f} ${id}`).toBeDefined();
        expect(familyOf(l, id), `${l} ${id}`).toBe(f);
        expect(m!.needs, `${l} ${id} needs nothing`).toBeUndefined();
        expect(CLASSES[l]!.some((c) => c.sign === id), `${l} ${id} decides no class`).toBe(false);
      }
    }
  });
  it('are the roots of every class, two for each', () => {
    for (const l of ALL) {
      expect(Object.keys(ROOTS[l]).sort()).toEqual(CLASSES[l]!.map((c) => c.road).sort());
      expect(new Set(Object.values(ROOTS[l]).flat()).size, l).toBe(6);
    }
  });
});

describe('what a line is born with', () => {
  it('never shuts a class or the way on, whichever two genes it is', () => {
    for (const l of LATER) for (const [a, b] of pairs) {
      const born = [HEIRS[l][a], HEIRS[l][b]], tree = TREES[l];
      expect(blockedBy(tree, [born[0]!], tree.nodes.find((n) => n.id === born[1])!), `${l} ${born}`).toBeNull();
      for (const t of LINEAGES[l].transitions) for (const id of pathTo(tree, t.needs)) expect(blockedBy(tree, born, tree.nodes.find((n) => n.id === id)!)?.id, `${l} born with ${born}: ${id}`).toBeUndefined();
    }
  });
  it('comes from the two families that stand out most', () => {
    const line: Line = { lineage: 'archaeon', genome: [], path: [{ lineage: 'luca', genome: ['etherLipids', 'skeleton', 'granules', 'pili', 'sticky', 'hyd2'] }] };
    const o = inherited(line);
    expect(o.born.map((b) => b.family).sort()).toEqual(['bond', 'hunt']);
    expect(o.born.map((b) => b.id).sort()).toEqual(['bridges', 'hooks']);
  });
  it('is there from the start, does not count as a new gene, and survives an extinction', () => {
    const run = newRun(3);
    run.genome = ['etherLipids', 'skeleton', 'granules', 'pili', 'sticky'];
    cross(run, readyRoads(run)[0]!);
    expect(run.genome).toHaveLength(2);
    expect(run.born).toBe(2);
    expect(ageOf(run)).toBe(0);
    expect(genesOf(whole(run)).map((g) => g.id)).toEqual(['etherLipids', 'skeleton', 'granules', 'pili', 'sticky']);
    for (const id of run.genome) expect(reachable(treeOf(run), run.genome).some((m) => m.id === id)).toBe(false);
    run.population = 1;
    expect(die(run)).toMatchObject({ extinct: true, lost: [] });
    expect(run.genome).toHaveLength(2);
  });
  it('comes back when the stage is started again', () => {
    const run = newRun(3);
    run.genome = ['etherLipids', 'skeleton', 'granules', 'chemo'];
    cross(run, readyRoads(run)[0]!);
    const born = run.genome.slice();
    grow(run, reachable(treeOf(run), run.genome)[0]!.id);
    run.path.push({ lineage: run.lineage, genome: run.genome.slice(), deaths: 0, born: run.born, letters: run.letters.slice() });
    rewind(run, 1);
    expect(run.genome).toEqual(born);
    rewind(run, 0);
    expect(run).toMatchObject({ lineage: 'luca', genome: [], born: 0, letters: [] });
  });
  it('is kept in a saved game, and an old saved game without it still loads', () => {
    const run = newRun(3);
    run.genome = ['etherLipids', 'skeleton', 'granules', 'pili', 'sticky'];
    cross(run, readyRoads(run)[0]!);
    expect(parse(JSON.stringify(run))).toMatchObject({ genome: run.genome, born: 2 });
    const old = JSON.parse(JSON.stringify({ ...newRun(4), lineage: 'archaeon', genome: ['sod', 'catalase'], path: [{ lineage: 'luca', genome: ['etherLipids', 'skeleton', 'granules'], deaths: 0 }] })) as Partial<Run>;
    delete old.born;
    expect(parse(JSON.stringify(old))).toMatchObject({ genome: ['sod', 'catalase'], born: 0 });
  });
  it('lies in the web like an island, and the line can grow on from there', () => {
    const run = newRun(3);
    run.genome = ['etherLipids', 'skeleton', 'granules', 'pili', 'sticky'];
    cross(run, readyRoads(run)[0]!);
    for (const id of run.genome) for (const k of WEB.near.get(`${run.lineage}/${id}`)!) if (WEB.spots.get(k)!.tier === 'letter') expect(nextSteps(run), `${k} beside ${id}`).toContain(k.split('/')[1]);
  });
});

describe('classes and the past', () => {
  const line = (...genome: string[]): Line => ({ lineage: 'archaeon', genome: [], path: [{ lineage: 'luca', genome: ['etherLipids', 'skeleton', 'granules', ...genome] }] });
  it('closes one class and favours another, but never closes the only way on', () => {
    const rng = new Rng(7);
    for (let i = 0; i < 300; i++) {
      const run = newRun(i + 1);
      for (let s = 0; s < 8 && !run.ending; s++) {
        live(run, rng);
        const t = rng.pick(readyRoads(run).filter((q) => q.to).length ? readyRoads(run).filter((q) => q.to) : readyRoads(run));
        cross(run, t);
        if (run.ending) break;
        const o = inherited(run), onward = LINEAGES[run.lineage].transitions.filter((q) => q.to);
        expect(o.favoured).not.toBeNull();
        expect(o.closed).not.toBe(o.favoured);
        const open = openRoads(run);
        expect(open.map((q) => q.id)).not.toContain(o.closed);
        expect(open).toHaveLength(2);
        if (onward.length) expect(open.some((q) => q.to), `${run.lineage} leads on`).toBe(true);
      }
    }
  });
  it('shows a closed class, but does not offer it', () => {
    const l = line('hyd2', 'carbon', 'crispr', 'repair'), o = inherited(l), sign = CLASSES.archaeon!.find((c) => c.road === o.closed)!.sign;
    expect(treeOf(l).nodes.find((n) => n.id === sign)?.barred).toBe(true);
    expect(reachable(treeOf(l), []).some((m) => m.id === sign)).toBe(false);
  });
  it('gives the next step of the favoured class for free', () => {
    const run = newRun(5);
    run.genome = ['etherLipids', 'skeleton', 'granules', 'hyd2', 'carbon', 'repair'];
    cross(run, readyRoads(run)[0]!);
    const c = CLASSES.archaeon!.find((k) => k.road === inherited(run).favoured)!;
    const before = pathTo(treeOf(run), [c.sign]).filter((id) => id !== c.sign && !run.genome.includes(id));
    if (before.length) grow(run, ...before);
    const n = run.genome.length, more = grow(run, c.sign);
    expect(more).toHaveLength(1);
    expect(c.steps).toContain(more[0]);
    expect(run.genome).toHaveLength(n + 2);
    const other = newRun(5);
    Object.assign(other, { lineage: 'archaeon', genome: [], path: run.path });
    const slow = CLASSES.archaeon!.find((k) => k.road !== inherited(other).favoured && k.road !== inherited(other).closed)!;
    expect(grow(other, slow.sign)).toEqual([]);
  });
  it('leaves the class of an old saved game alone', () => {
    const l = line('hyd2', 'carbon', 'crispr', 'repair'), shut = CLASSES.archaeon!.find((c) => c.road === inherited(l).closed)!;
    expect(openRoads({ ...l, genome: [shut.sign] }).map((t) => t.id)).toContain(shut.road);
  });
  it('makes a stronger body of a longer line', () => {
    const run = newRun(5);
    run.genome = ['etherLipids', 'skeleton', 'granules', 'chemo'];
    cross(run, readyRoads(run)[0]!);
    expect(legacyOf(run).some((fx) => (fx['sense*'] ?? 1) > 1)).toBe(true);
  });
});

describe('the butterfly effect', () => {
  it('one gene of the first cell changes most of what comes later', () => {
    const rng = new Rng(11);
    let n = 0, born = 0, classes = 0, kin = 0, items = 0;
    for (let i = 0; i < 300; i++) {
      const run = newRun(i + 1);
      live(run, rng);
      const at = rng.int(run.genome.length), others = reachable(TREES.luca, []).filter((m) => !run.genome.includes(m.id));
      const twin = run.genome.slice();
      twin[at] = rng.pick(others).id;
      const A = whole(run), B = whole({ ...run, genome: twin });
      let b = 0, c = 0;
      for (const l of LATER) {
        const x = outlook(A, l), y = outlook(B, l), ids = (o: typeof x) => o.born.map((q) => q.id).sort().join();
        b += Number(ids(x) !== ids(y));
        c += Number(x.closed !== y.closed || x.favoured !== y.favoured);
      }
      n++;
      born += Number(b > 0);
      classes += Number(c > 0);
      items += b + c;
      kin += Number(forecast(run)!.kin.id !== forecast({ ...run, genome: twin })!.kin.id);
    }
    expect(born / n).toBeGreaterThan(0.6);
    expect(classes / n).toBeGreaterThan(0.8);
    expect(kin / n).toBeGreaterThan(0.55);
    expect(items / n).toBeGreaterThan(10);
  });
  it('starts with a single letter', () => {
    const rng = new Rng(5);
    let n = 0;
    for (let i = 0; i < 80; i++) {
      const run = newRun(i + 1);
      live(run, rng);
      const twin: Run = { ...run, letters: run.letters.slice() }, all = nextSteps(twin).filter((id) => id.includes('.'));
      if (all.length) twin.letters.push(rng.pick(all));
      n += Number(LATER.some((l) => JSON.stringify(outlook(whole(run), l).born) !== JSON.stringify(outlook(whole(twin), l).born) || outlook(whole(run), l).closed !== outlook(whole(twin), l).closed));
    }
    expect(n / 80).toBeGreaterThan(0.2);
  });
  it('an old gene counts for more than a new one', () => {
    const at = (spells: Spell[]) => strands(spells, 6).find((s) => s.family === 'hunt')!.strength;
    expect(at([{ lineage: 'luca', genome: ['pili'] }])).toBeGreaterThan(at([{ lineage: 'chordate', genome: ['jaws'] }]));
  });
  it('tells what a mutation changes in every stage ahead, and only there', () => {
    const run = newRun(1);
    run.genome = ['etherLipids', 'skeleton', 'hyd2'];
    const list = ripples(run, 'pili');
    expect(list.length).toBeGreaterThan(2);
    for (const r of list) {
      expect(ahead({ lineage: 'archaeon' }).concat('archaeon')).toContain(r.lineage);
      expect(r.gains.length + r.loses.length + Number(!!r.opens) + Number(!!r.closes) + Number(!!r.favours)).toBeGreaterThan(0);
    }
  });
  it('knows where a line leads from the first mutation on, all the way to something alive today', () => {
    expect(forecast(newRun(1))).toBeNull();
    const run = newRun(1);
    run.genome = ['pili'];
    const f = forecast(run)!;
    expect(f.legs[0]!.lineage).toBe('luca');
    expect(f.legs.length).toBeGreaterThanOrEqual(3);
    expect(KIN[f.ending]).toContain(f.kin);
  });
  it('forecasts exactly what then happens', () => {
    const rng = new Rng(3);
    for (let i = 0; i < 60; i++) {
      const run = newRun(i + 1);
      for (let s = 0; s < 8 && !run.ending; s++) {
        live(run, rng);
        const next = readyRoads(run).find((t) => t.to) ?? readyRoads(run)[0]!, f = forecast(run)!, o = next.to ? outlook(whole(run), next.to) : null;
        if (next.ending) expect(f.kin).toBe(kinOf(next.ending, whole(run)));
        cross(run, next);
        if (o) expect(run.genome).toEqual(o.born.map((b) => b.id));
        else expect(kinOf(next.ending!, past(run))).toBe(f.kin);
      }
    }
  });
});

describe('living relatives', () => {
  it('wait at the end of every road', () => {
    for (const e of Object.keys(ENDINGS) as (keyof typeof ENDINGS)[]) expect(KIN[e].length, e).toBeGreaterThanOrEqual(3);
    expect(new Set(ALL_KIN.map((x) => x.kin.id)).size).toBe(ALL_KIN.length);
    for (const { kin } of ALL_KIN) expect(kin.by[0], kin.name).not.toBe(kin.by[1]);
  });
  it('can every one of them be reached', () => {
    // A line of nothing but the two families a species asks for ends as that species, or as one that asks for the same.
    for (const { ending, kin } of ALL_KIN) {
      const spells: Spell[] = ALL.slice(0, 1).concat('archaeon', 'protist', 'animal').map((l) => ({ lineage: l, genome: TREES[l].nodes.filter((n) => familyOf(l, n.id) === kin.by[0] || (l !== 'luca' && l !== 'animal' && familyOf(l, n.id) === kin.by[1])).map((n) => n.id) }));
      expect(kinOf(ending, spells).name, ending).toBe(kin.name);
    }
  });
  it('are remembered once', () => {
    const box = new Map<string, string>(), store = { getItem: (k: string) => box.get(k) ?? null, setItem: (k: string, v: string) => void box.set(k, v) };
    const id = ALL_KIN[0]!.kin.id;
    expect(found(store)).toEqual([]);
    expect(remember(store, id)).toBe(true);
    expect(remember(store, id)).toBe(false);
    expect(found(store)).toEqual([id]);
    box.set('evolve.found.v1', '{bad');
    expect(found(store)).toEqual([]);
  });
});
