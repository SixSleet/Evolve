import { describe, expect, it } from 'vitest';
import { Rng } from '../../src/core/rng';
import { Behaviour } from '../../src/sim/behaviour';
import { BREATH } from '../../src/sim/flock';
import { wrap } from '../../src/sim/layout';
import { LINEAGE_LIST, LINEAGES } from '../../src/sim/lineages';
import type { LineageId } from '../../src/sim/trees';
import { idle, World, type Creature, type GameEvent, type Input } from '../../src/sim/world';

const make = (lineage: LineageId, kin: number, o: Partial<ConstructorParameters<typeof World>[0]> = {}) => new World({ lineage, genome: [], seed: 5, age: 0.3, start: lineage === 'archaeon' ? 0.85 : 0.4, kin, ...o });
const mind = (seed = 3) => { const r = new Rng(seed); return new Behaviour(() => r.next()); };
function live(w: World, seconds: number, input: () => Input, stop: (events: GameEvent[]) => boolean = () => false): GameEvent[] {
  const all: GameEvent[] = [];
  for (let i = 0; i < seconds * 60; i++) {
    w.step(input());
    all.push(...w.events.splice(0));
    if (stop(all)) break;
  }
  return all;
}
/** Nobody around who could disturb them. */
const calm = (w: World) => w.creatures.splice(0, Infinity, ...w.creatures.filter((c) => !c.sp.hunts?.includes('you') && !c.sp.sting && c.sp.id !== 'phage'));
/** How far the others are from the middle of the family, on average. */
function spread(w: World): number {
  const n = w.family.length, d = w.family.map((p) => ({ x: wrap(p.x - w.you.x, w.tile), y: p.y - w.you.y, z: wrap(p.z - w.you.z, w.tile) }));
  const m = d.reduce((s, q) => ({ x: s.x + q.x / n, y: s.y + q.y / n, z: s.z + q.z / n }), { x: 0, y: 0, z: 0 });
  return d.reduce((s, q) => s + Math.hypot(q.x - m.x, q.y - m.y, q.z - m.z) / n, 0);
}
/** Leaves one animal of a kind in the world, so far in front of the family. */
function alone(w: World, id: string, dx: number): Creature {
  const c = w.creatures.find((q) => q.sp.id === id)!;
  w.creatures.splice(0, Infinity, c);
  for (const p of w.family) p.grace = 0;
  Object.assign(c, { x: w.you.x + dx, y: Math.max(w.you.y, w.layout.field.height(w.you.x + dx, w.you.z) + c.size * 0.3), z: w.you.z, hx: -1, hy: 0, hz: 0, vx: 0, vy: 0, vz: 0, state: 'roam', full: 0, notice: 0 });
  return c;
}

describe.each(LINEAGE_LIST.map((l) => l.id).filter((id) => id !== 'tetrapod' && id !== 'arachnid'))('many of %s', (id) => {
  const n = LINEAGES[id].flock;
  it('stay with the one that leads, and nobody is inside somebody else', () => {
    const w = make(id, n - 1, { harm: 0 }), b = mind();
    calm(w);
    const a = 0.7, to = { x: w.you.x + Math.cos(a) * 40, y: w.you.y + 2, z: w.you.z + Math.sin(a) * 40 };
    b.lead({ ...to, hurry: true });
    const events = live(w, 9, () => b.act(w));
    expect(events.some((e) => e.type === 'strayed' || e.type === 'fell')).toBe(false);
    b.lead(null);
    live(w, 5, () => b.act(w));
    const far = w.family.map((p) => w.dist(p, w.you)).sort((x, y) => x - y);
    expect(far[Math.floor(n * 0.8)]).toBeLessThan(w.flock.radius * 1.5 + w.traits.size * 3 + 3);
    let least = 1e9;
    for (const p of w.family) for (const q of w.family) if (p !== q) least = Math.min(least, w.dist(p, q));
    expect(least).toBeGreaterThan(w.traits.size * 0.12);
  });

  it('draw close when they are called, and fly apart when they are let go', () => {
    const w = make(id, n - 1, { harm: 0 });
    calm(w);
    w.particles.length = 0;
    live(w, 6, idle);
    const loose = spread(w);
    const called = live(w, 3, () => ({ ...idle(), close: true })), tight = spread(w);
    expect(called.some((e) => e.type === 'scatter')).toBe(false);
    expect(tight).toBeLessThan(loose * 0.86);
    const off = live(w, 0.8, idle);
    expect(off.filter((e) => e.type === 'scatter')).toHaveLength(1);
    expect(spread(w)).toBeGreaterThan(tight * 1.5);
    // Out of breath: not twice in a row.
    const again = [...live(w, 0.4, () => ({ ...idle(), close: true })), ...live(w, 0.2, idle)];
    expect(again.some((e) => e.type === 'scatter')).toBe(false);
    live(w, BREATH, () => ({ ...idle(), close: true }));
    expect(live(w, 0.2, idle).some((e) => e.type === 'scatter')).toBe(true);
  });
});

describe('hunting together', () => {
  it.each([
    ['fish', 'cladoselache', 11],
    ['scorpion', 'cladoselache', 9],
    ['arthropod', 'opabinia', 9],
    ['protist', 'ciliate', 19],
  ] as const)('%s bring down %s, far larger than any of them', (id, prey, kin) => {
    let won = 0, lost = 0;
    for (const seed of [5, 6, 7]) {
      const w = make(id, kin, { seed }), c = alone(w, prey, 14), b = mind(seed);
      expect(c.size).toBeGreaterThan(w.traits.size * 1.4);
      for (const p of w.family) p.energy = w.body.storage * 0.5;
      b.give({ kind: 'eat', id: c.id });
      const events = live(w, 60, () => b.act(w), (all) => all.some((e) => e.type === 'felled') || !w.you.alive);
      if (events.some((e) => e.type === 'felled')) won++;
      lost += events.filter((e) => e.type === 'fell').length;
      // Everyone who was there has eaten of it.
      const fed = events.filter((e) => e.type === 'eat' && e.what === prey).length;
      expect(fed).toBeLessThanOrEqual(1);
      if (fed && w.family.length > 3) expect(w.family.filter((p) => p.energy > w.body.storage * 0.52).length).toBeGreaterThan(w.family.length / 3);
    }
    expect(won).toBe(3);
    expect(lost).toBeLessThan(kin);
  });

  it('many mouths find more than one', () => {
    const meals = (kin: number) => {
      const w = make('chordate', kin, { harm: 0 }), b = mind();
      calm(w);
      b.give({ kind: 'feed' });
      return live(w, 40, () => b.act(w)).filter((e) => e.type === 'eat').length;
    };
    // Not twelve times as much: they are after the same few.
    expect(meals(11)).toBeGreaterThan(1.6 * meals(0));
  });
});

describe('being hunted together', () => {
  /** How many are eaten if they fly apart so many seconds before the hunter leaps. Null: not at all. */
  const lost = (id: LineageId, hunter: string, before: number | null): number => {
    let gone = 0;
    for (const seed of [1, 2, 3, 4, 5, 6]) {
      const w = make(id, 11, { seed }), c = alone(w, hunter, id === 'protist' ? 14 : 30);
      w.particles.length = 0;
      for (const p of w.family) p.energy = w.body.storage;
      // The first seconds nobody hunts them.
      Object.assign(w, { lull: 0 });
      Object.assign(c, { state: 'hunt', target: -1, mark: w.you, notice: 1.2, stamina: 1 });
      let aims = false;
      const events = live(w, 14, () => {
        aims ||= c.poise > 0;
        return { ...idle(), close: before !== null && aims && c.poise > before };
      }, (all) => all.some((e) => e.type === 'missed' || e.type === 'lost' || e.type === 'fell') && c.lunge <= 0);
      expect(events.some((e) => e.type === 'poise'), `${id} ${seed}`).toBe(true);
      gone += events.filter((e) => e.type === 'fell').length;
    }
    return gone;
  };
  it.each([['chordate', 'anomalocaris'], ['fish', 'dunkleosteus'], ['protist', 'amoeba']] as const)('%s that fly apart at the right moment get away from %s', (id, hunter) => {
    const still = lost(id, hunter, null), apart = lost(id, hunter, 0.16);
    expect(still).toBeGreaterThan(5);
    expect(apart).toBeLessThan(still * 0.45);
  });
});
