import { describe, expect, it } from 'vitest';
import { wrap } from '../../src/sim/layout';
import { LINEAGE_LIST } from '../../src/sim/lineages';
import { idle, World, type Input } from '../../src/sim/world';
import type { LineageId } from '../../src/sim/trees';

const make = (lineage: LineageId, o: Partial<ConstructorParameters<typeof World>[0]> = {}) => new World({ lineage, genome: [], seed: 5, age: 0.3, ...o });
const run = (w: World, seconds: number, input: Input = idle()) => {
  for (let i = 0; i < seconds * 60; i++) w.step(input);
  return w;
};

describe('torus', () => {
  it('measures the short way round', () => {
    expect(wrap(130, 240)).toBe(-110);
    expect(wrap(-130, 240)).toBe(110);
    expect(wrap(20, 240)).toBe(20);
  });
});

describe.each(LINEAGE_LIST.map((l) => l.id))('world of %s', (id) => {
  it('is deterministic, finite and stays inside its bounds', () => {
    const go = (): Input => ({ ...idle(), mx: 0.7, my: 0.1, mz: -0.4, burst: true });
    const a = run(make(id), 12, go()), b = run(make(id), 12, go());
    expect(a.you).toEqual(b.you);
    expect(a.creatures.map((c) => [c.x, c.y, c.z])).toEqual(b.creatures.map((c) => [c.x, c.y, c.z]));
    for (const o of [a.you, ...a.creatures]) {
      for (const k of ['x', 'y', 'z', 'vx', 'vy', 'vz', 'hx', 'hy', 'hz'] as const) expect(Number.isFinite(o[k]), k).toBe(true);
      expect(Math.abs(o.x)).toBeLessThanOrEqual(a.tile / 2 + 0.01);
      expect(Math.abs(o.z)).toBeLessThanOrEqual(a.tile / 2 + 0.01);
      expect(o.y).toBeLessThanOrEqual(a.stage.ceiling + 7);
      expect(o.y).toBeGreaterThan(a.layout.field.height(o.x, o.z) - 1.5);
    }
  });
});

describe('a body of many cells', () => {
  const goal = LINEAGE_LIST.find((l) => l.id === 'protist')!.transitions.find((t) => t.id === 'toAnimal')!;
  if (goal.deed.kind !== 'cells') throw new Error('another deed');
  const { count } = goal.deed, done = (w: World) => w.done.some((t) => t.id === 'toAnimal'), close = { ...idle(), close: true };
  const cells = (n: number) => {
    const w = make('protist', { genome: goal.needs, harm: 0, kin: n - 1 });
    w.creatures.length = 0;
    return w;
  };
  it('begins when sixteen stay close for a while', () => {
    const w = cells(count);
    run(w, 4);
    expect(done(w)).toBe(false);
    run(w, 1, close);
    expect(done(w)).toBe(false);
    run(w, 4, close);
    expect(done(w)).toBe(true);
    // What is done stays done, and is said only once.
    run(w, 4);
    expect(w.done.filter((t) => t.id === 'toAnimal')).toHaveLength(1);
  });
  it('takes all sixteen, and all of them have to hold on', () => {
    const few = cells(count - 1), restless = cells(count);
    run(few, 8, close);
    expect(done(few)).toBe(false);
    for (let i = 0; i < 6; i++) {
      run(restless, 1.4, close);
      run(restless, 1.6);
    }
    expect(done(restless)).toBe(false);
  });
});

describe('physiology', () => {
  it('starves a body that does nothing', () => {
    const w = run(make('protist', { harm: 1 }), 300);
    expect(w.you.alive).toBe(false);
    expect(w.events.some((e) => e.type === 'death')).toBe(true);
  });

  it('cooks a cell in the core of a plume', () => {
    const w = make('luca');
    const p = w.layout.plumes[0]!;
    w.creatures.length = 0;
    for (let i = 0; i < 240 && w.you.alive; i++) {
      w.you.x = p.x;
      w.you.z = p.z;
      w.you.y = w.layout.field.height(p.x, p.z) + 1.2;
      w.step(idle());
    }
    expect(w.events.some((e) => e.type === 'hurt' && e.cause === 'heat')).toBe(true);
  });

  it('poisons anaerobes with oxygen, and catalase helps', () => {
    const hurt = (genome: string[]) => {
      const w = make('archaeon', { genome, age: 1, start: 0.5 });
      w.creatures.length = 0;
      const top = w.layout.field.height(0, 0) + 1.5;
      for (let i = 0; i < 300; i++) {
        w.you.x = w.you.z = 0;
        w.you.y = top;
        w.step(idle());
      }
      return w.body.maxHealth - w.you.health;
    };
    const naked = hurt([]), armed = hurt(['catalase', 'sod']);
    expect(naked).toBeGreaterThan(5);
    expect(armed).toBeLessThan(naked);
  });

  it('feeds cyanobacteria by day and not by night', () => {
    const gain = (start: number) => {
      const w = make('cyano', { start });
      w.creatures.length = 0;
      w.you.energy = 40;
      run(w, 4);
      return w.you.energy - 40;
    };
    expect(gain(0.45)).toBeGreaterThan(gain(0.95));
    expect(gain(0.95)).toBeLessThan(0);
  });

  it('dries out on land and recovers in water', () => {
    const w = make('tetrapod');
    w.creatures.length = 0;
    const F = w.layout.field;
    let x = 0;
    while (F.height(x, 0) < 1.2 && x < w.tile / 2) x += 1;
    for (let i = 0; i < 600; i++) {
      w.you.x = x;
      w.you.z = 0;
      w.step(idle());
    }
    expect(w.here.water).toBe(0);
    expect(w.you.moisture).toBeLessThan(0.9);
    const dry = w.you.moisture;
    w.you.x = w.you.z = 0;
    w.you.y = -4;
    run(w, 2);
    expect(w.you.moisture).toBeGreaterThan(dry);
  });

  it('makes larger bodies hungrier and tougher', () => {
    const small = make('arthropod'), big = make('arthropod', { genome: ['giant'] });
    expect(big.body.upkeep).toBeGreaterThan(small.body.upkeep);
    expect(big.body.maxHealth).toBeGreaterThan(small.body.maxHealth);
    expect(big.body.upkeep / small.body.upkeep).toBeLessThan(big.body.scale ** 3);
  });
});

describe('ecology', () => {
  it('lets hunters breed faster prey', () => {
    const w = make('chordate', { seed: 11 });
    w.you.grace = 1e9;
    const before = w.genes('haikouichthys')!;
    // Remove the slowest shoaling fish again and again, as a hunter would.
    const prey = () => w.creatures.filter((c) => c.sp.id === 'haikouichthys');
    for (let k = 0; k < 160; k++) {
      const slow = prey().sort((a, b) => a.gSpeed - b.gSpeed)[0]!;
      (w as unknown as { replace(c: unknown): void }).replace(slow);
    }
    expect(w.genes('haikouichthys')!.speed).toBeGreaterThan(before.speed);
  });
});
