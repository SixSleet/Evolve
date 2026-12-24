import { describe, expect, it } from 'vitest';
import { Coach, NOTHING_DONE, type Deeds } from '../../src/game/coach';
import type { Realm } from '../../src/sim/realm/realm';
import type { Store } from '../../src/sim/run';
import { home, make, next, put } from './realm';

const store = (): Store => {
  const d = new Map<string, string>();
  return { getItem: (k) => d.get(k) ?? null, setItem: (k, v) => void d.set(k, v), removeItem: (k) => void d.delete(k) };
};
/** Waits until something is said, or for a while. */
const listen = (c: Coach, s: { r: Realm; d: Deeds; can: boolean }, secs = 8): string => {
  let text = '';
  for (let k = 0; k < secs * 10 && !text; k++) text = c.step(s, 0.1);
  return text;
};
const start = (kept = store()) => ({ c: new Coach(kept), kept, s: { r: make('luca', { quiet: true }), d: NOTHING_DONE(), can: false } });

describe('the first minutes', () => {
  it('begin with how to send them, and it stays until they have been sent', () => {
    const { c, s } = start();
    expect(listen(c, s)).toMatch(/blue ones are yours/);
    expect(c.hint).toBe(true);
    for (let k = 0; k < 200; k++) expect(c.step(s, 0.1)).toMatch(/blue/);
    s.d.sent = 1;
    expect(c.step(s, 0.1)).toBe('');
    expect(listen(c, s)).toMatch(/full ring/);
    expect(c.hint).toBe(false);
  });
  it('tell of a mutation as soon as there is one, and come back to what was said before', () => {
    const { c, s } = start();
    s.d.sent = 1;
    expect(listen(c, s)).toMatch(/full ring/);
    s.can = true;
    expect(c.step(s, 0.1)).toMatch(/full ring|mutation/);
    expect(c.step(s, 0.1)).toMatch(/You have a mutation/);
    s.d.cards = 1;
    expect(c.step(s, 0.1)).toBe('');
    expect(listen(c, s)).toMatch(/full ring/);
  });
  it('warn of what is coming to one of your places, and not of what is not', () => {
    const { c, s } = start(), t = s.r.turns.tell('eruption');
    s.d.sent = s.d.cards = 1;
    t.places = [next(s.r, home(s.r), (i) => !s.r.n[0]![i])];
    expect(listen(c, s)).toMatch(/full ring/);
    t.places = [home(s.r)];
    c.step(s, 0.1);
    expect(c.step(s, 0.1)).toMatch(/Something bad is coming/);
  });
  it('say nothing twice, not even the next time the game is opened', () => {
    const { c, s, kept } = start();
    listen(c, s);
    s.d.sent = 1;
    c.step(s, 0.1);
    const again = new Coach(kept);
    expect(listen(again, { ...s, d: NOTHING_DONE() })).not.toMatch(/blue ones/);
  });
  it('end at some point: everything has been said', () => {
    const { c, s } = start(), said = new Set<string>();
    s.r.time = 100;
    for (const p of s.r.places.slice(0, 5)) put(s.r, p.i, 0, 4);
    for (let k = 0; k < 6000; k++) {
      const t = c.step(s, 0.1);
      if (t) said.add(t);
      if (k > 400) Object.assign(s.d, { sent: 9, cards: 9, panned: 9, zoomed: 9, powers: 9, paused: 9, all: 9 });
    }
    expect(said.size).toBeGreaterThan(0);
    expect(listen(c, s, 60)).toBe('');
  });
  it('can be sent away for good', () => {
    const { c, s, kept } = start();
    c.stop();
    expect(listen(c, s, 20)).toBe('');
    expect(listen(new Coach(kept), s, 20)).toBe('');
  });
});
