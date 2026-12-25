import { describe, expect, it } from 'vitest';
import { bandsOf, NOTHING, odds, Orders, type Spotted } from '../../src/game/orders';
import { act } from '../../src/sim/realm/acts';
import type { Power } from '../../src/sim/realm/powers';
import type { Realm } from '../../src/sim/realm/realm';
import { count, home, live, make, next, put, STEP } from './realm';

const sum = (m: ReadonlyMap<number, number>) => [...m.values()].reduce((a, b) => a + b, 0);
const PLAIN = { shift: false, ctrl: false }, SHIFT = { shift: true, ctrl: false }, CTRL = { shift: false, ctrl: true };
const at = (place: number): Spotted => ({ ...NOTHING, place }), on = (band: number): Spotted => ({ ...NOTHING, band }), ground = (x: number, z: number): Spotted => ({ ...NOTHING, ground: { x, z } });

/** A map with two places of yours, and somebody at the mouse. */
function desk() {
  const r = make('luca', { quiet: true }), a = home(r), b = next(r, a, (i) => r.fits[0]![i]! > 0.9), c = next(r, b, (i) => i !== a);
  put(r, a, 0, 20);
  put(r, b, 0, 12);
  live(r, STEP);
  const log: string[] = [], frame = { places: [] as number[], bands: [] as number[] };
  const o = new Orders(r, { ask: (a) => act(r, r.me, a), sent: (n) => log.push(`sent ${n}`), picked: () => log.push('picked'), used: (p, i) => log.push(`${p.id} ${i}`), within: () => frame });
  const click = (s: Spotted, m = PLAIN) => { o.press(s, 0, 0); o.release(s, m, false); };
  const drag = (from: Spotted, to: Spotted, m = PLAIN) => { o.press(from, 0, 0); o.draw(to, 80, 40); o.release(to, m, true); };
  const left = (i: number) => count(r, 0, i);
  return { r, o, a, b, c, log, frame, click, drag, left };
}
const coming = (r: Realm, to: number) => r.units.filter((u) => u.go && u.at === to).length;

describe('with the mouse', () => {
  it('drawing from one place to another sends half of them, all with Shift, a quarter with Ctrl', () => {
    for (const [m, n] of [[PLAIN, 10], [SHIFT, 20], [CTRL, 5]] as const) {
      const { r, a, c, drag, left, log } = desk();
      drag(at(a), at(c), m);
      expect(coming(r, c)).toBe(n);
      expect(left(a)).toBe(20 - n);
      expect(log).toEqual([`sent ${n}`]);
    }
  });
  it('the buttons for a quarter, half and all change what a plain drag sends', () => {
    const { r, o, a, c, drag } = desk();
    o.share = 1;
    drag(at(a), at(c));
    expect(coming(r, c)).toBe(20);
  });
  it('says before you let go how many will go, and then exactly so many do', () => {
    const { r, o, a, b, c, drag } = desk();
    for (const share of [0.25, 0.5, 1]) expect(sum(o.going({ places: [a, b], bands: [] }, share))).toBe(Math.max(1, Math.round(20 * share)) + Math.max(1, Math.round(12 * share)));
    const n = sum(o.going({ places: [a], bands: [] }, o.share, c));
    drag(at(a), at(c));
    expect(coming(r, c)).toBe(n);
    // Whoever lives there already does not go.
    expect(sum(o.going({ places: [b], bands: [] }, 1, b))).toBe(0);
  });
  it('a click picks a place, another click lets go of it, and Shift picks more', () => {
    const { o, a, b, click } = desk();
    click(at(a));
    expect([...o.places]).toEqual([a]);
    click(at(b));
    expect([...o.places]).toEqual([b]);
    click(at(a), SHIFT);
    expect([...o.places].sort()).toEqual([a, b].sort());
    click(at(a), SHIFT);
    expect([...o.places]).toEqual([b]);
    click(at(b));
    expect(o.any).toBe(false);
  });
  it('whoever is picked goes where you click next, or where you click with the right button', () => {
    const { r, o, a, c, click } = desk();
    click(at(a));
    click(at(c));
    expect(coming(r, c)).toBe(10);
    o.order(at(c), SHIFT);
    expect(coming(r, c)).toBe(20);
  });
  it('drawing from one that is picked takes everybody who is picked along', () => {
    const { r, a, b, c, click, drag } = desk();
    click(at(a));
    click(at(b), SHIFT);
    drag(at(b), at(c), SHIFT);
    expect(coming(r, c)).toBe(32);
  });
  it('a click on nothing lets go of everybody and sends nobody', () => {
    const { r, o, a, click } = desk();
    click(at(a));
    click(ground(4, 4));
    expect(o.any).toBe(false);
    expect(r.units.some((u) => u.go)).toBe(false);
  });
  it('a frame picks what is in it, and Shift adds to what was picked', () => {
    const { o, a, b, frame, drag } = desk();
    frame.places = [a];
    drag(ground(0, 0), ground(9, 9));
    expect([...o.places]).toEqual([a]);
    frame.places = [b];
    drag(ground(0, 0), ground(9, 9), SHIFT);
    expect(o.places.size).toBe(2);
    drag(ground(0, 0), ground(9, 9));
    expect([...o.places]).toEqual([b]);
  });
  it('a group on its way can be sent elsewhere, all of it', () => {
    const { r, o, a, b, c, drag } = desk();
    drag(at(a), at(c));
    const [band] = bandsOf(r, (k) => k === 0);
    expect(band).toMatchObject({ n: 10, to: c });
    drag(on(band!.id), at(b));
    expect(coming(r, c)).toBe(0);
    expect(coming(r, b)).toBe(10);
    expect(sum(o.going({ places: [], bands: [r.units.find((u) => u.go)!.band] }, 0.5))).toBe(10);
  });
  it('sent into the dark they settle in the place that lies there', () => {
    const { r, a, c, drag } = desk(), p = r.places[c]!;
    drag(at(a), ground(p.x + 2, p.z));
    expect(coming(r, c)).toBe(10);
  });
  it('letting go where it began does nothing', () => {
    const { r, a, drag, log } = desk();
    drag(at(a), at(a));
    expect(r.units.some((u) => u.go)).toBe(false);
    expect(log).toEqual([]);
  });
  it('a power goes to the place that is clicked, and the right button puts it away', () => {
    const { o, a, b, click, log } = desk(), p = { id: 'pili' } as Power;
    o.aiming = p;
    click(at(a));
    expect(log).toEqual([`pili ${a}`]);
    expect(o.aiming).toBeNull();
    o.aiming = p;
    o.order(at(b), PLAIN);
    expect(o.aiming).toBeNull();
    expect(log).toHaveLength(1);
  });
  it('those who have left or died are no longer picked', () => {
    const { r, o, a, c, click } = desk();
    click(at(a));
    r.send(0, { places: [a] }, c, 1);
    live(r, STEP);
    o.tidy();
    expect(o.any).toBe(false);
  });
  it('goes through your places, the largest first, and can take everybody', () => {
    const { o, a, b } = desk();
    expect(o.next()).toBe(a);
    expect(o.next()).toBe(b);
    expect(o.next()).toBe(a);
    o.everyone();
    expect(o.places.size).toBe(2);
  });
});

it('the arrow is right about how a fight would end', () => {
  const at = (come: number, there: number, seed: number) => {
    const r = make('chordate', { seed, quiet: true, rivals: 1 }), p = r.places.find((q) => !q.perk && r.fits[0]![q.i]! > 0.8)!.i;
    r.level = { ...r.level, wits: 1e9, vigour: 1 };
    for (const l of [r.room[0]!, r.room[2]!]) l[p] = 60;
    r.units.length = 0;
    put(r, p, 2, there);
    // Somebody has to be left, or it would be over.
    put(r, next(r, p), 0, 6);
    r.step(STEP);
    const q = odds(r, new Map([[0, come]]), p);
    put(r, p, 0, come, false);
    for (let k = 0; k < 90 / STEP && count(r, 0, p) && count(r, 2, p); k++) r.step(STEP);
    return { q, won: count(r, 0, p) > 0 };
  };
  const all = [[10, 20], [14, 18], [20, 18], [24, 16], [30, 14], [12, 26]].flatMap(([a, b]) => [1, 2, 3, 4].map((s) => at(a!, b!, s)));
  for (const f of all.filter((f) => f.q > 1.7)) expect(f.won, `odds of ${f.q.toFixed(2)}`).toBe(true);
  for (const f of all.filter((f) => f.q < 0.6)) expect(f.won, `odds of ${f.q.toFixed(2)}`).toBe(false);
  expect(all.filter((f) => f.q > 1.7).length).toBeGreaterThan(5);
  expect(all.filter((f) => f.q < 0.6).length).toBeGreaterThan(5);
  const empty = make('luca', { quiet: true }), p = home(empty);
  empty.units.length = 0;
  empty.step(STEP);
  expect(odds(empty, new Map([[0, 3]]), p)).toBe(Infinity);
});
