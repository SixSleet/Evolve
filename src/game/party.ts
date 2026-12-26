/**
 * Several players in one match. Every computer works out the whole world by itself, so all that has to travel is what
 * the players ask for and when it happens. Whoever opened the room decides about that: their computer collects what is
 * asked for, puts it in order and tells the others beat by beat. A beat is one thirtieth of a second of the world.
 */
import type { Hello, No } from '../net/meet';
import type { Wire } from '../net/wire';
import { LENGTHS, Match, pointsOf, TICK, type Order, type Player, type Rules, type Save } from '../sim/match';
import { readAct } from '../sim/realm/acts';
import { MODES, type Mode } from '../sim/realm/realm';
import { SEATS } from '../sim/realm/seat';

export interface Settings {
  /** Habitats, clans of the computer, how good it is, and whether it also plays the free colonies. */
  length: number;
  rivals: number;
  mode: Mode;
  fill: boolean;
}
export interface Room extends Settings {
  /** Who is here. In the room of a match that was saved everybody is listed at their colony, and those of the others are empty. */
  players: string[];
  /** Which of them opened the room. */
  lead: number;
  /** A match that was saved goes on here: how far it was, who had which colony, and their points. */
  saved: { leg: number; names: string[]; points: number[] } | null;
}
export interface Status {
  /** Who stopped the time. */
  paused: string | null;
  rate: number;
  /** Whoever the others are waiting for: their map is not ready yet, or their computer does not keep up. */
  waiting: string[];
  /** Whose connection is gone. The computer plays for them meanwhile. */
  gone: boolean[];
  /** Whoever opened the room. */
  lead: number;
}
/** Why it is over for somebody who joined: the host has left, has saved the match before that, or cannot be reached any more. */
export type End = 'left' | 'kept' | 'lost';

/** What the game does with all of this. */
export interface Table {
  /** Somebody came, left, or changed the settings. */
  room(): void;
  /** A match begins, or `again`: goes on from a copy. */
  begin(m: Match, again: boolean): void;
  /** Back to the room, for another one. */
  back(): void;
  /** Somebody has lost the connection, or found it again. */
  went(seat: number, back: boolean): void;
  end(why: End): void;
}

type Asked = [beat: number, seat: number, order: Order];
/** What the host tells. */
type Down =
  | { t: 'room'; me: number; room: Room }
  | { t: 'begin'; me: number; rules: Rules; players: Player[] }
  | { t: 'copy'; me: number; k: number; save: Save; status: Status }
  /** `n` beats from `k` on. In those listed in `z` time stands still. */
  | { t: 'beats'; k: number; n: number; z?: number[]; o?: Asked[]; s?: Status }
  | { t: 'back' }
  /** `kept`: the match is saved, so it can go on another day. */
  | { t: 'bye'; kept?: boolean };
/** What the others tell. */
type Up =
  | { t: 'hi'; name: string }
  /** Another colony is theirs. Only before a match that was saved goes on. */
  | { t: 'sit'; seat: number }
  | { t: 'ask'; o: Order }
  /** How far it is, and now and then a number that stands for its whole world. */
  | { t: 'at'; k: number; p?: [number, number] }
  /** The map of this habitat is ready to be shown. */
  | { t: 'set'; leg: number }
  | { t: 'pause'; on: boolean }
  | { t: 'bye' };

const BEATS = 1 / TICK;
/** Milliseconds between two messages of the host, between two of the others, and without any until somebody is given up. */
const SEND = 95, TELL = 500, SILENT = 12000;
/** Beats between two checks that all worlds are the same. */
const CHECK = 90;
/** Seconds that somebody may lag behind before the others wait for them. */
const LAG = 3;
/** Milliseconds that a map may take to load, and those that everybody has to look at what came of a habitat. */
const LOAD = 45000, REST = 60000;
/** Milliseconds of work in one go, when there is a lot to catch up on. */
const WORK = 14;
const NAME = 16;

/** A name as it may be shown. */
export const tidyName = (v: unknown): string => (typeof v === 'string' ? v : '').replace(/[\p{C}\p{Z}]+/gu, ' ').trim().slice(0, NAME).trim();
const whole = (v: unknown, a: number, b: number): number => (typeof v === 'number' && Number.isFinite(v) ? Math.min(b, Math.max(a, Math.round(v))) : a);
export const tidySettings = (v: Partial<Settings>): Settings => ({
  length: (LENGTHS as readonly number[]).includes(v.length!) ? v.length! : LENGTHS[1], rivals: whole(v.rivals, 0, 3), mode: MODES.includes(v.mode!) ? v.mode! : 'normal', fill: v.fill === true,
});
/** Rules and players as somebody else has told them. */
function checked(r: Rules, players: readonly Player[]): [Rules, Player[]] {
  const { length, rivals, mode } = tidySettings(r);
  return [{ seed: whole(r.seed, 0, 1e9), length, rivals, mode }, players.slice(0, SEATS).map((p) => ({ name: tidyName(p.name), bot: p.bot === true }))];
}
/** A match that was saved, or null if it cannot go on: it is damaged, or comes from a version with other rules. */
export function revive(v: unknown): Save | null {
  try {
    const was = v as Save, [rules, players] = checked(was.rules, was.players), save: Save = { ...was, rules, players };
    if (players.length < 2 || save.phase === 'over' || save.leg >= rules.length) return null;
    // Tried out on a copy, for a moment.
    const m = new Match(rules, structuredClone(players), 0, structuredClone(save));
    if (m.ground !== save.ground) return null;
    for (let i = 0; i < 40; i++) m.tick([]);
    return m.realm.units.every((u) => Number.isFinite(u.x + u.z)) && Number.isFinite(m.realm.time) ? save : null;
  } catch {
    return null;
  }
}

interface Beat { still: boolean; orders: { seat: number; order: Order }[] }

/** What is the same for all of them. */
export abstract class Party {
  abstract readonly host: boolean;
  /** Which player this is, in the room and in the match. */
  me = 0;
  room: Room = { ...tidySettings({}), players: [], lead: 0, saved: null };
  match: Match | null = null;
  status: Status = { paused: null, rate: 1, waiting: [], gone: [], lead: 0 };
  /** Beats so far. */
  k = 0;
  /** What of the next beat has passed already: how far things have moved on since the last one. */
  ahead = 0;
  /** How often two worlds were not the same. It should never happen. */
  drift = 0;
  protected due = 0;
  protected last = 0;
  protected over = false;

  constructor(protected readonly table: Table, protected readonly now: () => number) {
    this.last = now();
  }
  /** Asks for something. It happens a moment later, for everybody at once. */
  abstract ask(o: Order): void;
  abstract pause(on: boolean): void;
  /** Takes another colony that nobody leads, before a match that was saved goes on. */
  abstract sit(seat: number): void;
  /** The map of the habitat that comes, or that has begun, can be shown. */
  abstract set(leg: number): void;
  /** `kept`: the match is saved on this computer. */
  abstract leave(kept?: boolean): void;
  protected abstract run(real: number): void;

  /** Lets time pass. To be called as often as possible, whether anything is drawn or not. */
  step(): void {
    const t = this.now(), real = Math.min(1000, Math.max(0, t - this.last)) / 1000;
    this.last = t;
    if (!this.over) this.run(real);
  }
  protected beat({ still, orders }: Beat): void {
    const m = this.match!;
    m.tick(orders, still);
    this.k++;
  }
  /** Seconds of the world that have passed since what is drawn. */
  get since(): number {
    return this.match?.phase === 'play' ? Math.min(1, this.ahead) * TICK : 0;
  }
}

/** Somebody who has come in, as the host knows them. */
interface Guest {
  id: string;
  wire: Wire | null;
  name: string;
  /** Which player they are in the match. */
  seat: number;
  heard: number;
  k: number;
  /** The last habitat that they can show. */
  leg: number;
  /** From this beat on their world comes from a copy. */
  from: number;
}

export class Host extends Party {
  readonly host = true;
  private readonly guests: Guest[] = [];
  /** The colony that somebody had in this match, by what they are known by. */
  private readonly had = new Map<string, number>();
  private asked: { seat: number; order: Order }[] = [];
  /** What has not been told yet. */
  private out: { k: number; n: number; z: number[]; o: Asked[] } = { k: 0, n: 0, z: [], o: [] };
  private sent = 0;
  private told = '';
  private prints = new Map<number, number>();
  /** Nothing moves before everybody can see it. */
  private going = false;
  private leg = -1;
  private began = 0;
  private rested = 0;
  private stop: string | null = null;
  /** A match that was saved, until it goes on. */
  private saved: Save | null = null;

  constructor(table: Table, private name: string, settings: Settings, now: () => number = () => performance.now()) {
    super(table, now);
    this.room = { ...tidySettings(settings), players: [name], lead: 0, saved: null };
  }

  // ── The room ───────────────────────────────────────────────────────────

  /** Whether somebody may come in. */
  admit(h: Hello): No | null {
    if (this.guests.some((g) => g.id === h.id)) return null;
    return (this.match || this.saved ? this.free().length : this.guests.length + 1 < SEATS) ? null : 'full';
  }
  /** Colonies that nobody who is here leads, so that somebody can have them: first their own, then those that nobody has led yet. */
  private free(id = '', name = ''): number[] {
    const { match: m, me } = this, { players } = (m ?? this.saved)!, rank = (i: number) => (this.had.get(id) === i ? 0 : name && players[i]!.name === name ? 1 : players[i]!.name ? 3 : 2);
    return players.map((_, i) => i).filter((i) => i !== me && (!m || players[i]!.bot) && !this.guests.some((g) => g.wire && g.seat === i)).sort((a, b) => rank(a) - rank(b) || a - b);
  }
  /** What everybody is known by, and their colony: with it they get it back on another day. */
  get known(): [string, number][] {
    return [...this.had];
  }
  welcome(wire: Wire, { id }: Hello): void {
    let g = this.guests.find((x) => x.id === id);
    if (!g && this.admit({ id, rules: '' })) return wire.close();
    const was = g?.wire;
    if (!g) this.guests.push((g = { id, wire, name: '', seat: -1, heard: 0, k: 0, leg: -1, from: 0 }));
    const guest = g;
    Object.assign(guest, { wire, heard: this.now(), leg: -1 });
    if (was) was.close();
    wire.heard = (m) => guest.wire === wire && this.hear(guest, m as Up);
    wire.ended = () => guest.wire === wire && this.lost(guest);
  }
  private hear(g: Guest, m: Up): void {
    g.heard = this.now();
    if (!m || typeof m !== 'object') return;
    switch (m.t) {
      case 'hi': return this.enter(g, tidyName(m.name));
      case 'ask': {
        const o = m.o as Order | null, order = o?.do === 'ready' ? o : readAct(o);
        if (order && g.seat >= 0 && this.asked.length < 400) this.asked.push({ seat: g.seat, order: order.do === 'ready' ? { do: 'ready' } : order });
        return;
      }
      case 'at': {
        g.k = whole(m.k, 0, this.k);
        const [k, p] = Array.isArray(m.p) ? m.p : [], mine = k === undefined || k <= g.from ? undefined : this.prints.get(k);
        if (mine !== undefined && mine !== p) {
          // It should not happen, but if it does they get our world.
          this.drift++;
          this.copy(g);
        }
        return;
      }
      case 'set':
        g.leg = Math.max(g.leg, whole(m.leg, -1, 99));
        return;
      case 'pause': return this.halt(m.on === true, g.name);
      case 'sit':
        if (this.match || !this.saved || !this.free().includes(m.seat)) return;
        g.seat = m.seat;
        return this.changed();
      case 'bye': {
        const { wire } = g;
        g.wire = null;
        wire?.close();
        return this.lost(g, true);
      }
    }
  }
  private enter(g: Guest, name: string): void {
    const { match: m } = this;
    if ((m || this.saved) && g.seat < 0) {
      // Their own colony, or one that the computer has led so far. In the room somebody else may have it by mistake.
      const own = this.had.get(g.id), sits = m ? undefined : this.guests.find((o) => o.wire && o.seat === own && this.had.get(o.id) !== own);
      if (sits) sits.seat = -1;
      g.seat = this.free(g.id, name)[0] ?? -1;
      if (sits) sits.seat = this.free(sits.id, sits.name)[0] ?? -1;
      // Whoever had it before is somebody new if they come back.
      const old = this.guests.findIndex((o) => o !== g && o.seat >= 0 && o.seat === g.seat);
      if (old >= 0) this.guests.splice(old, 1);
    }
    if (g.name) name = g.name;
    else {
      // Two with the same name could not be told apart.
      const base = name || 'Player', others = [this.name, ...this.guests.filter((o) => o !== g).map((o) => o.name)];
      name = base;
      for (let n = 2; others.includes(name); n++) name = `${base.slice(0, NAME - 2)} ${n}`;
      g.name = name;
    }
    if (!m) return this.changed();
    if (g.seat < 0) {
      this.tell(g, { t: 'bye' });
      this.guests.splice(this.guests.indexOf(g), 1);
      return g.wire?.close();
    }
    this.had.set(g.id, g.seat);
    this.asked.push({ seat: g.seat, order: { do: 'auto', seat: g.seat, on: false, name } });
    this.status.gone[g.seat] = false;
    this.table.went(g.seat, true);
    this.copy(g);
  }
  /** Somebody is gone: for good, or perhaps only for a moment. */
  private lost(g: Guest, good = false): void {
    g.wire = null;
    if (good || !this.match) this.guests.splice(this.guests.indexOf(g), 1);
    if (!this.match) return this.changed();
    if (g.seat < 0) return;
    this.asked.push({ seat: g.seat, order: { do: 'auto', seat: g.seat, on: true } });
    this.status.gone[g.seat] = true;
    this.table.went(g.seat, false);
  }
  /** Tells everybody who is there. */
  private changed(): void {
    const { saved: s, me, name } = this, here = this.guests.filter((g) => g.name);
    Object.assign(this.room, s ? {
      lead: me, players: s.players.map((_, i) => (i === me ? name : (here.find((g) => g.seat === i)?.name ?? ''))),
      saved: { leg: s.leg, names: s.players.map((p) => p.name), points: s.players.map((_, i) => pointsOf(s.log, i)) },
    } : { lead: 0, players: [name, ...here.map((g) => g.name)], saved: null });
    here.forEach((g, i) => this.tell(g, { t: 'room', me: s ? g.seat : i + 1, room: this.room }));
    this.table.room();
  }
  /** Puts a match that was saved into this room. Everybody gets their own colony again, and it goes on when the host says so. */
  reopen(save: Save, me: number, known: readonly (readonly [string, number])[]): void {
    if (this.match) this.again();
    [this.saved, this.me] = [save, Math.min(me, save.players.length - 1)];
    for (const [id, seat] of known) this.had.set(id, seat);
    Object.assign(this.room, tidySettings({ ...this.room, ...save.rules }));
    // Whoever is here already finds a place, or there is none for them.
    for (const g of this.guests) g.seat = -1;
    for (const g of [...this.guests].sort((a, b) => Number(this.had.has(b.id)) - Number(this.had.has(a.id)))) {
      g.seat = this.free(g.id, g.name)[0] ?? -1;
      if (g.seat >= 0) continue;
      this.tell(g, { t: 'bye' });
      this.guests.splice(this.guests.indexOf(g), 1);
      g.wire?.close();
    }
    this.changed();
  }
  sit(seat: number): void {
    if (this.match || !this.saved || !this.free().includes(seat)) return;
    this.me = seat;
    this.changed();
  }
  arrange(s: Partial<Settings>): void {
    Object.assign(this.room, tidySettings({ ...this.room, ...s }));
    this.changed();
  }
  call(name: string): void {
    this.name = name;
    this.changed();
  }
  private tell(g: Guest, m: Down): void {
    if (g.wire?.open) g.wire.send(m);
  }

  // ── The match ──────────────────────────────────────────────────────────

  start(seed: number): void {
    if (this.saved) return this.resume(this.saved);
    const { length, rivals, mode, fill } = this.room, here = this.guests.filter((g) => g.name && g.wire);
    this.me = 0;
    for (const g of this.guests) g.seat = -1;
    here.forEach((g, i) => Object.assign(g, { seat: i + 1, k: 0, leg: -1, from: 0 }));
    this.had.clear();
    for (const g of here) this.had.set(g.id, g.seat);
    const players: Player[] = [this.name, ...here.map((g) => g.name)].map((name) => ({ name, bot: false })), rules: Rules = { seed, length, rivals, mode };
    while (players.length < (fill ? SEATS : 2)) players.push({ name: '', bot: true });
    for (const g of here) this.tell(g, { t: 'begin', me: g.seat, rules, players });
    this.reset();
    this.status.gone = players.map(() => false);
    this.table.begin((this.match = new Match(rules, structuredClone(players), 0)), false);
  }
  /** The match that was saved goes on with whoever is here. Time stands still at first, so that everybody can look around. */
  private resume(save: Save): void {
    const { me } = this, here = this.guests.filter((g) => g.name && g.wire), by = (i: number) => (i === me ? this.name : here.find((g) => g.seat === i)?.name);
    this.saved = this.room.saved = null;
    this.reset();
    const m = (this.match = new Match(save.rules, structuredClone(save.players), me, structuredClone(save)));
    m.players.forEach((p, seat) => {
      const name = by(seat);
      if (name !== undefined ? p.bot || p.name !== name || m.ready[seat] : !p.bot) this.asked.push({ seat, order: { do: 'auto', seat, on: name === undefined, ...(name && { name }) } });
    });
    this.status.gone = m.players.map((p, i) => !!p.name && by(i) === undefined);
    this.stop = this.status.paused = this.name;
    for (const g of here) {
      this.had.set(g.id, g.seat);
      [g.k, g.from, g.leg] = [0, 0, -1];
      this.tell(g, { t: 'copy', me: g.seat, k: 0, save: m.save(), status: this.status });
    }
    this.table.begin(m, true);
  }
  /** Goes on with a match that somebody else had led. The computer plays for everybody else. */
  adopt(m: Match, k: number): void {
    this.me = m.me;
    this.reset();
    this.k = this.out.k = k;
    this.status.gone = m.players.map((p, i) => i !== m.me && !p.bot);
    m.players.forEach((p, i) => i !== m.me && !p.bot && this.asked.push({ seat: i, order: { do: 'auto', seat: i, on: true } }));
    this.match = m;
    [this.leg, this.going] = [m.leg, true];
  }
  private reset(): void {
    [this.k, this.due, this.ahead, this.asked, this.out, this.told, this.going, this.leg, this.began, this.rested, this.stop] = [0, 0, 0, [], { k: 0, n: 0, z: [], o: [] }, '', false, -1, this.now(), 0, null];
    this.prints.clear();
    this.status = { paused: null, rate: 1, waiting: [], gone: [], lead: this.me };
  }
  /** Back to the room with everybody who is still here. */
  again(): void {
    this.match = this.saved = null;
    this.me = 0;
    for (const g of [...this.guests]) if (!g.wire) this.guests.splice(this.guests.indexOf(g), 1);
    for (const g of this.guests) {
      g.seat = -1;
      this.tell(g, { t: 'back' });
    }
    this.table.back();
    this.changed();
  }
  private copy(g: Guest): void {
    // Whatever has not been told yet is in the copy.
    this.flush();
    [g.k, g.from, g.leg] = [this.k, this.k, -1];
    this.tell(g, { t: 'copy', me: g.seat, k: this.k, save: this.match!.save(), status: this.status });
  }
  ask(order: Order): void {
    if (this.match) this.asked.push({ seat: this.me, order });
  }
  pause(on: boolean): void {
    this.halt(on, this.name);
  }
  private halt(on: boolean, name: string): void {
    if (this.match?.phase === 'play') this.stop = on ? name : null;
  }
  rate(r: number): void {
    this.status.rate = r;
  }
  set(leg: number): void {
    this.leg = Math.max(this.leg, leg);
  }

  protected run(real: number): void {
    const { match: m } = this, t = this.now();
    // While maps are being made a computer may have no time for anything else.
    const most = m && (!this.going || m.phase !== 'play') ? LOAD : SILENT;
    for (const g of [...this.guests]) if (g.wire && t - g.heard > most) {
      const { wire } = g;
      this.lost(g);
      wire.close();
    }
    if (!m) return;
    const slow = this.pace(m, t), still = !!this.stop || m.phase !== 'play' || !slow;
    if (!still) this.due += real * BEATS * this.status.rate * slow;
    for (let n = Math.floor(this.due); n > 0; n--) {
      this.due--;
      this.go(false);
      // Too much for this computer: the world goes slower.
      if (this.now() - t > WORK * 2) this.due %= 1;
      if (this.due < 1) break;
    }
    // While time stands still there are things to decide all the same.
    if (this.asked.length && still && this.going) this.go(true);
    this.ahead = this.due;
    if (t - this.sent > SEND || this.out.o.length) this.flush();
  }
  private go(still: boolean): void {
    const orders = this.asked.splice(0), i = this.out.n++;
    if (still) this.out.z.push(i);
    for (const { seat, order } of orders) this.out.o.push([i, seat, order]);
    this.beat({ still, orders });
    if (this.k % CHECK === 0 && this.match!.phase === 'play') {
      this.prints.set(this.k, this.match!.realm.print());
      this.prints.delete(this.k - CHECK * 40);
    }
  }
  /** How fast it can go so that everybody keeps up: 0 to 1. Also decides when it goes on to the next habitat. */
  private pace(m: Match, t: number): number {
    const here = this.guests.filter((g) => g.wire && g.seat >= 0), late = (leg: number) => [...(this.leg < leg ? [this.name] : []), ...here.filter((g) => g.leg < leg).map((g) => g.name)];
    let waiting: string[] = [], pace = 1;
    if (!this.going) {
      waiting = late(m.leg);
      this.going = !waiting.length || (this.leg >= m.leg && t - this.began > LOAD);
      if (!this.going) pace = 0;
    }
    if (m.phase === 'rest') {
      this.stop = null;
      this.rested ||= t;
      // On, as soon as everybody has seen enough and has the next map.
      const slow = m.players.filter((p, i) => !p.bot && !m.ready[i]).map((p) => p.name), long = t - this.rested;
      waiting = slow.length && long < REST ? slow : late(m.leg + 1);
      if ((!waiting.length || long > REST + LOAD) && this.leg > m.leg) {
        this.rested = 0;
        this.asked.push({ seat: 0, order: { do: 'next' } });
      }
    } else if (this.going) {
      for (const g of here) {
        const most = LAG * BEATS * this.status.rate, over = (this.k - g.k - most) / most;
        if (over <= 0) continue;
        pace = Math.min(pace, Math.max(0, 1 - over));
        if (over > 0.4) waiting.push(g.name);
      }
    }
    Object.assign(this.status, { waiting, paused: this.stop });
    return pace;
  }
  private flush(): void {
    const { out } = this, s = JSON.stringify(this.status), news = s !== this.told;
    // Now and then a sign of life, even when nothing happens.
    if (!out.n && !news && this.now() - this.sent < 1000) return;
    const m: Down = { t: 'beats', k: out.k, n: out.n, ...(out.z.length && { z: out.z }), ...(out.o.length && { o: out.o }), ...(news && { s: this.status }) };
    for (const g of this.guests) if (g.seat >= 0) this.tell(g, m);
    [this.out, this.sent, this.told] = [{ k: this.k, n: 0, z: [], o: [] }, this.now(), s];
  }
  leave(kept = false): void {
    if (this.over) return;
    this.over = true;
    for (const g of this.guests) {
      this.tell(g, { t: 'bye', ...(kept && { kept }) });
      g.wire?.close();
    }
  }
}

export class Visitor extends Party {
  readonly host = false;
  private readonly queue: Beat[] = [];
  private heard: number;
  private told = 0;
  /** Beats that can be shown so far. */
  private known = 0;
  private print: [number, number] | null = null;
  private wire!: Wire;
  /** Whether the host has been silent for longer than usual. */
  quiet = false;

  /** `again`: finds the way back when the connection is lost. */
  constructor(table: Table, private readonly name: string, wire: Wire, private readonly again: (() => Promise<Wire>) | null = null, now: () => number = () => performance.now()) {
    super(table, now);
    this.heard = now();
    this.take(wire);
  }
  private take(wire: Wire): void {
    this.wire = wire;
    this.heard = this.now();
    wire.heard = (m) => this.wire === wire && !this.over && this.hear(m as Down);
    wire.ended = () => this.wire === wire && this.gone();
    this.say({ t: 'hi', name: this.name });
  }
  private say(m: Up): void {
    if (this.wire.open) this.wire.send(m);
  }
  private hear(m: Down): void {
    this.heard = this.now();
    this.quiet = false;
    switch (m?.t) {
      case 'room': {
        const { players: here, lead, saved: s } = m.room, names = (v: unknown) => (Array.isArray(v) ? v : []).slice(0, SEATS).map(tidyName);
        this.me = whole(m.me, 0, SEATS - 1);
        this.room = { ...tidySettings(m.room), players: names(here), lead: whole(lead, 0, SEATS - 1), saved: s ? { leg: whole(s.leg, 0, 9), names: names(s.names), points: names(s.names).map((_, i) => whole(s.points?.[i], 0, 99)) } : null };
        // Whoever opened the room has started over, with what was saved.
        if (this.match) {
          this.match = null;
          this.queue.length = 0;
          this.table.back();
        }
        return this.table.room();
      }
      case 'begin': return this.open(m.me, new Match(...checked(m.rules, m.players), whole(m.me, 0, SEATS - 1)), 0, false);
      case 'copy': {
        const [rules, players] = checked(m.save.rules, m.save.players);
        this.status = { ...this.status, gone: m.status.gone };
        this.heed(m.status);
        return this.open(m.me, new Match(rules, players, whole(m.me, 0, SEATS - 1), { ...m.save, rules, players }), m.k, true);
      }
      case 'beats': {
        if (m.s) this.heed(m.s);
        // Those of an older world, or that were in the copy already.
        if (!this.match || m.k !== this.known) return;
        const beats: Beat[] = Array.from({ length: whole(m.n, 0, 3000) }, () => ({ still: false, orders: [] }));
        for (const i of m.z ?? []) beats[i]!.still = true;
        for (const [i, seat, order] of m.o ?? []) beats[i]!.orders.push({ seat, order });
        this.queue.push(...beats);
        this.known += beats.length;
        return;
      }
      case 'back':
        this.match = null;
        this.queue.length = 0;
        return this.table.back();
      case 'bye':
        return this.stop(m.kept === true ? 'kept' : 'left');
    }
  }
  private heed(s: Status): void {
    const was = this.status;
    this.status = { paused: s.paused === null ? null : tidyName(s.paused), rate: whole(s.rate, 1, 4), waiting: s.waiting.map(tidyName), gone: s.gone.map(Boolean), lead: whole(s.lead, 0, SEATS - 1) };
    this.status.gone.forEach((g, i) => i !== this.me && g !== !!was.gone[i] && this.table.went(i, !g));
  }
  private open(me: number, m: Match, k: number, again: boolean): void {
    this.me = whole(me, 0, SEATS - 1);
    this.queue.length = 0;
    [this.match, this.k, this.known, this.due, this.ahead, this.print] = [m, k, k, 0, 0, null];
    if (!again) this.status = { paused: null, rate: 1, waiting: [], gone: m.players.map(() => false), lead: 0 };
    this.table.begin(m, again);
  }
  private stop(why: End): void {
    if (this.over) return;
    this.over = true;
    this.wire.close();
    this.table.end(why);
  }
  /** The connection is lost. In the middle of a match it is worth trying again. */
  private gone(): void {
    if (this.over || this.back) return;
    if (!this.match || !this.again) return this.stop('lost');
    this.quiet = true;
    this.back = true;
    this.again().then((w) => {
      this.back = false;
      if (this.over) w.close();
      else this.take(w);
    }, () => {
      this.back = false;
      this.stop('lost');
    });
  }
  private back = false;

  ask(o: Order): void {
    this.say({ t: 'ask', o });
  }
  pause(on: boolean): void {
    this.say({ t: 'pause', on });
  }
  sit(seat: number): void {
    this.say({ t: 'sit', seat });
  }
  set(leg: number): void {
    this.say({ t: 'set', leg });
  }
  protected run(real: number): void {
    const t = this.now(), { queue } = this, silent = t - this.heard;
    if (!this.back) {
      this.quiet = silent > 3000;
      if (silent > SILENT + 8000) {
        this.wire.ended = () => {};
        this.wire.close();
        this.gone();
      }
    }
    if (this.match) {
      const flow = BEATS * this.status.rate, spare = flow * 0.16, far = queue.length > flow * 1.4;
      // A few beats are kept in hand, so that it goes on smoothly when a message is late.
      this.due = Math.min(queue.length + 0.99, this.due + real * flow * Math.min(1.5, Math.max(0.75, 1 + (queue.length - spare) / (spare * 5))));
      while (queue.length && (this.due >= 1 || queue[0]!.still || far)) {
        const b = queue.shift()!;
        if (!b.still) this.due = Math.max(0, this.due - 1);
        this.beat(b);
        if (this.k % CHECK === 0 && this.match.phase === 'play') this.print = [this.k, this.match.realm.print()];
        if (this.now() - t > WORK) break;
      }
      this.ahead = Math.min(1, this.due);
    }
    if (t - this.told < TELL) return;
    this.told = t;
    this.say({ t: 'at', k: this.k, ...(this.print && { p: this.print }) });
    this.print = null;
  }
  leave(): void {
    if (this.over) return;
    this.over = true;
    this.say({ t: 'bye' });
    this.wire.close();
  }
}
