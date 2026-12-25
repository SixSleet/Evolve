import { describe, expect, it } from 'vitest';
import { Rng } from '../../src/core/rng';
import { LINEAGES } from '../../src/sim/lineages';
import { GRACE, Match, TICK, WORTH, type Order, type Rules, type Save, type Told } from '../../src/sim/match';
import { goOn } from '../../src/sim/onward';
import { act, readAct, type Act } from '../../src/sim/realm/acts';
import { fair } from '../../src/sim/realm/seat';
import { offers } from '../../src/sim/offers';
import { newRun, readyRoads } from '../../src/sim/run';
import { sprouts, whyNot } from '../../src/sim/realm/split';
import { home, put } from './realm';

type Asked = { seat: number; order: Order };
const people = (n: number, bot = true) => Array.from({ length: n }, (_, i) => ({ name: `Player ${i + 1}`, bot }));
const game = (rules: Partial<Rules> = {}, n = 4, me = 0, bots = true) => new Match({ seed: 5, length: 3, rivals: 1, mode: 'normal', ...rules }, people(n, bots), me);
/** Everything about a match, as it would arrive elsewhere. */
const sent = (m: Match) => JSON.parse(JSON.stringify(m.save())) as Save;
/** Whatever came to somebody's mind, sensible or not. */
function whim(m: Match, rng: Rng): Asked[] {
  const r = m.realm, seat = rng.int(m.players.length), any = <T>(l: readonly T[]): T => l[rng.int(l.length)]!, c = r.lineOf(seat)[0] ?? any(r.clades), place = rng.int(r.places.length + 2) - 1;
  const all: Order[] = [
    { do: 'go', places: r.places.filter((p) => r.owner[p.i] === c.i).map((p) => p.i), bands: [], to: place, share: rng.range(0.2, 1) },
    { do: 'go', places: [place], bands: [rng.int(40)], to: { x: rng.range(-r.size, r.size), z: rng.range(-r.size, r.size) }, share: 0.5 },
    { do: 'gene', c: c.i, id: any(offers(c.run))?.id ?? 'nothing' },
    { do: 'power', c: c.i, id: any(['sense', 'fission', 'poison', 'swarm']), place },
    { do: 'gate', c: c.i, road: any(LINEAGES[c.lineage].transitions).id },
    { do: 'branch', place, id: 'whatever' },
    { do: 'aim', c: c.i, key: null },
    { do: 'gene', c: any(r.clades).i, id: 'flagellum' },
  ];
  return [{ seat, order: any(all) }];
}
/** Lets a match go on. `each`: looks in every second. */
function run(ms: Match[], secs: number, rng: Rng | null, each?: () => void): void {
  for (let k = 0; k < secs / TICK && ms[0]!.phase !== 'over'; k++) {
    const m = ms[0]!, orders: Asked[] = m.phase === 'rest' ? [{ seat: 0, order: { do: 'next' } }] : rng && k % 20 === 0 ? whim(m, rng) : [];
    ms.forEach((x) => x.tick(orders));
    if (k % 30 === 0) each?.();
    ms.forEach((x) => (x.realm.news.length = 0));
  }
}

describe('several players on one map', () => {
  it('gives everybody a colony of their own, far from the others and with a good start', () => {
    for (const n of [2, 3, 4]) {
      for (let seed = 1; seed < 6; seed++) {
        const { realm: r } = game({ seed, rivals: 0 }, n), first = r.seats.map((s) => r.first(s.i)), homes = first.map((c) => home(r, c.i));
        expect(new Set(first.map((c) => c.look)).size).toBe(n);
        expect(new Set(homes).size).toBe(n);
        for (const c of first) {
          expect(r.total(c.i)).toBe(14);
          for (const o of first) if (o !== c) expect(r.apart(r.places[home(r, c.i)]!, r.places[home(r, o.i)]!)).toBeGreaterThan(60);
          for (const o of first) if (o !== c) expect(r.foes(c.i, o.i)).toBe(true);
        }
      }
    }
  });
  it('finds starts that are close to as fair as they can be', () => {
    const bad: string[] = [];
    for (let seed = 1; seed < 9; seed++) {
      const { realm: r } = game({ seed, rivals: 0 }, 4), born = r.seats.map((s) => ({ traits: r.first(s.i).traits, green: false }));
      const { good } = fair(r.places, born, r.size, (a, b) => r.apart(a, b));
      if (good < 0.55) bad.push(`${seed}: ${good.toFixed(2)}`);
    }
    expect(bad).toEqual([]);
  });
  it('keeps genes, DNA and knowledge of the map apart', () => {
    const { realm: r } = game({ rivals: 0 }, 3, 1, false), [a, b, c] = r.seats.map((s) => r.first(s.i)) as [never, never, never] as unknown as (typeof r.clades)[number][];
    a!.run.points = b!.run.points = 9;
    const id = offers(a!.run)[0]!.id, before = JSON.stringify([b!.run, c!.run]);
    expect(act(r, 0, { do: 'gene', c: a!.i, id })).toBe(true);
    expect(a!.run.genome).toContain(id);
    expect(JSON.stringify([b!.run, c!.run])).toBe(before);
    r.seats[0]!.known.fill(true);
    expect(r.seats[1]!.known).toContain(false);
    expect(r.known).toBe(r.seats[1]!.known);
    expect(r.you).toBe(b);
  });
  it('lets nobody give orders to what is not theirs', () => {
    const { realm: r } = game({}, 3, 0, false), other = r.first(1), at = home(r, other.i), to = home(r, 0);
    other.run.points = 9;
    r.count();
    expect(act(r, 0, { do: 'go', places: [at], bands: [], to, share: 1 })).toBe(false);
    expect(act(r, 0, { do: 'gene', c: other.i, id: offers(other.run)[0]!.id })).toBe(false);
    expect(act(r, 0, { do: 'gene', c: r.wild.i, id: 'flagellum' })).toBe(false);
    expect(act(r, 7, { do: 'aim', c: 0, key: null })).toBe(false);
    expect(act(r, 1, { do: 'go', places: [at], bands: [], to, share: 1 })).toBe(true);
  });
  it('brings a colony that died out back after a while, and it counts', () => {
    const m = game({ rivals: 0 }, 2, 0, false), r = m.realm, c = r.first(1), said: Told[] = [];
    r.turns.next = r.hunters.next = Infinity;
    c.bane = 0;
    r.units.splice(0, Infinity, ...r.units.filter((u) => u.c !== c.i));
    const had = r.you.run.points;
    for (let k = 0; k < 22 / TICK; k++) {
      m.tick([]);
      said.push(...r.news.splice(0));
    }
    expect(said.filter((n) => n.t === 'out' || n.t === 'back').map((n) => n.t)).toEqual(['out', 'back']);
    expect(c.gone).toBe(false);
    expect(r.total(c.i)).toBeGreaterThan(8);
    expect(r.seats[1]!.lost).toBe(1);
    expect(r.you.run.points).toBeGreaterThan(had);
    expect(r.over).toBe(null);
  });
  it('lets each player split off species, which leave each other alone', () => {
    const { realm: r } = game({ rivals: 0 }, 2, 0, false), c = r.first(1), at = home(r, c.i);
    const far = r.places.filter((p) => p.i !== at && r.fits[c.i]![p.i]! > 0.4)[0]!.i;
    put(r, far, c.i, 20);
    r.seats[1]!.known.fill(true);
    c.run.points = 9;
    r.count();
    expect(whyNot(r, far, 1)).toBe(null);
    const s = sprouts(r, far, 3, 1)[0]!;
    expect(act(r, 0, { do: 'branch', place: far, id: s.id })).toBe(false);
    expect(act(r, 1, { do: 'branch', place: far, id: s.id })).toBe(true);
    const [, d] = r.lineOf(1);
    expect(d!.run.genome).toContain(s.id);
    expect(r.foes(c.i, d!.i)).toBe(false);
    expect(r.foes(0, d!.i)).toBe(true);
    expect(r.lineOf(0)).toHaveLength(1);
  });
});

describe('the same match on several computers', () => {
  it('goes the same way, whoever looks at it and whatever is asked for', () => {
    const ms = [0, 1, 2, 3].map((me) => game({ seed: 11, length: 1 }, 4, me)), rng = new Rng(4), prints: number[] = [];
    run(ms, 150, rng, () => {
      const [a, ...rest] = ms.map((m) => m.realm.print());
      prints.push(a!);
      rest.forEach((b) => expect(b).toBe(a));
      // What only concerns the screen may differ.
      ms[1]!.realm.follow(ms[1]!.realm.line.at(-1)!.i);
    });
    expect(new Set(prints).size).toBeGreaterThan(prints.length * 0.9);
    expect(sent(ms[3]!)).toEqual(sent(ms[0]!));
  });
  it('goes on just the same from a copy that was sent', () => {
    const a = game({ seed: 8, length: 3 }, 4), rng = new Rng(9);
    run([a], 47, rng);
    for (let round = 0; round < 4; round++) {
      const s = sent(a), b = new Match(s.rules, s.players, 2, s);
      expect(sent(b)).toEqual(sent(a));
      expect(b.realm.print()).toBe(a.realm.print());
      const again = new Rng(round);
      run([a, b], 31, again, () => expect(b.realm.print()).toBe(a.realm.print()));
      expect(sent(b)).toEqual(sent(a));
      run([a], 25, rng);
    }
  });
  it('understands what others send, and nothing else', () => {
    const good: Act[] = [
      { do: 'go', places: [1, 2], bands: [], to: 4, share: 0.5 }, { do: 'go', places: [], bands: [3], to: { x: 1.5, z: -4 }, share: 1 }, { do: 'gene', c: 0, id: 'flagellum' },
      { do: 'steps', c: 0, steps: ['a', 'b'] }, { do: 'power', c: 0, id: 'sense', place: 3 }, { do: 'gate', c: 0, road: 'toCyano' }, { do: 'branch', place: 2, id: 'x' }, { do: 'aim', c: 0, key: null }, { do: 'aim', c: 0, key: 'k' },
    ];
    for (const a of good) expect(readAct(JSON.parse(JSON.stringify({ ...a, more: 1 })))).toEqual(a);
    for (const a of [null, 3, 'go', [], {}, { do: 'win' }, { do: 'go', places: 'all', bands: [], to: 1, share: 1 }, { do: 'go', places: [], bands: [], to: null, share: 1 }, { do: 'go', places: [NaN], bands: [], to: 1, share: 1 }, { do: 'gene', c: '0', id: 'x' }, { do: 'gene', c: 0, id: 'x'.repeat(200) }, { do: 'steps', c: 0, steps: [1] }]) {
      expect(readAct(a), JSON.stringify(a)).toBe(null);
    }
  });
});

describe('a match', () => {
  it('counts down once the first great step is taken, and carries the others along', () => {
    const m = game({ rivals: 0, length: 3 }, 3, 0, false), r = m.realm, said: Told[] = [], tick = (secs: number) => {
      for (let k = 0; k < secs / TICK && m.phase === 'play'; k++) {
        m.tick([]);
        said.push(...m.realm.news.splice(0));
      }
    };
    r.turns.next = r.hunters.next = Infinity;
    tick(3);
    const c = r.first(2), t = LINEAGES.luca.transitions[0]!;
    c.run.genome.push(...t.needs.filter((n) => !c.run.genome.includes(n)));
    r.seats[2]!.done = { c: c.i, road: t, at: r.time };
    tick(1);
    expect(said.filter((n) => n.t === 'closing')).toEqual([{ t: 'closing', first: 2 }]);
    expect(m.ends - r.time).toBeGreaterThan(GRACE - 2);
    tick(GRACE + 2);
    expect(m.phase).toBe('rest');
    expect(m.log[0]!.map((d) => [d.how, d.points])).toEqual([['late', WORTH.late], ['late', WORTH.late], ['first', WORTH.first]]);
    expect(m.log[0]![2]!.road).toBe(t.id);
    expect(m.order[0]).toBe(2);
    m.tick([{ seat: 0, order: { do: 'next' } }]);
    expect(m.phase).toBe('play');
    expect(m.leg).toBe(1);
    expect(m.realm.stage.id).toBe('mat');
    expect(m.realm.seats).toHaveLength(3);
    // They have come here with what they were, and with everything they have learnt.
    expect(m.realm.first(2).lineage).toBe(t.to);
    expect(m.realm.first(0).run.path).toHaveLength(1);
  });
  it('is over sooner when everybody is there', () => {
    const m = game({ rivals: 0, length: 1 }, 2, 0, false), r = m.realm, t = LINEAGES.luca.transitions[0]!;
    r.turns.next = r.hunters.next = Infinity;
    for (const s of r.seats) {
      const c = r.first(s.i);
      c.run.genome.push(...t.needs.filter((n) => !c.run.genome.includes(n)));
      s.done = { c: c.i, road: t, at: s.i };
    }
    for (let k = 0; k < 9 / TICK; k++) m.tick([]);
    expect(m.phase).toBe('over');
    expect(m.log[0]!.map((d) => d.how)).toEqual(['first', 'time']);
    expect(m.log[0]!.every((d) => d.kin)).toBe(true);
  });
  it('can be played to the end of all habitats, and everybody becomes something', () => {
    const m = game({ seed: 21, length: 7, rivals: 0 }, 2);
    run([m], 40 * 60, null);
    expect(m.phase).toBe('over');
    expect(m.log).toHaveLength(7);
    expect(m.realm.stage.id).toBe('delta');
    for (const d of m.log[6]!) expect(d.kin).toBeTruthy();
    m.players.forEach((_, i) => expect(m.total(i)).toBeGreaterThan(0));
  }, 60000);
  it('takes every line on, whatever road it took', () => {
    const seen = new Set<string>();
    const walk = (run: ReturnType<typeof newRun>, depth: number) => {
      const { lineage } = run;
      if (depth >= 6) return;
      for (const t of [null, ...LINEAGES[lineage].transitions]) {
        const key = `${lineage} ${t?.id}`;
        if (seen.has(key)) continue;
        seen.add(key);
        const then = structuredClone(run);
        if (t) then.genome.push(...t.needs.filter((n) => !then.genome.includes(n)));
        if (t) expect(readyRoads(then).map((x) => x.id), key).toContain(t.id);
        goOn(then, t);
        expect(then.ending, key).toBeFalsy();
        expect(LINEAGES[then.lineage].stage, key).toBe(['mat', 'sand', 'seafloor', 'cambrian', 'reef', 'delta'][depth]);
        expect(then.path, key).toHaveLength(depth + 1);
        expect(offers(then).some((o) => o.steps <= then.points), key).toBe(true);
        walk(then, depth + 1);
      }
    };
    walk(newRun(3), 0);
    expect(new Set([...seen].map((k) => k.split(' ')[0])).size).toBeGreaterThan(9);
  });
});
