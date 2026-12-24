import { describe, expect, it } from 'vitest';
import { Rng } from '../../src/core/rng';
import { Behaviour } from '../../src/sim/behaviour';
import { idle, World, type GameEvent } from '../../src/sim/world';

const make = (kin: number, seed = 5) => new World({ lineage: 'luca', genome: [], seed, age: 0.3, start: 0.4, kin: kin - 1, lively: true, spare: ['granules'] });
const only = (w: World) => w.creatures.splice(0, Infinity, ...w.creatures.filter((c) => c.sp.id === 'rival'));
/** One fight, ours against theirs. Until one side is gone, they have had enough, or the time is up. */
function fight(ours: number, theirs: number, seed: number, close = false): { left: number; rest: number; events: GameEvent[] } {
  const w = make(ours, seed), r = new Rng(seed), b = new Behaviour(() => r.next()), events: GameEvent[] = [];
  for (let i = 0; i < 60; i++) w.step(idle());
  only(w);
  const q = w.rivals!.come(theirs)!;
  // Face to face.
  const dx = w.you.x + 9 - q.x, dy = w.you.y - q.y, dz = w.you.z - q.z;
  for (const c of [q, ...q.all]) Object.assign(c, { x: c.x + dx, y: Math.max(c.y + dy, w.layout.field.height(c.x + dx, c.z + dz) + 1), z: c.z + dz });
  for (const p of w.family) Object.assign(p, { grace: 0, energy: w.body.storage });
  b.give({ kind: 'raid', clan: q.id });
  b.close = close;
  for (let i = 0; i < 60 * 45 && w.you.alive && q.all.length && b.order; i++) {
    w.step(b.act(w));
    events.push(...w.events.splice(0));
  }
  return { left: w.you.alive ? w.family.length : 0, rest: q.all.length, events };
}

describe('other families', () => {
  it('turn up once there are enough of you, and not before', () => {
    const come = (kin: number) => {
      const w = make(kin), all: GameEvent[] = [];
      for (let i = 0; i < 60 * 75; i++) {
        for (const p of w.family) Object.assign(p, { energy: w.body.storage, biomass: 0, virus: 0, health: w.body.maxHealth });
        w.step(idle());
        if (w.rivals!.clans.length) return i / 60;
        all.push(...w.events.splice(0));
      }
      return Infinity;
    };
    expect(come(3)).toBe(Infinity);
    const first = come(9);
    expect(first).toBeGreaterThan(40);
    expect(first).toBeLessThan(70);
  });

  it('begin with one that is no match for you', () => {
    const w = make(20), q = w.rivals!.come()!;
    expect(w.rivals!.odds(q)).toBeLessThan(0.7);
    expect(q.all.length).toBeGreaterThan(5);
    for (const c of q.all) expect(w.creatures).toContain(c);
  });

  it('lose if there are fewer of them, and win if there are more', () => {
    for (const seed of [1, 2, 3]) {
      const good = fight(18, 9, seed), bad = fight(8, 17, seed);
      expect(good.rest, `18 against 9, ${seed}`).toBe(0);
      expect(good.left).toBeGreaterThan(10);
      expect(bad.rest, `8 against 17, ${seed}`).toBeGreaterThan(bad.left);
    }
  });

  it('leave something to eat, and DNA, when the last one is dead', () => {
    const { events } = fight(18, 7, 2);
    const n = events.filter((e) => e.type === 'struck').length;
    // They may have multiplied before it came to blows.
    expect(n).toBeGreaterThanOrEqual(7);
    expect(events.filter((e) => e.type === 'routed')).toMatchObject([{ n }]);
    const w = make(18), q = w.rivals!.come(4)!;
    expect(w.finds).toHaveLength(0);
    for (const c of q.all.slice()) Object.assign(c, { health: 0, x: w.you.x + 1.6, y: w.you.y, z: w.you.z });
    for (const p of w.family) p.grace = 0;
    for (let i = 0; i < 60 * 6 && q.all.length; i++) {
      for (const c of q.all) Object.assign(c, { health: -1, x: w.you.x + 1.6, y: w.you.y, z: w.you.z });
      w.step(idle());
    }
    expect(q.all).toHaveLength(0);
    expect(w.rivals!.clans).toHaveLength(0);
    expect(w.finds.map((f) => f.gene)).toEqual(['granules']);
    expect(w.dist(w.finds[0]!, w.you)).toBeLessThan(20);
  });

  it('come for you when they are stronger, but have had enough before all of you are gone', () => {
    let fell = 0;
    for (const seed of [4, 5, 6]) {
      const w = make(12, seed), r = new Rng(seed), b = new Behaviour(() => r.next());
      only(w);
      const q = w.rivals!.come(22)!;
      let raids = 0, over = false;
      for (let i = 0; i < 60 * 90 && !over; i++) {
        for (const p of w.family) Object.assign(p, { energy: w.body.storage, biomass: 0 });
        w.step(b.act(w));
        for (const e of w.events.splice(0)) {
          if (e.type === 'raid') raids++;
          if (e.type === 'fell') fell++;
        }
        over = raids > 0 && q.mood !== 'raid';
      }
      expect(raids, `seed ${seed}`).toBe(1);
      expect(w.you.alive).toBe(true);
      expect(w.family.length).toBeGreaterThanOrEqual(6);
      expect(q.calm).toBeGreaterThan(20);
    }
    expect(fell).toBeGreaterThan(0);
  });

  it('keep away when they are weaker', () => {
    const w = make(24, 6);
    only(w);
    const q = w.rivals!.come(8)!, dx = w.you.x + 14 - q.x, dz = w.you.z - q.z;
    for (const c of [q, ...q.all]) Object.assign(c, { x: c.x + dx, z: c.z + dz, y: Math.max(c.y, w.layout.field.height(c.x + dx, c.z + dz) + 1.5) });
    const before = w.dist(q, w.you);
    for (let i = 0; i < 60 * 3; i++) w.step(idle());
    expect(q.mood).toBe('flee');
    expect(w.dist(q, w.you)).toBeGreaterThan(before + 3);
  });
});
