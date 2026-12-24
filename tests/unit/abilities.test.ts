import { describe, expect, it } from 'vitest';
import { Rng } from '../../src/core/rng';
import { ABILITIES, abilitiesOf } from '../../src/sim/abilities';
import { Behaviour } from '../../src/sim/behaviour';
import { actions, choices, doingText, orderText, skills, type Thing } from '../../src/sim/choices';
import { LINEAGE_LIST } from '../../src/sim/lineages';
import { TREES, type LineageId } from '../../src/sim/trees';
import { World, type Creature, type GameEvent } from '../../src/sim/world';

const make = (lineage: LineageId, genome: string[] = [], o: Partial<ConstructorParameters<typeof World>[0]> = {}) => new World({ lineage, genome, seed: 5, age: 0.3, start: 0.4, ...o });
const mind = (instinct = true) => { const r = new Rng(3), b = new Behaviour(() => r.next()); b.instinct = instinct; return b; };
function live(w: World, b: Behaviour, seconds: number, stop: () => boolean = () => false): { t: number; events: GameEvent[] } {
  const events: GameEvent[] = [];
  let i = 0;
  for (; i < seconds * 60 && !stop(); i++) {
    w.step(b.act(w));
    events.push(...w.events.splice(0));
  }
  return { t: i / 60, events };
}
const able = (w: World, id: string) => w.abilities.find((a) => a.id === id)!;
/** Leaves one animal of a kind in the world, in open water beside the player. */
function alone(w: World, id: string, dx: number, dy = 0, dz = 0): Creature {
  const c = w.creatures.find((q) => q.sp.id === id)!, p = w.you;
  w.creatures.length = 0;
  w.creatures.push(c);
  p.grace = 0;
  Object.assign(c, { x: p.x + dx, y: p.y + dy, z: p.z + dz, vx: 0, vy: 0, vz: 0, state: 'roam', full: 0, notice: 0 });
  return c;
}
/** Lifts the body clear of the ground. */
const lift = (w: World, h: number) => { w.you.y = w.layout.field.height(w.you.x, w.you.z) + h; };
const hunt = (w: World, c: Creature) => Object.assign(c, { state: 'hunt', target: -1, mark: w.you, timer: 9, full: 0, notice: 1.2, stamina: 1 });

describe('abilities', () => {
  it('belong to genes that exist, once each, and say what they cost', () => {
    for (const L of LINEAGE_LIST) {
      const seen = new Set<string>();
      for (const a of ABILITIES[L.id]) {
        expect(TREES[L.id].nodes.some((n) => n.id === a.id), `${L.id} ${a.id}`).toBe(true);
        expect(seen.has(a.id)).toBe(false);
        seen.add(a.id);
        expect(a.text).toMatch(/\.$/);
        expect(Number(!!a.posture) + Number(!!a.strike) + Number(!!a.shoal)).toBe(1);
        if (a.strike) expect(a.strike.energy).toBeGreaterThan(0);
        if (a.strike?.venom) expect(TREES[L.id].nodes.some((n) => n.id === a.strike!.venom)).toBe(true);
      }
      expect(seen.size, L.id).toBeGreaterThanOrEqual(2);
    }
  });
  it('come in the order of the genome', () => {
    expect(abilitiesOf('protist', ['cilia', 'sterols', 'harpoons']).map((a) => a.id)).toEqual(['cilia', 'harpoons']);
    expect(make('luca').abilities).toHaveLength(0);
  });
  it('show up as buttons with a reason when they cannot be used', () => {
    const w = make('protist', ['harpoons', 'cyst']);
    w.creatures.length = 0;
    expect(skills(w).map((c) => [c.id, c.why])).toEqual([['harpoons', 'Nothing near you to aim at'], ['cyst', undefined]]);
    w.you.energy = 3;
    expect(skills(w)[0]!.why).toBe('Too little energy');
    expect(actions(w).some((a) => a.ability)).toBe(false);
  });
  it('are offered on whatever they work on', () => {
    const w = make('protist', ['harpoons']);
    const thing = (id: string): Thing => { const c = w.creatures.find((q) => q.sp.id === id)!; return { kind: 'creature', c, id: c.id }; };
    expect(choices(w, thing('ciliate')).map((c) => c.id)).toContain('harpoons');
    expect(choices(w, thing('bacterium')).map((c) => c.id)).toContain('harpoons');
  });
});

describe('strikes', () => {
  it('harpoons stop a hunter in its tracks, and need time to reload', () => {
    const w = make('protist', ['harpoons']), b = mind(false), a = able(w, 'harpoons');
    lift(w, 20);
    const c = hunt(w, alone(w, 'ciliate', 9)), e0 = w.you.energy;
    b.give({ kind: 'use', ability: a, id: c.id });
    const { events, t } = live(w, b, 3, () => c.numb > 0);
    expect(t).toBeLessThan(1);
    expect(events.some((e) => e.type === 'use' && e.id === 'harpoons')).toBe(true);
    expect(w.you.energy).toBeLessThan(e0 - a.strike!.energy + 1);
    expect(w.refusal(a)).toBe('Not ready yet');
    const at = { x: c.x, y: c.y, z: c.z };
    live(w, b, c.numb * 0.8);
    expect(w.dist(c, at)).toBeLessThan(6);
    live(w, b, a.strike!.wait);
    expect(w.refusal(a)).toBeNull();
  });
  it('a stung bacterium is eaten afterwards', () => {
    const w = make('protist', ['harpoons']), b = mind(false);
    lift(w, 20);
    const c = alone(w, 'bacterium', 6);
    b.give({ kind: 'use', ability: able(w, 'harpoons'), id: c.id });
    const { events } = live(w, b, 8, () => !b.order);
    expect(events.some((e) => e.type === 'eat' && e.what === 'bacterium')).toBe(true);
  });
  it('a fish sucks in small prey from out of reach', () => {
    const run = (genome: string[]) => {
      const w = make('fish', genome), b = mind(false);
      lift(w, 14);
      const c = alone(w, 'rayfin', 3.4);
      c.size = 1.1;
      Object.assign(w.you, { hx: 1, hy: 0, hz: 0 });
      b.give(genome.length ? { kind: 'use', ability: w.abilities[0]!, id: c.id } : { kind: 'eat', id: c.id });
      return live(w, b, 12, () => !b.order);
    };
    const fast = run(['suction']);
    expect(fast.events.some((e) => e.type === 'eat')).toBe(true);
    expect(fast.t).toBeLessThan(4);
  });
  it('slime and poison turn every hunter around away', () => {
    for (const [id, gene, hunter, far] of [['chordate', 'mucus', 'anomalocaris', 6], ['cyano', 'toxin', 'host', 7]] as const) {
      const w = make(id, [gene]), b = mind(false);
      lift(w, 20);
      const c = hunt(w, alone(w, hunter, far));
      b.give({ kind: 'use', ability: able(w, gene) });
      const { events } = live(w, b, 0.1);
      expect(events.find((e) => e.type === 'use'), id).toMatchObject({ hits: 1 });
      expect(c.state).toBe('flee');
      const d = w.dist(c, w.you);
      live(w, b, 2.5);
      expect(w.dist(c, w.you), id).toBeGreaterThan(d);
      expect(w.traces.some((t) => t.kind === 'cloud')).toBe(true);
    }
  });
  it('a fast start outruns ordinary swimming, away from the hunter', () => {
    const w = make('chordate', ['tailfin']), b = mind(false);
    lift(w, 20);
    const c = hunt(w, alone(w, 'anomalocaris', 8)), d0 = w.dist(c, w.you);
    c.numb = 5;
    b.give({ kind: 'use', ability: able(w, 'tailfin') });
    live(w, b, 0.5);
    expect(w.dist(c, w.you) - d0).toBeGreaterThan(w.traits.speed * 0.6);
    expect(w.you.stamina).toBeLessThan(0.95);
  });
  it('does not cancel what the body was told to do', () => {
    const w = make('chordate', ['tailfin']), b = mind(false);
    w.creatures.length = 0;
    b.give({ kind: 'go', x: w.you.x + 30, y: w.you.y, z: w.you.z });
    b.give({ kind: 'use', ability: able(w, 'tailfin') });
    expect(b.order!.kind).toBe('go');
    const { events } = live(w, b, 0.1);
    expect(events.some((e) => e.type === 'use')).toBe(true);
  });
  it('threads reel in food from all around', () => {
    const w = make('archaeon', ['arms']), b = mind(false);
    w.creatures.length = 0;
    lift(w, 12);
    w.particles.forEach((q, i) => i < 8 && Object.assign(q, { x: w.you.x + Math.cos(i) * 5, y: w.you.y, z: w.you.z + Math.sin(i) * 5 }));
    b.give({ kind: 'use', ability: able(w, 'arms') });
    const { events } = live(w, b, 1.6);
    expect(events.filter((e) => e.type === 'eat').length).toBeGreaterThanOrEqual(6);
  });
});

describe('postures', () => {
  const hold = (id: LineageId, gene: string, secs: number, prep: (w: World) => void = () => {}) => {
    const w = make(id, [gene]), b = mind(false);
    w.creatures.length = 0;
    prep(w);
    b.give({ kind: 'use', ability: able(w, gene) });
    const e = w.you.energy;
    live(w, b, secs);
    return { w, b, spent: e - w.you.energy };
  };
  it('a cyst takes seconds to build and then hardly costs anything', () => {
    const { w, b, spent } = hold('protist', 'cyst', 30);
    const idle = make('protist', ['cyst']), e = idle.you.energy;
    idle.creatures.length = 0;
    live(idle, mind(false), 30);
    expect(w.fold).toBe(1);
    expect(spent).toBeLessThan((e - idle.you.energy) * 0.4);
    // It cannot simply swim off.
    const at = { ...w.you };
    b.give({ kind: 'go', x: at.x + 20, y: at.y, z: at.z });
    live(w, b, 0.8);
    expect(w.dist(at, w.you)).toBeLessThan(2.5);
    live(w, b, 8);
    expect(w.fold).toBe(0);
    expect(w.dist(at, w.you)).toBeGreaterThan(8);
  });
  it('rolled up, a bite hardly gets through and the hunter gives up', () => {
    const w = make('arthropod', ['enroll']), b = mind(false);
    const c = alone(w, 'anomalocaris', 34, 6);
    b.give({ kind: 'use', ability: able(w, 'enroll') });
    live(w, b, 1);
    hunt(w, c);
    const h = w.you.health;
    const { events } = live(w, b, 14, () => c.state === 'rest');
    expect(events.filter((e) => e.type === 'spared')).toHaveLength(1);
    expect(h - w.you.health).toBeLessThan(6);
    expect(c.full).toBeGreaterThan(10);
  });
  it('dug in, nobody finds you, but the air runs out', () => {
    const { w, b } = hold('arthropod', 'plough', 3);
    expect(w.visibility()).toBeLessThan(0.06);
    expect(b.order).not.toBeNull();
    const { t } = live(w, b, 120, () => !b.order);
    expect(t).toBeGreaterThan(8);
    expect(w.you.alive).toBe(true);
  });
  it('listening widens the senses and ends by itself', () => {
    const w = make('chordate', ['ear']), b = mind(false);
    const r0 = w.traits.sense * w.senses;
    b.give({ kind: 'use', ability: able(w, 'ear') });
    live(w, b, 2);
    expect(w.traits.sense * w.senses).toBeGreaterThan(r0 * 1.8);
    live(w, b, 12, () => !b.order && w.fold === 0);
    expect(w.senses).toBe(1);
  });
  it('gas vesicles lift a cell that does not swim', () => {
    const { w } = hold('cyano', 'vesicles', 6, (q) => lift(q, 8));
    expect(w.you.y - w.layout.field.height(w.you.x, w.you.z)).toBeGreaterThan(18);
  });
  it('sitting and straining brings enough to live on', () => {
    for (const [id, gene] of [['protist', 'collar'], ['chordate', 'filter']] as const) {
      const w = make(id, [gene], { harm: 0 }), b = mind(false);
      w.creatures.splice(0, w.creatures.length, ...w.creatures.filter((c) => c.sp.crowd));
      b.give({ kind: 'use', ability: able(w, gene) });
      const { events } = live(w, b, 90);
      expect(events.filter((e) => e.type === 'eat').length, id).toBeGreaterThan(5);
      expect(w.you.energy, id).toBeGreaterThan(w.body.storage * 0.3);
    }
  });
  it('a shoal hides one among many', () => {
    const w = make('chordate', ['shoal'], { harm: 0 }), b = mind(false);
    w.creatures.splice(0, w.creatures.length, ...w.creatures.filter((c) => c.sp.id === 'haikouichthys'));
    const alone0 = w.visibility();
    b.give({ kind: 'use', ability: able(w, 'shoal') });
    live(w, b, 40, () => w.company >= 4);
    expect(w.company).toBeGreaterThanOrEqual(4);
    expect(w.visibility()).toBeLessThan(alone0 * 0.95 + 0.4);
    expect(b.order).not.toBeNull();
  });
});

describe('instinct', () => {
  it('reaches for what the genome offers when a hunter is upon it', () => {
    const cases: [LineageId, string, string][] = [['protist', 'harpoons', 'ciliate'], ['protist', 'shell', 'ciliate'], ['chordate', 'mucus', 'anomalocaris'], ['chordate', 'tailfin', 'anomalocaris'], ['arthropod', 'enroll', 'anomalocaris'], ['animal', 'stingers', 'hunterWorm'], ['fish', 'myelin', 'cladoselache'], ['scorpion', 'telson', 'cladoselache']];
    for (const [id, gene, hunter] of cases) {
      const w = make(id, [gene], { harm: 0.2 }), b = mind();
      const c = alone(w, hunter, 1);
      c.x = w.you.x + w.radius(c) + w.body.radius + c.sp.sense * (id === 'animal' || gene === 'harpoons' ? 0.15 : id === 'fish' || id === 'scorpion' ? 0.3 : 0.55);
      hunt(w, c);
      let used = false;
      // It may dodge a few lunges before the hunter gets within reach.
      live(w, b, 40, () => {
        if (c.state !== 'hunt' && !used) hunt(w, c);
        used ||= (w.cool.get(gene) ?? 0) > 0 || w.posture?.id === gene;
        return used;
      });
      expect(used, `${id} ${gene}`).toBe(true);
    }
  });
  it('opens up again once it is safe', () => {
    const w = make('arthropod', ['enroll'], { harm: 0.2 }), b = mind();
    const c = hunt(w, alone(w, 'anomalocaris', 12));
    live(w, b, 14, () => w.fold === 1);
    expect(w.fold).toBe(1);
    w.replace(c);
    Object.assign(c, { x: w.you.x + 60, state: 'rest', timer: 99, full: 99, notice: 0 });
    live(w, b, 6);
    expect(w.fold).toBe(0);
  });
  it('sleeps through hunger and wakes for food', () => {
    const w = make('protist', ['cyst'], { harm: 0 }), b = mind();
    const spare = w.creatures.find((c) => c.sp.id === 'bacterium')!;
    w.creatures.length = 0;
    w.particles.forEach((q) => (q.x = w.you.x + 100));
    w.you.energy = w.body.storage * 0.1;
    live(w, b, 5);
    expect(b.doing).toMatchObject({ what: 'use', by: 'instinct' });
    w.creatures.push(spare);
    Object.assign(spare, { x: w.you.x + 6, y: w.you.y, z: w.you.z, vx: 0, vy: 0, vz: 0, numb: 9 });
    const { events } = live(w, b, 6);
    expect(events.some((e) => e.type === 'eat')).toBe(true);
  });
});

describe('gene swapping', () => {
  it('takes staying close, works once per neighbour, and widens the next choice', () => {
    const w = make('luca'), b = mind(false);
    lift(w, 20);
    const c = alone(w, 'rod', 6), v = w.variety;
    const offer = () => choices(w, { kind: 'creature', c, id: c.id }).find((q) => q.id === 'swap')!;
    expect(offer().why).toBeUndefined();
    b.give(offer().order!);
    const { events, t } = live(w, b, 12, () => !b.order);
    expect(events.some((e) => e.type === 'swap')).toBe(true);
    expect(t).toBeGreaterThan(2);
    expect(w.variety).toBeCloseTo(v * 1.2);
    expect(offer().why).toMatch(/already/);
  });
  it('is something only cells without a nucleus do', () => {
    const w = make('protist');
    for (const c of w.creatures) expect(w.shares(c)).toBe(false);
  });
});

describe('words', () => {
  it('has a line for every ability, as an order and while it lasts', () => {
    for (const L of LINEAGE_LIST)
      for (const a of ABILITIES[L.id]) {
        const w = make(L.id, [a.id]);
        expect(orderText(w, { kind: 'use', ability: a }).text).toBe(a.label);
        expect(doingText(w, { what: 'use', ability: a, by: 'order' })).toBe(a.doing);
      }
  });
});
