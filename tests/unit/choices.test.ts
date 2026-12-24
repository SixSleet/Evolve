import { describe, expect, it } from 'vitest';
import { actions, choices, labelOf, prey, type Thing } from '../../src/sim/choices';
import { LINEAGE_LIST } from '../../src/sim/lineages';
import { NOTES } from '../../src/sim/notes';
import { SPECIES } from '../../src/sim/species';
import { layoutOf } from '../../src/sim/layout';
import { STAGE_LIST } from '../../src/sim/stages';
import { World } from '../../src/sim/world';

const make = (lineage: ConstructorParameters<typeof World>[0]['lineage'], genome: string[] = [], kin = 0) => new World({ lineage, genome, seed: 5, age: 0.4, kin });
const find = (w: World, id: string): Extract<Thing, { kind: 'creature' }> => {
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
    const w = make('protist'), n = make('chordate');
    expect(ids(w, find(w, 'bacterium'))[0]).toBe('eat');
    expect(labelOf(w, find(w, 'bacterium')).tone).toBe('food');
    // Without jaws, a trilobite is too much.
    expect(choices(n, find(n, 'trilobite'))[0]!.why).toMatch(/Too big/);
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
    const w = make('fish'), many = make('fish', [], 9), text = (q: World) => labelOf(q, find(q, 'bothriolepis')).text;
    expect(text(w)).toMatch(/^Prey, \d+ bites$/);
    // Together it takes as many, but not as long.
    expect(text(many)).toMatch(/^Prey, \d+ bites, about \d+ s for all of you$/);
    expect(prey(w, find(w, 'bothriolepis').c)!.secs).toBeGreaterThan(3 * prey(many, find(many, 'bothriolepis').c)!.secs);
  });
  it('lets a swimmer choose the bottom, and a crawler only the way', () => {
    const f = make('fish'), a = make('animal');
    expect(ids(f, { kind: 'place', x: 5, y: 20, z: 5, ground: false })).toContain('down');
    expect(ids(a, { kind: 'place', x: 5, y: 0, z: 5, ground: true })).toEqual(['go', 'hurry']);
  });
  it('says why an action is not possible yet', () => {
    const w = make('protist'), { c } = find(w, 'amoeba'), away = () => actions(w).find((a) => a.id === 'avoid')!;
    w.creatures.splice(0, Infinity, c);
    Object.assign(c, { x: w.you.x + 60, z: w.you.z });
    expect(away().why).toMatch(/Nothing dangerous/);
    c.x = w.you.x + 9;
    expect(away()).toMatchObject({ order: { kind: 'avoid', id: c.id } });
    expect(away().why).toBeUndefined();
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
