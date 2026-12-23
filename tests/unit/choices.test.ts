import { describe, expect, it } from 'vitest';
import { actions, choices, labelOf, type Thing } from '../../src/sim/choices';
import { LINEAGE_LIST } from '../../src/sim/lineages';
import { NOTES } from '../../src/sim/notes';
import { SPECIES } from '../../src/sim/species';
import { layoutOf } from '../../src/sim/layout';
import { STAGE_LIST } from '../../src/sim/stages';
import { World } from '../../src/sim/world';

const make = (lineage: ConstructorParameters<typeof World>[0]['lineage'], genome: string[] = []) => new World({ lineage, genome, seed: 5, age: 0.4 });
const find = (w: World, id: string): Thing => {
  const c = w.creatures.find((q) => q.sp.id === id)!;
  return { kind: 'creature', c, id: c.id };
};
const ids = (w: World, t: Thing) => choices(w, t).map((c) => c.id);

describe('field notes', () => {
  it('has one for every species and every fixed thing', () => {
    for (const list of Object.values(SPECIES)) for (const s of list) expect(NOTES[s.id], s.id).toBeDefined();
    for (const s of STAGE_LIST) for (const r of layoutOf(s.id).rocks) expect(NOTES[r.kind], r.kind).toBeDefined();
  });
});

describe('choices', () => {
  it('offers to eat what fits, and explains what does not', () => {
    const w = make('protist'), c = (find(w, 'bacterium') as Extract<Thing, { kind: 'creature' }>).c;
    expect(ids(w, find(w, 'bacterium'))[0]).toBe('eat');
    expect(labelOf(w, find(w, 'bacterium')).tone).toBe('food');
    c.size = 3;
    expect(choices(w, { kind: 'creature', c, id: c.id })[0]!.why).toMatch(/Too big/);
  });
  it('puts getting away first for anything that hunts you', () => {
    const w = make('protist');
    expect(ids(w, find(w, 'amoeba'))[0]).toBe('avoid');
    expect(labelOf(w, find(w, 'amoeba')).tone).toBe('danger');
  });
  it('turns prey into partner once the genome is ready', () => {
    const plain = make('archaeon'), ready = make('archaeon', ['arms', 'escrt', 'catalase']);
    expect(ids(plain, find(plain, 'aerobe'))).toContain('eat');
    expect(ids(ready, find(ready, 'aerobe'))[0]).toBe('meet');
    expect(ids(ready, find(ready, 'aerobe'))).not.toContain('eat');
  });
  it('counts the bites armour costs', () => {
    const w = make('fish');
    expect(labelOf(w, find(w, 'bothriolepis')).text).toMatch(/about \d+ bites/);
  });
  it('lets a swimmer choose the bottom, and a crawler only the way', () => {
    const f = make('fish'), a = make('animal');
    expect(ids(f, { kind: 'place', x: 5, y: 20, z: 5, ground: false })).toContain('down');
    expect(ids(a, { kind: 'place', x: 5, y: 0, z: 5, ground: true })).toEqual(['go', 'hurry']);
  });
  it('says why an action is not possible yet', () => {
    const w = make('luca');
    expect(actions(w).find((a) => a.id === 'divide')!.why).toMatch(/12%/);
    w.you.biomass = 1;
    expect(actions(w).find((a) => a.id === 'divide')!.why).toBeUndefined();
  });
  it('names something to do with everything in sight, in every stage', () => {
    for (const L of LINEAGE_LIST) {
      const w = make(L.id);
      for (const c of w.creatures) {
        const t: Thing = { kind: 'creature', c, id: c.id };
        expect(choices(w, t).length, c.sp.id).toBeGreaterThan(0);
        expect(labelOf(w, t).text.length, c.sp.id).toBeGreaterThan(3);
      }
    }
  });
});
