import { describe, expect, it } from 'vitest';
import { Rng } from '../../src/core/rng';
import { Behaviour } from '../../src/sim/behaviour';
import { LINEAGE_LIST, LINEAGES } from '../../src/sim/lineages';
import { cross, heir, newRun, spread, strays, yearOf, type Run } from '../../src/sim/run';
import { SPECIES } from '../../src/sim/species';
import type { LineageId } from '../../src/sim/trees';
import { idle, World } from '../../src/sim/world';
import { grow, wander } from './grow';

const born = (lineage: LineageId, seed = 5, kin = 0): { run: Run; w: World } => {
  const run = { ...newRun(seed), lineage };
  return { run, w: new World({ lineage, ...heir(run), seed, kin, lively: true, start: 0.35 }) };
};
const live = (w: World, seconds: number) => {
  for (let i = 0; i < seconds * 60; i++) w.step({ ...idle(), mx: 0.6, mz: 0.3 });
};
const next = (run: Run, w: World) => w.evolve(heir(run, w.finds.map((f) => f.gene)));
const fed = (w: World) => {
  for (const p of w.family) Object.assign(p, { energy: w.body.storage, pool: w.body.matter, biomass: 0.999, grace: 9 });
};

describe.each(LINEAGE_LIST.map((l) => l.id))('a family of %s', (id) => {
  it('grows by one with every birth, and nothing else changes', () => {
    const { w } = born(id);
    live(w, 1);
    const { id: you } = w.you, there = w.creatures.map((c) => c.id), at = { ...w.you };
    fed(w);
    w.events.length = 0;
    for (let i = 0; i < 90 && w.family.length < 2; i++) w.step(idle());
    expect(w.family).toHaveLength(2);
    expect(w.events.filter((e) => e.type === 'birth')).toMatchObject([{ n: 2, left: false }]);
    const twin = w.family[1]!;
    // One of two daughters, or one of a brood: right beside her, with half of everything that was stored up.
    expect(w.you.id).toBe(you);
    expect(twin.mother).toBe(you);
    expect(w.dist(twin, w.you)).toBeLessThan(w.traits.size * 1.6 + 0.6);
    expect(w.dist(w.you, at as typeof w.you)).toBeLessThan(6);
    expect(w.you.biomass).toBeLessThan(0.1);
    expect(w.creatures.map((c) => c.id)).toEqual(expect.arrayContaining(there.filter((c) => w.creatures.some((q) => q.id === c))));
    live(w, 5);
    for (const p of w.family) for (const k of ['x', 'y', 'z', 'vx', 'vy', 'vz', 'energy', 'health'] as const) expect(Number.isFinite(p[k]), k).toBe(true);
  });

  it('is never larger than there is room for. The rest goes its own way', () => {
    const { w } = born(id, 7, LINEAGES[id].flock - 1);
    expect(w.family).toHaveLength(LINEAGES[id].flock);
    fed(w);
    w.events.length = 0;
    for (let i = 0; i < 60; i++) w.step(idle());
    expect(w.family.length).toBeLessThanOrEqual(LINEAGES[id].flock);
    expect(w.events.some((e) => e.type === 'birth' && e.left)).toBe(true);
  });

  it('changes as one when a mutation spreads, in the same place and at the same time', () => {
    const { run, w } = born(id, 5, 3);
    live(w, 4);
    wander(run, new Rng(3), 4);
    const share = w.family.map((p) => p.energy / w.body.storage), before = { ids: w.creatures.map((c) => c.id), at: w.creatures.map((c) => [c.x, c.y, c.z]), time: w.time, day: w.clock.day, chart: w.chart, all: w.family.map((p) => [p.id, p.x, p.z]) };
    next(run, w);
    expect(w.creatures.slice(0, before.ids.length).map((c) => c.id)).toEqual(before.ids);
    expect(w.creatures.slice(0, before.ids.length).map((c) => [c.x, c.y, c.z])).toEqual(before.at);
    expect([w.time, w.clock.day]).toEqual([before.time, before.day]);
    expect(w.chart).toBe(before.chart);
    expect(w.family.map((p) => [p.id, p.x, p.z])).toEqual(before.all);
    expect(w.traits).toEqual(w.phenotype(run.genome));
    for (const [i, p] of w.family.entries()) {
      expect(p.energy / w.body.storage).toBeCloseTo(share[i]!, 6);
      expect(p.health).toBeLessThanOrEqual(w.body.maxHealth + 1e-6);
    }
    live(w, 4);
    expect(w.you.alive).toBe(true);
  });

  it('goes on with the sister next to it when the one that leads dies', () => {
    const { w } = born(id, 5, 4), first = w.you;
    live(w, 1);
    const near = w.nearest(first).p === first ? w.family.slice(1).reduce((a, b) => (w.dist(b, first) < w.dist(a, first) ? b : a)) : w.nearest(first).p;
    w.events.length = 0;
    w.hurt(1e6, 'starved');
    expect(first).toMatchObject({ alive: false, end: 'starved' });
    expect(w.family).not.toContain(first);
    expect(w.you).toBe(near);
    expect(w.you.alive).toBe(true);
    expect(w.events.filter((e) => e.type === 'fell')).toMatchObject([{ led: true, left: 4 }]);
    expect(w.events.some((e) => e.type === 'death')).toBe(false);
    // Only when the last one is gone, everything is over here.
    while (w.family.length > 1) w.hurt(1e6, 'starved');
    w.hurt(1e6, 'starved');
    expect(w.events.at(-1)).toMatchObject({ type: 'death', cause: 'starved' });
    expect(w.you.alive).toBe(false);
  });

  it('lives on far away with relatives when nobody is left', () => {
    const { run, w } = born(id, 9);
    live(w, 5);
    const at = { ...w.you };
    w.hurt(1e6, 'starved');
    w.creatures.forEach((c, i) => i % 3 === 0 && Object.assign(c, { state: 'hunt', target: -1, notice: 1 }));
    w.elsewhere(heir(run, [], true), 2);
    expect(w.you.alive).toBe(true);
    expect(w.family).toHaveLength(3);
    expect(w.dist({ ...w.you, y: 0 }, { ...at, y: 0 })).toBeGreaterThan(40);
    expect(w.creatures.some((c) => c.target === -1 || c.mark)).toBe(false);
    expect(w.free(w.you.x, w.you.y, w.you.z, 0)).toBe(true);
    expect(w.rivals?.clans ?? []).toHaveLength(0);
    expect(w.events).toHaveLength(0);
  });
});

describe('what a mutation brings', () => {
  it('the water follows the line slowly, not at once', () => {
    const { run, w } = born('cyano');
    live(w, 1);
    wander(run, new Rng(1), 14);
    next(run, w);
    expect(w.opts.age).toBeCloseTo(0.5, 5);
    live(w, 0.1);
    expect(w.clock.age).toBeLessThan(0.02);
    live(w, 40);
    expect(w.clock.age).toBeGreaterThan(0.48);
  });

  it.each([['protist', 'ciliate'], ['animal', 'hunterWorm']] as const)('new neighbours turn up for %s when their time has come', (id, late) => {
    const { run, w } = born(id), of = SPECIES[LINEAGES[id].stage].find((s) => s.id === late)!, there = () => w.creatures.filter((c) => c.sp.id === late);
    expect(there()).toHaveLength(0);
    wander(run, new Rng(2), 26);
    next(run, w);
    expect(there()).toHaveLength(of.count);
    for (const c of there()) expect(w.dist(c, w.you)).toBeGreaterThan(30);
    next(run, w);
    expect(there()).toHaveLength(of.count);
  });

  it('genes that lie about stay where they are, until they are of no more use', () => {
    const { run, w } = born('animal');
    expect(w.finds).toHaveLength(2);
    const [a, b] = w.finds as [typeof w.finds[0], typeof w.finds[0]], at = [a.x, a.z];
    next(run, w);
    expect(w.finds.map((f) => f.id)).toEqual([a.id, b.id]);
    expect([a.x, a.z]).toEqual(at);
    grow(run, a.gene);
    next(run, w);
    expect(w.finds).not.toContain(a);
    expect(w.finds).toHaveLength(2);
    expect(new Set(w.finds.map((f) => f.gene)).size).toBe(2);
    expect(run.genome).toContain(a.gene);
    for (const f of w.finds) expect(run.genome).not.toContain(f.gene);
  });

  it('what lies about is listed first, and never twice', () => {
    const run = newRun(4), [first] = strays(run, 1) as [string];
    expect(strays(run, 3, [first, first, 'nonsense'])[0]).toBe(first);
    expect(strays(run, 3, [first, first]).filter((g) => g === first)).toHaveLength(1);
    expect(strays(run, 3, [first])).toHaveLength(3);
  });

  it('what has been begun can be finished, but not by relatives elsewhere', () => {
    const { run, w } = born('animal'), t = LINEAGES.animal.transitions.find((q) => q.id === 'toArthropod')!;
    grow(run, ...t.needs);
    next(run, w);
    const deed = () => w.deeds.find((d) => d.t.id === t.id)!;
    deed().progress = 0.4;
    next(run, w);
    expect(deed().progress).toBe(0.4);
    w.elsewhere(heir(run, [], true));
    expect(deed().progress).toBe(0);
  });

  it('a hunter that is after you does not forget you', () => {
    const { run, w } = born('animal'), c = w.creatures[0]!;
    Object.assign(c, { state: 'hunt', target: -1 });
    next(run, w);
    expect(c).toMatchObject({ state: 'hunt', target: -1 });
  });
});

describe('hunger', () => {
  it('thins a family out long before it kills', () => {
    const { w } = born('alga', 5, 27), r = new Rng(2), b = new Behaviour(() => r.next());
    // Nothing but darkness.
    w.particles.length = 0;
    let left = 0, starved = 0;
    for (let i = 0; i < 60 * 200 && w.you.alive; i++) {
      w.clock.day = 0.99;
      for (const p of w.family) p.energy = Math.min(p.energy, w.body.storage * 0.19);
      w.step(b.act(w));
      for (const e of w.events) {
        if (e.type === 'strayed' && e.hungry) left++;
        if (e.type === 'fell' && e.cause === 'starved') starved++;
      }
      w.events.length = 0;
      if (w.family.length <= 4) break;
    }
    expect(left).toBeGreaterThan(20);
    expect(starved).toBeLessThan(left / 4);
    expect(w.you.alive).toBe(true);
  });
});

describe('the years', () => {
  it('never run backwards, whichever way a line takes', () => {
    const seen = new Set<string>();
    for (let seed = 1; seed <= 100; seed++) {
      const rng = new Rng(seed), run = newRun(seed);
      let year = yearOf(run);
      const on = (what: string) => {
        const now = yearOf(run);
        expect(now, what).toBeLessThanOrEqual(year);
        year = now;
      };
      while (!run.ending) {
        for (let i = rng.int(12); i > 0; i--) {
          wander(run, rng, 1 + rng.int(4));
          spread(run);
          on(`${run.lineage}, generation ${run.generation}`);
        }
        seen.add(run.lineage);
        // Most ways end the line: mostly take one that does not.
        const all = LINEAGES[run.lineage].transitions, further = all.filter((q) => q.to), t = rng.pick(further.length && rng.next() < 0.85 ? further : all);
        cross(run, t);
        on(t.id);
      }
    }
    expect(seen.size).toBe(LINEAGE_LIST.length);
  });
});
