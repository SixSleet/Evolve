import { describe, expect, it } from 'vitest';
import { LINEAGE_LIST, LINEAGES } from '../../src/sim/lineages';
import { bot, play } from '../../src/sim/realm/bot';
import { powerOf } from '../../src/sim/realm/powers';
import type { Mode, Realm } from '../../src/sim/realm/realm';
import { dropRealm, keepRealm, restoreRealm } from '../../src/sim/realm/save';
import type { Store } from '../../src/sim/run';
import { TREES } from '../../src/sim/trees';
import { worthOf } from '../../src/ui/realm/words';
import { live, make, STEP } from './realm';

const IDS = LINEAGE_LIST.map((l) => l.id);
const store = () => {
  const d = new Map<string, string>();
  return { d, getItem: (k: string) => d.get(k) ?? null, setItem: (k: string, v: string) => void d.set(k, v), removeItem: (k: string) => void d.delete(k) } satisfies Store & { d: Map<string, string> };
};

describe('a habitat, played to the end', () => {
  const play1 = (id: (typeof IDS)[number], seed: number, wits: number, mode: Mode): Realm => {
    const r = make(id, { seed, mode, run: { points: 3 } }), b = bot(wits);
    while (!r.over && r.time < 900) {
      play(r, b, 1 / 20);
      r.step(1 / 20);
      r.news.length = 0;
    }
    return r;
  };
  it.each(IDS)('%s: whoever pays some attention gets to the next great step, and it takes minutes, not hours', (id) => {
    const all = [1, 2, 3, 4, 5, 6].map((seed) => play1(id, seed, 3, 'normal')), won = all.filter((r) => r.over === 'leap');
    expect(won.length).toBeGreaterThanOrEqual(4);
    const mean = won.reduce((s, r) => s + r.time, 0) / won.length;
    expect(mean).toBeGreaterThan(70);
    expect(mean).toBeLessThan(400);
  }, 60000);
  it.each(IDS)('%s: on calm even whoever looks at it every ten seconds does', (id) => {
    expect([1, 2, 3].filter((seed) => play1(id, seed, 10, 'calm').over === 'leap').length).toBeGreaterThanOrEqual(2);
  }, 60000);
  it('whoever does nothing at all does not', () => {
    for (const id of ['luca', 'chordate', 'tetrapod'] as const) {
      const r = make(id, { seed: 2 });
      live(r, 300);
      expect(r.over, id).not.toBe('leap');
      expect(r.held(0), id).toBeLessThanOrEqual(1);
    }
  });
});

describe('a gene card', () => {
  it.each(IDS)('of %s always says what it is good for', (id) => {
    const r = make(id, { quiet: true, run: { points: 99 } });
    r.known.fill(true);
    for (const { id: gene } of TREES[id].nodes) {
      const w = worthOf(r, r.you, gene);
      expect(w.list.some((e) => e.good) || w.power || w.opens.length || w.later, gene).toBeTruthy();
      expect(w.list.length, gene).toBeLessThanOrEqual(5);
      if (powerOf(id, gene)) expect(w.power, gene).toBe(powerOf(id, gene)!.label);
    }
  });
  it('tells the truth: what it promises is what the species then has', () => {
    for (const id of IDS) {
      const gene = LINEAGES[id].transitions[0]!.needs[0]!, r = make(id, { quiet: true, run: { points: 99 } });
      r.known.fill(true);
      const w = worthOf(r, r.you, gene), before = { ...r.you.stats }, had = r.places.map((p) => r.fits[0]![p.i]!);
      r.mutate(r.you, gene);
      for (const p of w.opens) expect(r.fits[0]![p]!, `${id} ${r.places[p]!.name}`).toBeGreaterThanOrEqual(Math.max(0.4, 2 * Math.max(0, had[p]!)) - 1e-9);
      for (const e of w.list) {
        const m = /^(Growth|Numbers|Attack|Defence|Speed|Sight|Mutations) ([+−])(\d+)%$/.exec(e.text);
        if (!m) continue;
        const key = ({ Growth: 'growth', Numbers: 'room', Attack: 'attack', Defence: 'defence', Speed: 'speed', Sight: 'sight', Mutations: 'variety' } as const)[m[1] as 'Growth'];
        expect(Math.round(Math.abs(r.you.stats[key] / before[key] - 1) * 100), `${id} ${e.text}`).toBe(Number(m[3]));
      }
    }
  });
});

describe('a saved habitat', () => {
  const played = () => {
    const r = make('protist', { seed: 6, run: { points: 3 } }), b = bot(3);
    live(r, 95, () => play(r, b, STEP));
    expect(r.over).toBeNull();
    return r;
  };
  it('goes on where it was left', () => {
    const r = played(), s = store();
    keepRealm(r, s);
    const again = make('protist', { seed: 6, run: JSON.parse(JSON.stringify(r.you.run)) as never });
    expect(restoreRealm(again, s)).toBe(true);
    expect(again.time).toBeCloseTo(r.time, 0);
    expect(again.owner).toEqual(r.owner);
    expect(again.known).toEqual(r.known);
    expect(again.clades.map((c) => again.total(c.i))).toEqual(r.clades.map((c) => r.total(c.i)));
    expect(again.clades.map((c) => c.run.genome)).toEqual(r.clades.map((c) => c.run.genome));
    expect(again.clades.map((c) => c.stats)).toEqual(r.clades.map((c) => c.stats));
    expect(again.turns.list.map((t) => [t.kind.id, t.places, t.state])).toEqual(r.turns.list.map((t) => [t.kind.id, t.places, t.state]));
    expect(again.news).toEqual([]);
    live(again, 5);
  });
  it('keeps how far the great step has come', () => {
    const r = played(), s = store(), g = r.open(LINEAGES.protist.transitions[0]!);
    g.held = 12.5;
    keepRealm(r, s);
    const again = make('protist', { seed: 6, run: JSON.parse(JSON.stringify(r.you.run)) as never });
    restoreRealm(again, s);
    expect(again.gate).toMatchObject({ place: g.place, held: 12.5, road: { id: g.road.id } });
  });
  it('is not used for another line, another habitat, or when it is damaged', () => {
    const r = played(), s = store();
    keepRealm(r, s);
    for (const other of [make('protist', { seed: 7 }), make('alga', { seed: 6 }), make('protist', { seed: 6, run: { deaths: 1 } })]) {
      const owner = [...other.owner];
      expect(restoreRealm(other, s)).toBe(false);
      expect(other.owner).toEqual(owner);
    }
    const [key] = [...s.d.keys()], good = s.d.get(key!)!;
    for (const bad of ['', '{', 'null', '[]', '{"of":"x"}', good.replace(/"units":\[.*?\]\]/, '"units":[]'), good.replace(/"owner":\[/, '"owner":[1,')]) {
      s.d.set(key!, bad);
      expect(restoreRealm(make('protist', { seed: 6 }), s), bad.slice(0, 40)).toBe(false);
    }
    dropRealm(s);
    expect(s.d.size).toBe(0);
  });
  it('does no harm where nothing can be saved', () => {
    const shut: Store = { getItem: () => { throw new Error('blocked'); }, setItem: () => { throw new Error('blocked'); }, removeItem: () => {} };
    const r = make('luca');
    expect(() => keepRealm(r, shut)).not.toThrow();
    expect(restoreRealm(r, shut)).toBe(false);
  });
});
