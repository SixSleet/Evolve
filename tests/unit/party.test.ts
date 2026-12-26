import { describe, expect, it } from 'vitest';
import { Rng } from '../../src/core/rng';
import { Host, revive, tidyName, Visitor, type End, type Party, type Settings, type Table } from '../../src/game/party';
import { pair, type Wire } from '../../src/net/wire';
import { offers } from '../../src/sim/offers';
import type { Match, Save } from '../../src/sim/match';

const HELLO = (id: string) => ({ id, rules: 'r' });
/** A few computers and the lines between them, with a clock that runs as fast as it can. */
class World {
  t = 0;
  private queue: { at: number; f: () => void }[] = [];
  readonly host: Host;
  readonly all: { p: Party; said: string[]; end: End | null; load: number }[] = [];
  readonly wires: Wire[] = [];
  /** Milliseconds between two pictures, player by player. */
  frame: number[] = [];
  private next: number[] = [];
  constructor(settings: Partial<Settings> = {}, private readonly rng = new Rng(3), name = 'Ada') {
    this.host = this.sit((t) => new Host(t, name, { length: 1, rivals: 1, mode: 'normal', fill: false, ...settings }, () => this.t));
  }
  private sit<T extends Party>(make: (t: Table) => T, load = 400): T {
    const mine = { p: null as unknown as Party, said: [] as string[], end: null as End | null, load };
    mine.p = make({
      room: () => {}, back: () => mine.said.push('back'), went: (s, b) => mine.said.push(`${s} ${b ? 'back' : 'gone'}`),
      begin: (m, again) => {
        mine.said.push(again ? 'again' : 'begin');
        this.after(mine.load, () => mine.p.set(m.leg));
      },
      end: (why) => (mine.end = why),
    });
    this.all.push(mine);
    this.frame.push(17);
    this.next.push(0);
    return mine.p as T;
  }
  after(ms: number, f: () => void): void {
    this.queue.push({ at: this.t + ms, f });
    this.queue.sort((a, b) => a.at - b.at);
  }
  /** A line on which everything takes `ms`, sometimes a good deal longer, but arrives in order. */
  line(ms: number): [Wire, Wire] {
    let last = 0;
    return pair((f) => {
      last = Math.max(last, this.t + ms * this.rng.range(0.8, 1.3) + (this.rng.chance(0.03) ? 180 : 0));
      this.after(last - this.t, f);
    });
  }
  join(name: string, ms = 40, id = name): Visitor {
    const connect = () => {
      const [a, b] = this.line(ms);
      this.wires[this.all.length] = b;
      this.host.welcome(a, HELLO(id));
      return b;
    }, first = connect();
    return this.sit((t) => new Visitor(t, name, first, () => new Promise((done, fail) => this.after(1500, () => (this.host.admit(HELLO(id)) || this.shut ? fail(new Error('no')) : done(connect())))), () => this.t));
  }
  shut = false;
  /** Lets time pass, and what was promised meanwhile happen. */
  async run(secs: number, each?: () => void): Promise<void> {
    for (const end = this.t + secs * 1000; this.t < end; this.t++) {
      while (this.queue[0] && this.queue[0].at <= this.t) {
        this.queue.shift()!.f();
        await null;
      }
      this.all.forEach(({ p, load }, i) => {
        if (this.t < this.next[i]!) return;
        this.next[i] = this.t + this.frame[i]!;
        const m = p.match, was = m?.phase;
        p.step();
        if (m) m.realm.news.length = 0;
        if (m && was === 'play' && m.phase === 'rest') this.after(load, () => {
          p.set(m.leg + 1);
          p.ask({ do: 'ready' });
        });
      });
      if (this.t % 500 === 0) each?.();
      if (this.t % 50 === 0) await null;
    }
  }
  /** Stops the world, lets everybody catch up, and compares. */
  async same(): Promise<void> {
    this.host.pause(true);
    await this.run(3);
    const [a, ...rest] = this.all.filter((x) => !x.end).map(({ p }) => [p.k, p.match!.leg, p.match!.realm.print()]);
    for (const b of rest) expect(b).toEqual(a);
    this.host.pause(false);
  }
}
const mine = (p: Party) => p.match!.realm.lineOf(p.me)[0]!;
/** Something sensible for a player to ask for. */
function whim(p: Party, rng: Rng): void {
  const m: Match | null = p.match;
  if (m?.phase !== 'play') return;
  const r = m.realm, c = mine(p), o = offers(c?.run ?? r.you.run)[0];
  if (!c) return;
  if (o && o.steps <= c.run.points) p.ask({ do: 'gene', c: c.i, id: o.id });
  else p.ask({ do: 'go', places: r.places.filter((q) => r.n[c.i]![q.i]! > 3).map((q) => q.i), bands: [], to: rng.int(r.places.length), share: 0.5 });
}

describe('players in a room', () => {
  it('come in, get names that differ, see the settings, and leave', async () => {
    const w = new World(), a = w.join('Bo'), b = w.join('Bo', 90, 'other');
    await w.run(1);
    expect(w.host.room.players).toEqual(['Ada', 'Bo', 'Bo 2']);
    expect([a.me, b.me]).toEqual([1, 2]);
    w.host.arrange({ length: 7, rivals: 9, mode: 'hard' });
    await w.run(1);
    expect(b.room).toEqual({ length: 7, rivals: 3, mode: 'hard', fill: false, players: ['Ada', 'Bo', 'Bo 2'], lead: 0, saved: null });
    a.leave();
    await w.run(1);
    expect(w.host.room.players).toEqual(['Ada', 'Bo 2']);
    expect(b.me).toBe(1);
    w.host.leave();
    await w.run(1);
    expect(w.all[2]!.end).toBe('left');
    expect(w.all[1]!.end).toBe(null);
  });
  it('are four at most', async () => {
    const w = new World();
    ['a', 'b', 'c'].forEach((n) => w.join(n));
    await w.run(1);
    expect(w.host.admit(HELLO('d'))).toBe('full');
    expect(w.host.admit(HELLO('b'))).toBe(null);
  });
  it('have names that are harmless', () => {
    expect(tidyName('  Ann\u202e\n  the\tgreat  ')).toBe('Ann the great');
    expect(tidyName('x'.repeat(99))).toHaveLength(16);
    expect(tidyName({})).toBe('');
  });
});

describe('a match between computers that are far apart', () => {
  it('shows everybody the same world, whatever they ask for', async () => {
    const w = new World({ rivals: 2 }), others = [w.join('Bo', 15), w.join('Cy', 90), w.join('Di', 220)], rng = new Rng(8);
    await w.run(1);
    w.host.start(77);
    await w.run(60, () => w.all.forEach(({ p }) => rng.chance(0.3) && whim(p, rng)));
    expect(w.host.k).toBeGreaterThan(56 * 30);
    // The others lag behind by what the line takes and a little more.
    others.forEach((p, i) => expect(w.host.k - p.k).toBeLessThan([12, 16, 24][i]!));
    expect(others.map((p) => p.me)).toEqual([1, 2, 3]);
    await w.same();
    // Everybody has got genes of their own.
    const genes = w.all.map(({ p }) => mine(p).run.genome.join());
    expect(new Set(genes).size).toBeGreaterThan(1);
    expect(w.host.drift).toBe(0);
    expect(w.all.map((x) => x.said)).toEqual([['begin'], ['begin'], ['begin'], ['begin']]);
  });
  it('lets everybody decide things while time stands still, and only the host sets the pace', async () => {
    const w = new World({ rivals: 0 }), b = w.join('Bo');
    await w.run(1);
    w.host.start(5);
    await w.run(5);
    b.pause(true);
    await w.run(1);
    expect(w.host.status.paused).toBe('Bo');
    expect(b.status.paused).toBe('Bo');
    const t = w.host.match!.realm.time, c = mine(b), o = offers(c.run)[0]!;
    expect(o.steps).toBeLessThanOrEqual(c.run.points);
    b.ask({ do: 'gene', c: c.i, id: o.id });
    await w.run(1);
    expect(w.host.match!.realm.time).toBe(t);
    expect(w.host.match!.realm.first(1).run.genome).toContain(o.id);
    expect(mine(b).run.genome).toContain(o.id);
    w.host.pause(false);
    w.host.rate(4);
    const k = w.host.k;
    await w.run(5);
    expect(w.host.k - k).toBeGreaterThan(560);
    expect(w.host.k - b.k).toBeLessThan(60);
    await w.same();
  });
  it('goes through all habitats together', async () => {
    const w = new World({ length: 3, rivals: 0, fill: true }), b = w.join('Bo', 60), rng = new Rng(2), legs = new Set<string>();
    await w.run(1);
    w.host.start(9);
    // The match of two people and two computers. Both people are too slow, and are carried along.
    w.host.rate(4);
    for (let i = 0; i < 40 && w.host.match!.phase !== 'over'; i++) await w.run(10, () => {
      whim(b, rng);
      if (w.host.match!.phase === 'play') legs.add(`${w.host.match!.leg} ${w.host.match!.realm.stage.id}`);
    });
    await w.run(2);
    expect([...legs]).toEqual(['0 vent', '1 mat', '2 sand']);
    expect(w.host.match!.phase).toBe('over');
    expect(b.match!.phase).toBe('over');
    expect(b.match!.log).toEqual(w.host.match!.log);
    expect(b.match!.next).toEqual(w.host.match!.next);
    expect(w.host.drift).toBe(0);
    w.host.again();
    await w.run(1);
    expect(w.all[1]!.said).toContain('back');
    expect(b.match).toBe(null);
    expect(b.room.players).toEqual(['Ada', 'Bo']);
    w.host.start(10);
    await w.run(4);
    await w.same();
  }, 60000);
});

describe('when something goes wrong', () => {
  it('waits for a computer that is too slow', async () => {
    const w = new World({ rivals: 0 });
    w.join('Bo');
    await w.run(1);
    w.host.start(4);
    await w.run(4);
    // One picture in ten seconds.
    w.frame[1] = 10000;
    await w.run(9);
    expect(w.host.status.waiting).toEqual(['Bo']);
    const k = w.host.k;
    await w.run(1);
    expect(w.host.k - k).toBeLessThan(20);
    w.frame[1] = 17;
    await w.run(6);
    expect(w.host.status.waiting).toEqual([]);
    await w.same();
  });
  it('lets the computer play for somebody who is gone, until they are back', async () => {
    const w = new World({ rivals: 0 }), b = w.join('Bo'), c = w.join('Cy');
    await w.run(1);
    w.host.start(6);
    await w.run(6);
    w.wires[1]!.close();
    await w.run(1);
    expect(w.host.match!.players[1]).toEqual({ name: 'Bo', bot: true });
    expect(c.status.gone).toEqual([false, true, false]);
    expect(b.quiet).toBe(true);
    await w.run(3);
    expect(w.all[1]!.said).toEqual(['begin', 'again']);
    expect(w.all[2]!.said).toEqual(['begin', '1 gone', '1 back']);
    expect(w.host.match!.players[1]).toEqual({ name: 'Bo', bot: false });
    expect(b.me).toBe(1);
    expect(b.quiet).toBe(false);
    await w.same();
    // Somebody new can take over what nobody leads.
    c.leave();
    w.all[2]!.end = 'left';
    await w.run(2);
    expect(w.host.match!.players[2]!.bot).toBe(true);
    const d = w.join('Di');
    await w.run(2);
    expect(d.me).toBe(2);
    expect(w.host.match!.players[2]).toEqual({ name: 'Di', bot: false });
    expect(w.host.admit(HELLO('e'))).toBe('full');
    await w.same();
  });
  it('gives everybody their own colony back, also on a page that was loaded anew, and others one that is free', async () => {
    const w = new World({ fill: true });
    const ben = w.join('Ben'), cleo = w.join('Cleo');
    await w.run(1);
    w.host.start(9);
    await w.run(4);
    const seats = [ben.me, cleo.me];
    // Both leave for good. A stranger takes a colony that nobody has led, and not one of theirs.
    ben.leave();
    cleo.leave();
    await w.run(3);
    expect(w.host.status.gone).toEqual([false, true, true, false]);
    const dora = w.join('Dora');
    await w.run(3);
    expect(dora.me).toBe(3);
    // Cleo is back with another name for the line, Ben with another line under the same name.
    const back = w.join('Cleopatra', 40, 'Cleo'), new_ = w.join('Ben', 40, 'new tab');
    await w.run(3);
    expect([new_.me, back.me]).toEqual(seats);
    expect(w.host.match!.players.map((p) => p.name)).toEqual(['Ada', 'Ben', 'Cleopatra', 'Dora']);
    expect(w.host.status.gone).toEqual([false, false, false, false]);
    expect(w.host.admit(HELLO('one more'))).toBe('full');
    // Somebody who is only gone for a moment has no claim to it: the next one who comes may lead them.
    new_.leave();
    await w.run(3);
    const eva = w.join('Eva');
    await w.run(3);
    expect(eva.me).toBe(seats[0]);
    await w.run(4);
    expect(w.host.drift).toBe(0);
  });
  it('tells the others when the host is gone, and they have the whole world to go on with', async () => {
    const w = new World({ rivals: 0 }), b = w.join('Bo');
    await w.run(1);
    w.host.start(6);
    await w.run(6);
    w.shut = true;
    w.host.leave();
    await w.run(3);
    expect(w.all[1]!.end).toBe('left');
    const m = b.match!, alone = new Host({ room() {}, begin() {}, back() {}, went() {}, end() {} }, 'Bo', { length: 1, rivals: 0, mode: 'normal', fill: false }, () => w.t), t = m.realm.time;
    alone.adopt(m, b.k);
    for (let i = 0; i < 90; i++) {
      w.t += 17;
      alone.step();
    }
    expect(m.realm.time - t).toBeGreaterThan(1);
    expect(m.players.map((p) => p.bot)).toEqual([true, false]);
    expect(m.me).toBe(1);
  });
  it('gives up on a line that is silent', async () => {
    const w = new World({ rivals: 0 }), b = w.join('Bo');
    await w.run(1);
    w.host.start(6);
    await w.run(6);
    w.shut = true;
    // The host is not heard any more, though the line looks as if it were still there.
    w.frame[0] = 1e9;
    await w.run(5);
    expect(b.quiet).toBe(true);
    await w.run(20);
    expect(w.all[1]!.end).toBe('lost');
  });
  it('repairs a world that has gone astray', async () => {
    const w = new World({ rivals: 0 }), b = w.join('Bo');
    await w.run(1);
    w.host.start(6);
    await w.run(6);
    b.match!.realm.units[3]!.x += 0.001;
    await w.run(5);
    expect(w.host.drift).toBe(1);
    expect(w.all[1]!.said).toEqual(['begin', 'again']);
    await w.same();
  });
  it('is not impressed by nonsense, or by somebody who wants to play for the others', async () => {
    const w = new World({ rivals: 0 }), b = w.join('Bo'), [a, z] = w.line(20);
    w.host.welcome(a, HELLO('z'));
    await w.run(1);
    w.host.start(6);
    await w.run(4);
    const run = w.host.match!.realm.first(0).run, was = JSON.stringify(run.genome), line = (b as unknown as { wire: Wire }).wire;
    for (const m of [null, 4, [], {}, { t: 'ask' }, { t: 'ask', o: { do: 'next' } }, { t: 'ask', o: { do: 'auto', seat: 0, on: true } }, { t: 'ask', o: { do: 'gene', c: 0, id: offers(run)[0]!.id } }, { t: 'at', k: 'x', p: 3 }, { t: 'set', leg: {} }, { t: 'nothing' }]) line.send(m);
    z.send({ t: 'hi', name: 'Zoe' });
    await w.run(2);
    expect(w.host.match!.players[0]!.bot).toBe(false);
    expect(w.host.match!.leg).toBe(0);
    expect(JSON.stringify(w.host.match!.realm.first(0).run.genome)).toBe(was);
    // Too late, and nothing is free.
    expect(z.open).toBe(false);
    await w.same();
  });
});

describe('a match that was saved', () => {
  /** What is written down: nothing of it hangs together with the match that goes on. */
  const kept = (p: Party): Save => revive(JSON.parse(JSON.stringify(p.match!.save())))!;
  const genes = (p: Party) => [p.match!.players[p.me]!.name, ...mine(p).run.genome].join();
  /** Three of them, who have played for a while. */
  async function played(o: Partial<Settings> = {}, secs = 40): Promise<{ w: World; save: Save; known: [string, number][]; own: Record<string, string>; print: number }> {
    const w = new World({ length: 3, ...o }), rng = new Rng(8), ben = w.join('Ben'), cleo = w.join('Cleo');
    await w.run(1);
    w.host.start(9);
    await w.run(secs, () => w.all.forEach(({ p }) => whim(p, rng)));
    await w.same();
    const own = Object.fromEntries([w.host, ben, cleo].map((p) => [p.match!.players[p.me]!.name, genes(p)]));
    expect(new Set(Object.values(own)).size).toBe(3);
    return { w, save: kept(w.host), known: w.host.known, own, print: w.host.match!.realm.print() };
  }
  it('goes on another day, and everybody has their own colony', async () => {
    const { w, save, known, own, print } = await played();
    w.host.leave(true);
    await w.run(1);
    expect(w.all.map((x) => x.end)).toEqual([null, 'kept', 'kept']);
    const n = new World();
    n.host.reopen(save, 0, known);
    // They come in another order, and one of them goes by another name now.
    const cleo = n.join('Cleo'), ben = n.join('Benedict', 60, 'Ben');
    await n.run(1);
    expect([ben.me, cleo.me]).toEqual([1, 2]);
    expect(ben.room).toMatchObject({ length: 3, players: ['Ada', 'Benedict', 'Cleo'], lead: 0, saved: { leg: 0, names: ['Ada', 'Ben', 'Cleo'], points: [0, 0, 0] } });
    n.host.start(1);
    await n.run(3);
    // The same world for everybody, to the last digit, and nothing moves before they have looked around.
    expect(n.all.map(({ p }) => p.match!.realm.print())).toEqual([print, print, print]);
    expect(ben.status).toMatchObject({ paused: 'Ada', gone: [false, false, false], lead: 0 });
    expect([n.host, ben, cleo].map((p) => genes(p).split(',').slice(1))).toEqual(['Ada', 'Ben', 'Cleo'].map((k) => own[k]!.split(',').slice(1)));
    expect(cleo.match!.players.map((p) => [p.name, p.bot])).toEqual([['Ada', false], ['Benedict', false], ['Cleo', false]]);
    ben.pause(false);
    const t = n.host.match!.realm.time, rng = new Rng(4);
    await n.run(12, () => n.all.forEach(({ p }) => whim(p, rng)));
    expect(n.host.match!.realm.time - t).toBeGreaterThan(8);
    await n.same();
    expect(n.host.drift).toBe(0);
    // Whoever loses the connection now gets the same colony again.
    expect(n.host.known.map(([, seat]) => seat).sort()).toEqual([1, 2]);
  });
  it('goes on without somebody who is missing, and they can come later', async () => {
    const { save, known, own } = await played(), n = new World();
    n.host.reopen(save, 0, known);
    const ben = n.join('Ben');
    await n.run(1);
    expect(n.host.room.players).toEqual(['Ada', 'Ben', '']);
    n.host.start(1);
    await n.run(2);
    n.host.pause(false);
    await n.run(4);
    expect(ben.status.gone).toEqual([false, false, true]);
    expect(ben.match!.players[2]).toEqual({ name: 'Cleo', bot: true });
    // A stranger comes in, and then Cleo, but there is only one colony that nobody leads.
    const cleo = n.join('Cleo');
    await n.run(4);
    expect(cleo.me).toBe(2);
    expect(genes(cleo).startsWith(own.Cleo!)).toBe(true);
    expect(n.host.admit(HELLO('stranger'))).toBe('full');
    expect(n.host.status.gone).toEqual([false, false, false]);
    await n.same();
  });
  it('can be opened by somebody else who was there, also when they had joined it', async () => {
    const { w, save, own } = await played(), of = w.all[1]!.p, n = new World({}, new Rng(5), 'Ben');
    expect(kept(of)).toEqual({ ...save, realm: kept(of).realm });
    n.host.reopen(kept(of), of.me, []);
    // Nobody is known by a number here, so it goes by the names.
    const cleo = n.join('Cleo', 40, 'x'), ada = n.join('Ada', 70, 'y');
    await n.run(1);
    expect([n.host.me, ada.me, cleo.me]).toEqual([1, 0, 2]);
    expect(ada.room).toMatchObject({ players: ['Ada', 'Ben', 'Cleo'], lead: 1 });
    n.host.start(1);
    await n.run(3);
    expect(ada.status.lead).toBe(1);
    expect(n.all.map(({ p }) => genes(p))).toEqual([own.Ben, own.Cleo, own.Ada]);
    ada.pause(false);
    await n.run(5);
    await n.same();
  });
  it('lets them take another colony before it goes on, but not one that somebody has', async () => {
    const { save, known, own } = await played({ fill: true }), n = new World();
    n.host.reopen(save, 0, known);
    const dora = n.join('Dora');
    await n.run(1);
    // Nobody has led the fourth one yet.
    expect(dora.me).toBe(3);
    dora.sit(0);
    await n.run(1);
    expect(dora.me).toBe(3);
    dora.sit(2);
    n.host.sit(1);
    await n.run(1);
    expect(dora.room).toMatchObject({ players: ['', 'Ada', 'Dora', ''], lead: 1 });
    // The one whose colony it is comes in after all: it is theirs, and the other one moves on.
    const cleo = n.join('Cleo');
    await n.run(1);
    expect([cleo.me, dora.me]).toEqual([2, 3]);
    n.host.start(1);
    await n.run(3);
    expect(genes(n.host).split(',').slice(1)).toEqual(own.Ben!.split(',').slice(1));
    expect(n.host.match!.players.map((p) => p.name)).toEqual(['Ada', 'Ada', 'Cleo', 'Dora']);
    n.host.pause(false);
    await n.run(3);
    await n.same();
  });
  it('goes on between two habitats as well, and to the end', async () => {
    const w = new World({ length: 3, rivals: 0 }), b = w.join('Bo');
    await w.run(1);
    w.host.start(4);
    await w.run(2);
    await w.same();
    w.host.match!.ends = b.match!.ends = w.host.match!.realm.time + 1;
    for (let i = 0; i < 40 && w.host.match!.phase === 'play'; i++) await w.run(0.1);
    const save = kept(w.host);
    expect([save.phase, save.leg]).toEqual(['rest', 0]);
    const n = new World();
    n.host.reopen(save, 0, w.host.known);
    const bo = n.join('Bo');
    await n.run(1);
    expect(bo.room.saved).toMatchObject({ leg: 0, points: save.log[0]!.map((d) => d.points) });
    n.host.start(1);
    await n.run(1);
    expect(bo.match!.phase).toBe('rest');
    for (const { p } of n.all) {
      p.set(1);
      p.ask({ do: 'ready' });
    }
    await n.run(8);
    expect([bo.match!.phase, bo.match!.leg, bo.match!.log.length]).toEqual(['play', 1, 1]);
    await n.same();
  });
  it('is there again for somebody who still looks at the old one', async () => {
    const { w, save, known } = await played(), ben = w.all[1]!.p;
    // The program was closed without a word, and started anew.
    w.host.reopen(save, 0, known);
    await w.run(1);
    expect(ben.match).toBe(null);
    expect(w.all[1]!.said.at(-1)).toBe('back');
    expect(ben.room.saved?.names).toEqual(['Ada', 'Ben', 'Cleo']);
    w.host.start(1);
    await w.run(2);
    expect([ben.me, w.all[2]!.p.me]).toEqual([1, 2]);
    await w.same();
    // After it the room is like any other.
    w.host.again();
    await w.run(1);
    expect(ben.room).toMatchObject({ players: ['Ada', 'Ben', 'Cleo'], lead: 0, saved: null });
    expect(w.host.me).toBe(0);
  });
});
