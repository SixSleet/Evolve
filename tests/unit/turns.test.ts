import { describe, expect, it } from 'vitest';
import { LINEAGE_LIST } from '../../src/sim/lineages';
import type { Realm } from '../../src/sim/realm/realm';
import { TURNS, type Turn } from '../../src/sim/realm/turns';
import type { StageId } from '../../src/sim/stages';
import type { LineageId } from '../../src/sim/trees';
import { TURN_SIGN } from '../../src/ui/realm/overlay';
import { count, home, live, make, put } from './realm';

const STAGES = Object.keys(TURNS) as StageId[], WHO = (s: StageId): LineageId => LINEAGE_LIST.find((l) => l.stage === s)!.id;
/** An event that begins at once in one place. */
function strike(r: Realm, id: string, place: number): Turn {
  const t = r.turns.tell(id);
  t.places = [place];
  t.at = r.time;
  return t;
}

describe.each(STAGES)('what the Earth does in the %s', (stage) => {
  it('is never always the same', () => {
    expect(TURNS[stage].length).toBeGreaterThanOrEqual(4);
    expect(new Set(TURNS[stage].map((k) => k.id)).size).toBe(TURNS[stage].length);
  });
  it.each(TURNS[stage].map((k) => k.id))('%s is announced, comes when it says, and passes', (id) => {
    const r = make(WHO(stage), { quiet: true }), t = r.turns.tell(id), { kind } = t;
    expect(kind.text.length).toBeLessThan(120);
    expect(kind.note.length).toBeGreaterThan(50);
    expect(TURN_SIGN[id], 'a sign').toBeDefined();
    expect(kind.warn).toBeGreaterThanOrEqual(12);
    expect(t.places.length).toBeGreaterThan(0);
    live(r, kind.warn - 1);
    expect(t.state).toBe('warn');
    live(r, 1.5);
    expect(t.state).toBe('on');
    // Whoever dies of it is not what this is about.
    const well = () => { for (const u of r.units) u.hp = 1; };
    live(r, kind.life, well);
    expect(t.state).toBe(kind.after ? 'after' : 'over');
    if (kind.after) live(r, kind.after.life + 1, well);
    expect(r.turns.list).toHaveLength(0);
  });
});

describe('an event', () => {
  it('does not come before you have settled in, and never the same twice in a row', () => {
    const r = make('luca', { quiet: true }), seen: { id: string; t: number }[] = [];
    r.turns.next = make('luca').turns.next;
    // Nobody can die of it.
    live(r, 420, () => { for (const u of r.units) u.hp = 1; }).forEach((n) => n.t === 'turn' && n.state === 'warn' && seen.push({ id: n.turn.kind.id, t: n.turn.told }));
    expect(seen[0]!.t).toBeGreaterThan(45);
    expect(seen.length).toBeGreaterThanOrEqual(7);
    seen.slice(1).forEach((s, i) => expect(s.id).not.toBe(seen[i]!.id));
  });
  it.each(STAGES.flatMap((s) => TURNS[s].filter((k) => k.harm).map((k) => [s, k.id] as const)))('in the %s: %s spares those who leave in time', (stage, id) => {
    const r = make(WHO(stage), { quiet: true }), at = home(r), other = r.places.filter((p) => r.fits[0]![p.i]! > 0.9 && p.i !== at).sort((a, b) => r.apart(a, r.places[at]!) - r.apart(b, r.places[at]!))[0]!.i, t = r.turns.tell(id);
    t.places = [at];
    r.room[0]![other] = 60;
    put(r, other, 0, 4);
    r.send(0, { places: [at] }, other, 1);
    live(r, t.kind.warn + t.kind.life + 1);
    expect(count(r, 0, other)).toBeGreaterThanOrEqual(18);
  });
  it.each([['vent', 'eruption', 6], ['cambrian', 'slide', 14]] as const)('in the %s: %s kills most of those who stay', (stage, id, most) => {
    const r = make(WHO(stage), { quiet: true }), at = r.places.find((p) => !p.perk && r.fits[0]![p.i]! > 0.9)!.i;
    put(r, at, 0, 20);
    strike(r, id, at);
    live(r, 7);
    expect(count(r, 0, at)).toBeLessThan(most);
  });
  it('leaves food behind where hot fluid broke out, and bodies made for heat can stay', () => {
    const left = (heat: number) => {
      const r = make('luca', { quiet: true }), at = r.places.find((p) => p.plume && r.fits[0]![p.i]! > 0.9 && p.i !== home(r))!.i;
      put(r, at, 0, 20);
      r.you.traits = { ...r.you.traits, heat };
      const usual = r.room[0]![at]!, t = strike(r, 'eruption', at);
      live(r, t.kind.life + 0.5);
      if (heat < 80) expect(r.room[0]![at]!).toBeGreaterThan(usual * 1.5);
      return count(r, 0, at);
    };
    expect(left(118)).toBeGreaterThan(left(74) + 8);
  });
  it('halves the food everywhere when the ice comes', () => {
    const r = make('protist', { quiet: true }), usual = r.room[0]!.slice(), t = r.turns.tell('ice');
    expect(t.places).toHaveLength(r.places.length);
    live(r, t.kind.warn + 1);
    r.room[0]!.forEach((v, i) => expect(v).toBeCloseTo(usual[i]! * 0.5, 3));
    live(r, t.kind.life);
    r.room[0]!.forEach((v, i) => expect(v).toBeCloseTo(usual[i]!, 3));
  });
  it('drives those with weak gills out of the hollows', () => {
    const r = make('animal', { quiet: true }), low = r.places.filter((p) => r.fits[0]![p.i]! > 0.9)[0]!, before = r.fits[0]![low.i]!;
    strike(r, 'stale', low.i);
    live(r, 0.5);
    expect(r.fits[0]![low.i]!).toBeLessThan(before - 0.4);
  });
  it('is known to whoever thinks of moving there', () => {
    const r = make('luca', { quiet: true }), t = r.turns.tell('eruption');
    for (const p of r.places) expect(!!r.turns.threatens(p.i)).toBe(t.places.includes(p.i));
  });
});

describe('a virus', () => {
  it('strikes the most common where they live closest together', () => {
    const r = make('luca', { quiet: true, rivals: 1 }), many = r.places.filter((p) => r.owner[p.i] === -1).slice(0, 8);
    for (const p of many) put(r, p.i, 2, 20);
    live(r, 0.1);
    const t = r.turns.tell('plague');
    for (const p of t.places) expect(r.n[2]![p]!).toBeGreaterThan(7);
    expect(t.places.length).toBeGreaterThan(1);
  });
  it('kills many, and those who are over it are safe', () => {
    const r = make('luca', { quiet: true }), at = r.places.find((p) => !p.perk && r.fits[0]![p.i]! > 0.9)!.i;
    r.room[0]![at] = 40;
    put(r, at, 0, 40);
    const t = strike(r, 'plague', at), fell = live(r, t.kind.life).filter((n) => n.t === 'fell').length, left = r.units.filter((u) => u.at === at);
    expect(fell).toBeGreaterThan(12);
    expect(left.length).toBeGreaterThan(8);
    // Most of those who are left are over it, were born safe, or are the young of such.
    expect(left.filter((u) => u.ill < 0).length).toBeGreaterThan(left.length * 0.6);
  });
  it('leaves somebody alive even where a species has only one place', () => {
    for (const id of ['luca', 'archaeon', 'animal', 'chordate', 'fish'] as const) for (const seed of [1, 2, 3, 4, 5, 6]) {
      const r = make(id, { seed, quiet: true }), t = strike(r, 'plague', home(r));
      live(r, t.kind.life + 1);
      expect(r.total(0), `${id} ${seed}`).toBeGreaterThan(1);
      expect(r.over).toBeNull();
    }
  });
  it('is a new one every time: having got over the last does not help', () => {
    const r = make('luca', { quiet: true }), at = home(r);
    r.room[0]![at] = 40;
    for (const u of put(r, at, 0, 40)) u.ill = -1;
    strike(r, 'plague', at);
    expect(live(r, 14).filter((n) => n.t === 'fell').length).toBeGreaterThan(5);
  });
  it('gets nowhere where everybody is immune', () => {
    const r = make('luca', { quiet: true }), at = r.places.find((p) => !p.perk && r.fits[0]![p.i]! > 0.9)!.i;
    r.room[0]![at] = 40;
    put(r, at, 0, 40);
    r.you.stats.immunity = 1;
    strike(r, 'plague', at);
    expect(live(r, 20).filter((n) => n.t === 'fell')).toHaveLength(0);
  });
});
