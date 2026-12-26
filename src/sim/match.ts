/**
 * A match: up to four players on the same maps, each with a colony of their own, from the first cell on. Whoever takes
 * the great step of a habitat gets points for it, the first one most. Then everybody moves on together. All that
 * happens follows from what the players ask for and when, so every computer can work it out for itself.
 */
import { kinOf, whole, forecast } from './heritage';
import type { Transition } from './lineages';
import { act, type Act } from './realm/acts';
import { bot, play, type Bot } from './realm/bot';
import type { Clade } from './realm/clade';
import { Watch, type LawId, type Watched } from './realm/laws';
import { part, settle } from './realm/legacy';
import { Realm, type Copy, type Mode, type News } from './realm/realm';
import { SEATS } from './realm/seat';
import { cross, newRun, readyRoads, stay, type Run } from './run';
import { STAGE_LIST } from './stages';
import type { LineageId } from './trees';
import { goOn, welcome } from './onward';

/** Seconds of the world that pass at a time. Always the same, on every computer. */
export const TICK = 1 / 30;
/** Once the first one has taken the great step, the others have so many seconds. */
export const GRACE = 60;
/** Nobody gets further: after so many seconds the end begins anyway. */
export const LIMIT = 540;
/** What a habitat is worth. Every time a player's colony dies out there, one point less. */
export const WORTH = { first: 3, time: 2, late: 1 };
/** How many habitats a match can go through. */
export const LENGTHS = [1, 3, STAGE_LIST.length] as const;

export interface Rules {
  seed: number;
  /** So many habitats. */
  length: number;
  /** Clans that the computer leads, besides the players, and how good the computer is. */
  rivals: number;
  mode: Mode;
}
export interface Player {
  /** Empty for a colony that nobody has led yet. */
  name: string;
  /** The computer plays for them. */
  bot: boolean;
}
/** What a player did in one habitat. */
export interface Deed {
  how: keyof typeof WORTH;
  points: number;
  lost: number;
  /** What they were, the great step they took or were carried through, and what is alive of them today if their road ended here. */
  lineage: LineageId;
  road: string | null;
  kin: string | null;
}
/** Points of a player so far. */
export const pointsOf = (log: readonly (readonly Deed[])[], seat: number): number => log.reduce((n, l) => n + (l[seat]?.points ?? 0), 0);
/** What can be asked for: by a player of their species, or by whoever runs the match. */
export type Order = Act | { do: 'ready' } | { do: 'next' } | { do: 'auto'; seat: number; on: boolean; name?: string };
export type Told = News | { t: 'law'; seat: number; id: LawId } | { t: 'closing'; first: number | null } | { t: 'closed' };

export interface Save {
  rules: Rules;
  players: Player[];
  leg: number;
  phase: Match['phase'];
  ends: number | null;
  ready: boolean[];
  log: Deed[][];
  bots: (Bot | null)[];
  watch: Watched[];
  look: number;
  /** The lines as they came to this habitat, and those that go on from it. */
  runs: Run[];
  next: Run[];
  realm: Copy;
  /** Where the places are. On another map the rest would make no sense. */
  ground: string;
}

export class Match {
  leg = 0;
  /** On the map, between two of them, or at the end of it all. */
  phase: 'play' | 'rest' | 'over' = 'play';
  /** When this habitat closes, on the clock of the map. */
  ends = Infinity;
  /** Who wants to go on. */
  ready: boolean[];
  /** Habitat by habitat, player by player. */
  log: Deed[][] = [];
  realm!: Realm;
  /** With what everybody goes on. At the end: what they have become. Only between two maps. */
  next: Run[];
  private bots: (Bot | null)[] = [];
  private watch: Watch[] = [];
  private look = 0;

  constructor(readonly rules: Rules, readonly players: Player[], readonly me: number, from?: Save) {
    this.ready = players.map(() => false);
    this.next = from?.runs ?? players.slice(0, SEATS).map((_, i) => {
      const run = newRun(rules.seed * 17 + i * 7919 + 1);
      welcome(run);
      return run;
    });
    this.bots = players.map((p) => (p.bot ? this.brain() : null));
    if (from) this.leg = from.leg;
    this.open();
    if (!from) return;
    this.realm.become(from.realm);
    this.watch.forEach((w, i) => w.become(from.watch[i]!));
    Object.assign(this, { phase: from.phase, ends: from.ends ?? Infinity, ready: from.ready, log: from.log, bots: from.bots, look: from.look, next: from.next.length ? from.next : this.next });
  }
  private brain(): Bot {
    return bot({ calm: 5, normal: 3.2, hard: 2 }[this.rules.mode], 2);
  }
  private made: Realm | null = null;
  /** The map that comes next, so that it can be drawn before everybody goes there. Nothing moves on it yet. */
  prepare(leg = this.leg + 1): Realm {
    const { rules, me, next: runs } = this;
    return (this.made ??= new Realm({ run: runs[0]!, runs, me, seed: rules.seed + leg * 1009, mode: rules.mode, rivals: rules.rivals }));
  }
  private open(): void {
    this.realm = this.prepare(this.leg);
    this.made = null;
    this.watch = this.realm.seats.map((s) => new Watch(this.realm, s.i));
    [this.ends, this.look] = [Infinity, 0];
    this.ready.fill(false);
  }

  /** Points of a player so far. */
  total(seat: number): number {
    return pointsOf(this.log, seat);
  }
  /** Genes and letters that a player has taken in all: it decides between two with the same points. */
  taken(seat: number): number {
    const run = this.phase === 'play' ? this.realm.first(seat).run : this.next[seat]!, own = (c: Pick<Run, 'genome' | 'letters'> | { genome: string[]; born?: number; letters?: string[] }) => c.genome.length - (('born' in c && c.born) || 0) + (c.letters?.length ?? 0);
    return run.path.reduce((n, c) => n + own(c), 0) + (run.ending ? 0 : own(run));
  }
  /** The players, the best first. */
  get order(): number[] {
    return this.players.map((_, i) => i).sort((a, b) => this.total(b) - this.total(a) || this.taken(b) - this.taken(a) || a - b);
  }
  get last(): boolean {
    return this.leg + 1 >= this.rules.length;
  }

  /** One moment: first what was asked for, in this order, and then time goes on. `still`: it does not. */
  tick(orders: readonly { seat: number; order: Order }[], still = false): void {
    const was = this.realm, from = was.news.length;
    for (const { seat, order } of orders) this.take(seat, order);
    if (this.phase !== 'play') return;
    const r = this.realm;
    // Whoever plays goes by the numbers of this moment. A copy that somebody was sent has no others.
    r.count();
    if (!still) {
      this.bots.forEach((b, i) => b && play(r, b, TICK, i));
      r.step(TICK);
    }
    // What has just happened can teach somebody something, which is news as well.
    for (let i = r === was ? from : 0; i < r.news.length; i++) this.watch.forEach((w, s) => this.learn(s, w.tell(r.news[i]!)));
    if (still) return;
    if ((this.look -= TICK) <= 0) {
      this.look = 0.3;
      this.watch.forEach((w, s) => this.learn(s, w.look()));
    }
    this.clock();
  }
  private take(seat: number, o: Order): void {
    switch (o.do) {
      case 'ready':
        this.ready[seat] = true;
        return;
      case 'next':
        if (this.phase !== 'rest') return;
        this.leg++;
        this.phase = 'play';
        this.open();
        return;
      case 'auto':
        if (!this.players[o.seat]) return;
        Object.assign(this.players[o.seat]!, { bot: o.on, name: o.name ?? this.players[o.seat]!.name });
        this.ready[o.seat] = o.on;
        this.bots[o.seat] = o.on ? this.brain() : null;
        return;
      default:
        if (this.phase === 'play') act(this.realm, seat, o);
    }
  }
  private learn(seat: number, ids: readonly LawId[]): void {
    const c = this.realm.lineOf(seat)[0];
    for (const id of ids) {
      if (!c || c.run.laws.includes(id)) continue;
      c.run.laws.push(id);
      this.realm.earn(c, 1, 'law');
      this.told({ t: 'law', seat, id });
    }
  }
  /** News that only a match has goes the same way as all the others. */
  private told(n: Told): void {
    (this.realm.news as Told[]).push(n);
  }

  private clock(): void {
    const r = this.realm, done = r.seats.filter((s) => s.done).sort((a, b) => a.done!.at - b.done!.at);
    if (this.ends === Infinity && (done.length || r.time >= LIMIT)) {
      this.ends = r.time + GRACE;
      this.told({ t: 'closing', first: done[0]?.i ?? null });
    }
    // Nobody left to wait for.
    if (done.length === r.seats.length) this.ends = Math.min(this.ends, done[done.length - 1]!.done!.at + 4);
    if (r.time >= this.ends) this.close(done[0]?.i ?? -1);
  }
  /** The habitat is over. Whoever was not ready is carried along. */
  private close(first: number): void {
    const r = this.realm;
    this.next = [];
    this.log.push(r.seats.map((s) => {
      const how: Deed['how'] = !s.done ? 'late' : s.i === first ? 'first' : 'time', lines = r.lineOf(s.i).sort((a, b) => r.total(b.i) - r.total(a.i) || a.i - b.i);
      const c: Clade = s.done ? r.clades[s.done.c]! : lines[0]!, t = s.done && !c.gone ? s.done.road : null;
      part(r, t, false, c);
      // The map stays as it is while everybody looks at what came of it.
      const run = structuredClone(c.run), { lineage } = run, points = Math.max(0, WORTH[how] - s.lost);
      this.next.push(run);
      return { how, points, lost: s.lost, lineage, ...(this.last ? end(run, t) : on(run, t)) };
    }));
    this.phase = this.last ? 'over' : 'rest';
    this.ready = this.players.map((p) => p.bot);
    r.over = 'leap';
    this.told({ t: 'closed' });
  }

  /** The map that this match is on, as a later version of the game may no longer make it. */
  get ground(): string {
    return this.realm.places.map((p) => `${Math.round(p.x)},${Math.round(p.z)}`).join(' ');
  }
  /** Everything, to the last digit, for a computer that comes in later, or for another day. */
  save(): Save {
    this.realm.count();
    const { rules, players, leg, phase, ends, ready, log, bots, look, next, realm: r } = this;
    return { rules, players, leg, phase, ends: ends === Infinity ? null : ends, ready, log, bots, watch: this.watch.map((w) => w.copy()), look, runs: r.seats.map((s) => r.first(s.i).run), next: phase === 'play' ? [] : next, realm: r.copy(), ground: this.ground };
  }
}

/** On into the next habitat. */
function on(run: Run, t: Transition | null): Pick<Deed, 'road' | 'kin'> {
  const kin = t?.ending ? kinOf(t.ending, whole(run)).id : null, road = goOn(run, t);
  return { road: t?.id ?? road?.id ?? null, kin };
}
/** The last habitat: what each line is by now, or what became of it. */
function end(run: Run, t: Transition | null): Pick<Deed, 'road' | 'kin'> {
  if (!t || !readyRoads(run).includes(t)) {
    stay(run);
    settle(run);
    return { road: null, kin: run.tree.find((x) => x.id === run.twig)?.kin ?? null };
  }
  cross(run, t);
  return { road: t.id, kin: run.ending ? (settle(run)?.id ?? null) : (forecast(run)?.kin.id ?? null) };
}
