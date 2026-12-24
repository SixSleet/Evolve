import { describe, expect, it } from 'vitest';
import { LINEAGE_LIST } from '../../src/sim/lineages';
import { powerOf, powersOf, type PowerKind } from '../../src/sim/realm/powers';
import type { Realm } from '../../src/sim/realm/realm';
import { TREES, type LineageId } from '../../src/sim/trees';
import { icon } from '../../src/ui/icons';
import { count, home, live, make, next, put, STEP } from './realm';

const ALL = LINEAGE_LIST.flatMap(({ id }) => TREES[id].nodes.map((n) => ({ l: id, n, p: powerOf(id, n.id) }))).filter((q) => q.p);
/** Somebody who can do this. */
function able(kind: PowerKind, o: Parameters<typeof make>[1] = {}, who?: LineageId): { r: Realm; id: string } {
  const { l, p } = ALL.find((q) => q.p!.kind === kind && (!who || q.l === who))!, r = make(l, { quiet: true, ...o });
  r.you.run.genome.push(p!.id);
  r.refresh(r.you);
  return { r, id: p!.id };
}

describe('powers', () => {
  it('each belong to a gene, and every body plan has some', () => {
    for (const { id } of LINEAGE_LIST) expect(ALL.filter((q) => q.l === id).length, id).toBeGreaterThanOrEqual(2);
    expect(new Set(ALL.map((q) => q.p!.kind)).size).toBe(7);
    for (const q of ALL) expect(q.p!.label.length, q.p!.label).toBeLessThan(17);
    expect(icon).toBeTypeOf('function');
  });
  it('have to rest, and rest less when two genes do the same', () => {
    const { r, id } = able('sense');
    expect(r.use(r.you, id)).toBe(true);
    expect(r.use(r.you, id)).toBe(false);
    live(r, r.you.powers[0]!.wait + 0.5);
    expect(r.use(r.you, id)).toBe(true);
    const twice = (l: LineageId, a: string, b: string) => powersOf(l, [a, b]);
    const one = powersOf('arthropod', ['enroll'])[0]!, both = twice('arthropod', 'enroll', 'plough');
    expect(both).toHaveLength(1);
    expect(both[0]!.wait).toBeLessThan(one.wait * 0.7);
  });
  it('do nothing where there is nothing to do, and do not have to rest then', () => {
    for (const kind of ['poison', 'strike', 'hold', 'feed', 'rush'] as const) {
      const { r, id } = able(kind), empty = r.places.find((p) => !r.n[0]![p.i])!.i;
      live(r, STEP);
      expect(r.use(r.you, id, empty), kind).toBe(false);
      expect(r.you.ready.size, kind).toBe(0);
    }
  });
});

describe('what they say they do', () => {
  it('hurry: more than twice as fast for 6 seconds', () => {
    const way = (hurry: boolean) => {
      const { r, id } = able('rush'), at = home(r), far = [...r.places].sort((a, b) => r.apart(b, r.places[at]!) - r.apart(a, r.places[at]!))[0]!.i;
      r.send(0, { places: [at] }, far, 1);
      live(r, 1);
      const before = r.units.find((u) => u.c === 0)!, from = { x: before.x, z: before.z };
      if (hurry) expect(r.use(r.you, id)).toBe(true);
      live(r, 3);
      return r.apart(before, from);
    };
    expect(way(true) / way(false)).toBeGreaterThan(2);
  });
  it('poison: almost half of the health of everybody else, and hunters leave', () => {
    const { r, id } = able('poison', { rivals: 1 }), at = home(r);
    const foes = put(r, at, 2, 6, false);
    live(r, STEP);
    foes.forEach((u) => (u.hp = 1));
    expect(r.use(r.you, id, at)).toBe(true);
    for (const u of foes) expect(u.hp).toBeCloseTo(0.55, 1);
    expect(r.units.filter((u) => u.c === 0).every((u) => u.hp > 0.9)).toBe(true);
    const { r: q, id: gene } = able('poison', {}, 'alga'), h = q.hunters.come();
    Object.assign(h, { at: home(q), state: 'hunt', timer: 9, x: q.places[home(q)]!.x, z: q.places[home(q)]!.z });
    live(q, STEP);
    expect(q.use(q.you, gene, home(q))).toBe(true);
    expect(h.state).toBe('leave');
  });
  it('strike: each of you hits one enemy hard', () => {
    const { r, id } = able('strike', { rivals: 1 }), at = home(r), foes = put(r, at, 2, 5, false);
    live(r, STEP);
    foes.forEach((u) => (u.hp = 1));
    expect(r.use(r.you, id, at)).toBe(true);
    // Fourteen of you, five of them: more than two blows each.
    expect(foes.every((u) => u.hp < 0)).toBe(true);
  });
  it('shut in: nothing gets through for 9 seconds, and nobody is born', () => {
    const { r, id } = able('hold', { rivals: 1 }), at = home(r);
    r.level = { ...r.level, wits: 1e9 };
    put(r, at, 2, 30, false);
    live(r, STEP);
    expect(r.use(r.you, id, at)).toBe(true);
    const n = count(r, 0, at);
    live(r, 8.8);
    expect(count(r, 0, at)).toBe(n);
    expect(r.units.filter((u) => u.c === 0).every((u) => u.hp > 0.95)).toBe(true);
    live(r, 14);
    expect(count(r, 0, at)).toBeLessThan(n);
  });
  it('feed: half as many again for 20 seconds', () => {
    const { r, id } = able('feed'), at = home(r), usual = r.room[0]![at]!;
    live(r, STEP);
    expect(r.use(r.you, id, at)).toBe(true);
    expect(r.room[0]![at]!).toBeCloseTo(usual * 1.5, 3);
    live(r, 19.5);
    expect(r.room[0]![at]!).toBeCloseTo(usual * 1.5, 3);
    live(r, 1);
    expect(r.room[0]![at]!).toBeCloseTo(usual, 3);
  });
  it('sense: the whole map for 15 seconds', () => {
    const { r, id } = able('sense');
    expect(r.use(r.you, id)).toBe(true);
    live(r, 14.5);
    expect(r.seen.every(Boolean)).toBe(true);
    live(r, 1);
    expect(r.seen.every(Boolean)).toBe(false);
    expect(r.known.every(Boolean)).toBe(true);
  });
  it('shoal: half the harm for 10 seconds', () => {
    const { r, id } = able('shoal', { rivals: 1 });
    const lost = (close: boolean) => {
      const at = next(r, home(r));
      r.units.length = 0;
      put(r, at, 0, 10);
      put(r, at, 2, 10, false);
      r.you.ready.clear();
      r.you.tight = 0;
      if (close) expect(r.use(r.you, id)).toBe(true);
      live(r, 3);
      return 10 - r.units.filter((u) => u.c === 0).reduce((s, u) => s + u.hp, 0);
    };
    const plain = lost(false), close = lost(true);
    expect(close / plain).toBeGreaterThan(0.35);
    expect(close / plain).toBeLessThan(0.65);
  });
});
