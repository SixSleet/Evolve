import { describe, expect, it } from 'vitest';
import { CLOSE, Leap, OPEN, TURN } from '../../src/game/leap';

const DT = 1 / 30;
/** Takes a leap whose next place is ready after so many seconds, and keeps the books. */
function take(from: number, to: number, ready: number) {
  const leap = new Leap(from, to), log: { t: number; due: string; haze: number; turn: number; year: number }[] = [], years: number[] = [leap.year];
  let t = 0;
  while (leap.part !== 'over' && t < 200) {
    t += DT;
    const due = leap.step(DT, t >= ready);
    if (due) log.push({ t, due, haze: leap.haze, turn: leap.turn, year: leap.year });
    years.push(leap.year);
  }
  return { log, years, t };
}

describe('a leap through time', () => {
  for (const [name, ready] of [['ready before it begins', 0], ['ready while the haze closes', 1], ['ready only after a while', 9], ['ready only after a minute', 60]] as const) {
    it(`runs from one year to the other and never back, ${name}`, () => {
      const { years, log } = take(4150, 2450, ready);
      expect(years[0]).toBe(4150);
      for (let i = 1; i < years.length; i++) expect(years[i]!).toBeLessThanOrEqual(years[i - 1]!);
      expect(years.at(-1)).toBeCloseTo(2450, 6);
      expect(log.map((x) => x.due)).toEqual(['arrive', 'land', 'over']);
    });
  }

  it('changes places only while the haze hides everything, and not before the next one is ready', () => {
    for (const ready of [0, 1, 9]) {
      const [arrive, land, over] = take(635, 530, ready).log;
      expect(arrive!.haze).toBe(1);
      expect(arrive!.turn).toBe(0);
      expect(arrive!.t).toBeGreaterThanOrEqual(Math.max(CLOSE, ready));
      expect(land!.haze).toBe(1);
      expect(land!.turn).toBe(1);
      expect(land!.year).toBeCloseTo(530, 6);
      expect(over!.haze).toBe(0);
    }
  });

  it('is short when the next place is ready', () => {
    const { t, log } = take(425, 410, 0);
    expect(t).toBeLessThan(CLOSE + TURN + OPEN + 0.3);
    // The body is yours again before the haze has lifted altogether.
    expect(log[1]!.t).toBeLessThan(4.2);
  });

  it('goes on moving while it waits', () => {
    const { years } = take(4150, 2450, 30), at = (s: number) => years[Math.round(s / DT)]!;
    for (let s = 2; s < 8; s++) expect(at(s) - at(s + 1)).toBeGreaterThan(0);
    expect(at(29)).toBeGreaterThan(2450 + 0.25 * 1700);
  });
});
