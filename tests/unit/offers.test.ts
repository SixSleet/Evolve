import { describe, expect, it } from 'vitest';
import { Rng } from '../../src/core/rng';
import { classOf } from '../../src/sim/classes';
import { LINEAGE_LIST } from '../../src/sim/lineages';
import { offers } from '../../src/sim/offers';
import { newRun, openRoads, readyRoads, type Run } from '../../src/sim/run';
import { journey, lengthOf, WEB } from '../../src/sim/web/rules';
import { grow, wander } from './grow';

describe('goals to choose from', () => {
  it.each(LINEAGE_LIST.map((l) => l.id))('there are always some for %s, all different and within reach', (id) => {
    for (let seed = 1; seed <= 14; seed++) {
      const run: Run = { ...newRun(seed), lineage: id }, rng = new Rng(seed * 7);
      for (let k = 0; k < 7; k++) {
        const list = offers(run), open = openRoads(run);
        if (!k) expect(list, `${id} ${seed}`).toHaveLength(3);
        expect(new Set(list.map((o) => o.id)).size).toBe(list.length);
        for (const o of list) {
          expect(run.genome).not.toContain(o.id);
          expect(WEB.spots.get(o.key)?.id).toBe(o.id);
          expect(o.steps).toBeGreaterThan(0);
          expect(lengthOf(journey(run, o.key)!.laps), `${id} ${o.id}`).toBe(o.steps);
          // None of them is a dead end.
          expect(o.closes.length).toBeLessThan(open.length);
        }
        // Whoever knows its road is always offered the way there, until everything is in place.
        const mine = classOf(id, run.genome);
        if (mine && open.length && !readyRoads(run).length) expect(list.some((o) => o.to?.id === mine.road), `${id} ${seed} ${run.genome.join(' ')}`).toBe(true);
        wander(run, rng, 4);
      }
    }
  });

  it('while the class is open they lie on different roads', () => {
    for (const { id } of LINEAGE_LIST) {
      const run = { ...newRun(3), lineage: id }, roads = offers(run).map((o) => o.to?.id).filter(Boolean);
      expect(roads.length, id).toBeGreaterThanOrEqual(2);
      expect(new Set(roads).size).toBe(roads.length);
    }
  });

  it('are the same until something changes or others are asked for', () => {
    const run = newRun(4), ids = (turn = 0) => offers(run, turn).map((o) => o.id).join(' ');
    expect(ids()).toBe(ids());
    expect(new Set([ids(0), ids(1), ids(2), ids(3)]).size).toBeGreaterThan(1);
    const before = ids(), [first] = offers(run) as [ReturnType<typeof offers>[0]];
    grow(run, first.id);
    expect(ids()).not.toBe(before);
    expect(ids()).not.toContain(first.id);
  });
});
