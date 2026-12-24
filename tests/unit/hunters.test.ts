import { describe, expect, it } from 'vitest';
import { LINEAGE_LIST } from '../../src/sim/lineages';
import { HUNTERS } from '../../src/sim/realm/hunters';
import type { Realm } from '../../src/sim/realm/realm';
import { count, home, live, make, next, put } from './realm';

const HUNTED = LINEAGE_LIST.filter((l) => HUNTERS[l.stage].length), KINDS = HUNTED.flatMap((l) => HUNTERS[l.stage].map((k) => [l.id, k.id] as const));
/** A hunter that is about to arrive where some of you live. */
function hunt(r: Realm, id: string, n: number) {
  const at = r.places.find((p) => !p.perk && r.fits[0]![p.i]! > 0.9)!.i;
  r.units.length = 0;
  r.room[0]![at] = 60;
  put(r, at, 0, n);
  const h = r.hunters.come(id);
  Object.assign(h, { at, x: r.places[at]!.x + 14, z: r.places[at]!.z });
  return { h, at };
}

describe('hunters', () => {
  it('only live where there were any', () => {
    for (const l of LINEAGE_LIST) {
      const r = make(l.id), none = !HUNTERS[l.stage].length;
      expect(r.hunters.next === Infinity, l.id).toBe(none);
      if (!none) expect(r.hunters.next).toBeGreaterThan(30);
    }
  });
  it.each(KINDS)('of %s: %s takes one after the other, and moves on', (l, id) => {
    const r = make(l, { quiet: true }), { h, at } = hunt(r, id, 6);
    // Nobody is born meanwhile.
    r.room[0]![at] = 6;
    const times: number[] = [];
    live(r, 40, () => void (h.state === 'hunt' && count(r, 0, at) < 6 - times.length && times.push(r.time)));
    expect(times.length).toBeGreaterThan(1);
    // Never two at once.
    times.slice(1).forEach((t, i) => expect(t - times[i]!).toBeGreaterThan(h.kind.bite * 0.9));
    expect(h.hp).toBe(1);
  });
  it.each(KINDS)('of %s: %s can be brought down by a crowd, and there is something in it for them', (l, id) => {
    const r = make(l, { quiet: true }), { h, at } = hunt(r, id, 45), before = r.you.run.points;
    h.kind = { ...h.kind, stay: 90 };
    const seen = live(r, 60, () => { for (const u of r.units) if (u.dead) u.dead = false; });
    expect(h.state).toBe('dead');
    expect(seen).toContainEqual(expect.objectContaining({ t: 'hunter', what: 'felled', by: 0 }));
    expect(seen).toContainEqual(expect.objectContaining({ t: 'point', why: 'hunter', n: 3, place: at }));
    expect(r.you.run.points).toBeGreaterThanOrEqual(before + 3);
  });
  it('find nobody where everybody has left', () => {
    const r = make('chordate', { quiet: true }), { h, at } = hunt(r, 'opabinia', 12), to = next(r, at, (i) => r.fits[0]![i]! > 0.9);
    r.room[0]![to] = 60;
    r.send(0, { places: [at] }, to, 1);
    live(r, 8);
    expect(r.total(0)).toBeGreaterThanOrEqual(12);
    expect(h.at).not.toBe(at);
  });
  it('do not wait at the door when a saved habitat is opened again', () => {
    const r = make('fish', { seed: 4 }), again = make('fish', { seed: 4 });
    r.time = 400;
    expect(again.thaw(JSON.parse(JSON.stringify(r.freeze())))).toBe(true);
    expect(again.hunters.next).toBeGreaterThan(430);
    expect(count(again, 0, home(again))).toBe(14);
  });
});
