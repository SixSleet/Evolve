import { describe, expect, it } from 'vitest';
import { Rng } from '../../src/core/rng';
import { Behaviour } from '../../src/sim/behaviour';
import { Bot } from '../../src/sim/bot';
import { LINEAGE_LIST } from '../../src/sim/lineages';
import type { LineageId } from '../../src/sim/trees';
import { World } from '../../src/sim/world';

const make = (lineage: LineageId, seed: number, o: Partial<ConstructorParameters<typeof World>[0]> = {}) => new World({ lineage, genome: [], seed, age: 0.3, start: lineage === 'archaeon' ? 0.85 : 0.35, harm: 0, ...o });
const bot = (seed: number) => { const r = new Rng(seed); return new Bot(() => r.next()); };

describe('playing by itself', () => {
  it.each(LINEAGE_LIST.map((l) => l.id).filter((id) => id !== 'tetrapod' && id !== 'arachnid'))('%s is never held up by a stone', (id) => {
    for (const seed of [1, 2, 3]) {
      const w = make(id, seed), b = bot(seed);
      let still = 0, longest = 0;
      for (let i = 0; i < 60 * 60; i++) {
        w.step(b.act(w));
        w.events.length = 0;
        w.you.energy = w.body.storage;
        const p = w.you, wants = Math.hypot(b.act(w).mx, b.act(w).mz) > 0.4 && p.handling <= 0;
        still = wants && Math.hypot(p.vx, p.vz) < w.traits.speed * 0.08 ? still + 1 / 60 : 0;
        longest = Math.max(longest, still);
      }
      expect(longest, `seed ${seed}`).toBeLessThan(3);
    }
  });

  it('bites what is too large to swallow', () => {
    const w = make('protist', 3), c = w.creatures.find((q) => q.sp.id === 'greenAlga')!, b = bot(3);
    w.creatures.splice(0, Infinity, c);
    c.size = 0.62;
    expect(w.fits(c)).toBe(false);
    Object.assign(c, { x: w.you.x + 5, y: w.you.y, z: w.you.z });
    let eaten = false;
    for (let i = 0; i < 60 * 25 && !eaten; i++) {
      w.step(b.act(w));
      eaten = w.events.splice(0).some((e) => e.type === 'eat' && e.what === 'greenAlga');
    }
    expect(eaten).toBe(true);
  });
});

describe('looking for food', () => {
  const meal = (lineage: LineageId, seed: number) => {
    const w = new World({ lineage, genome: [], seed, map: seed, age: 0.2, start: lineage === 'archaeon' ? 0.85 : 0.3, harm: 0 });
    const r = new Rng(seed), b = new Behaviour(() => r.next());
    b.give({ kind: 'feed' });
    for (let i = 0; i < 60 * 90; i++) {
      w.step(b.act(w));
      if (w.events.some((e) => e.type === 'eat') || w.you.biomass > 0.55) return i / 60;
      w.events.length = 0;
    }
    return 90;
  };
  it.each(LINEAGE_LIST.map((l) => l.id))('%s finds something to eat wherever it starts', (id) => {
    for (const seed of [1, 2, 3, 4, 5, 113]) expect(meal(id, seed), `seed ${seed}`).toBeLessThan(45);
  });
  it('goes along the shore instead of against it', () => {
    // In this bay a tetrapod used to turn about for two minutes until it had starved.
    expect(meal('tetrapod', 113)).toBeLessThan(25);
  });
});
