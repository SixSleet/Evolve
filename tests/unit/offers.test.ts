import { describe, expect, it } from 'vitest';
import { Rng } from '../../src/core/rng';
import { classOf } from '../../src/sim/classes';
import { LINEAGE_LIST } from '../../src/sim/lineages';
import { goalAhead, offers, type Offer } from '../../src/sim/offers';
import { cross, newRun, openRoads, readyRoads, type Run } from '../../src/sim/run';
import { formOf, isLetter, journey, keyOf, lengthOf, WEB } from '../../src/sim/web/rules';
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

  it('whoever asks for others gets others, as long as there are any', () => {
    let none = 0;
    for (const { id } of LINEAGE_LIST) for (let seed = 1; seed <= 12; seed++) {
      const run: Run = { ...newRun(seed), lineage: id }, rng = new Rng(seed * 11);
      for (let k = 0; k < 7; k++) {
        const now = offers(run, k).map((o) => o.id), all = offers(run, k, 99).map((o) => o.id), next = offers(run, k + 1, 3, now).map((o) => o.id);
        expect(new Set(next).size).toBe(next.length);
        expect(next).toHaveLength(now.length);
        if (all.some((o) => !now.includes(o))) expect(next.some((o) => !now.includes(o)), `${id} ${seed} ${run.genome.join(' ')}`).toBe(true);
        else none++;
        wander(run, rng, 2);
      }
    }
    // That there are none is rare.
    expect(none).toBeLessThan(60);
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

describe('a goal of your own', () => {
  const far = [...WEB.spots.values()].filter((s) => s.tier !== 'letter' && s.key !== formOf('luca') && journey(newRun(6), s.key));

  it('is the first card, or the next gene on the way to it is', () => {
    for (const s of far) {
      const run = { ...newRun(6), aim: s.key }, [first, ...rest] = offers(run) as [Offer, ...Offer[]], steps = journey(run, s.key)!.laps[0]!.steps;
      expect(first.goal, s.key).toBe(true);
      expect(first.id).toBe(steps.find((id) => !isLetter(id)));
      expect(rest.some((o) => o.goal || o.id === first.id)).toBe(false);
      // Whatever else is asked for, it stays.
      expect(offers(run, 3)[0]!.id).toBe(first.id);
    }
    expect(far.length).toBeGreaterThan(200);
  });

  it('is reached by taking the first card again and again', () => {
    const run: Run = { ...newRun(6), aim: keyOf('luca', '=toVents') };
    let cards = 0;
    for (let o = offers(run)[0]; o?.goal; o = offers(run)[0], cards++) grow(run, o.id);
    expect(cards).toBeGreaterThan(1);
    expect(readyRoads(run).map((t) => t.id)).toEqual(['toVents']);
    expect(goalAhead(run)).toBe(true);
  });

  it('is kept through a great step as long as it lies ahead, and dropped once it is reached or out of reach', () => {
    const run: Run = { ...newRun(6), aim: 'fish/' }, to = (id: string) => openRoads(run).find((t) => t.id === id)!;
    grow(run, ...to('toArchaeon').needs);
    cross(run, to('toArchaeon'));
    expect(goalAhead(run)).toBe(true);
    expect(offers(run)[0]!.goal).toBe(true);
    // Those who live on light never become fish.
    const green: Run = { ...newRun(6), aim: 'fish/' };
    grow(green, ...openRoads(green).find((t) => t.id === 'toCyano')!.needs);
    expect(offers(green).some((o) => o.goal)).toBe(false);
    cross(green, openRoads(green).find((t) => t.id === 'toCyano')!);
    expect(goalAhead(green)).toBe(false);
    expect(goalAhead({ ...run, aim: formOf('archaeon') })).toBe(false);
    expect(goalAhead({ ...run, aim: keyOf('archaeon', run.genome[0]!) })).toBe(false);
  });
});
