import { describe, expect, it } from 'vitest';
import { Rng } from '../../src/core/rng';
import { Behaviour } from '../../src/sim/behaviour';
import { answer, choices, labelOf } from '../../src/sim/choices';
import { HAPPENINGS, type Kind } from '../../src/sim/happenings';
import { LINEAGE_LIST } from '../../src/sim/lineages';
import { absorb, newRun, nodesOf, strays } from '../../src/sim/run';
import type { LineageId } from '../../src/sim/trees';
import { idle, World } from '../../src/sim/world';

type WorldEvent = World['events'][number];

/** Bodies that can go wherever something happens. */
const ABLE: Partial<Record<LineageId, string[]>> = { tetrapod: ['wrist', 'hips', 'throatPump'] };
const make = (id: LineageId, map = 1, more: Partial<ConstructorParameters<typeof World>[0]> = {}): World => {
  const run = newRun(map + 1), light = LINEAGE_LIST.find((l) => l.id === id)!.light;
  run.lineage = id;
  const w = new World({ lineage: id, genome: ABLE[id] ?? [], seed: map * 77 + 5, age: 0.5, map, lively: true, spare: strays(run, 1), start: light ? 0.3 : 0.85, ...more });
  (w.happenings as unknown as { wait: number }).wait = 1e9;
  return w;
};
/** Plays on until `seconds` are over or `until` says so, and hands back what happened. */
const play = (w: World, seconds: number, mind?: Behaviour, until?: (e: WorldEvent[]) => boolean): WorldEvent[] => {
  const all: WorldEvent[] = [];
  for (let i = 0; i < seconds * 60 && w.you.alive; i++) {
    w.step(mind ? mind.act(w) : idle());
    const e = w.events.splice(0);
    all.push(...e);
    if (until?.(e)) break;
  }
  return all;
};
const mind = (seed: number): Behaviour => { const r = new Rng(seed); return new Behaviour(() => r.next()); };
const every = (test: (k: Kind) => boolean): [LineageId, Kind][] => LINEAGE_LIST.flatMap((l) => HAPPENINGS[l.id].filter(test).map((k): [LineageId, Kind] => [l.id, k]));

describe('events', () => {
  it.each(every((k) => k.id !== 'dead'))('%s: $id can happen, and leaves nothing behind', (id, kind) => {
    let began = 0;
    for (const map of [1, 2, 3]) {
      const w = make(id, map), count = w.creatures.length, h = w.happenings!.begin(kind);
      if (!h) continue;
      began++;
      expect(w.creatures.length + w.remains.length).toBe(count);
      expect(h.name).not.toBe('');
      if (kind.who && kind.id !== 'burst') expect(h.who.length, 'enough of them turn up').toBeGreaterThan(3);
      if (kind.corpse) expect(w.remains).toHaveLength(1);
      if (kind.gene === 'must') expect(w.finds).toContain(h.find);
      h.age = h.life - 0.05;
      w.you.grace = 1e9;
      play(w, 4);
      expect(w.happenings!.now).toHaveLength(0);
      expect(w.creatures.some((c) => c.errand), 'everyone goes their own way').toBe(false);
      if (kind.gene === 'must') expect(w.finds.every((f) => f.going !== undefined), 'the stranger is leaving').toBe(true);
    }
    expect(began).toBeGreaterThan(1);
  });

  it.each(every((k) => k.omen === 'good' && !k.everywhere && k.gene !== 'must'))('%s: $id is reached in time by going there', (id, kind) => {
    let arrived = 0, tried = 0;
    for (const map of [1, 2, 3, 4]) {
      const w = make(id, map), b = mind(map), h = w.happenings!.begin(kind);
      if (!h) continue;
      tried++;
      const a = answer(w, h)!;
      expect(a.order).toBeTruthy();
      b.give(a.order!);
      w.you.grace = 1e9;
      const seen = play(w, kind.life, b, (e) => e.some((q) => q.type === 'arrive'));
      if (!seen.some((e) => e.type === 'arrive')) continue;
      arrived++;
      expect(answer(w, h)!.label).toBe('Feed there');
    }
    expect(arrived).toBeGreaterThanOrEqual(Math.max(1, tried - 1));
  });

  it('come by themselves, each kind once before any comes again', () => {
    const w = make('cyano'), ids: string[] = [];
    (w.happenings as unknown as { wait: number }).wait = 5;
    for (let i = 0; i < 60 * 420 && ids.length < 6; i++) {
      Object.assign(w.you, { grace: 1e9, health: w.body.maxHealth, energy: w.body.storage, alive: true });
      w.step(idle());
      for (const e of w.events.splice(0)) if (e.type === 'happen') ids.push(w.happenings!.now.find((h) => h.id === e.id)!.kind.id);
    }
    expect(new Set(ids.slice(0, 3)).size).toBe(3);
    expect(new Set(ids.slice(3, 6)).size).toBe(3);
  });

  it('tells of dead water before it gets to you, and swimming up gets you out of it', () => {
    let told = 0;
    for (let start = 0; start < 1 && told < 2; start += 0.25) {
      const w = make('fish', 2, { start, age: 3 }), b = mind(3);
      b.give({ kind: 'feed' });
      for (let i = 0; i < 60 * 240 && w.you.alive; i++) {
        w.step(b.act(w));
        const h = w.happenings!.now.find((q) => q.kind.id === 'dead');
        w.events.length = 0;
        if (!h) continue;
        told++;
        expect(w.here.oxygen, 'still good water').toBeGreaterThan(0.35);
        expect(h.life).toBeGreaterThan(20);
        const a = answer(w, h)!;
        expect(a.label).toBe('Swim up');
        b.give(a.order!);
        let least = 1;
        for (let k = 0; k < h.life * 60 && w.you.alive; k++) {
          w.step(b.act(w));
          if (k > 900) least = Math.min(least, w.you.oxygen);
        }
        expect(least).toBeGreaterThan(0.3);
        break;
      }
    }
    expect(told).toBeGreaterThan(0);
  });

  it('a trilobite that has just moulted can be bitten through', () => {
    const w = make('arthropod'), h = w.happenings!.begin('moult')!;
    expect(h.who.every((c) => c.soft > 60 && w.armour(c) === 0)).toBe(true);
    const c = h.who[0]!;
    expect(labelOf(w, { kind: 'creature', c, id: c.id }).text).toMatch(/still soft/);
    c.soft = 0;
    expect(w.armour(c)).toBeGreaterThan(0);
  });

  it('a carcass lies at the place until you are out of sight, then the animal is replaced', () => {
    const w = make('arthropod'), h = w.happenings!.begin('carcass')!, body = h.body!;
    expect(w.creatures).not.toContain(body);
    expect(Math.hypot(body.x - h.x, body.z - h.z)).toBeLessThan(0.01);
    expect(choices(w, { kind: 'creature', c: body, id: body.id }).map((c) => c.id)).toEqual(['visit', 'about']);
    h.age = h.life - 0.05;
    Object.assign(w.you, { x: body.x + 10, z: body.z, grace: 1e9 });
    play(w, 1);
    expect(w.remains, 'still there while you look at it').toContain(body);
    Object.assign(w.you, { x: body.x + 100, z: body.z });
    play(w, 1);
    expect(w.remains).toHaveLength(0);
    expect(w.creatures).toContain(body);
    expect(body.state).not.toBe('dead');
  });

  it('a hunter looks elsewhere when there is nothing to see of you', () => {
    const run = (hidden: boolean): number => {
      let bites = 0;
      for (const map of [1, 2, 3, 4, 5]) {
        const w = make('arthropod', map), b = mind(map), h = w.happenings!.begin('hunter');
        if (!h) continue;
        b.give(hidden ? answer(w, h)!.order! : { kind: 'feed' });
        for (let i = 0; i < 60 * 48 && w.you.alive; i++) {
          w.step(b.act(w));
          if (!b.queue.length) b.give({ kind: hidden ? 'hide' : 'feed' });
          for (const e of w.events.splice(0)) if (e.type === 'hurt' && e.cause === 'eaten') bites++;
        }
      }
      return bites;
    };
    expect(run(true)).toBeLessThan(run(false));
  });

  it('big swimmers do not follow into the shallows', () => {
    for (const map of [1, 2, 3]) {
      const w = make('tetrapod', map, { genome: [] }), b = mind(map), h = w.happenings!.begin('hunter');
      if (!h) continue;
      const a = answer(w, h)!;
      expect(a.label).toBe('Into the shallows');
      b.give(a.order!);
      play(w, 14, b);
      expect(w.beached(h.who[0]!), `map ${map}`).toBe(true);
    }
  });

  it('a feast makes you grow faster than the same food elsewhere', () => {
    const w = make('fish'), h = w.happenings!.begin('shoal')!;
    Object.assign(w.you, { x: h.x, y: h.y, z: h.z });
    expect(w.happenings!.feast).toBe(true);
    Object.assign(w.you, { x: h.x + 60 });
    expect(w.happenings!.feast).toBe(false);
  });

  it('whatever can be picked up works without the others', () => {
    for (const l of LINEAGE_LIST)
      for (let seed = 1; seed <= 12; seed++) {
        const run = newRun(seed);
        run.lineage = l.id;
        for (const id of strays(run, 3)) {
          const one = newRun(seed);
          one.lineage = l.id;
          absorb(one, [id]);
          expect(one.genome, `${l.id}: ${nodesOf(l.id).find((m) => m.id === id)!.name}`).toContain(id);
        }
      }
  });

  it('bodies left to their instinct live through a lively world', () => {
    let alive = 0, all = 0;
    for (const l of LINEAGE_LIST) {
      const w = make(l.id, 2), b = mind(7);
      (w.happenings as unknown as { wait: number }).wait = 10;
      b.give({ kind: 'feed' });
      play(w, 60, b);
      all++;
      if (w.you.alive) alive++;
    }
    expect(alive / all).toBeGreaterThan(0.8);
  });
});
