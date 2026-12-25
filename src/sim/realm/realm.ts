/**
 * A habitat seen from above. Species live in places, spread, fight over them, starve when they are too many, and
 * change. You guide one of them: whole groups at a time, never a single body. Real time, and it can be paused.
 */
import { later } from '../../lang';
import { Rng } from '../../core/rng';
import { FIRST, named, sprout, twig } from '../branches';
import { layoutOf, MAPS, wrap, type Layout } from '../layout';
import { LINEAGES, type Transition } from '../lineages';
import { FIND, SPOILS, startOf, yearOf, type Run } from '../run';
import type { Traits } from '../traits';
import { STAGES, type Stage } from '../stages';
import { bodyOf, buy, clade, express, wild, wish, type Clade, type Temper } from './clade';
import { Hunters, type Hunter } from './hunters';
import { think, type Memory } from './mind';
import { chances, cleared, placesOf, STEP_AT, type Spot } from './places';
import { called, SPECIES, whose, whyNot, type Sprout } from './split';
import { use, type Power } from './powers';
import { fit, type Asks, type Need } from './stats';
import { Turns, type Turn } from './turns';

/** One of a species. */
export interface Unit {
  id: number;
  c: number;
  x: number;
  z: number;
  vx: number;
  vz: number;
  /** Where it looks, radians. */
  h: number;
  /** 0..1, its own height above the ground, and a number of its own. */
  lift: number;
  seed: number;
  /** Share of its health that is left. */
  hp: number;
  /** The place it lives in, or is on its way to. -1: a spot in the open. */
  at: number;
  /** On its way. */
  go: boolean;
  /** The group it travels with. */
  band: number;
  tx: number;
  tz: number;
  wait: number;
  foe: Unit | null;
  /** When it was born, was hit, and fell ill. */
  born: number;
  hit: number;
  /** Ill until then. Below 0: over it, and safe. */
  ill: number;
  /** Shut in until then. */
  shut: number;
  dead: boolean;
}

export type Mode = 'calm' | 'normal' | 'hard';
interface Level {
  /** Seconds between two decisions of a rival. */
  wits: number;
  /** Mutations it gets, births it has and how hard it bites, next to you. */
  luck: number;
  vigour: number;
  boldness: number;
  /** Seconds in which they have enough to do elsewhere and leave you alone. */
  peace: number;
}
export const LEVELS: Record<Mode, Level> = {
  calm: { wits: 5.5, luck: 0.55, vigour: 0.66, boldness: 0.7, peace: 110 },
  normal: { wits: 3.4, luck: 0.8, vigour: 0.84, boldness: 1, peace: 70 },
  hard: { wits: 2, luck: 1.1, vigour: 1, boldness: 1.25, peace: 35 },
};

export type News =
  | { t: 'born' | 'fell' | 'starved'; u: Unit }
  | { t: 'took'; place: number; by: number; from: number }
  | { t: 'found'; place: number }
  | { t: 'mutated'; c: number; ids: string[] }
  | { t: 'point'; c: number; n: number; why: 'births' | 'landmark' | 'dna' | 'rival' | 'hunter' | 'turn' | 'law'; place?: number }
  /** `lead`: the species that you go on with, if it was the one you were guiding. */
  | { t: 'gone'; c: number; lead?: number }
  /** Some of yours have become a species of their own. */
  | { t: 'branched'; c: number; into: number; place: number; gene: string }
  | { t: 'split'; c: number; into: number }
  | { t: 'gate'; place: number }
  | { t: 'turn'; turn: Turn; state: Turn['state'] }
  | { t: 'hunter'; hunter: Hunter; what: 'comes' | 'felled'; by?: number }
  | { t: 'power'; c: number; power: Power; place: number }
  | { t: 'leap'; c: number; road: Transition; band: number }
  | { t: 'over' };

export interface Gate { place: number; road: Transition; held: number }

/** Seconds in which few double their number where there is plenty of room. */
export const DOUBLING = 8;
/** Units a second. */
export const PACE = 13;
/** Share of a full health that one takes from another of the same strength each second. */
const HIT = 0.23;
/** More than this never live at once: the picture has to stay smooth. */
export const MOST = 620;
/** How far one sees from a place. */
export const SIGHT = 58;
/** The way on takes so many who live there undisturbed, for so many seconds in all. */
export const GATE = { n: 16, secs: 30 };
/** A rival that holds this share of the map for so many seconds does not stay one species. */
export const SPLIT = { share: 0.6, secs: 28 };
const NAMES = later(['Red clan', 'Violet clan', 'Amber clan']);
/** Colours that species of yours can have. */
const LOOKS = [0, 5, 6];

export interface Frozen {
  time: number;
  owner: number[];
  told: number[];
  known: number[];
  units: number[][];
  clades: {
    genome: string[]; letters: string[]; points: number; due: number; turn: number; gone: boolean; births: number; fallen: number; felled: number;
    twig?: number;
    /** Only for yours. */
    own?: { name: string; look: number; aim: string | null };
  }[];
  lead?: number;
  gate: { place: number; road: string; held: number } | null;
  /** One for each species of yours that has begun a great step. */
  gates?: { c: number; place: number; road: string; held: number }[];
  turns: { next: number; list: { kind: string; told: number; at: number; places: number[]; state: Turn['state']; felt: boolean }[] };
}
export interface Options {
  run: Run;
  seed: number;
  mode?: Mode;
  /** How many arrive. */
  start?: number;
  rivals?: number;
}

export class Realm {
  readonly stage: Stage;
  readonly layout: Layout;
  readonly size: number;
  readonly rng: Rng;
  mode: Mode;
  level: Level;
  readonly places: Spot[];
  readonly clades: Clade[] = [];
  readonly units: Unit[] = [];
  /** Who holds a place, -1 nobody. */
  readonly owner: number[];
  /** Somebody is about to take a place: who, and how far they are. */
  readonly taker: number[];
  readonly hold: number[];
  /** How many of each species live in each place, and how many are on their way there. */
  readonly n: number[][] = [];
  readonly coming: number[][] = [];
  /** How many of all your species together live in each place. */
  readonly our: number[] = [];
  /** How many of a species a place feeds, and how well it suits them. */
  readonly room: number[][] = [];
  readonly fits: number[][] = [];
  /** You have been here. */
  readonly known: boolean[];
  /** You see what goes on here. */
  readonly seen: boolean[];
  /** Who held it when you last saw it. */
  readonly told: number[];
  /** The species whose genes you are looking at. All of yours do what you say. */
  lead = 0;
  readonly wild: Clade;
  news: News[] = [];
  /** What each species of yours has to hold for its great step. */
  readonly gates = new Map<number, Gate>();
  over: 'leap' | 'lost' | null = null;
  time = 0;
  readonly turns: Turns;
  readonly hunters: Hunters;
  /** You see the whole map until then. */
  open360 = 0;
  /** Places with more food than usual: how many times as much, how much faster young are born, and until when. */
  private readonly feasts = new Map<number, { food: number; young: number; till: number }>();
  private readonly here: Unit[][];
  private readonly births: number[][] = [];
  /** Who sticks together: the same number for all of yours. */
  private readonly team: number[] = [];
  private readonly minds = new Map<number, Memory>();
  private nextUnit = 1;
  private nextBand = 1;
  private look = 0;

  constructor(opts: Options) {
    const lineage = LINEAGES[opts.run.lineage];
    this.stage = STAGES[lineage.stage];
    const bare = layoutOf(this.stage.id, Math.abs(Math.floor(opts.run.seed)) % MAPS);
    this.size = bare.field.size;
    this.rng = new Rng(opts.seed * 31 + 7);
    this.mode = opts.mode ?? 'normal';
    this.level = LEVELS[this.mode];
    // Of a few ways to live on this ground, the first that gives you a good start. It goes by what you were born with, so that it stays the same.
    const { run } = opts, born = bodyOf(run, run.genome.slice(0, run.born), []), ways = (k: number) => placesOf(this.stage.id, bare, run.seed + k * 977, lineage.id);
    const easy = (l: readonly Spot[]) => Math.max(...l.map((p) => chances(p, l, born, lineage.base.light > 0, this.size)));
    let places = ways(0), best = easy(places);
    for (let k = 1; k < 24 && best < 1; k++) {
      const l = ways(k), q = easy(l);
      if (q > best) [best, places] = [q, l];
    }
    this.places = places;
    this.layout = cleared(bare, this.places);
    const n = this.places.length, fill = <T>(v: T) => Array.from({ length: n }, () => v);
    [this.owner, this.taker, this.told, this.hold, this.known, this.seen] = [fill(-1), fill(-1), fill(-1), fill(0), fill(false), fill(false)];
    this.here = Array.from({ length: n }, () => []);

    this.join(clade(0, 'you', twig(run.tree, run.twig)?.name || FIRST, run));
    this.wild = this.join(wild(1, lineage.id));
    // Your home is where life is easy. The others begin as far from you and from each other as they can.
    const home = this.homes(this.you, [])[0]!, starts = [home], start = opts.start ?? 14;
    const tempers: Temper[] = ['spreader', 'raider', 'hoarder'], rivals = opts.rivals ?? (this.stage.index < 3 ? 2 : 3);
    for (let k = 0; k < rivals; k++) {
      const c = this.join(clade(2 + k, 'rival', NAMES[k]!, { ...opts.run, seed: opts.run.seed * 13 + k * 101 + 5, genome: opts.run.genome.slice(0, opts.run.born), letters: [], points: 0, places: [], path: opts.run.path }, tempers[(k + Math.abs(Math.floor(opts.run.seed))) % 3]!));
      starts.push(this.homes(c, starts)[0]!);
      this.minds.set(c.i, { wait: this.rng.range(2, 6), wish: null });
    }
    starts.forEach((p, k) => {
      const c = k ? 1 + k : 0;
      this.owner[p] = c;
      for (let i = 0; i < start; i++) this.add(c, p);
    });
    this.places.forEach((p) => {
      if (this.owner[p.i] === -1) for (let i = 0; i < p.guard; i++) this.add(this.wild.i, p.i);
    });
    this.count();
    this.turns = new Turns(this);
    this.hunters = new Hunters(this);
    this.scan();
  }
  setMode(mode: Mode): void {
    [this.mode, this.level] = [mode, LEVELS[mode]];
  }
  /** The species you are guiding. */
  get you(): Clade {
    return this.clades[this.lead]!;
  }
  /** All of your species that are alive. */
  get line(): Clade[] {
    return this.clades.filter((c) => c.side === 'you' && !c.gone);
  }
  /** Its great step, once it has begun. */
  get gate(): Gate | null {
    return this.gates.get(this.lead) ?? null;
  }
  mine(c: number): boolean {
    return this.clades[c]?.side === 'you';
  }
  /** Do they fight when they meet? */
  foes(a: number, b: number): boolean {
    return this.team[a] !== this.team[b];
  }
  /** How many places are yours, whichever species of yours lives there. */
  get ours(): number {
    return this.owner.reduce((n, o) => n + Number(o >= 0 && this.mine(o)), 0);
  }
  /** Million years ago. The furthest of your species sets the clock. */
  get year(): number {
    return Math.min(...this.line.map((c) => yearOf(c.run)), startOf(this.you.run, this.you.run.path.length, this.you.lineage));
  }
  private join(c: Clade): Clade {
    this.clades.push(c);
    this.team.push(c.side === 'you' ? 0 : c.i);
    this.n.push(this.places.map(() => 0));
    this.coming.push(this.places.map(() => 0));
    this.births.push(this.places.map(() => 0));
    this.room.push([]);
    this.fits.push([]);
    this.suit(c);
    return c;
  }
  /** Places where a species could begin, the best first. */
  private homes(c: Clade, taken: number[]): number[] {
    const score = (p: Spot) => {
      const start = chances(p, this.places, c.traits, c.green, this.size), room = this.room[c.i]![p.i]!, plain = start * 70 - Math.abs(room - 23) * 1.5 - (p.site ? 30 : 0);
      if (!taken.length) return plain + start * 530 - this.apart(p, { x: 0, z: 0 }) * 0.4;
      // The others only have to be able to live there, away from everybody else.
      const live = Math.min(1, Math.max(0, this.fits[c.i]![p.i]!) / 0.8) * Math.min(1, room / 14), near = Math.min(...taken.map((q) => this.apart(p, this.places[q]!)));
      return plain + live ** 2 * 140 + near * 0.8 - Math.max(0, 52 - near) * 3;
    };
    return this.places.filter((p) => !taken.includes(p.i)).sort((a, b) => score(b) - score(a)).map((p) => p.i);
  }

  // ── What a place is worth ──────────────────────────────────────────────

  /** What a place asks of a body right now. */
  asks(p: Spot): Asks {
    const now = this.turns?.at(p.i).filter((t) => t.state === 'on' && t.kind.asks) ?? [];
    if (!now.length) return p.asks;
    const out: Asks = { ...p.asks };
    for (const t of now) for (const [k, v] of Object.entries(t.kind.asks!) as [Need, number][]) if (out[k] !== undefined || v > 0) out[k] = Math.max(0, (out[k] ?? USUAL[k]) + v);
    return out;
  }
  /** How much of its usual food a place has right now. */
  plenty(p: Spot, green: boolean): number {
    let k = this.feasts.get(p.i)?.food ?? 1;
    for (const t of this.turns?.at(p.i) ?? []) k *= t.state === 'after' ? t.kind.after!.food : ((green ? t.kind.light : t.kind.food) ?? (green ? t.kind.food : undefined) ?? 1);
    return k;
  }
  /** More food in a place for a while. */
  feast(place: number, food: number, secs: number, young = 1): void {
    this.feasts.set(place, { food, young, till: this.time + secs });
    this.resuit();
  }
  resuit(): void {
    for (const c of this.clades) this.suit(c);
  }
  /** Works out where a species can live. */
  suit(c: Clade): void {
    for (const p of this.places) {
      const k = c.side === 'wild' ? 1 : fit(this.asks(p), c.traits);
      this.fits[c.i]![p.i] = k;
      this.room[c.i]![p.i] = c.side === 'wild' ? p.guard : Math.max(0, k) * (c.green ? p.light : p.food) * c.stats.room * this.plenty(p, c.green);
    }
  }
  apart(a: { x: number; z: number }, b: { x: number; z: number }): number {
    return Math.hypot(wrap(a.x - b.x, this.size), wrap(a.z - b.z, this.size));
  }
  /** How many of a species a place has to feed, as far as that species feels it. Two of yours do not eat quite the same: they get in each other's way only by half. */
  load(c: number, place: number): number {
    const n = this.n[c]![place]!;
    return this.mine(c) ? n + (this.our[place]! - n) * SHARED : n;
  }
  /** How strong so many of a species are in a fight. */
  might(c: number, n: number): number {
    const s = this.clades[c]!.stats;
    return n * Math.sqrt(s.attack * s.defence);
  }
  total(c: number): number {
    let n = 0;
    for (const u of this.units) if (u.c === c) n++;
    return n;
  }
  held(c: number): number {
    return this.owner.reduce((n, o) => n + Number(o === c), 0);
  }

  // ── Orders ─────────────────────────────────────────────────────────────

  /** Sends a share of those who live in some places, or travel in some groups, to a place or a spot in the open. Returns how many went. */
  send(c: number, from: { places?: readonly number[]; bands?: readonly number[] }, to: number | { x: number; z: number }, share = 0.5): number {
    const target = typeof to === 'number' ? this.places[to]! : to, at = typeof to === 'number' ? to : -1;
    const band = this.nextBand++;
    let went = 0;
    const leave = (list: Unit[], most: number) => {
      // The fit go, the weak stay.
      for (const u of list.sort((a, b) => b.hp - a.hp).slice(0, most)) {
        const a = this.rng.range(0, 6.28), d = Math.sqrt(this.rng.next()) * (at < 0 ? 5 : this.places[at]!.r * 0.75);
        Object.assign(u, { at, go: true, band, foe: null, wait: 0, tx: wrap(target.x + Math.cos(a) * d, this.size), tz: wrap(target.z + Math.sin(a) * d, this.size) });
        went++;
      }
    };
    for (const p of from.places ?? []) {
      if (p === at) continue;
      const list = this.units.filter((u) => u.c === c && u.at === p && !u.go);
      leave(list, Math.max(Math.min(list.length, 1), Math.round(list.length * share)));
    }
    for (const b of from.bands ?? []) leave(this.units.filter((u) => u.c === c && u.band === b), Infinity);
    if (went) this.count();
    return went;
  }
  /** Takes a gene for a species. Returns everything that came with it. */
  mutate(c: Clade, id: string): string[] | null {
    const got = buy(c, id);
    if (!got) return null;
    this.suit(c);
    this.news.push({ t: 'mutated', c: c.i, ids: got });
    return got;
  }
  /** Uses a power of a species, if it is ready and would do something. */
  use(c: Clade, id: string, place = -1): boolean {
    const p = c.powers.find((q) => q.id === id);
    if (!p || (c.ready.get(id) ?? 0) > this.time || !use(this, c, p, place)) return false;
    c.ready.set(id, this.time + p.wait);
    this.news.push({ t: 'power', c: c.i, power: p, place });
    return true;
  }
  /** After the genes have changed somewhere else. */
  refresh(c: Clade): void {
    express(c);
    this.suit(c);
  }
  /** Shows the way on for the species you are guiding: a landmark that has to be held for a while. */
  open(road: Transition): Gate {
    const mine = this.places.filter((p) => this.owner[p.i] === this.lead), taken = [...this.gates.values()].map((g) => g.place), mid = (p: Spot) => Math.min(...mine.map((q) => this.apart(p, q)));
    const all = this.places.filter((p) => p.site && this.fits[this.lead]![p.i]! > 0.5 && !taken.includes(p.i)), right = all.filter((p) => STEP_AT[road.id]?.includes(p.id));
    const pick = [...(right.length ? right : all.length ? all : this.places)].sort((a, b) => Math.abs(mid(a) - 55) - Math.abs(mid(b) - 55))[0]!;
    const gate: Gate = { place: pick.i, road, held: 0 };
    this.gates.set(this.lead, gate);
    this.known[pick.i] = true;
    this.news.push({ t: 'gate', place: pick.i });
    return gate;
  }
  /** You look at the genes of another species of yours. */
  follow(c: number): boolean {
    if (c === this.lead || !this.mine(c) || this.clades[c]!.gone) return false;
    this.lead = c;
    return true;
  }
  /** Those who live in one place become a species of their own. The one they leave pays for the genes. */
  branch(place: number, s: Sprout): Clade | null {
    const from = whose(this, place);
    if (!from || whyNot(this, place) || s.steps.length > from.run.points) return null;
    from.run.points -= s.steps.length;
    const { run: mother } = from, { year } = this, name = called(mother, s.id), run: Run = { ...s.run, points: 0, aim: null, path: [...mother.path], places: mother.places, laws: mother.laws, tree: mother.tree };
    run.twig = sprout(run.tree, { from: mother.twig, own: true, name, at: run.path.length, lineage: run.lineage, gene: s.id, since: year }).id;
    // One that has died out makes room for it.
    const old = this.clades.find((c) => c.side === 'you' && c.gone), look = LOOKS.find((l) => !this.line.some((c) => c.look === l))!, fresh = clade(old?.i ?? this.clades.length, 'you', name, run);
    fresh.look = look;
    if (old) Object.assign(old, fresh);
    else this.join(fresh);
    const into = this.clades[fresh.i]!;
    this.suit(into);
    this.births[into.i]!.fill(0);
    for (const u of this.units) if (u.c === from.i && u.at === place && !u.go) u.c = into.i;
    if (this.owner[place] === from.i) this.owner[place] = into.i;
    this.count();
    this.news.push({ t: 'branched', c: from.i, into: into.i, place, gene: s.id });
    return into;
  }

  // ── Time ───────────────────────────────────────────────────────────────

  step(dt: number): void {
    if (this.over) return;
    this.time += dt;
    this.count();
    for (const u of this.units) this.live(u, dt);
    for (const p of this.places) this.dwell(p, dt);
    for (const [i, f] of this.feasts) if (this.time > f.till) {
      this.feasts.delete(i);
      this.resuit();
    }
    this.turns.step(dt);
    this.hunters.step(dt);
    this.vary(dt);
    for (const [c, g] of this.gates) this.pass(c, g, dt);
    for (const [i, m] of this.minds) {
      const c = this.clades[i]!;
      if (!c.gone && (m.wait -= dt) <= 0) {
        m.wait = this.level.wits * this.rng.range(0.7, 1.4);
        think(this, c, m);
      }
    }
    for (let i = this.units.length - 1; i >= 0; i--) if (this.units[i]!.dead) this.units.splice(i, 1);
    if ((this.look += dt) >= 0.25) {
      this.scan();
      this.ends(this.look);
      this.look = 0;
    }
  }
  private count(): void {
    for (let c = 0; c < this.clades.length; c++) {
      this.n[c]!.fill(0);
      this.coming[c]!.fill(0);
    }
    for (const l of this.here) l.length = 0;
    for (const u of this.units) {
      if (u.at < 0 || u.dead) continue;
      if (u.go) this.coming[u.c]![u.at]!++;
      else {
        this.n[u.c]![u.at]!++;
        this.here[u.at]!.push(u);
      }
    }
    for (const p of this.places) this.our[p.i] = this.clades.reduce((n, c) => n + (c.side === 'you' ? this.n[c.i]![p.i]! : 0), 0);
  }
  private add(c: number, place: number, by?: Unit): Unit {
    const p = this.places[place]!, a = this.rng.range(0, 6.28), d = Math.sqrt(this.rng.next()) * p.r * 0.8;
    const x = by ? by.x + Math.cos(a) * 1.4 : p.x + Math.cos(a) * d, z = by ? by.z + Math.sin(a) * 1.4 : p.z + Math.sin(a) * d;
    const u: Unit = { id: this.nextUnit++, c, x: wrap(x, this.size), z: wrap(z, this.size), vx: 0, vz: 0, h: a, lift: this.rng.next(), seed: this.rng.next(), hp: by ? 0.75 : 1, at: place, go: false, band: -1, tx: p.x, tz: p.z, wait: 0, foe: null, born: this.time, hit: -9, ill: by && by.ill < 0 ? -1 : 0, shut: 0, dead: false };
    this.units.push(u);
    return u;
  }
  private kill(u: Unit, how: 'fell' | 'starved'): void {
    if (u.dead) return;
    u.dead = true;
    this.clades[u.c]!.fallen++;
    this.news.push({ t: how, u });
  }

  /** One of them, for a moment: on its way, in a fight, or going about its day. */
  private live(u: Unit, dt: number): void {
    if (u.dead) return;
    const c = this.clades[u.c]!, pace = PACE * c.stats.speed * (0.92 + 0.16 * u.seed) * (c.rush > this.time ? 2.3 : 1);
    let goal = 0, dx = 0, dz = 0;
    if (u.go) {
      dx = wrap(u.tx - u.x, this.size);
      dz = wrap(u.tz - u.z, this.size);
      const d = Math.hypot(dx, dz), p = this.places[u.at];
      goal = pace;
      if (d < 1.5 || (p && this.apart(u, p) < p.r * 0.7)) {
        u.wait = 0;
        if (p) {
          u.go = false;
          u.band = -1;
        } else if (d < 1.5) goal = 0;
      }
      // A stream, not a line.
      const w = Math.sin(this.time * 1.7 + u.seed * 40) * 0.28 * Math.min(1, d / 12), q = d || 1;
      [dx, dz] = [dx / q - (dz / q) * w, dz / q + (dx / q) * w];
      if (!p) u.hp -= 0.012 * dt;
    } else {
      const p = this.places[u.at]!, foe = u.shut > this.time ? null : this.foeOf(u, dt);
      if (u.shut > this.time) goal = 0;
      else if (foe) {
        dx = wrap(foe.x - u.x, this.size);
        dz = wrap(foe.z - u.z, this.size);
        const d = Math.hypot(dx, dz) || 1, reach = 2.1;
        goal = d > reach * 0.8 ? pace * 0.8 : 0.6;
        [dx, dz] = [dx / d, dz / d];
        if (d < reach) this.strike(u, foe, dt, p);
      } else {
        if ((u.wait -= dt) <= 0) {
          this.settle(u, p);
          u.wait = this.rng.range(1.5, 5);
        }
        dx = wrap(u.tx - u.x, this.size);
        dz = wrap(u.tz - u.z, this.size);
        const d = Math.hypot(dx, dz) || 1;
        goal = d < 0.8 ? 0 : Math.min(3.4, d) * (0.6 + 0.6 * u.seed);
        [dx, dz] = [dx / d, dz / d];
        if (this.time - u.hit > 2) u.hp = Math.min(1, u.hp + 0.07 * dt);
      }
      const k = this.fits[u.c]![u.at]!;
      if (k < 0 && u.shut <= this.time) u.hp -= Math.min(0.3, -k * 0.16 + 0.03) * dt;
    }
    const ease = Math.min(1, dt * 4.5);
    u.vx += (dx * goal - u.vx) * ease;
    u.vz += (dz * goal - u.vz) * ease;
    u.x = wrap(u.x + u.vx * dt, this.size);
    u.z = wrap(u.z + u.vz * dt, this.size);
    if (Math.abs(u.vx) + Math.abs(u.vz) > 0.25) {
      const want = Math.atan2(u.vz, u.vx);
      u.h += wrap(want - u.h, Math.PI * 2) * Math.min(1, dt * 7);
    }
    if (u.hp <= 0) this.kill(u, k0(u, this.time) ? 'fell' : 'starved');
  }
  /** Looks for somewhere to be: of a few spots, the one with most room. */
  private settle(u: Unit, p: Spot): void {
    const list = this.here[u.at]!;
    let room = -1;
    for (let k = 0; k < 4; k++) {
      const a = this.rng.range(0, 6.28), d = Math.sqrt(this.rng.next()) * p.r * 0.88, x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d;
      let gap = 1e9;
      for (const o of list) if (o !== u) gap = Math.min(gap, Math.abs(wrap(o.tx - x, this.size)) + Math.abs(wrap(o.tz - z, this.size)));
      if (gap > room) [room, u.tx, u.tz] = [gap, x, z];
    }
  }
  /** The nearest enemy in the same place. */
  private foeOf(u: Unit, dt: number): Unit | null {
    if (u.foe && (u.foe.dead || u.foe.go || u.foe.at !== u.at)) u.foe = null;
    if (u.foe && this.rng.next() > dt * 2) return u.foe;
    const list = this.here[u.at]!;
    if (list.length === this.n[u.c]![u.at]) return (u.foe = null);
    let best: Unit | null = null, near = 1e9;
    for (const o of list) {
      if (!this.foes(o.c, u.c) || o.dead || o.go) continue;
      const d = Math.abs(wrap(o.x - u.x, this.size)) + Math.abs(wrap(o.z - u.z, this.size));
      if (d < near) [near, best] = [d, o];
    }
    return (u.foe = best);
  }
  private strike(u: Unit, foe: Unit, dt: number, p: Spot): void {
    if (foe.shut > this.time) return;
    const by = this.clades[u.c]!, a = by.stats.attack * (by.side === 'rival' ? this.level.vigour ** 0.5 : 1), d = this.clades[foe.c]!.stats.defence * (this.clades[foe.c]!.tight > this.time ? 2 : 1), home = this.owner[p.i] === foe.c;
    foe.hp -= (HIT * a * dt) / (d * (home ? 1.15 : 1) * (home && p.perk === 'cover' ? 1.4 : 1));
    foe.hit = this.time;
    if (foe.hp <= 0 && !foe.dead) this.clades[u.c]!.felled++;
  }

  /** Births, hunger, and who holds the place. */
  private dwell(p: Spot, dt: number): void {
    const list = this.here[p.i]!;
    let who = -1, kinds = 0, sides = 0;
    for (let c = 0; c < this.clades.length; c++) if (this.n[c]![p.i]!) {
      if (who < 0 || this.n[c]![p.i]! > this.n[who]![p.i]!) who = c;
      kinds++;
      sides |= 1 << this.team[c]!;
    }
    const own = this.owner[p.i]!, alone = sides && !(sides & (sides - 1)), kept = own >= 0 && who >= 0 && !this.foes(own, who) && this.n[own]![p.i]! > 0;
    if (alone && who !== own && !kept && who !== this.wild.i) {
      if (this.taker[p.i] !== who) [this.taker[p.i], this.hold[p.i]] = [who, 0];
      this.hold[p.i]! += dt * (0.4 + 0.03 * this.n[who]![p.i]!);
      if (this.hold[p.i]! >= 1) this.capture(p, who);
    } else this.hold[p.i] = Math.max(0, this.hold[p.i]! - dt);

    for (let c = 0; c < this.clades.length; c++) {
      const m = this.n[c]![p.i]!, room = this.room[c]![p.i]!, k = this.clades[c]!;
      if (!m) continue;
      const at = this.births[c]!, n = this.load(c, p.i);
      if (n > room + 0.5) at[p.i]! -= (n - room) * (m / n) * 0.13 * dt;
      else if ((k.side === 'wild' || (own >= 0 && !this.foes(own, c))) && !list.some((u) => u.c === c && u.shut > this.time)) {
        const full = this.units.length > MOST ? 0 : 1;
        at[p.i]! += m * (0.693 / DOUBLING) * k.stats.growth * (1 - n / Math.max(1, room)) * (k.side === 'wild' ? 0.35 : k.side === 'rival' ? this.level.vigour : 1) * (p.perk === 'nursery' ? 2 : 1) * (this.feasts.get(p.i)?.young ?? 1) * (alone ? 1 : 0.35) * full * dt;
      }
      if (at[p.i]! >= 1) {
        at[p.i]!--;
        const by = pick(list, c, this.rng);
        if (by) {
          k.births++;
          this.news.push({ t: 'born', u: this.add(c, p.i, by) });
        }
      } else if (at[p.i]! <= -1) {
        at[p.i]!++;
        const weak = pick(list, c, this.rng);
        if (weak) this.kill(weak, 'starved');
      }
    }
  }
  private capture(p: Spot, by: number): void {
    const from = this.owner[p.i]!;
    this.owner[p.i] = by;
    this.hold[p.i] = 0;
    this.taker[p.i] = -1;
    this.births[by]![p.i] = 0;
    this.news.push({ t: 'took', place: p.i, by, from });
    const c = this.clades[by]!;
    if (c.side === 'you' && p.site && !c.run.places.includes(p.id)) {
      c.run.places.push(p.id);
      this.earn(c, FIND, 'landmark', p.i);
    }
  }
  /** The more there are, the more mutations worth keeping turn up. */
  private vary(dt: number): void {
    for (const c of this.clades) {
      if (c.side === 'wild' || c.gone) continue;
      const n = this.n[c.i]!.reduce((a, b) => a + b, 0) + this.coming[c.i]!.reduce((a, b) => a + b, 0);
      const dna = this.places.reduce((k, p) => k + Number(p.perk === 'dna' && this.owner[p.i] === c.i), 0);
      c.due += (0.0145 * Math.sqrt(n) * c.stats.variety * (c.side === 'rival' ? this.level.luck : 1) + dna * 0.04) * dt;
      if (c.due < 1) continue;
      c.due--;
      this.earn(c, 1, 'births');
      if (c.side !== 'rival') continue;
      const m = this.minds.get(c.i)!;
      m.wish ??= wish(c, this.rng, (t) => this.promise(c, t))?.id ?? null;
      if (m.wish && c.run.points >= 1) {
        const got = this.mutate(c, m.wish);
        if (got) [m.wish, c.turn] = [null, c.turn + 1];
        else if (c.run.points > 9) m.wish = null;
      }
    }
  }
  /** How much more ground would feed a species with another body, as a share of what feeds it now. */
  private promise(c: Clade, traits: Traits): number {
    let now = 1, then = 1;
    for (const p of this.places) {
      const food = c.green ? p.light : p.food;
      now += food * Math.max(0, this.fits[c.i]![p.i]!);
      then += food * Math.max(0, fit(p.asks, traits));
    }
    return then / now - 1;
  }
  earn(c: Clade, n: number, why: Extract<News, { t: 'point' }>['why'], place?: number): void {
    c.run.points += n;
    if (c.side === 'you') this.news.push({ t: 'point', c: c.i, n, why, ...(place !== undefined && { place }) });
  }
  private pass(c: number, g: Gate, dt: number): void {
    const n = this.n[c]![g.place]!, own = this.owner[g.place]!, alone = this.clades.every((o) => !this.foes(o.i, c) || !this.n[o.i]![g.place]);
    // What they have learnt there is not lost when they are driven out.
    if (own >= 0 && !this.foes(own, c) && n >= GATE.n && alone) g.held += dt;
    if (g.held < GATE.secs || this.over) return;
    this.over = 'leap';
    // Whoever is first takes the great step. The others stay behind.
    this.lead = c;
    this.news.push({ t: 'leap', c, road: g.road, band: n });
  }
  /** The others get their places in the tree of life. Those who have one already keep it. */
  plant(): void {
    const { run } = this.you, at = run.path.length, begin = startOf(run, at, run.lineage), before = twig(run.tree, run.twig)?.since ?? begin;
    const rivals = this.clades.filter((c) => c.side === 'rival'), last = run.path[at - 1], from = Math.min(before, last ? yearOf({ path: run.path.slice(0, at - 1), ending: null, ...last }) : before);
    rivals.forEach((c, k) => {
      // They went their own way while millions of years went by, one after the other.
      if (c.twig < 0) c.twig = sprout(run.tree, { from: run.twig, own: false, name: c.key, at, lineage: c.lineage, gene: null, since: begin + ((from - begin) * (rivals.length - k)) / (rivals.length + 1) }).id;
    });
  }

  /** What you can see from where you live. */
  private scan(): void {
    const eyes: { x: number; z: number; r: number }[] = [], far = this.clades.map((c) => (c.side === 'you' ? SIGHT * c.stats.sight ** 0.6 : 0));
    for (const p of this.places) {
      const own = this.owner[p.i]!, best = this.clades.reduce((r, c) => (c.side === 'you' && (this.n[c.i]![p.i] || own === c.i) ? Math.max(r, far[c.i]!) : r), 0);
      if (best) eyes.push({ x: p.x, z: p.z, r: p.perk === 'lookout' && own >= 0 && this.mine(own) ? best * 2.4 : best });
    }
    for (const u of this.units) if (far[u.c] && (u.go || u.at < 0) && u.id % 5 === 0) eyes.push({ x: u.x, z: u.z, r: far[u.c]! * 0.55 });
    for (const p of this.places) {
      this.seen[p.i] = this.open360 > this.time || eyes.some((e) => this.apart(e, p) < e.r);
      if (this.seen[p.i] && !this.known[p.i]) {
        this.known[p.i] = true;
        if (this.time > 0) this.news.push({ t: 'found', place: p.i });
      }
      if (this.seen[p.i]) this.told[p.i] = this.owner[p.i]!;
    }
    this.eyes = eyes;
  }
  // ── Saved and restored ─────────────────────────────────────────────────

  /** Everything that cannot be worked out again, as plain data. */
  freeze(): Frozen {
    const r1 = (v: number) => Math.round(v * 10) / 10;
    return {
      time: r1(this.time), owner: [...this.owner], told: [...this.told], known: this.known.map(Number),
      units: this.units.filter((u) => !u.dead).map((u) => [u.c, u.at, r1(u.x), r1(u.z), Math.round(u.hp * 100) / 100, Number(u.go), u.band, r1(u.tx), r1(u.tz)]),
      clades: this.clades.map((c) => ({
        genome: c.run.genome, letters: c.run.letters, points: c.run.points, due: c.due, turn: c.turn, gone: c.gone, births: c.births, fallen: c.fallen, felled: c.felled, twig: c.twig,
        ...(c.side === 'you' && { own: { name: c.key, look: c.look, aim: c.run.aim } }),
      })),
      lead: this.lead, gate: null, gates: [...this.gates].map(([c, g]) => ({ c, place: g.place, road: g.road.id, held: g.held })), turns: this.turns.freeze(),
    };
  }
  /** Goes on where it was left. Returns false if that belongs to another map. */
  thaw(f: Frozen): boolean {
    const n = this.places.length;
    const more = f.clades?.slice(this.clades.length) ?? [], lead = f.lead ?? 0;
    if (!(f.clades?.length >= this.clades.length) || more.length >= SPECIES || more.some((k) => !k.own) || f.owner?.length !== n || !f.units?.length || f.units.some((u) => u[0]! < 0 || u[0]! >= f.clades.length || u[1]! >= n)) return false;
    if (lead && !f.clades[lead]?.own) return false;
    // The line that was saved is the one you were guiding. The others of yours share its past.
    const { run } = this.you, line = (k: Frozen['clades'][number], i: number): Run => (i === lead ? run : { ...run, genome: [...k.genome], letters: [...k.letters], points: k.points, aim: k.own?.aim ?? null, path: [...run.path], twig: k.twig ?? run.twig });
    more.forEach((k) => this.join(clade(this.clades.length, 'you', k.own!.name, line(k, this.clades.length))));
    this.lead = lead;
    this.time = f.time;
    for (let i = 0; i < n; i++) [this.owner[i], this.told[i], this.known[i], this.hold[i], this.taker[i]] = [f.owner[i]!, f.told[i]!, !!f.known[i], 0, -1];
    this.units.length = 0;
    for (const [c, at, x, z, hp, go, band, tx, tz] of f.units as [number, number, number, number, number, number, number, number, number][]) {
      const u = this.add(c, Math.max(0, at));
      Object.assign(u, { at, x, z, hp, go: !!go, band, tx, tz, born: this.time - 9 });
      this.nextBand = Math.max(this.nextBand, band + 1);
    }
    f.clades.forEach((k, i) => {
      const c = this.clades[i]!;
      if (c.side === 'you') {
        c.run = line(k, i);
        if (k.own) Object.assign(c, { name: named(k.own.name), key: k.own.name, look: k.own.look });
      }
      c.twig = c.side === 'you' ? c.run.twig : (k.twig ?? -1);
      if (c.side === 'rival') Object.assign(c.run, { genome: [...k.genome], letters: [...k.letters], points: k.points });
      Object.assign(c, { due: k.due, turn: k.turn, gone: k.gone, births: k.births, fallen: k.fallen, felled: k.felled });
      this.refresh(c);
    });
    this.gates.clear();
    for (const g of f.gates ?? (f.gate ? [{ c: 0, ...f.gate }] : [])) {
      const road = LINEAGES[this.you.lineage].transitions.find((t) => t.id === g.road);
      if (road && this.mine(g.c) && g.place < n) this.gates.set(g.c, { place: g.place, road, held: g.held });
    }
    this.turns.thaw(f.turns);
    this.hunters.wait();
    this.resuit();
    this.count();
    this.scan();
    this.news = [];
    return true;
  }

  /** From where you see, and how far. */
  eyes: { x: number; z: number; r: number }[] = [];
  /** Whether you can see what is there. */
  sees(x: number, z: number): boolean {
    return this.open360 > this.time || this.eyes.some((e) => this.apart(e, { x, z }) < e.r);
  }
  /** Seconds that you have been as good as gone, and that each rival has lived almost everywhere. */
  private doom = 0;
  private readonly wide: number[] = [];
  /** Has somebody died out? */
  private ends(secs: number): void {
    // Hopeless is lost as well: nobody should have to watch it. As long as the largest can still split, there is hope.
    const n = this.places.length, free = this.clades.find((c) => c.side === 'rival' && c.gone), big = !free && this.clades.some((c) => c.side === 'rival' && this.held(c.i) >= n * 0.68), weak = this.ours < 2 || this.line.reduce((s, c) => s + this.total(c.i), 0) < 9;
    this.doom = big && weak ? this.doom + secs : 0;
    if (this.doom > 20) {
      this.over = 'lost';
      this.news.push({ t: 'over' });
      return;
    }
    for (const c of this.clades) {
      if (c.gone || c.side === 'wild' || this.units.some((u) => u.c === c.i)) continue;
      const { year } = this, t = twig(c.run.tree, c.twig);
      c.gone = true;
      const rest = this.line.sort((a, b) => this.total(b.i) - this.total(a.i));
      if (!rest.length) {
        this.over = 'lost';
        this.news.push({ t: 'over' });
        return;
      }
      if (t) t.till = year;
      this.gates.delete(c.i);
      this.owner.forEach((o, i) => {
        if (o === c.i) this.owner[i] = -1;
      });
      if (c.i === this.lead) this.news.push({ t: 'gone', c: c.i, lead: (this.lead = rest[0]!.i) });
      else this.news.push({ t: 'gone', c: c.i });
      if (c.side === 'rival') this.earn(this.you, SPOILS + 1, 'rival');
    }
    for (const c of this.clades) {
      this.wide[c.i] = free && c.side === 'rival' && !c.gone && this.held(c.i) >= n * SPLIT.share ? (this.wide[c.i] ?? 0) + secs : 0;
      if (free?.gone && this.wide[c.i]! > SPLIT.secs) this.split(c, free);
    }
  }
  /** Those who live farthest apart hardly ever meet: one species becomes two, with the same genes for now. */
  private split(c: Clade, into: Clade): void {
    const own = this.places.filter((p) => this.owner[p.i] === c.i);
    let far = 0, [a, b] = [own[0]!, own[0]!];
    for (const p of own) for (const q of own) if (this.apart(p, q) > far) [far, a, b] = [this.apart(p, q), p, q];
    const leave = new Set(own.filter((p) => this.apart(p, b) < this.apart(p, a)).map((p) => p.i));
    Object.assign(into, { gone: false, due: 0, turn: c.turn, rush: 0, tight: 0, run: { ...c.run, seed: c.run.seed * 3 + into.i, genome: [...c.run.genome], letters: [...c.run.letters], points: c.run.points >> 1 } });
    into.ready.clear();
    into.twig = c.twig < 0 ? -1 : sprout(c.run.tree, { from: c.twig, own: false, name: into.key, at: c.run.path.length, lineage: c.lineage, gene: null, since: this.year }).id;
    for (const u of this.units) {
      if (u.c === c.i && leave.has(u.at)) [u.c, u.foe] = [into.i, null];
      else if (u.foe?.c === c.i) u.foe = null;
    }
    for (const p of leave) this.owner[p] = into.i;
    this.refresh(into);
    this.count();
    this.wide[c.i] = 0;
    this.news.push({ t: 'split', c: c.i, into: into.i });
  }
}

/** How much of what one of your species eats another one takes away from it. */
const SHARED = 0.5;
/** What water and air ask of a body where nothing special is the matter. */
const USUAL: Record<Need, number> = { heat: 40, oxygen: 0, shade: 0, gills: 0.85, gape: 0.2, lungs: 0, support: 0, skin: 0, current: 0, grip: 0, armour: 0 };
const k0 = (u: Unit, t: number) => t - u.hit < 1.5;
function pick(list: Unit[], c: number, rng: Rng): Unit | null {
  let got: Unit | null = null, n = 0;
  for (const u of list) if (u.c === c && !u.dead && rng.next() < 1 / ++n) got = u;
  return got;
}
