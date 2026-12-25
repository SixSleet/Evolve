import { describe, expect, it } from 'vitest';
import { classOf, CLASSES } from '../../src/sim/classes';
import { keepLaw, LAWS, seenLaws, Watch, type LawId } from '../../src/sim/realm/laws';
import type { News, Realm } from '../../src/sim/realm/realm';
import { keepRealm, restoreRealm } from '../../src/sim/realm/save';
import { SPECIES, sprouts } from '../../src/sim/realm/split';
import { TURNS } from '../../src/sim/realm/turns';
import { load, save, type Store } from '../../src/sim/run';
import { bot, play } from '../../src/sim/realm/bot';
import { GLYPHS } from '../../src/ui/glyphs';
import { readFileSync } from 'node:fs';
import { home, live, make, next, put, STEP } from './realm';

const memory = (): Store => {
  const m = new Map<string, string>();
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => void m.set(k, v), removeItem: (k) => void m.delete(k) };
};
/** Lets time pass as the game does: first the news, then a look at the map. */
function watch(r: Realm, w: Watch, secs: number, each?: () => void): LawId[] {
  const out: LawId[] = [];
  for (let t = 0; t < secs && !r.over; t += STEP * 6) {
    const news: News[] = live(r, STEP * 6, each);
    out.push(...news.flatMap((n) => w.tell(n)), ...w.look());
  }
  return [...new Set(out)];
}
const free = (r: Realm) => next(r, home(r), (i) => r.owner[i]! < 0 && r.fits[0]![i]! > 0.8);
/** Two species of yours, in two places. */
function two() {
  const r = make('luca', { quiet: true }), a = home(r), b = free(r);
  r.you.run.points = 60;
  put(r, a, 0, 16);
  put(r, b, 0, 14);
  live(r, STEP);
  const w = new Watch(r);
  w.look();
  const c = r.branch(b, sprouts(r, b)[0]!)!;
  return { r, w, a, b, c };
}

describe('how evolution works', () => {
  it('gives each a name, a picture, something to do and a story', () => {
    const sheet = readFileSync('src/ui/glyphs.svg', 'utf8');
    expect(new Set(LAWS.map((l) => l.id)).size).toBe(LAWS.length);
    expect(Object.keys(GLYPHS).length).toBe(12);
    for (const l of LAWS) {
      expect(sheet, l.id).toContain(`id="${l.sign}"`);
      for (const t of [l.how, l.text]) expect(t, l.id).toMatch(/^[A-Z0-9].*\.$/);
    }
  });
  it('sees a few founders, but not half of the people', () => {
    for (const [n, seen] of [[3, true], [9, false]] as const) {
      const r = make('luca', { quiet: true }), to = free(r), w = new Watch(r);
      put(r, home(r), 0, 18);
      live(r, STEP);
      r.send(0, { places: [home(r)] }, to, n / 18);
      expect(watch(r, w, 14).includes('founders'), `${n}`).toBe(seen);
    }
  });
  it('sees a gene that closes ways, and one that opens places', () => {
    const r = make('luca', { quiet: true }), w = new Watch(r), sign = Object.values(CLASSES.luca)[0]!.sign;
    r.known.fill(true);
    r.you.run.points = 60;
    w.look();
    const small = r.mutate(r.you, 'pili')!;
    expect(small).toContain('pili');
    expect(live(r, STEP).flatMap((n) => w.tell(n))).not.toContain('tradeoff');
    r.mutate(r.you, sign);
    expect(classOf('luca', r.you.run.genome)).toBeTruthy();
    expect(live(r, STEP).flatMap((n) => w.tell(n))).toContain('tradeoff');
    // Whatever opens three places at once counts, whichever gene it is.
    r.fits[0]!.fill(0);
    w.look();
    r.fits[0]!.fill(1, 0, 2);
    expect(w.tell({ t: 'mutated', c: 0, ids: ['pili'] })).toEqual([]);
    r.fits[0]!.fill(1, 0, 3);
    expect(w.tell({ t: 'mutated', c: 0, ids: ['pili'] })).toContain('innovation');
  });
  it('sees species of your own: a second one, a third one, and two in one place', () => {
    const { r, w, a, b, c } = two();
    expect(r.news.splice(0).flatMap((n) => w.tell(n))).toEqual(['speciation']);
    expect(w.look()).not.toContain('partition');
    put(r, a, c.i, 6, false);
    live(r, STEP);
    expect(w.look()).toContain('partition');
    expect(w.look()).not.toContain('radiation');
    const third = next(r, b, (i) => i !== a && r.fits[0]![i]! > 0.6);
    put(r, third, 0, 14);
    live(r, STEP);
    r.you.run.points = 60;
    expect(r.branch(third, sprouts(r, third)[0]!)).toBeTruthy();
    expect(r.line).toHaveLength(SPECIES);
    expect(w.look()).toContain('radiation');
    expect(w.tell({ t: 'leap', c: 0, road: null as never, band: 16 })).toEqual(['relict']);
  });
  it('sees too many in one place, a species that comes back, and one that is everywhere', () => {
    const r = make('luca', { quiet: true }), h = home(r), w = new Watch(r), room = r.room[0]![h]!;
    put(r, h, 0, Math.ceil(room * 2.2));
    live(r, STEP);
    expect(w.look()).toContain('overshoot');
    put(r, h, 0, 4);
    live(r, STEP);
    expect(w.look()).toEqual([]);
    put(r, h, 0, 40);
    live(r, STEP);
    expect(w.look()).not.toContain('bottleneck');
    put(r, h, 0, 64);
    live(r, STEP);
    expect(w.look()).toContain('bottleneck');
    r.owner.fill(-1);
    r.owner.fill(0, 0, 11);
    expect(w.look()).not.toContain('everywhere');
    r.owner.fill(0, 0, 12);
    expect(w.look()).toContain('everywhere');
  });
  it('sees who left before a disaster, and who came first afterwards', () => {
    const r = make('luca', { quiet: true }), w = new Watch(r), h = home(r), to = free(r);
    put(r, h, 0, 20);
    live(r, STEP);
    const t = r.turns.tell('eruption');
    t.places.splice(0, Infinity, h);
    expect(watch(r, w, 0.5)).toEqual([]);
    r.send(0, { places: [h] }, to, 1);
    const seen = watch(r, w, t.kind.warn + 1);
    expect(seen).toContain('migration');
    r.owner[h] = -1;
    const back = watch(r, w, t.kind.life + 1);
    expect(back).not.toContain('succession');
    r.send(0, { places: [to] }, h, 0.6);
    expect(watch(r, w, 14)).toContain('succession');
  });
  it('does not call it leaving when those who lived there are dead', () => {
    const r = make('luca', { quiet: true }), w = new Watch(r), h = home(r), to = free(r);
    put(r, h, 0, 3);
    put(r, to, 0, 12);
    live(r, STEP);
    const t = r.turns.tell('eruption');
    t.places.splice(0, Infinity, h);
    r.send(0, { places: [h] }, to, 1);
    expect(watch(r, w, t.kind.warn + 1), 'three are too few to speak of').not.toContain('migration');
  });
  it('sees a virus that you outlive, but not one that came for others', () => {
    for (const host of [0, 2]) {
      const r = make('luca', { rivals: 1 }), w = new Watch(r);
      r.turns.next = r.hunters.next = Infinity;
      put(r, home(r), 0, 20);
      live(r, STEP);
      const t = r.turns.tell(TURNS.vent.find((k) => k.virus)!.id);
      t.host = host;
      expect(w.tell({ t: 'turn', turn: t, state: 'over' }).includes('resistance')).toBe(host === 0);
    }
  });
  it('sees others beaten, a hunter brought down and the end', () => {
    const r = make('luca', { rivals: 2 }), w = new Watch(r), rival = r.clades.find((c) => c.side === 'rival')!;
    expect(w.tell({ t: 'gone', c: rival.i })).toEqual(['exclusion']);
    expect(w.tell({ t: 'gone', c: 0, lead: 0 })).toEqual([]);
    for (let k = 1; k < 8; k++) expect(w.tell({ t: 'took', place: 1, by: 0, from: rival.i }), `${k}`).toEqual([]);
    expect(w.tell({ t: 'took', place: 1, by: 0, from: rival.i })).toEqual(['queen']);
    expect(w.tell({ t: 'took', place: 1, by: rival.i, from: 0 })).toEqual([]);
    expect(w.tell({ t: 'hunter', hunter: null as never, what: 'felled', by: 0 })).toEqual(['numbers']);
    expect(w.tell({ t: 'hunter', hunter: null as never, what: 'felled', by: rival.i })).toEqual([]);
    expect(w.tell({ t: 'over' })).toEqual(['extinction']);
    expect(w.tell({ t: 'leap', c: 0, road: null as never, band: 16 }), 'nobody stays behind').toEqual([]);
  });
  it('is kept with the line, by all of its species, and on this computer', () => {
    const store = memory(), { r, c } = two();
    r.you.run.laws.push('speciation');
    expect(c.run.laws).toEqual(['speciation']);
    save(r.you.run, store);
    keepRealm(r, store);
    const run = load(store)!, back = make('luca', { quiet: true, run });
    expect(run.laws).toEqual(['speciation']);
    expect(restoreRealm(back, store)).toBe(true);
    back.clades[c.i]!.run.laws.push('radiation');
    expect(back.you.run.laws).toEqual(['speciation', 'radiation']);
    keepLaw(store, 'queen');
    keepLaw(store, 'founders');
    keepLaw(store, 'queen');
    expect(seenLaws(store)).toEqual(['founders', 'queen']);
    store.setItem('evolve.laws.v1', '{oh');
    expect(seenLaws(store)).toEqual([]);
    // A line that was saved before there was such a list has seen nothing yet.
    store.setItem('evolve.run.v1', store.getItem('evolve.run.v1')!.replace(/"laws":\[[^\]]*\],?/, ''));
    expect(load(store)!.laws).toEqual([]);
  });
  it('happens in ordinary play, a few of them on every map', () => {
    const all = new Set<LawId>();
    for (const [k, l] of (['luca', 'protist', 'chordate', 'fish'] as const).entries()) {
      const r = make(l, { seed: 3 + k }), w = new Watch(r), b = bot(3, 2), seen = new Set<LawId>();
      for (const id of watch(r, w, 200, () => play(r, b, STEP))) seen.add(id);
      expect(seen.size, l).toBeGreaterThan(3);
      for (const id of seen) all.add(id);
    }
    expect(all.size).toBeGreaterThan(8);
  });
});
