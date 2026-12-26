import { describe, expect, it, vi } from 'vitest';
import { opened } from '../../src/game/carry';
import { revive } from '../../src/game/party';
import { current, fromFile, keepMatch, labelOf, lineIn, matchText, MOST, putLine, readMatch, Shelf, stamp, toFile, type Depot, type Entry, type Kept, type LineGame, type Noted } from '../../src/game/shelf';
import { Match, TICK } from '../../src/sim/match';
import { Realm } from '../../src/sim/realm/realm';
import { keepRealm } from '../../src/sim/realm/save';
import { load, newRun, save, type Run, type Store } from '../../src/sim/run';

const local = (): Store => {
  const m = new Map<string, string>();
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => void m.set(k, v), removeItem: (k) => void m.delete(k) };
};
/** What the database does, as far as anybody can see from outside. */
function memory(): Depot & { games: Map<string, Kept>; broken: boolean } {
  const labels = new Map<string, Entry>(), games = new Map<string, Kept>(), now = new Map<string, Noted>(), d = {
    games, broken: false,
    noted: async (kind: Kept['kind']) => now.get(kind),
    note: async (kind: Kept['kind'], what: Noted | null) => void (what ? now.set(kind, what) : now.delete(kind)),
    labels: async () => structuredClone([...labels.values()]),
    game: async (id: string) => structuredClone(games.get(id)),
    async change(add: readonly { entry: Entry; game: Kept }[], drop: readonly string[]) {
      if (d.broken) throw new Error('no room left');
      for (const { entry, game } of add) {
        labels.set(entry.id, structuredClone(entry));
        games.set(entry.id, structuredClone(game));
      }
      for (const id of drop) {
        labels.delete(id);
        games.delete(id);
      }
    },
  };
  return d;
}
const line = (o: Partial<Run> = {}): LineGame => ({ kind: 'line', run: JSON.stringify({ ...newRun(7), genome: ['etherLipids'], ...o }), realm: null });
/** A match of so many seconds. */
function match(secs: number, names = ['Ada', 'Ben']): Match {
  const m = new Match({ seed: 5, length: 3, rivals: 1, mode: 'normal' }, names.map((name) => ({ name, bot: true })), 0);
  for (let t = 0; t < secs; t += TICK) m.tick([]);
  m.realm.news.length = 0;
  return m;
}
const text = (m: Match, code = 'K7QM3XRT', me = 0) => matchText({ code, host: true, by: 'Ada', me, known: [['b', 1]], save: m.save() });

describe('the shelf of saved games', () => {
  it('has the newest first, and says what each of them is', async () => {
    let t = 1000;
    const s = new Shelf(local(), memory(), () => (t += 1000));
    await s.put(line(), true);
    await s.put(line({ genome: ['etherLipids', 'skeleton'], points: 4 }), true);
    const [a, b] = await s.list();
    expect([a!.at > b!.at, a!.hand, a!.label.kind]).toEqual([true, true, 'line']);
    expect(a!.label).toMatchObject({ lineage: 'luca', changes: 2, points: 4, over: false, kin: null });
    expect(await s.get(a!.id)).toEqual(line({ genome: ['etherLipids', 'skeleton'], points: 4 }));
    await s.drop(a!.id);
    expect((await s.list()).map((e) => e.id)).toEqual([b!.id]);
    expect(await s.get(a!.id)).toBeNull();
  });
  it('makes room among those that the game put there, and never touches those of the player', async () => {
    let t = 0;
    const s = new Shelf(local(), memory(), () => ++t);
    for (let i = 0; i < 3; i++) await s.put(line(), true);
    for (let i = 0; i < MOST + 5; i++) await s.put(line({ seed: i + 1 }), false);
    const all = await s.list();
    expect([all.filter((e) => e.hand).length, all.filter((e) => !e.hand).length]).toEqual([3, MOST]);
    expect(Math.min(...all.filter((e) => !e.hand).map((e) => e.at))).toBe(3 + 6);
  });
  it('takes nothing that cannot be read', async () => {
    const s = new Shelf(local(), memory());
    expect(await s.put({ kind: 'line', run: '{"v":9}', realm: null }, true)).toBeNull();
    expect(await s.list()).toEqual([]);
  });
});

describe('the line that is being played', () => {
  it('goes on the shelf when another one takes its place, and comes back as it was', async () => {
    const store = local(), s = new Shelf(store, memory(), () => 77), run = { ...newRun(9), genome: ['etherLipids'], points: 3 };
    save(run, store);
    store.setItem('evolve.realm.v1', '{"of":"x"}');
    stamp(store, 1000);
    expect(current(store)).toMatchObject({ id: '', hand: false, label: { kind: 'line', changes: 1 } });
    await s.putAway();
    save(newRun(10), store);
    store.removeItem('evolve.realm.v1');
    const [e] = await s.list(), g = await s.get(e!.id);
    putLine(store, g as LineGame);
    expect(load(store)).toMatchObject({ seed: 9, points: 3 });
    expect(store.getItem('evolve.realm.v1')).toBe('{"of":"x"}');
  });
  it('is not worth keeping when it has only just begun', async () => {
    const store = local(), s = new Shelf(store, memory());
    await s.putAway();
    // The clans that live beside it are in its tree of life from the first moment on.
    const run = newRun(4), realm = new Realm({ run, seed: 4 });
    realm.plant();
    const later = async (seconds: number) => {
      for (let i = 0; i < seconds * 10; i++) realm.step(0.1);
      save(run, store);
      keepRealm(realm, store);
      await s.putAway();
      return (await s.list()).length;
    };
    expect(await later(5)).toBe(0);
    expect(run.tree.length).toBeGreaterThan(1);
    expect(await later(20)).toBe(1);
  });
  it('says so when it could not be put away', async () => {
    const store = local(), d = memory(), s = new Shelf(store, d);
    save({ ...newRun(9), genome: ['etherLipids'] }, store);
    d.broken = true;
    await expect(s.putAway()).rejects.toThrow();
    d.broken = false;
    await s.putAway();
    expect((await s.list()).length).toBe(1);
  });
});

describe('after a crash', () => {
  const of = (g: Kept) => JSON.stringify(g);
  it('the line goes on from what was written down last, if local storage did not get that far', async () => {
    const store = local(), s = new Shelf(store, memory());
    putLine(store, line());
    stamp(store, 1000);
    await s.note('line', of(line({ points: 5 })), 1000);
    await s.mend();
    expect(load(store)!.points).toBe(0);
    await s.note('line', of({ ...line({ points: 8 }), realm: '{"of":"y"}' }), 1001);
    await s.mend();
    expect(load(store)!.points).toBe(8);
    expect(store.getItem('evolve.realm.v1')).toBe('{"of":"y"}');
    expect(current(store)!.at).toBe(1001);
  });
  it('the match is on the shelf, once', async () => {
    const store = local(), s = new Shelf(store, memory()), m = match(40), before = text(m);
    await s.note('match', before);
    expect((await s.tidy())!.label).toMatchObject({ kind: 'match', of: 'K7QM3XRT:5' });
    expect(await s.tidy()).toBeNull();
    // Written down now and then, and once more when it was left.
    for (let t = 0; t < 5; t += TICK) m.tick([]);
    await s.note('match', before);
    keepMatch(store, text(m));
    const e = await s.tidy(), g = await s.get(e!.id);
    expect((await s.list()).length).toBe(1);
    expect(g?.kind === 'match' && g.save.realm.time).toBeCloseTo(m.realm.time, 5);
  });
  it('nothing is there of a match that is over', async () => {
    const s = new Shelf(local(), memory()), m = match(40);
    await s.note('match', text(m));
    await s.over('K7QM3XRT', 5);
    expect(await s.tidy()).toBeNull();
    expect(await s.list()).toEqual([]);
  });
});

describe('a match that is saved', () => {
  it('has a place of its own while it goes on, and goes on the shelf when it is left', async () => {
    const store = local(), s = new Shelf(store, memory()), m = match(40);
    keepMatch(store, text(m));
    // Everything that happens later is another story.
    for (let i = 0; i < 90; i++) m.tick([]);
    await s.tidy();
    expect(store.getItem('evolve.match.v1')).toBeNull();
    const [e] = await s.list();
    expect(e!.label).toMatchObject({ kind: 'match', leg: 0, length: 3, me: 0, names: ['Ada', 'Ben'], points: [0, 0], stage: 'vent' });
    const g = await s.get(e!.id);
    if (g?.kind !== 'match') throw new Error('not a match');
    const back = new Match(g.save.rules, g.save.players, 0, revive(g.save)!), same = match(40);
    expect(back.realm.print()).toBe(same.realm.print());
    for (let i = 0; i < 90; i++) [back, same].forEach((x) => x.tick([]));
    expect(back.realm.print()).toBe(same.realm.print());
  });
  it('is not worth it in the first moments, or when it is over', () => {
    const m = match(5);
    expect(text(m)).toBeNull();
    expect(readMatch(matchText({ code: '', host: false, by: 'Ben', me: 0, known: [], save: m.save() }, true))?.save.realm.time).toBeCloseTo(5, 1);
    const n = match(30);
    n.phase = 'over';
    expect(text(n)).toBeNull();
  });
  it('takes the place of an earlier save of the same match, but not of a later one or of one made by hand', async () => {
    const s = new Shelf(local(), memory()), at = (secs: number, code?: string) => readMatch(text(match(secs), code))!;
    await s.put(at(30), true);
    await s.put(at(30), false);
    await s.put(at(50), false);
    await s.put(at(25, 'AAAABBBB'), false);
    await s.put(at(40), false);
    const far = (await s.list()).map((e) => [e.hand, e.label.kind === 'match' && Math.round(e.label.far)]);
    expect(far.sort()).toEqual([[false, 25], [false, 40], [false, 50], [true, 30]]);
    await s.over('K7QM3XRT', 5);
    expect((await s.list()).length).toBe(2);
  });
  it('stays where it is when the shelf cannot be reached', async () => {
    const store = local(), d = memory(), s = new Shelf(store, d);
    keepMatch(store, text(match(30)));
    d.broken = true;
    await expect(s.tidy()).rejects.toThrow();
    expect(readMatch(store.getItem('evolve.match.v1'))).not.toBeNull();
    d.broken = false;
    await s.tidy();
    expect((await s.list()).length).toBe(1);
  });
  it('cannot go on when it is damaged, or belongs to another map', () => {
    const good = JSON.stringify(match(30).save()), bad = (f: (s: Record<string, any>) => void) => {
      const s = JSON.parse(good) as Record<string, any>;
      f(s);
      return revive(s);
    };
    expect(bad(() => {})).not.toBeNull();
    for (const v of [null, 1, 'x', {}, [], { rules: {}, players: [] }]) expect(revive(v)).toBeNull();
    expect(bad((s) => (s.ground = `9${s.ground}`))).toBeNull();
    expect(bad((s) => delete s.realm.units)).toBeNull();
    expect(bad((s) => (s.phase = 'over'))).toBeNull();
    expect(bad((s) => (s.players.length = 1))).toBeNull();
    expect(bad((s) => (s.runs[0].lineage = 'unicorn'))).toBeNull();
    for (const v of ['', 'x', 'null', '{}', '{"kind":"match"}', '{"kind":"match","me":0,"code":"","save":{}}', '{"kind":"match","me":7,"code":"","save":{}}']) expect(readMatch(v), v).toBeNull();
  });
});

describe('a database that gives no answer', () => {
  it('is not waited for, and the next thing gets its turn', async () => {
    vi.useFakeTimers();
    try {
      const store = local(), depot = memory(), { change } = depot, s = new Shelf(store, depot);
      putLine(store, line());
      depot.change = () => new Promise(() => {});
      const put = s.putAway().then(() => 'done', () => 'failed'), list = s.list();
      await vi.advanceTimersByTimeAsync(30000);
      expect(await Promise.race([put, Promise.resolve('waiting')])).toBe('failed');
      expect(await list).toEqual([]);
      depot.change = change;
      await s.putAway();
      expect(await s.list()).toHaveLength(1);
    } finally {
      vi.useRealTimers();
    }
  });
});

describe('a saved game in a file', () => {
  it('comes back as it was, a line also in the browser version', () => {
    const store = local(), g = { ...line({ points: 5 }), realm: '{"of":"y"}' };
    store.setItem('evolve.found.v1', '["homo-sapiens"]');
    store.setItem('evolve.laws.v1', '["drift"]');
    const file = toFile(g, store);
    expect(fromFile(file)).toEqual({ game: g, found: ['homo-sapiens'], laws: ['drift'] });
    expect(opened(file)?.run?.points).toBe(5);
    const m = readMatch(text(match(30)))!;
    expect(fromFile(toFile(m, store))).toEqual({ game: m, found: [], laws: [] });
    expect(opened(toFile(m, store))).toBeNull();
  });
  it('is nothing when the file holds something else', () => {
    for (const v of ['', 'x', '{}', 'null', '{"evolve":1}', '{"evolve":1,"match":{}}', '{"evolve":2,"match":null}', '{"evolve":1,"saved":{"evolve.found.v1":"[]"}}']) expect(fromFile(v), v).toBeNull();
  });
  it('has a label for a line that has come to its end', () => {
    const run = newRun(3);
    run.path.push({ lineage: 'luca', genome: ['etherLipids'], deaths: 0 });
    run.ending = 'stayed';
    expect(labelOf({ kind: 'line', run: JSON.stringify(run), realm: null })).toMatchObject({ kind: 'line', over: true, lineage: 'luca', changes: 1 });
    expect(lineIn(local())).toBeNull();
  });
});
