/** One family in one place. Pure TypeScript, fixed step, deterministic for a seed. */
import { Rng } from '../core/rng';
import { abilitiesOf, type Ability } from './abilities';
import { blankChart, see } from './chart';
import { blank, clockAt, plumeStrength, sample, type Clock, type Conditions } from './conditions';
import { Flock, LOST } from './flock';
import { Happenings } from './happenings';
import { layoutOf, wrap, type Layout, type Plume, type Rock } from './layout';
import { LINEAGES, type Lineage, type Particle, type Transition } from './lineages';
import type { Site } from './sites';
import { Rivals } from './rivals';
import { SPECIES, type Species } from './species';
import { STAGES, type Stage } from './stages';
import { applyFx, type Fx, type Traits } from './traits';
import { TREES, type LineageId } from './trees';

export const STEP = 1 / 60;

export interface Input {
  /** Wanted direction in world space, length 0..1. */
  mx: number;
  my: number;
  mz: number;
  burst: boolean;
  /** Pressed this step. */
  act: boolean;
  /** Posture to be in, if any. */
  hold: Ability | null;
  /** Something done at once, and to whom: a creature id, or -2. */
  use: Ability | null;
  target: number;
  /** Creature to stay in touch with, to swap genes. */
  link: number;
  /** Creature that the whole family goes for, or -2. */
  prey: number;
  /** Calls everyone close. When it ends they fly apart. */
  close: boolean;
  /** Sent somewhere: all of them move faster than they would on their own. */
  eager: boolean;
}
export const idle = (): Input => ({ mx: 0, my: 0, mz: 0, eager: false, burst: false, act: false, hold: null, use: null, target: -2, link: -2, prey: -2, close: false });

/** Genes to be had from outside: DNA from a burst cell, or a stranger of your own kind. */
export interface Find {
  id: number;
  kind: 'dna' | 'mate';
  /** The mutation it carries. */
  gene: string;
  x: number; y: number; z: number;
  vx: number; vz: number;
  hx: number; hz: number;
  seed: number;
  /** How much of it has passed across, 0..1. */
  part: number;
  /** Seconds since it began to fall apart, or to swim on. */
  going?: number;
}

export type Cause = 'heat' | 'starved' | 'virus' | 'oxygen' | 'uv' | 'eaten' | 'stung' | 'suffocated' | 'dried' | 'digested' | 'rival';

export type GameEvent =
  /** `mine`: it was the one that leads. */
  | { type: 'eat'; what: string; x: number; y: number; z: number; big: boolean; mine: boolean }
  | { type: 'hurt'; cause: Cause; amount: number; by?: string }
  /** The last one is gone. */
  | { type: 'death'; cause: Cause; by?: string }
  /** One of the others is gone, or the one that led and a sister leads now. */
  | { type: 'fell'; cause: Cause; by?: string; x: number; y: number; z: number; led: boolean; left: number }
  /** There is one more of you, or she has gone off to live elsewhere because it is crowded here. */
  | { type: 'birth'; x: number; y: number; z: number; n: number; left: boolean }
  /** She lost sight of the others and lives on somewhere else. */
  | { type: 'strayed'; left: number; hungry?: true }
  /** A hunter gathers itself for the lunge. It went past everyone. All of you flew apart. */
  | { type: 'poise'; id: number; by: string }
  | { type: 'missed'; by: string }
  | { type: 'scatter' }
  /** Together you have brought down something far bigger than you. */
  | { type: 'felled'; what: string; x: number; y: number; z: number }
  | { type: 'bite'; hit: boolean; what?: string }
  | { type: 'kill'; what: string; ratio: number }
  | { type: 'noticed'; by: string }
  /** It was after you and has given up, without a bite. */
  | { type: 'lost'; by: string }
  | { type: 'infected' }
  | { type: 'cured' }
  | { type: 'gulp' }
  | { type: 'splash'; out: boolean }
  | { type: 'met'; species: string }
  | { type: 'use'; id: string; hits: number }
  /** A bite that found nothing to hold on to. */
  | { type: 'spared'; by: string }
  | { type: 'swap'; species: string }
  /** First of the line to set foot, fin or flagellum here. */
  | { type: 'place'; id: string }
  /** Took up a mutation from outside. */
  | { type: 'gene'; id: string; from: Find['kind'] }
  /** Another family comes into view, goes for you, loses one of its cells, and the last one. */
  | { type: 'rivals'; n: number }
  | { type: 'raid'; n: number }
  | { type: 'struck'; x: number; y: number; z: number; left: number }
  | { type: 'routed'; n: number }
  /** Something begins, you get there, and it is over. */
  | { type: 'happen'; id: number }
  | { type: 'arrive'; id: string }
  | { type: 'over'; id: string; omen: 'good' | 'bad'; met: boolean };

/** Something that happened a moment ago and can still be seen in the water. */
export interface Trace {
  kind: 'cloud' | 'dust' | 'blood' | 'dart' | 'reel' | 'swirl' | 'spill';
  x: number; y: number; z: number;
  age: number;
  life: number;
  /** World units. */
  r: number;
  seed: number;
  /** What a thread or a dart connects the body with. */
  to?: { x: number; y: number; z: number };
  /** Whose blood it is, or 'you'. For a spill, what was spilt. */
  of: string;
}

export type State = 'roam' | 'flee' | 'hunt' | 'rest' | 'held' | 'dead';

export interface Creature {
  id: number;
  sp: Species;
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  /** Unit heading. */
  hx: number; hy: number; hz: number;
  /** Radians per second, for bending the body. */
  bend: number;
  size: number;
  health: number;
  gSpeed: number;
  gWary: number;
  hue: number;
  state: State;
  /** Creature id, -1 for the player, -2 for nothing. */
  target: number;
  timer: number;
  /** Seconds until it hunts again. */
  full: number;
  /** Suspicion about the player, 0..1. */
  notice: number;
  stamina: number;
  /** Goal direction. */
  gx: number; gy: number; gz: number;
  /** Locomotion cycle, radians. */
  phase: number;
  jaw: number;
  age: number;
  /** Clutch of the shoal it swims with. */
  shoal: number;
  /** Seconds it stays paralysed. */
  numb: number;
  /** Where it is drawn to, and how close it has to be before it does as it likes. */
  errand: { x: number; z: number; r: number } | null;
  /** Seconds until its new shell has hardened. */
  soft: number;
  /** The one of you it has picked, for as long as it is after you. */
  mark: Player | null;
  /** Seconds left of gathering itself, and of the lunge. */
  poise: number;
  lunge: number;
  /** Swallowed in this lunge and since it picked you, and lunges in a row that went past everyone. */
  got: number;
  toll: number;
  missed: number;
}

/** One of the family. All of them are bodies of the same kind, and any of them can lead. */
export interface Player {
  id: number;
  /** Who it came out of here, -1 for those who were here from the start. And how often it has divided or had young itself. */
  mother: number;
  young: number;
  /** What it died of. */
  end: Cause | null;
  /** The small difference between sisters, 0..1. */
  hue: number;
  /** Seconds since birth. */
  age: number;
  /** Where it keeps to, in a ball around the one that leads, and the seconds until it wants another place. */
  place: { x: number; y: number; z: number };
  shift: number;
  /** Seconds until it tastes the water again, and where that told it not to go. */
  wits: number;
  shun: { x: number; y: number; z: number };
  /** Something to eat within its reach, and how far that is, squared. */
  food: { x: number; y: number; z: number } | null;
  scent: number;
  /** The water where it is. */
  here: Conditions;
  /** A push that is over in a moment. */
  rush: { t: number; x: number; y: number; z: number };
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  hx: number; hy: number; hz: number;
  bend: number;
  pitch: number;
  /** 0..storage. */
  energy: number;
  /** Building blocks waiting to be used. */
  pool: number;
  /** 0..1: divides at 1. */
  biomass: number;
  health: number;
  oxygen: number;
  moisture: number;
  stamina: number;
  /** Viral load, 0 when healthy. */
  virus: number;
  /** Seconds left digesting the current catch. */
  handling: number;
  /** Relative size and kind of what is being digested. */
  prey: number;
  preyKind: string;
  phase: number;
  jaw: number;
  bite: number;
  grace: number;
  /** 0..1 hidden among rocks or in a hollow. */
  cover: number;
  onLand: boolean;
  /** Fraction of cruising speed. */
  effort: number;
  /** 1 right after a meal, 0 soon after. */
  gulp: number;
  /** 0..1: lives off ready-made building blocks at the moment, and grows up to twice as fast. */
  rich: number;
  alive: boolean;
}

/** A bit of food or a mineral adrift. */
export interface Grain {
  x: number; y: number; z: number;
  r: number;
  seed: number;
}

export interface Scent {
  kind: 'fuel' | 'food' | 'danger' | 'deed' | 'light';
  x: number; y: number; z: number;
  strength: number;
  /** Whose it is, if it comes from an animal. By the time somebody asks, that one has moved on a little. */
  of?: Creature;
}

export interface Body {
  /** Relative to the ancestor of this lineage. */
  scale: number;
  maxHealth: number;
  storage: number;
  upkeep: number;
  /** Building blocks needed for one offspring. */
  matter: number;
  radius: number;
}

const DT_THINK = 0.18;
/** Beyond this distance nothing small can be made out. */
const FAR = 54;
const cl = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
/**
 * Turns a heading towards a direction by so many radians, along the shortest arc. Who has to turn right round does it
 * sideways, not over its back. Returns how well it points there now: 1 straight at it, -1 the other way.
 */
export function steer(p: { hx: number; hy: number; hz: number }, tx: number, ty: number, tz: number, by: number): number {
  const dot = cl(p.hx * tx + p.hy * ty + p.hz * tz, -1, 1), off = Math.acos(dot);
  if (off <= by) {
    Object.assign(p, { hx: tx, hy: ty, hz: tz });
    return 1;
  }
  // At a right angle to the heading, towards the target.
  let x = tx - p.hx * dot, y = ty - p.hy * dot, z = tz - p.hz * dot;
  const n = Math.hypot(x, y, z) || 1, flat = Math.hypot(p.hx, p.hz) || 1, side = p.hx * tz - p.hz * tx < 0 ? -1 : 1, w = smooth(-0.4, -0.95, dot);
  x = (x / n) * (1 - w) - (p.hz / flat) * side * w;
  y = (y / n) * (1 - w);
  z = (z / n) * (1 - w) + (p.hx / flat) * side * w;
  const m = Math.hypot(x, y, z) || 1, c = Math.cos(by), s = Math.sin(by) / m;
  x = p.hx * c + x * s;
  y = p.hy * c + y * s;
  z = p.hz * c + z * s;
  const l = Math.hypot(x, y, z) || 1;
  Object.assign(p, { hx: x / l, hy: y / l, hz: z / l });
  return p.hx * tx + p.hy * ty + p.hz * tz;
}
const smooth = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };

/** Share of the food that turns up at a landmark where food gathers. */
const GATHER = 0.34;
/** Share of the food that drifts in where some has just been spilt. */
const SPILL = 0.5;
/** Height of the river bed above which the big swimmers would strand. */
export const SHALLOW = -2;
/** Seconds until loose DNA has fallen apart. */
const SPOIL = 3;
/** How much a unit of matter from a feast speeds up growth. */
const RICH = 0.05;
/** How much faster than its genes say a line lives in the game, so that a division takes seconds. */
const HASTE = 1.7;
/** Energy that goes into one more body, next to a store of 100. */
const BUILD = 16;
/** Below this share of their reserves, on the whole, there are too many of them for the place. So few always stay together. */
const LEAN = 0.2, FEW = 4;
/** Seconds from infection until a cell bursts, and how many viruses come out. */
const LATENT = 10, YIELD = 7;
/** Seconds in which a hunter gathers itself, and in which it shoots through. */
export const POISE = 0.85, LUNGE = 0.55;
/** How much faster they are under orders. */
const EAGER = 0.45;
/** Food this many times further away than their reach is pulled in. */
const GRAB = 2.3;
/** So far a trace of food can be followed. As far as the eye reaches in clear water. */
const TRAIL = 75;
/** For so long before the lunge it no longer turns. */
const LOCK = 0.22;
/** Lunges past everyone before it gives up. */
const TRIES = 3;
/** Seconds side by side until many cells are one body. */
const GLUE = 3.2;
/** Share of the prey a filtering body has eaten that the current replaces from close by. */
const BROUGHT = 0.4;
/** Strength of a feeding current far from the body, relative to close by. */
const FAINT = 0.012;

/** Bacteria and archaea hand genes around all the time, even between distant relatives. */
const GENE_SWAPPERS = new Set<LineageId>(['luca', 'archaeon', 'cyano']);
const SHARES = new Set(['rod', 'coccus', 'chain', 'partner', 'aerobe']);

export interface WorldOptions {
  lineage: LineageId;
  genome: string[];
  legacy?: Fx[];
  /** The small changes: single letters. */
  small?: Fx[];
  seed: number;
  /** How far through the stage, 0..1. */
  age: number;
  /** Damage taken, 1 = realistic. */
  harm?: number;
  /** Start of day, 0..1. */
  start?: number;
  /** Which of the ways to lay out the landmarks. */
  map?: number;
  /** Landmarks that the line has already found. */
  found?: readonly string[];
  /** What the line has seen of this stage. Goes on being filled in. */
  chart?: Uint8Array;
  /** Mutations that are out there for the taking. */
  strays?: readonly string[];
  /** Things happen while you live: see `happenings.ts`. */
  lively?: boolean;
  /** Mutations that come with events. */
  spare?: readonly string[];
  /** Events of earlier lives, the last one last. */
  recent?: readonly string[];
  /** How many of the family are with you from the start. */
  kin?: number;
}

/** What the genes have become. */
export interface Heir {
  genome: string[];
  small?: Fx[];
  /** How far the line has got in this habitat by now, 0..1. */
  age: number;
  /** Mutations that are out there for the taking. Those that lie about already stay where they are. */
  strays?: readonly string[];
  spare?: readonly string[];
}

/** Seconds in which the water follows the line: every mutation played stands for ages. */
const DRIFT = 9;

export class World {
  readonly lineage: Lineage;
  readonly stage: Stage;
  readonly layout: Layout;
  readonly tile: number;
  readonly rng: Rng;
  traits: Traits;
  body: Body;
  time = 0;
  clock: Clock;
  /** Everyone who came out of your divisions and is still with you. The first one leads. */
  readonly family: Player[] = [];
  readonly flock = new Flock(this);
  /** What all of them are after together, and the hunters that are after one of them. */
  quarry: Creature | null = null;
  readonly hunters: Creature[] = [];
  /** 0..1: one meal follows the other, and everyone grows faster. */
  frenzy = 0;
  /** Viruses that somebody of the family has survived. Those are cut up on arrival. */
  memory = 0;
  readonly creatures: Creature[] = [];
  readonly particles: Grain[] = [];
  readonly events: GameEvent[] = [];
  scents: Scent[] = [];
  /** Mat left to graze, 0..1 per cell. */
  readonly mat: Float32Array;
  readonly matRes = 64;
  matVersion = 0;
  /** Transitions that this genome allows, with progress 0..1. */
  readonly deeds: { t: Transition; progress: number }[];
  /** Species already met this generation. */
  readonly met = new Set<string>();
  /** What the player is currently holding inside, if anything. */
  held: Creature | null = null;
  /** Who of the family has hold of it. */
  holder: Player | null = null;
  /** What this genome can do, and the seconds until each can be done again. */
  abilities: readonly Ability[];
  readonly cool = new Map<string, number>();
  /** The posture the body is in, or still coming out of, and how far: 0..1. */
  posture: Ability | null = null;
  fold = 0;
  readonly traces: Trace[] = [];
  /** Neighbours this cell has swapped genes with. */
  borrowed = 0;
  /** How far the present swap has got, 0..1, and with whom. */
  linked = 0;
  partner: Creature | null = null;
  /** How many of its own kind swim close by. */
  company = 0;
  readonly found: Set<string>;
  /** How far through the ages of this habitat it is, 0..1. */
  age: number;
  readonly chart: Uint8Array;
  /** Changes whenever there is more to see on the chart. */
  charted = 0;
  readonly finds: Find[] = [];
  /** What is going on around here, if anything ever does. */
  readonly happenings: Happenings | null;
  /** Other families of cells. There are none among animals. */
  readonly rivals: Rivals | null;
  private readonly mixed = new Set<number>();
  /** How often the genes have changed here. */
  private turns = 0;
  private readonly reeling = { t: 0, r: 0 };
  private tug: { c: Creature; t: number } | null = null;
  private stir = 0;
  private wasClose = false;
  /** 0 on their own, 1 under orders. */
  private zeal = 0;
  /** Seconds in which hunters leave the family alone, after one has had its go. */
  private lull = 12;
  /** Seconds since the last meal. */
  private fast = 0;
  /** How far the family has grown together into one body, 0..1. */
  private glue = 0;
  private nextId = 1;
  private readonly tmp = blank();
  private readonly grid = new Map<number, Rock[]>();
  private think = 0;
  private scentTimer = 0;
  private hurtTally = new Map<string, number>();
  private readonly start: number;
  harm: number;
  private gulpTimer = 0;
  private lastWater = 1;

  constructor(readonly opts: WorldOptions) {
    this.lineage = LINEAGES[opts.lineage];
    this.stage = STAGES[this.lineage.stage];
    this.layout = layoutOf(this.stage.id, opts.map);
    this.tile = this.layout.field.size;
    this.found = new Set(opts.found);
    this.chart = opts.chart ?? blankChart();
    this.rng = new Rng(opts.seed);
    this.start = opts.start ?? 0.3;
    this.harm = opts.harm ?? 1;
    this.age = opts.age;
    this.traits = this.phenotype(opts.genome);
    this.abilities = abilitiesOf(opts.lineage, opts.genome);
    this.body = this.measure(this.traits);
    this.clock = clockAt(this.stage, 0, opts.age, this.start);
    this.deeds = this.possible();
    for (const r of this.layout.rocks) this.index(r);

    this.mat = new Float32Array(this.matRes * this.matRes);
    if (this.lineage.graze) for (let i = 0; i < this.mat.length; i++) this.mat[i] = 0.35 + 0.65 * this.rng.next();

    this.family.push(this.birth());
    for (let i = 0; i < (opts.kin ?? 0); i++) this.join(this.you, this.rng.range(0.1, 0.8));
    this.settle(24);
    for (const p of this.lineage.particles) for (let i = 0; i < p.count; i++) this.particles.push(this.scatter(p, 0));
    sample(this.stage, this.layout, this.clock, this.you.x, this.you.y, this.you.z, this.here);
    this.smell();
    for (const gene of opts.strays ?? []) this.finds.push(this.lay(gene));
    this.look();
    this.happenings = opts.lively ? new Happenings(this, opts.seed, opts.spare ?? [], opts.recent ?? []) : null;
    const other = SPECIES[this.stage.id].find((sp) => sp.id === 'rival');
    this.rivals = opts.lively && other ? new Rivals(this, other) : null;
  }

  /** Everything that lives here, sooner or later. */
  static cast(lineage: LineageId): Species[] {
    return SPECIES[LINEAGES[lineage].stage].filter((sp) => !sp.only || sp.only.includes(lineage));
  }
  /** Brings in the species whose time has come. */
  private settle(away: number): void {
    for (const sp of World.cast(this.lineage.id)) {
      if ((sp.after ?? 0) > this.opts.age || this.creatures.some((c) => c.sp === sp)) continue;
      for (let i = 0; i < sp.count; i++) this.creatures.push(this.spawn(sp, i, null, away));
    }
  }
  /** What this genome could become next. */
  private possible(): { t: Transition; progress: number }[] {
    return this.lineage.transitions.filter((t) => t.needs.every((n) => this.opts.genome.includes(n))).map((t) => ({ t, progress: 0 }));
  }

  /** You are the one that leads. */
  get you(): Player {
    return this.family[0]!;
  }
  get here(): Conditions {
    return this.you.here;
  }
  /** Moves over the ground rather than through the water. */
  crawls(p: Player): boolean {
    return this.traits.swim < 0.3 || p.onLand;
  }

  /** A mutation has spread through the family. Same water, same bodies, and all of them a little different. */
  evolve(n: Heir): void {
    const { opts, body: was } = this, had = this.deeds.slice();
    this.turns++;
    Object.assign(opts, { genome: n.genome, small: n.small ?? [], age: n.age });
    this.traits = this.phenotype(n.genome);
    this.abilities = abilitiesOf(this.lineage.id, n.genome);
    this.body = this.measure(this.traits);
    // What has been begun can be finished.
    this.deeds.splice(0, Infinity, ...this.possible().map((d) => ({ t: d.t, progress: had.find((q) => q.t.id === d.t.id)?.progress ?? 0 })));
    if (this.posture && !this.abilities.includes(this.posture)) [this.posture, this.fold] = [null, 0];
    for (const p of this.family) {
      p.energy *= this.body.storage / was.storage;
      p.health *= this.body.maxHealth / was.maxHealth;
      p.pool *= this.body.matter / was.matter;
      p.y = Math.max(p.y, this.layout.field.height(p.x, p.z) + this.clearance());
    }
    this.settle(62);
    this.restock(n);
    this.happenings?.inherit(n.spare ?? []);
  }
  /** Those that lie about already stay where they are, unless there is no use for them any more. */
  private restock(n: Heir): void {
    for (const f of this.finds.slice()) if (!n.strays?.includes(f.gene)) this.finds.splice(this.finds.indexOf(f), 1);
    for (const gene of n.strays ?? []) if (!this.finds.some((f) => f.gene === gene)) this.finds.push(this.lay(gene));
  }

  /** Nobody is left here. Life goes on with cousins that live somewhere else in the same water. */
  elsewhere(n: Heir, kin = 0): void {
    const { opts } = this, from = this.you;
    this.turns++;
    Object.assign(opts, { genome: n.genome, small: n.small ?? [], age: n.age });
    this.traits = this.phenotype(n.genome);
    this.abilities = abilitiesOf(this.lineage.id, n.genome);
    this.body = this.measure(this.traits);
    this.deeds.splice(0, Infinity, ...this.possible());
    if (this.held) Object.assign(this.held, { state: 'roam', timer: 0 });
    this.held = this.partner = this.tug = this.posture = this.quarry = null;
    this.linked = this.borrowed = this.gulpTimer = this.reeling.t = this.fold = this.frenzy = this.glue = 0;
    this.cool.clear();
    this.mixed.clear();
    this.hurtTally.clear();
    this.hunters.length = 0;
    for (const c of this.creatures) if (c.target === -1 || c.mark) Object.assign(c, { state: 'roam', target: -2, notice: 0, timer: 0, mark: null, poise: 0, lunge: 0 });
    this.family.splice(0, Infinity, this.birth(from));
    for (let i = 0; i < kin; i++) this.join(this.you, this.rng.range(0.1, 0.8));
    this.lull = 14;
    // What lay about there is out of reach now.
    this.finds.length = 0;
    this.settle(62);
    this.restock(n);
    this.rivals?.clear();
    this.happenings?.inherit(n.spare ?? [], true);
    this.events.length = 0;
    this.smell();
  }

  /** The one of you that is closest to a point, and how far off it is. */
  nearest(o: { x: number; y: number; z: number }): { p: Player; d: number } {
    const { family } = this;
    let p = family[0]!, d = this.dist(o, p);
    if (d < 80) for (const q of family) {
      const e = this.dist(o, q);
      if (e < d) [p, d] = [q, e];
    }
    return { p, d };
  }
  /** Somebody else leads from now on. */
  lead(p: Player): void {
    const { family } = this, i = family.indexOf(p), was = family[0]!;
    if (i < 1) return;
    family[0] = p;
    family[i] = was;
    this.flock.place(was);
    this.hurtTally.clear();
  }
  /** One of you is gone. If it led, the one next to it goes on. */
  private lose(p: Player, cause: Cause, by?: string): void {
    const { family } = this, who = by ? { by } : {}, led = p === this.you, left = family.length - 1;
    p.health = 0;
    p.alive = false;
    p.end = cause;
    if (this.held && this.holder === p) {
      Object.assign(this.held, { state: 'roam', timer: 0 });
      this.held = null;
    }
    if (left) {
      family.splice(family.indexOf(p), 1);
      if (led) this.lead(this.nearest(p).p);
      this.events.push({ type: 'fell', cause, ...who, x: p.x, y: p.y, z: p.z, led, left });
    } else this.events.push({ type: 'death', cause, ...who });
    if (cause === 'virus') this.burst(p);
  }
  /** A cell that viruses have used up falls apart and lets them go. */
  private burst(p: Player): void {
    const { rng, tile, traits: t } = this, F = this.layout.field;
    this.trace('spill', p, t.size * 2.4, 7);
    // Those that nobody would have met anyway stand for the new ones.
    const far = this.creatures.filter((c) => c.sp.id === 'phage').sort((a, b) => this.dist(b, p) - this.dist(a, p)).slice(0, YIELD);
    for (const c of far) {
      c.x = wrap(p.x + rng.gauss() * t.size * 0.8, tile);
      c.z = wrap(p.z + rng.gauss() * t.size * 0.8, tile);
      c.y = Math.max(F.height(c.x, c.z) + 0.4, p.y + rng.gauss() * t.size * 0.8);
      c.full = 14;
    }
  }

  /** One more of the family, beside another one and grown so far. */
  private join(by: Player, biomass: number): Player {
    const { rng } = this, p: Player = {
      ...by, ...this.vitals(), id: this.nextId++, mother: -1, young: 0, end: null, hue: cl(by.hue + rng.gauss() * 0.13), age: 0, biomass, energy: by.energy, grace: 1,
      place: { x: 0, y: 0, z: 0 }, shift: 0, wits: rng.range(0, 0.3), shun: { x: 0, y: 0, z: 0 }, food: null, scent: 0, here: { ...by.here }, rush: { t: 0, x: 0, y: 0, z: 0 },
    };
    this.family.push(p);
    this.flock.place(p);
    const r = this.flock.radius;
    p.x = wrap(by.x + p.place.x * r, this.tile);
    p.z = wrap(by.z + p.place.z * r, this.tile);
    p.y = Math.max(by.y + (this.crawls(p) ? 0 : p.place.y * r), this.layout.field.height(p.x, p.z) + this.clearance());
    return p;
  }
  /** As many as there is room for around one that leads. */
  get full(): boolean {
    return this.family.length >= this.lineage.flock;
  }
  /** One becomes two. */
  private divide(p: Player): void {
    const { traits: t, stage, tile } = this, step = t.size * (stage.micro ? 0.62 : 0.4), leaves = this.full;
    p.biomass = 0;
    p.pool *= 0.5;
    p.young++;
    this.events.push({ type: 'birth', x: p.x, y: p.y, z: p.z, n: this.family.length + (leaves ? 0 : 1), left: leaves });
    if (leaves) return;
    const { energy, pool, virus, health } = p, twin = this.join(p, 0);
    Object.assign(twin, { mother: p.id, energy, pool, virus, health, phase: p.phase + 1.7, x: wrap(p.x - p.hx * step, tile), y: p.y - (this.crawls(p) ? 0 : p.hy * step), z: wrap(p.z - p.hz * step, tile), vx: p.vx * 0.6, vy: p.vy * 0.6, vz: p.vz * 0.6 });
    if (p === this.you) return;
    p.x = wrap(p.x + p.hx * step * 0.6, tile);
    p.z = wrap(p.z + p.hz * step * 0.6, tile);
  }

  phenotype(genome: readonly string[], small: readonly Fx[] = this.opts.small ?? []): Traits {
    const nodes = TREES[this.lineage.id].nodes;
    return applyFx(this.lineage.base, [...(this.opts.legacy ?? []), ...small, ...genome.map((g) => nodes.find((n) => n.id === g)?.fx)]);
  }

  measure(t: Traits): Body {
    const scale = t.size / this.lineage.base.size;
    return {
      scale,
      maxHealth: 100 * scale ** 0.8,
      storage: t.storage * scale ** 1.2,
      upkeep: t.upkeep * scale ** (3 * this.lineage.scaling * 0.62),
      matter: (this.stage.micro ? 26 : 38) * scale ** 1.1,
      radius: this.stage.micro ? t.size : t.size * 0.17,
    };
  }

  // --- what there is to find -----------------------------------------------------

  /** A find lies a fair way off, on ground that this body can live on, or right where something happens. */
  lay(gene: string, away: [number, number] = [38, 84], at?: { x: number; y: number; z: number }): Find {
    const { layout, stage, tile, you } = this, rng = new Rng(this.opts.seed * 31 + 17 * (this.finds.length + 1) + this.turns * 7919), F = layout.field;
    let best = { x: 0, z: 0 }, score = -1e9;
    for (let k = 0; k < 60; k++) {
      const a = rng.range(0, 6.283), d = rng.range(...away), x = wrap(you.x + Math.cos(a) * d, tile), z = wrap(you.z + Math.sin(a) * d, tile), y = F.height(x, z);
      let s = rng.range(0, 12) - y * (stage.micro ? 0.5 : 0.1);
      if (stage.id === 'delta') s -= (this.lineage.id === 'tetrapod' ? Math.max(0, y + 2.2) + Math.max(0, -9 - y) : Math.max(0, -1.5 - y) + Math.max(0, y - 5)) * 20;
      for (const p of layout.plumes) s -= Math.max(0, 20 - Math.hypot(wrap(p.x - x, tile), wrap(p.z - z, tile))) * 3;
      for (const q of this.finds) s -= Math.max(0, 50 - Math.hypot(wrap(q.x - x, tile), wrap(q.z - z, tile)));
      if (!this.free(x, y + 1.5, z, stage.micro ? 4 : this.traits.size)) s -= 100;
      if (s > score) [score, best] = [s, { x, z }];
    }
    const a = rng.range(0, 6.283), rise = stage.micro ? 2.6 : this.traits.swim > 0.5 ? this.traits.size * 0.8 : this.clearance();
    const top = stage.id === 'delta' && this.traits.swim > 0.5 ? -this.traits.size * 0.3 : stage.ceiling - 2;
    if (at) best = at;
    return { id: this.nextId++, kind: stage.micro ? 'dna' : 'mate', gene, x: best.x, z: best.z, y: at?.y ?? Math.min(top, F.height(best.x, best.z) + rise), vx: 0, vz: 0, hx: Math.cos(a), hz: Math.sin(a), seed: rng.next(), part: 0 };
  }
  /** Close enough for genes to pass across. */
  reaches(f: Find): boolean {
    return this.dist(f, this.you) < (f.kind === 'dna' ? 3.2 + this.traits.size : this.traits.size * 1.5);
  }
  private gather(dt: number): void {
    for (const f of this.finds) {
      if (f.going !== undefined && !this.reaches(f)) {
        // DNA falls apart within a minute. A stranger swims on.
        f.going += dt;
        if (f.kind === 'mate') this.court(f, dt);
        if (f.kind === 'dna' ? f.going > SPOIL : f.going > 60 || this.dist(f, this.you) > 62) {
          this.finds.splice(this.finds.indexOf(f), 1);
          return;
        }
      } else if (this.reaches(f)) {
        f.part += dt / 2.6;
        // They turn towards each other.
        const dx = wrap(this.you.x - f.x, this.tile), dz = wrap(this.you.z - f.z, this.tile), n = Math.hypot(dx, dz) || 1, k = Math.min(1, dt * 2);
        const hx = f.hx + (dx / n - f.hx) * k, hz = f.hz + (dz / n - f.hz) * k, m = Math.hypot(hx, hz) || 1;
        [f.hx, f.hz] = [hx / m, hz / m];
        f.vx = f.vz = 0;
      } else {
        f.part = Math.max(0, f.part - dt * 0.5);
        if (f.kind === 'mate') this.court(f, dt);
      }
      if (f.part < 1) continue;
      this.finds.splice(this.finds.indexOf(f), 1);
      this.events.push({ type: 'gene', id: f.gene, from: f.kind });
      return;
    }
  }

  /** A stranger goes round in circles until one of its kind comes near. Then it comes closer. */
  private court(f: Find, dt: number): void {
    const { size } = this.traits, F = this.layout.field, dx = wrap(this.you.x - f.x, this.tile), dz = wrap(this.you.z - f.z, this.tile), d = Math.hypot(dx, dz) || 1;
    const leaves = f.going !== undefined, near = !leaves && d < size * 7, a = Math.atan2(f.hz, f.hx), off = near ? Math.atan2(dz, dx) - a : leaves ? Math.atan2(-dz, -dx) - a : 1, turn = Math.max(-1, Math.min(1, Math.atan2(Math.sin(off), Math.cos(off)) * 2)) * (near || leaves ? 1.2 : 0.24) * dt;
    const v = size * (leaves ? 0.9 : near ? 0.4 : 0.22);
    f.hx = Math.cos(a + turn);
    f.hz = Math.sin(a + turn);
    f.vx = f.hx * v;
    f.vz = f.hz * v;
    f.x = wrap(f.x + f.vx * dt, this.tile);
    f.z = wrap(f.z + f.vz * dt, this.tile);
    const low = F.height(f.x, f.z) + (this.traits.swim > 0.5 ? size * 0.5 : this.clearance());
    f.y = this.traits.swim > 0.5 ? Math.max(low, near ? f.y + (this.you.y - f.y) * Math.min(1, dt * 0.6) : f.y) : low;
    if (this.stage.id === 'delta' && this.traits.swim > 0.5) f.y = Math.min(f.y, -size * 0.3);
  }

  /** How far around the body the ground gets onto the chart. */
  get outlook(): number {
    return this.stage.micro ? 24 : 27 + Math.min(12, this.traits.vision * 0.4);
  }
  /** Fills in the chart, and notices landmarks. */
  private look(): void {
    const p = this.you;
    if (see(this.chart, this.tile, p.x, p.z, this.outlook)) this.charted++;
    for (const s of this.layout.sites) {
      if (this.found.has(s.id) || Math.hypot(wrap(s.x - p.x, this.tile), wrap(s.z - p.z, this.tile)) > s.r + this.body.radius + 2 || p.y > s.y + 34) continue;
      this.found.add(s.id);
      this.events.push({ type: 'place', id: s.id });
    }
  }

  /** `from`: where not to be. */
  private birth(from?: { x: number; z: number }): Player {
    const { stage, layout, rng, traits } = this, near = (x: number, z: number) => !!from && Math.hypot(wrap(x - from.x, this.tile), wrap(z - from.z, this.tile)) < 44;
    let x = 0, z = 0;
    if (layout.plumes.length) {
      // The one that will give most for a while.
      const soon = (q: Plume) => plumeStrength(q, this.time + 5, this.age) + plumeStrength(q, this.time + 30, this.age);
      const p = from ? layout.plumes.filter((q) => !near(q.x, q.z)).sort((a, b) => soon(b) - soon(a))[0] ?? layout.plumes[0]! : layout.plumes[0]!;
      const a = rng.range(0, 6.28);
      x = p.x + Math.cos(a) * p.width * 1.7;
      z = p.z + Math.sin(a) * p.width * 1.7;
    } else {
      for (let k = 0; k < 160; k++) {
        const r = 30 + Math.max(0, k - 20);
        x = rng.range(-r, r);
        z = rng.range(-r, r);
        const f = layout.field.height(x, z);
        if (near(x, z)) continue;
        // Landmarks are for finding.
        if (layout.sites.some((s) => Math.hypot(wrap(s.x - x, this.tile), wrap(s.z - z, this.tile)) < s.r + 8)) continue;
        // On the delta a swimmer begins in the channel, a walker where the water ends.
        if (stage.id === 'delta' ? (traits.swim > 0.5 ? f < -3.5 && f > -9 : f > -0.4 && f < 0.5) : this.free(x, f + traits.size, z, traits.size)) break;
      }
    }
    const f = layout.field.height(x, z);
    const lift = traits.swim > 0.5 ? (stage.micro ? 6 : traits.size * 1.1) : 0;
    const y = this.lineage.light ? Math.max(f + 6, stage.ceiling * 0.45) : f + this.clearance() + lift;
    const a = rng.range(0, 6.28), here = blank();
    sample(stage, layout, this.clock, x, y, z, here);
    return {
      id: this.nextId++, mother: -1, young: 0, end: null, hue: 0.5, age: 0, place: { x: 0, y: 0, z: 0 }, shift: 0, wits: 0, shun: { x: 0, y: 0, z: 0 }, food: null, scent: 0, here, rush: { t: 0, x: 0, y: 0, z: 0 },
      x, y: stage.id === 'delta' && traits.swim > 0.5 ? Math.min(y, -traits.size * 0.3) : y, z, vx: 0, vy: 0, vz: 0, hx: Math.cos(a), hy: 0, hz: Math.sin(a),
      pitch: 0, phase: 0, cover: 0, onLand: false, rich: 0, ...this.vitals(),
    };
  }
  /** What every life begins with. */
  private vitals() {
    return {
      energy: this.body.storage * 0.7, pool: 0, biomass: 0.3, health: this.body.maxHealth, oxygen: 1, moisture: 1, stamina: 1, virus: 0,
      handling: 0, prey: 0, preyKind: '', jaw: 0, bite: 0, grace: 5, bend: 0, effort: 0, gulp: 0, alive: true,
    };
  }

  // --- geometry ------------------------------------------------------------

  private cellKey(x: number, z: number): number {
    const n = 14, s = this.tile / n;
    const i = ((Math.floor(x / s) % n) + n) % n, j = ((Math.floor(z / s) % n) + n) % n;
    return j * n + i;
  }
  private index(r: Rock): void {
    const s = this.tile / 14, reach = r.r + 3;
    const seen = new Set<number>();
    for (let dx = -reach; dx <= reach + s; dx += s) for (let dz = -reach; dz <= reach + s; dz += s) seen.add(this.cellKey(r.x + Math.min(dx, reach), r.z + Math.min(dz, reach)));
    for (const k of seen) {
      const l = this.grid.get(k);
      if (l) l.push(r);
      else this.grid.set(k, [r]);
    }
  }
  free(x: number, y: number, z: number, pad: number): boolean {
    for (const r of this.layout.rocks) if (Math.hypot(wrap(x - r.x, this.tile), y - r.y, wrap(z - r.z, this.tile)) < r.r + pad) return false;
    return true;
  }
  /** Pushes a point out of rocks. Returns how close it is to one: 1 touching, 0 further than its own size. */
  collide(o: { x: number; y: number; z: number; vx: number; vy: number; vz: number }, rad: number): number {
    let near = 0;
    const list = this.grid.get(this.cellKey(o.x, o.z));
    if (!list) return 0;
    for (const r of list) {
      if (r.r <= 0) continue;
      const dx = wrap(o.x - r.x, this.tile), dy = o.y - (r.y + r.r * 0.5), dz = wrap(o.z - r.z, this.tile);
      const d = Math.hypot(dx, dy, dz) || 1e-3;
      const gap = d - r.r - rad;
      near = Math.max(near, 1 - cl(gap / (rad * 2 + 2)));
      if (gap >= 0) continue;
      const nx = dx / d, ny = dy / d, nz = dz / d;
      o.x -= nx * gap;
      o.y -= ny * gap;
      o.z -= nz * gap;
      const vn = o.vx * nx + o.vy * ny + o.vz * nz;
      if (vn < 0) {
        o.vx -= vn * nx;
        o.vy -= vn * ny;
        o.vz -= vn * nz;
      }
    }
    return near;
  }
  clearance(): number {
    return this.stage.micro ? this.traits.size * 1.02 : this.traits.size * (this.traits.swim > 0.5 ? 0.2 : 0.1);
  }
  dist(a: { x: number; y: number; z: number }, b: { x: number; y: number; z: number }): number {
    return Math.hypot(wrap(a.x - b.x, this.tile), a.y - b.y, wrap(a.z - b.z, this.tile));
  }
  at(x: number, y: number, z: number): Conditions {
    return sample(this.stage, this.layout, this.clock, x, y, z, this.tmp);
  }

  // --- what mutations make possible ----------------------------------------------

  /** How strongly the present posture does something, 0..1. */
  private bearing(k: 'guard' | 'hide' | 'thrift' | 'stifle' | 'seal'): number {
    return (this.posture?.posture?.[k] ?? 0) * this.fold;
  }
  /** 1 when it can feed and grow, 0 when it is shut. */
  private get open(): number {
    return this.posture?.posture?.closed ? 1 - this.fold : 1;
  }
  /** Share of a bite that does not get through. */
  get guard(): number {
    return Math.max(this.traits.armour, this.bearing('guard'));
  }
  /** Smell, hearing and touch reach this many times as far as usual. */
  get senses(): number {
    return 1 + ((this.posture?.posture?.sense ?? 1) - 1) * this.fold;
  }

  private trace(kind: Trace['kind'], at: { x: number; y: number; z: number; sp?: Species }, r: number, life: number, to?: Trace['to']): void {
    if (this.traces.length > 40) this.traces.shift();
    this.traces.push({ kind, x: at.x, y: at.y, z: at.z, age: 0, life, r, seed: this.rng.next(), of: at.sp?.id ?? 'you', ...(to ? { to } : {}) });
  }
  private fade(dt: number): void {
    for (let i = this.traces.length - 1; i >= 0; i--) if ((this.traces[i]!.age += dt) > this.traces[i]!.life) this.traces.splice(i, 1);
    for (const [k, v] of this.cool) this.cool.set(k, Math.max(0, v - dt));
  }

  private postures(input: Input, dt: number): void {
    const want = input.hold && this.abilities.includes(input.hold) ? input.hold : null;
    // Out of one before going into another.
    if (want && !this.posture) this.posture = want;
    const now = this.posture?.posture;
    if (!now) return;
    const into = want === this.posture;
    this.fold = cl(this.fold + (into ? dt : -dt) / now.time);
    if (now.ground && this.fold > 0.03 && this.fold < 0.97 && (this.stir -= dt) <= 0) {
      this.stir = 0.16;
      const p = this.you, s = this.traits.size, y = this.layout.field.height(p.x, p.z);
      this.trace('dust', { x: p.x + this.rng.range(-0.3, 0.3) * s, y: y + 0.05 * s, z: p.z + this.rng.range(-0.3, 0.3) * s }, s * this.rng.range(0.16, 0.3), 2.6);
    }
    if (!into && this.fold === 0) this.posture = null;
  }

  /** Open water between the closest of you and the skin of somebody else, who is long and thin rather than round. */
  between(c: Creature): number {
    const { p, d: off } = this.nearest(c), r = this.radius(c), d = off || 1;
    let skin = r;
    if (!this.stage.micro && c.sp.way !== 'fixed') {
      const l = Math.max(r, c.size * 0.45);
      const k = Math.abs(wrap(p.x - c.x, this.tile) * c.hx + (p.y - c.y) * c.hy + wrap(p.z - c.z, this.tile) * c.hz) / d;
      skin = (r * l) / Math.hypot(r * k, l * Math.sqrt(Math.max(0, 1 - k * k)));
    }
    return d - skin - this.body.radius;
  }
  /** What is missing for a strike to reach someone. 0 or less: it hits. */
  gap(a: Ability, c: Creature): number {
    return this.between(c) - (a.strike?.reach ?? 0) * this.traits.size;
  }
  /** Why something cannot be done right now, or null when it can. */
  refusal(a: Ability): string | null {
    const s = a.strike, p = this.you;
    if (!s) return null;
    if ((this.cool.get(a.id) ?? 0) > 0) return 'Not ready yet';
    if (p.energy < s.energy + 1) return 'Too little energy';
    if (s.kind === 'dash' && p.stamina < 0.22) return 'Out of breath';
    return null;
  }

  private perform(a: Ability, target: number, input: Input): void {
    const s = a.strike;
    if (!s || !this.abilities.includes(a) || this.refusal(a) || this.fold > 0.5) return;
    const p = this.you, t = this.traits, micro = this.stage.micro;
    const c = this.creatures.find((q) => q.id === target) ?? null;
    const aimed = s.kind === 'stun' || s.kind === 'pull';
    if (aimed && (!c || c.state === 'held' || this.gap(a, c) > 0)) return;
    p.energy -= s.energy;
    this.cool.set(a.id, s.wait);
    let hits = 0;
    switch (s.kind) {
      case 'stun': {
        hits = 1;
        const power = s.power ?? t.sting, venom = !s.venom || this.opts.genome.includes(s.venom);
        this.trace('dart', this.nearest(c!).p, t.size * 0.1, micro ? 0.5 : 0.35, c!);
        if (!micro) this.trace('blood', c!, Math.min(c!.size, t.size) * 0.1, 1.2);
        // The same dose does less in a larger body.
        c!.numb = cl((9 * power * (venom ? 1 : 0.3)) / c!.sp.health, 0.45, 9);
        c!.health -= power * 0.6 * (1 - (c!.sp.armour ?? 0));
        c!.notice = 0;
        c!.full = Math.max(c!.full, 7 + power * 0.25);
        this.scare(c!, p.x, p.z, c!.numb + 2);
        if (c!.health <= 0) {
          if (this.edible(c!)) Object.assign(c!, { health: 1, numb: 14 });
          else this.replace(c!);
        }
        break;
      }
      case 'pull': {
        hits = 1;
        p.jaw = 1;
        p.bite = 0.5;
        if (this.edible(c!) && this.fits(c!) && this.partnerDeed() !== c!.sp.id) this.tug = { c: c!, t: 0.5 };
        else if (this.edible(c!)) {
          c!.health -= (t.bite * 1.5 + 4) * (1 - (c!.sp.armour ?? 0));
          this.trace('blood', c!, Math.min(c!.size, t.size) * 0.16, 1.5);
          if (c!.health <= 0) this.swallow(p, c!);
          else this.scare(c!, p.x, p.z, 1.5);
        }
        break;
      }
      case 'cloud': {
        const r = s.reach * t.size;
        this.trace('cloud', p, r, 6);
        for (const o of this.creatures) {
          if (!o.sp.hunts?.includes('you') || this.nearest(o).d - this.radius(o) > r) continue;
          hits++;
          o.notice = 0;
          o.full = Math.max(o.full, 13);
          o.health -= t.sting * 0.3;
          if (o.sp.way !== 'fixed') this.scare(o, p.x, p.z, 3);
        }
        for (const q of this.family) q.grace = Math.max(q.grace, 2);
        break;
      }
      case 'reel':
        this.reeling.t = 1.4;
        this.reeling.r = s.reach * t.size;
        for (const q of this.particles) if (hits < 14 && this.dist(q, p) < this.reeling.r) {
          hits++;
          this.trace('reel', p, t.size * 0.05, 1.2, q);
        }
        break;
      case 'dash': {
        hits = 1;
        let dx = input.mx, dy = p.onLand || t.swim < 0.3 ? 0 : input.my, dz = input.mz, n = Math.hypot(dx, dy, dz);
        if (n < 0.1) [dx, dy, dz, n] = s.back ? [-p.hx, -p.hy, -p.hz, 1] : [p.hx, p.hy, p.hz, 1];
        const v = (t.speed * (micro ? 2.7 : 2.6) * (p.onLand ? 0.3 + 0.7 * t.support : 1)) / n;
        // All of them at once, in the same direction.
        for (const q of this.family) {
          if (!s.back) {
            const side = q.hx * dz - q.hz * dx;
            q.bend = Math.sign(side || 1) * 9;
            Object.assign(q, { hx: dx / n, hy: dy / n, hz: dz / n });
          }
          Object.assign(q.rush, { t: micro ? 0.55 : 0.34, x: dx * v, y: dy * v, z: dz * v });
          q.stamina = Math.max(0, q.stamina - 0.22);
        }
        this.trace('swirl', p, t.size * (micro ? 1.4 : 0.3), 0.9);
        break;
      }
    }
    this.events.push({ type: 'use', id: a.id, hits });
  }

  /** A neighbour that could share its genes. */
  shares(c: Creature): boolean {
    return SHARES.has(c.sp.id) && GENE_SWAPPERS.has(this.lineage.id) && c.sp.id !== this.partnerDeed();
  }
  /** Already has everything this one could give. */
  mixedWith(c: Creature): boolean {
    return this.mixed.has(c.id);
  }
  /** Close enough to pass DNA across. */
  touching(c: Creature): boolean {
    return this.dist(c, this.you) < c.size + this.traits.size * (1.35 + 2 * this.traits.reach);
  }
  /** Genes pass between cells that stay in touch. Sometimes a virus comes along. */
  private swap(id: number, dt: number): void {
    const c = id < 0 ? null : this.creatures.find((q) => q.id === id);
    if (!c || !this.shares(c) || this.mixed.has(id) || !this.touching(c)) {
      this.linked = Math.max(0, this.linked - dt);
      this.partner = null;
      return;
    }
    this.partner = c;
    c.numb = Math.max(c.numb, 0.3);
    this.linked += dt / 2.4;
    if (this.linked < 1) return;
    this.linked = 0;
    this.partner = null;
    this.mixed.add(id);
    this.borrowed = Math.min(3, this.borrowed + 1);
    this.you.energy = Math.max(1, this.you.energy - 6);
    this.events.push({ type: 'swap', species: c.sp.id });
    if (this.you.virus <= 0 && this.rng.chance(0.12 * (1 - this.traits.immunity))) {
      this.you.virus = 0.01;
      this.events.push({ type: 'infected' });
    }
  }
  /** How many mutants there will be to choose from, as a factor: borrowed genes add to what copying errors bring. */
  get variety(): number {
    return this.traits.mutation * (1 + 0.2 * this.borrowed);
  }

  // --- population of others -------------------------------------------------

  /** Landmarks where food gathers. */
  private get larders(): readonly Site[] {
    return (this.tables ??= this.layout.sites.filter((s) => s.place.larder));
  }
  private tables: Site[] | null = null;

  spawn(sp: Species, i: number, parent: Creature | null, away: number): Creature {
    const { rng, layout } = this;
    const half = this.tile / 2;
    let x = 0, z = 0, f = 0;
    // Small prey gathers where there is something to eat.
    const table = sp.energy > 0 && !sp.hunts && !sp.shoal && rng.chance(GATHER) ? rng.pick(this.larders) : undefined;
    for (let k = 0; k < 50; k++) {
      const by = table && k < 12;
      x = by ? wrap(table.x + rng.gauss() * table.r * 0.6, this.tile) : rng.range(-half, half);
      z = by ? wrap(table.z + rng.gauss() * table.r * 0.6, this.tile) : rng.range(-half, half);
      f = layout.field.height(x, z);
      if (Math.hypot(wrap(x - this.you.x, this.tile), wrap(z - this.you.z, this.tile)) < away + sp.size[1] * (sp.hunts ? 1.2 : 0.6)) continue;
      if (!this.suits(sp, f)) continue;
      if (!this.free(x, f + 1, z, this.stage.micro ? sp.size[1] : sp.size[1] * 0.2)) continue;
      break;
    }
    // Shoals hatch together.
    const shoal = sp.shoal ? Math.floor(i / 15) : i;
    if (sp.shoal) {
      const mate = this.creatures.find((c) => c.sp === sp && c.shoal === shoal && c.state !== 'dead');
      if (mate && this.dist(mate, this.you) > away) {
        x = mate.x + rng.gauss() * 4;
        z = mate.z + rng.gauss() * 4;
        f = layout.field.height(x, z);
      }
    }
    const size = rng.range(...sp.size);
    const lo = sp.band[0], hi = sp.band[1];
    const y = f + (sp.way === 'crawl' || sp.way === 'fixed' ? 0 : rng.range(lo, hi)) + (this.stage.micro ? size : 0);
    const a = rng.range(0, Math.PI * 2);
    const inherit = (v: number | undefined, sd: number) => cl((v ?? 1) * Math.exp(rng.gauss() * sd), 0.7, 1.6);
    return {
      id: this.nextId++, sp, x, y: this.stage.id === 'delta' && !sp.land ? Math.min(y, -0.4) : Math.min(y, this.stage.ceiling - 1), z,
      vx: 0, vy: 0, vz: 0, hx: Math.cos(a), hy: 0, hz: Math.sin(a), bend: 0, size, health: sp.health,
      gSpeed: inherit(parent?.gSpeed, parent ? 0.05 : 0.07), gWary: inherit(parent?.gWary, parent ? 0.06 : 0.1), hue: rng.next(),
      state: 'roam', target: -2, timer: rng.range(0, 4), full: rng.range(0, (sp.digest ?? 0) * 0.6), notice: 0, stamina: 1,
      gx: Math.cos(a), gy: 0, gz: Math.sin(a), phase: rng.range(0, 6.28), jaw: 0, age: 0, shoal, numb: 0, errand: null, soft: 0,
      mark: null, poise: 0, lunge: 0, got: 0, toll: 0, missed: 0,
    };
  }

  /** Bodies that lie about until you are out of sight. They no longer take part in anything. */
  readonly remains: Creature[] = [];
  /** `c` has died, and this is where it lies. */
  layOut(c: Creature, x: number, z: number): void {
    this.creatures.splice(this.creatures.indexOf(c), 1);
    const y = this.layout.field.height(x, z) + c.size * (this.stage.micro ? 0.85 : 0.1);
    Object.assign(c, { x, y, z, vx: 0, vy: 0, vz: 0, hy: 0, bend: 0, jaw: 0, state: 'dead', target: -2, numb: 1e9, errand: null });
    this.remains.push(c);
  }
  private tidy(): void {
    for (const c of this.remains.slice()) {
      if (this.dist(c, this.you) < 75 || this.happenings?.now.some((h) => h.body === c)) continue;
      this.remains.splice(this.remains.indexOf(c), 1);
      this.creatures.push(c);
      this.replace(c);
    }
  }

  /** The dead are replaced by offspring of survivors, so whatever kills shapes the next generation. */
  replace(c: Creature): void {
    const kin = this.creatures.filter((o) => o.sp === c.sp && o !== c && o.state !== 'dead');
    let parent: Creature | null = null;
    if (kin.length) {
      const a = this.rng.pick(kin), b = this.rng.pick(kin);
      // Being fast and nervous is not free: the thriftier one raises more young.
      const price = (o: Creature) => (o.gSpeed - 1) * 0.7 + (o.gWary - 1) * 0.35;
      parent = this.rng.chance(cl(0.5 + (price(b) - price(a)) * 1.5)) ? a : b;
    }
    Object.assign(c, this.spawn(c.sp, c.shoal * (c.sp.shoal ? 15 : 1), parent, 62));
    // One that filters does not have to look for its food.
    const draw = this.posture?.posture?.draw;
    if (draw && this.fold > 0.5 && c.sp.crowd && c.sp.energy > 0 && this.rng.chance(BROUGHT)) this.bring(c, draw * this.traits.size);
  }

  /** Average genes of a species right now, relative to the start of the stage. */
  genes(species: string): { speed: number; wary: number } | null {
    const l = this.creatures.filter((c) => c.sp.id === species);
    if (!l.length) return null;
    return { speed: l.reduce((s, c) => s + c.gSpeed, 0) / l.length, wary: l.reduce((s, c) => s + c.gWary, 0) / l.length };
  }
  /** Seeds the gene pool, for example from the previous generation. */
  setGenes(species: string, g: { speed: number; wary: number }): void {
    for (const c of this.creatures)
      if (c.sp.id === species) {
        c.gSpeed = cl(c.gSpeed * g.speed, 0.7, 1.6);
        c.gWary = cl(c.gWary * g.wary, 0.7, 1.6);
      }
  }

  scatter(p: Particle, away: number): Grain {
    const { rng, layout } = this;
    const ox = this.you?.x ?? 0, oz = this.you?.z ?? 0;
    let x = 0, z = 0;
    const spill = this.happenings?.table(away);
    if (spill && rng.chance(SPILL)) {
      const q = { x: 0, y: 0, z: 0, r: rng.range(...p.radius), seed: rng.next() };
      this.happenings!.strew(q, spill);
      return q;
    }
    // Close to a landmark where food gathers, more of it drifts in there.
    const table = this.larders.find((s) => { const d = Math.hypot(wrap(s.x - ox, this.tile), wrap(s.z - oz, this.tile)); return d < FAR && d > away * 0.6; });
    if (table && rng.chance(GATHER)) {
      x = table.x + rng.gauss() * table.r * 0.55;
      z = table.z + rng.gauss() * table.r * 0.55;
    } else for (let k = 0; k < 8; k++) {
      const a = rng.range(0, 6.28), d = Math.sqrt(rng.range((away / FAR) ** 2, 0.98)) * FAR;
      x = ox + Math.cos(a) * d;
      z = oz + Math.sin(a) * d;
      if (!p.plume) break;
      // Building blocks gather where vent fluid meets sea water.
      const rich = Math.max(...layout.plumes.map((v) => Math.exp(-(((Math.hypot(wrap(x - v.x, this.tile), wrap(z - v.z, this.tile)) / v.width - 2) / 1.6) ** 2))));
      if (rng.chance(0.22 + 0.78 * rich)) break;
    }
    x = wrap(x, this.tile);
    z = wrap(z, this.tile);
    const y = layout.field.height(x, z) + p.band[0] + (p.band[1] - p.band[0]) * rng.next() ** 1.5;
    return { x, y: Math.min(y, this.stage.ceiling - 1), z, r: rng.range(...p.radius), seed: rng.next() };
  }

  particleKind(i: number): Particle {
    for (const p of this.lineage.particles) {
      if (i < p.count) return p;
      i -= p.count;
    }
    return this.lineage.particles[0]!;
  }

  // --- the step --------------------------------------------------------------

  step(input: Input): void {
    this.fade(STEP);
    if (!this.you.alive) {
      this.time += STEP;
      this.others(STEP);
      return;
    }
    const dt = STEP, { family } = this;
    this.time += dt;
    this.age += (this.opts.age - this.age) * Math.min(1, dt / DRIFT);
    this.clock = clockAt(this.stage, this.time, this.age, this.start);
    if (this.happenings) {
      this.happenings.step(dt);
      this.tidy();
      this.clock.turn = this.happenings.turn;
    }
    const beat = Math.round(this.time / STEP);
    for (const p of family) if (p === this.you || (beat + p.id) % 12 === 0) sample(this.stage, this.layout, this.clock, p.x, p.y, p.z, p.here);
    this.rally(input, dt);
    this.postures(input, dt);
    if (input.use) this.perform(input.use, input.target, input);
    this.swap(input.link, dt);
    for (const p of family) this.move(p, p === this.you ? input : this.flock.steer(p, dt), dt);
    if (family.length > 1) this.flock.part(dt);
    this.feed(input, dt);
    for (const p of family.slice()) this.live(p, dt);
    this.others(dt);
    this.rivals?.step(dt);
    this.advance(dt);
    if (this.finds.length) this.gather(dt);
    this.scentTimer -= dt;
    if (this.scentTimer <= 0) {
      this.scentTimer = 0.25;
      this.smell();
      this.look();
      this.stray();
    }
  }

  /** What all of them do together: draw close, fly apart, go for the same prey. */
  private rally(input: Input, dt: number): void {
    const { flock } = this, free = this.fold < 0.35, close = input.close && free;
    this.zeal += ((input.eager ? 1 : 0) - this.zeal) * Math.min(1, dt * 5);
    // With another family at their throat they draw close without being told.
    flock.step(close || !!this.rivals?.clans.some((q) => q.mood === 'raid' && this.dist(q, this.you) < 15), dt);
    if (this.wasClose && !close && free && flock.scatter()) this.events.push({ type: 'scatter' });
    this.wasClose = close;
    const c = input.prey >= 0 ? this.creatures.find((q) => q.id === input.prey) : undefined;
    this.quarry = c && (this.edible(c) || c.sp.id === 'rival') && this.dist(c, this.you) < 46 + c.size ? c : null;
    this.fast += dt;
    this.frenzy = Math.max(0, this.frenzy - dt * (this.fast > 1.8 ? 0.4 : 0.05));
    this.lull = Math.max(0, this.lull - dt);
    this.memory = Math.max(0, this.memory - dt / 240);
  }
  /** Whoever has lost the others lives on somewhere else. */
  private stray(): void {
    const { family, you } = this;
    for (const p of family.slice(1)) if (this.dist(p, you) > LOST) {
      if (p.virus > 0) {
        this.lose(p, 'virus');
        continue;
      }
      family.splice(family.indexOf(p), 1);
      this.events.push({ type: 'strayed', left: family.length });
    }
    // Too many mouths for this place. One after the other, the hungriest set out for another one.
    const low = family.reduce((s, p) => s + p.energy, 0) / (family.length * this.body.storage);
    this.crowded = cl(this.crowded + (low < LEAN ? 0.25 : -0.5), 0, 4);
    if (this.crowded < 4 || family.length <= FEW) return;
    this.crowded = 2.75;
    const p = family.slice(1).reduce((a, b) => (b.energy < a.energy ? b : a));
    family.splice(family.indexOf(p), 1);
    this.events.push({ type: 'strayed', left: family.length, hungry: true });
  }
  private crowded = 0;

  private move(p: Player, input: Input, dt: number): void {
    const t = this.traits, micro = this.stage.micro, here = p.here;
    let { mx, my, mz } = input;
    let want = Math.hypot(mx, my, mz);
    if (want > 1) {
      mx /= want;
      my /= want;
      mz /= want;
      want = 1;
    }
    if (this.posture) want *= 1 - this.fold;
    const floor = this.layout.field.height(p.x, p.z) + this.clearance();
    const inAir = here.water === 0;
    p.onLand = this.stage.id === 'delta' && floor > -t.size * 0.12;
    const crawler = t.swim < 0.3 || p.onLand;
    if (crawler) my = 0;

    // Steering: the body can only turn so fast.
    let ahead = 1;
    if (want > 0.05) {
      const l = Math.hypot(mx, my, mz) || 1, before = Math.atan2(p.hz, p.hx);
      ahead = steer(p, mx / l, my / l, mz / l, t.turn * (p.onLand ? 0.6 : 1) * dt * (micro ? 2.2 : 1.5));
      let turn = Math.atan2(p.hz, p.hx) - before;
      if (turn > Math.PI) turn -= Math.PI * 2;
      if (turn < -Math.PI) turn += Math.PI * 2;
      p.bend += (turn / dt - p.bend) * Math.min(1, dt * 7);
    } else p.bend *= 1 - Math.min(1, dt * 5);

    const sprint = input.burst && want > 0.1 && p.stamina > 0.02 && p.energy > 0;
    // Muscles and membranes recover faster at rest.
    p.stamina = cl(p.stamina + (sprint ? -dt / 4.2 : (dt / 9) * (1.6 - 0.6 * cl(p.effort * 1.5))));
    const cruise = t.speed * (1 + EAGER * this.zeal);
    let top = cruise * (sprint ? t.burst : 1);
    if (p.energy <= 0) top *= 0.5;
    if (p.handling > 0 && micro) top *= 0.75;
    // Whoever is ill falls behind.
    if (p.virus > 0 && p !== this.you) top *= 0.3;
    if (p.onLand) top *= 0.1 + 0.62 * t.support;
    // Walkers can only make short hops off the bottom.
    const hop = !crawler && t.swim < 0.7 ? 1 - cl((p.y - floor) / (t.size * (1 + 5 * t.swim))) : 1;
    // Nobody swims at full speed to where it does not want to go: it brakes and turns.
    const target = top * want * (sprint ? 1 : 0.35 + 0.65 * cl(0.3 + ahead));
    const grip = micro ? 14 : p.onLand ? 9 : sprint ? 3.4 : 2.1;
    const kx = p.hx * target, ky = (crawler ? 0 : p.hy * target) * (p.hy > 0 ? hop : 1), kz = p.hz * target;
    const rush = p.rush;
    if (rush.t > 0) {
      rush.t -= dt;
      const k = Math.min(1, dt * 26);
      p.vx += (rush.x - p.vx) * k;
      p.vy += (rush.y - p.vy) * k;
      p.vz += (rush.z - p.vz) * k;
    } else {
      p.vx += (kx - p.vx) * Math.min(1, grip * dt);
      p.vy += (ky - p.vy) * Math.min(1, grip * dt);
      p.vz += (kz - p.vz) * Math.min(1, grip * dt);
    }
    if (!micro && (crawler || t.swim < 1) && !(input.my > 0.2 && hop > 0.2)) p.vy -= dt * (inAir ? 22 : 7);
    p.effort = Math.hypot(p.vx, p.vy, p.vz) / Math.max(0.1, cruise);
    p.gulp = Math.max(0, p.gulp - dt / 0.42);

    const stance = this.posture?.posture, sunk = stance?.ground ? this.fold : 0;
    // Rolled up, it sinks like the stone it looks like.
    if (!micro && stance?.closed) p.vy -= dt * 6 * this.fold;
    const drift = (micro ? 1 : 0.6) * (1 - sunk);
    p.x += (p.vx + here.flowX * drift) * dt;
    p.y += (p.vy + here.flowY * drift * (crawler ? 0 : 1) + (stance?.rise ?? 0) * this.fold) * dt;
    p.z += (p.vz + here.flowZ * drift) * dt;
    if (micro) {
      // Brownian motion: water molecules jostle anything this small.
      const b = 0.16 / Math.sqrt(t.size) * Math.sqrt(dt);
      p.x += this.rng.gauss() * b;
      p.y += this.rng.gauss() * b;
      p.z += this.rng.gauss() * b;
    }
    const near = this.collide(p, this.body.radius);
    const f2 = this.layout.field.height(p.x, p.z) + this.clearance();
    if (sunk) p.y += (f2 - p.y) * Math.min(1, dt * 4) * sunk;
    if (p.y < f2) {
      p.y = f2;
      p.vy = Math.max(0, p.vy);
    }
    if (crawler && p.y > f2) p.y = Math.max(f2, p.y - dt * (inAir ? 30 : t.speed * 1.4));
    const roof = this.stage.id === 'delta' ? Math.max(f2, -t.size * 0.1) : this.stage.ceiling - (micro ? 0.2 : t.size * 0.1);
    if (p.y > roof) {
      p.y = roof;
      p.vy = Math.min(0, p.vy);
    }
    p.x = wrap(p.x, this.tile);
    p.z = wrap(p.z, this.tile);
    const still = 1 - cl(p.effort * 1.4);
    p.cover = cl(Math.max(near * 0.8, smooth(3.5, 0.3, (p.y - f2) / t.size) * 0.35) + still * 0.2 * (near > 0 ? 1 : 0.4));
    p.pitch += (Math.asin(cl(p.hy, -1, 1)) - p.pitch) * Math.min(1, dt * 5);
    // Tail beat follows a Strouhal number of about 0.3 (amplitude about a fifth of body length).
    const v = Math.hypot(p.vx, p.vy, p.vz);
    p.phase += dt * Math.PI * 2 * (micro ? 0.5 + 0.35 * v : 0.35 + (1.5 * v) / t.size);

    if (p !== this.you) return;
    const w = here.water;
    if (w !== this.lastWater && this.stage.id === 'delta') this.events.push({ type: 'splash', out: w === 0 });
    this.lastWater = w;
  }

  /** Energy and matter coming in. */
  private feed(input: Input, dt: number): void {
    const { family, you, traits: t, lineage: L, here: c, open, tile } = this, { micro } = this.stage, keen = (micro ? 7 : t.size * 3.4) ** 2;
    if (L.graze) this.regrow();
    for (const p of family) {
      const w = p.here;
      // Monod uptake. `affinity` lowers the half-saturation constant.
      if (L.fuel) p.energy += 5.4 * t.uptake * t.yield * (w.fuel / (0.26 / t.affinity + w.fuel)) * open * dt;
      if (L.light || t.light > 0) p.energy += t.light * t.yield * (w.light / (0.22 + w.light)) * open * dt;
      if (L.graze && open > 0.5) this.grazeMat(p, dt);
      p.energy = Math.min(p.energy, this.body.storage);
      p.handling = Math.max(0, p.handling - dt);
      if (p.handling === 0 && p.prey > 0) p.prey = Math.max(0, p.prey - dt * 1.5);
      p.bite = Math.max(0, p.bite - dt);
      p.jaw += ((p.bite > 0.32 ? 1 : 0) - p.jaw) * Math.min(1, dt * 18);
      p.food = null;
      p.scent = keen;
    }

    // Particles drift with the water and are taken up on contact.
    const reach = this.body.radius * (micro ? 1 + t.reach : 1.8 + t.reach * 2.4);
    const slow = this.time * 0.35;
    // A feeding current brings the water to the mouth; threads pull it in much faster.
    const reel = this.reeling, strain = (this.posture?.posture?.draw ?? 0) * t.size;
    reel.t = Math.max(0, reel.t - dt);
    const range = Math.max(reel.t > 0 ? reel.r : 0, strain * this.fold), pull = reel.t > 0 ? 9 : 4.5 * this.fold;
    // The current is strong close by and still felt further out, so new food keeps arriving.
    const group = family.length > 1 ? this.flock.radius + 9 : 0;
    const outer = reel.t > 0 ? range : range * 1.6, near = Math.max(6, outer + 1, group);
    for (let i = 0; i < this.particles.length; i++) {
      const q = this.particles[i]!;
      const s = q.seed * 40;
      q.x += (Math.sin(slow + s) * 0.35 + c.flowX * 0.5) * dt;
      q.y += Math.cos(slow * 1.3 + s * 1.7) * 0.22 * dt;
      q.z += Math.sin(slow * 0.8 + s * 2.3) * 0.35 * dt;
      const dx = wrap(q.x - you.x, tile), dz = wrap(q.z - you.z, tile);
      if (dx > near || dx < -near || dz > near || dz < -near) {
        // Out of sight behind you: let it drift in again from ahead.
        if (dx * dx + dz * dz > FAR * FAR) this.particles[i] = this.scatter(this.particleKind(i), 34);
        continue;
      }
      const dy = q.y - you.y, d2 = dx * dx + dy * dy + dz * dz;
      if (range > 0 && d2 < outer * outer) {
        const k = (Math.max(FAINT, Math.min(1, 1.5 - Math.sqrt(d2) / range)) * pull * dt) / (Math.sqrt(d2) || 1);
        q.x -= dx * k;
        q.y -= dy * k;
        q.z -= dz * k;
      }
      if (open < 0.5) continue;
      // Whoever touches it takes it up. Otherwise the closest one of the others sets out for it.
      let who: Player | null = null, close = (reach + q.r) ** 2, next: Player | null = null, off = 1e9, by = you, least = 1e9;
      for (const p of family) {
        const x = wrap(q.x - p.x, tile), y = q.y - p.y, z = wrap(q.z - p.z, tile), e = x * x + y * y + z * z;
        if (e < close) {
          who = p;
          close = e;
        }
        if (e < least) {
          by = p;
          least = e;
        }
        if (p !== you && e < off) {
          next = p;
          off = e;
        }
      }
      if (!who) {
        if (next && off < next.scent) {
          next.scent = off;
          next.food = q;
        }
        // The last bit of the way comes to them.
        const d = Math.sqrt(least), grab = (reach + q.r) * GRAB;
        if (d < grab) {
          const v = (Math.min(d, (t.speed * (0.7 + 2.2 * (1 - d / grab))) * dt)) / d;
          q.x += wrap(by.x - q.x, tile) * v;
          q.y += (by.y - q.y) * v;
          q.z += wrap(by.z - q.z, tile) * v;
        }
        continue;
      }
      who.gulp = 1;
      const k = this.particleKind(i);
      // A weaker affinity means some scarce minerals slip away.
      const keep = k.id === 'mineral' ? cl(0.55 + 0.45 * t.affinity, 0.4, 1.35) : 1;
      this.gain(who, k.energy, k.matter * keep);
      this.relish(1);
      this.events.push({ type: 'eat', what: k.id, x: q.x, y: q.y, z: q.z, big: false, mine: who === you });
      this.particles[i] = this.scatter(k, 26);
    }

    if (strain) this.sift(strain, dt);
    if (this.tug) this.drag(dt);
    if (open <= 0.5) return;
    const around = this.creatures.filter((q) => this.edible(q) && this.dist(q, you) < group + 9 + q.size), partner = this.partnerDeed();
    if (family.length > 1) for (const q of around) {
      if (!this.fits(q) && q.sp.id !== partner) continue;
      let next = family[1]!, off = this.dist(q, next);
      for (const p of family) if (p !== you) {
        const e = this.dist(q, p);
        if (e < off) [next, off] = [p, e];
      }
      if (off * off < next.scent) [next.scent, next.food] = [off * off, q];
    }
    for (const p of family.slice()) this.catch_(p, p === you && input.act, around);
  }

  /** What the current carries past a body that sits and filters. */
  private bring<T extends { x: number; y: number; z: number }>(o: T, range: number): T {
    const a = this.rng.range(0, 6.28), d = range * this.rng.range(1.05, 1.9), p = this.you;
    o.x = wrap(p.x + Math.cos(a) * d, this.tile);
    o.z = wrap(p.z + Math.sin(a) * d, this.tile);
    o.y = Math.max(this.layout.field.height(o.x, o.z) + 0.3, p.y + this.rng.range(-0.3, 0.5) * range);
    return o;
  }
  /** Small prey is swept along by the feeding current, however hard it swims. */
  private sift(range: number, dt: number): void {
    const p = this.you;
    for (const c of this.creatures) {
      if (!c.sp.crowd || !this.edible(c) || !this.fits(c)) continue;
      const dx = wrap(c.x - p.x, this.tile), dy = c.y - p.y, dz = wrap(c.z - p.z, this.tile), d = Math.hypot(dx, dy, dz) || 1;
      if (d > range * 1.9) continue;
      const k = (5.5 * this.fold * Math.min(1, 1.6 - d / (range * 1.4)) * dt) / d;
      if (k <= 0) continue;
      c.x -= dx * k;
      c.y -= dy * k;
      c.z -= dz * k;
    }
  }
  /** Hauls caught prey to the mouth. */
  private drag(dt: number): void {
    const { c } = this.tug!, [mx, my, mz] = this.mouth(), k = Math.min(1, dt * 14);
    c.x = wrap(c.x + wrap(mx - c.x, this.tile) * k, this.tile);
    c.y += (my - c.y) * k;
    c.z = wrap(c.z + wrap(mz - c.z, this.tile) * k, this.tile);
    c.numb = Math.max(c.numb, 0.2);
    if ((this.tug!.t -= dt) <= 0 || !this.edible(c)) this.tug = null;
  }

  private gain(p: Player, energy: number, matter: number): void {
    const { family, traits: t, body } = this;
    // Broth instead of bare water: at a feast everything it takes to grow is there, ready-made.
    if (this.happenings?.feast) {
      p.rich = Math.min(1, p.rich + matter * RICH);
      energy += matter * 0.8;
    }
    const top = body.matter * 1.1, give = (o: Player, k: 'energy' | 'pool', most: number, v: number) => {
      const got = Math.min(v, Math.max(0, most - o[k]));
      o[k] += got;
      return v - got;
    };
    // What one of them has no room for leaks out, and whoever needs it most takes it up.
    const e = give(p, 'energy', body.storage, energy * t.yield * (0.6 + 0.4 * t.digest)), m = give(p, 'pool', top, matter * t.digest);
    if (e > 0) give(family.reduce((a, b) => (b.energy < a.energy ? b : a)), 'energy', body.storage, e);
    if (m > 0) give(family.reduce((a, b) => (b.pool < a.pool ? b : a)), 'pool', top, m);
  }
  /** One meal after the other gets everyone going. */
  private relish(k: number): void {
    this.fast = 0;
    this.frenzy = Math.min(1, this.frenzy + (0.16 * k) / Math.sqrt(this.family.length));
  }

  /** Daylight and time bring the mat back. */
  private regrow(): void {
    if ((this.matVersion++ & 31) !== 0) return;
    const grow = 32 * STEP * 0.006 * (0.4 + this.here.light);
    for (let i = 0; i < this.mat.length; i++) this.mat[i] = Math.min(1, this.mat[i]! + grow * (0.15 + this.mat[i]!));
  }
  private grazeMat(p: Player, dt: number): void {
    const t = this.traits;
    if (p.y > this.layout.field.height(p.x, p.z) + this.clearance() * 2.5) return;
    const i = this.matCell(p.x, p.z);
    const have = this.mat[i]!;
    const bite = Math.min(have, 0.2 * (0.5 + 0.5 * cl(p.effort * 2)) * (1 + 0.5 * t.reach) * dt);
    if (have < 0.06) return;
    this.mat[i] = have - bite;
    this.gain(p, bite * 44, bite * 38);
  }
  matCell(x: number, z: number): number {
    const n = this.matRes;
    const i = Math.floor((((x / this.tile) % 1) + 1) % 1 * n), j = Math.floor((((z / this.tile) % 1) + 1) % 1 * n);
    return j * n + i;
  }

  /** Mouth of one of you, slightly ahead of the body centre. */
  private mouth(p: Player = this.you): [number, number, number] {
    const k = this.stage.micro ? 0.35 : 0.42;
    return [p.x + p.hx * this.traits.size * k, p.y + p.hy * this.traits.size * k, p.z + p.hz * this.traits.size * k];
  }
  radius(c: Creature): number {
    return this.stage.micro ? c.size : c.size * 0.17;
  }
  edible(c: Creature): boolean {
    return c.sp.energy > 0 && c.state !== 'held' && c.state !== 'dead';
  }
  armour(c: Creature): number {
    return c.soft > 0 ? 0 : (c.sp.armour ?? 0);
  }
  /** A hunter that this body is prey for. */
  menaces(c: Creature): boolean {
    const { sp } = c, { size } = this.traits;
    return !!sp.hunts?.includes('you') && (size <= c.size * sp.gape * 1.25 || sp.bite > 0) && !(this.stage.micro && size > c.size * sp.gape * 1.6);
  }
  /** Small enough to go down whole. */
  fits(c: Creature): boolean {
    return c.size <= this.traits.size * this.traits.gape * (this.stage.micro ? 1.25 : 1.05);
  }

  private catch_(p: Player, act: boolean, around: readonly Creature[]): void {
    const t = this.traits, micro = this.stage.micro, q = this.quarry;
    const [mx, my, mz] = this.mouth(p);
    const reach = micro ? t.size * (0.75 + t.reach) : t.size * (0.13 + 0.2 * t.reach), lunge = t.size * 0.22;
    const to = (c: Creature) => Math.hypot(wrap(c.x - mx, this.tile), c.y - my, wrap(c.z - mz, this.tile)) - this.radius(c) - reach;
    let best: Creature | null = null, gap = 1e9;
    for (const c of around) {
      if (!this.edible(c)) continue;
      const d = to(c);
      if (d < gap) {
        gap = d;
        best = c;
      }
    }
    // When all of them are after the same thing, everyone bites as soon as it can.
    const joins = p !== this.you && !!q && t.bite > 0 && !this.fits(q) && this.edible(q) && to(q) < lunge;
    if (joins) [best, gap] = [q, to(q)];
    const strike = (act || joins || (p !== this.you && !micro && gap < lunge && !!best && this.fits(best) && p.handling <= 0)) && p.bite <= 0;
    if (strike) {
      p.bite = 0.62;
      if (!micro) {
        const kick = t.speed * (p.onLand ? 0.25 : 0.75);
        p.vx += p.hx * kick;
        p.vy += p.onLand ? 0 : p.hy * kick;
        p.vz += p.hz * kick;
      }
    }
    if (!best) {
      if (strike) this.events.push({ type: 'bite', hit: false });
      return;
    }
    const partner = this.partnerDeed();
    if (partner && best.sp.id === partner) {
      if (gap < 0 && !this.held) {
        this.held = best;
        this.holder = p;
        best.state = 'held';
      }
      return;
    }
    if (gap < (strike ? lunge : 0) && this.fits(best) && p.handling <= 0) {
      this.swallow(p, best);
      return;
    }
    if (!strike) return;
    if (gap < lunge && t.bite > 0) {
      const dmg = t.bite * (1 - this.armour(best)) * (0.85 + 0.3 * this.rng.next());
      best.health -= dmg;
      best.stamina = Math.max(best.stamina, 0.5);
      this.events.push({ type: 'bite', hit: true, what: best.sp.id });
      this.trace('blood', best, Math.min(best.size, t.size) * (micro ? 0.5 : 0.16), 1.5);
      if (best.sp.sting) this.hurt(best.sp.sting * 0.5, 'stung', best.sp.id, p);
      if (best.health <= 0) this.swallow(p, best);
      else if (this.menaces(best) && best.health > best.sp.health * 0.35) this.provoke(best, p);
      else this.scare(best, p.x, p.z, 2.5);
    } else if (p === this.you) this.events.push({ type: 'bite', hit: false });
  }
  /** Bites do not drive a hunter away. As soon as it is ready again, it goes for whoever bit it. */
  private provoke(c: Creature, p: Player): void {
    if (c.poise > 0 || c.lunge > 0 || c.state === 'rest' || c.numb > 0) return;
    if (!c.mark) Object.assign(c, { toll: 0, missed: 0 });
    Object.assign(c, { state: 'hunt', target: -1, mark: p, notice: 1.2, full: 0 });
  }

  private swallow(p: Player, c: Creature): void {
    const rel = c.size / ((c.sp.size[0] + c.sp.size[1]) / 2), worth = rel ** 2, ratio = c.size / this.traits.size, { micro } = this.stage;
    // What is too much for one is shared by all who are there.
    const table = ratio > 0.6 ? this.family.filter((o) => this.dist(o, c) < 9 + c.size * (micro ? 1.6 : 0.8)) : [p], n = table.length || 1;
    for (const o of table.length ? table : [p]) this.gain(o, (c.sp.energy * worth) / n, (c.sp.matter * worth) / n);
    this.relish(ratio > 0.6 ? 3 : 1.4);
    // Holling's handling time: the larger the catch, the longer the meal.
    p.handling = micro ? 0.5 + (1.1 * (Math.min(1.4, ratio) / Math.max(0.1, this.traits.gape))) / this.traits.digest : 0.4;
    p.prey = cl(ratio, 0.12, 0.6);
    p.preyKind = c.sp.id;
    p.jaw = 1;
    if (ratio > 0.3 && !micro) this.trace('blood', c, c.size * 0.18, 1.6);
    p.gulp = 1;
    this.events.push({ type: 'eat', what: c.sp.id, x: c.x, y: c.y, z: c.z, big: true, mine: p === this.you }, { type: 'kill', what: c.sp.id, ratio });
    if (ratio > 1.5) this.events.push({ type: 'felled', what: c.sp.id, x: c.x, y: c.y, z: c.z });
    for (const d of this.deeds) if (d.t.deed.kind === 'hunt' && ratio >= d.t.deed.ratio) d.progress += 1 / d.t.deed.count;
    if (this.quarry === c) this.quarry = null;
    this.replace(c);
  }

  hurt(amount: number, cause: Cause, by?: string, p: Player = this.you): void {
    if (!p.alive || amount <= 0) return;
    const a = amount * this.harm;
    p.health -= a;
    if (p === this.you) {
      // Slow damage is reported about once a second, bites at once.
      const key = cause + (by ?? ''), sum = (this.hurtTally.get(key) ?? 0) + a;
      if (sum > 5 || a > 3) this.events.push({ type: 'hurt', cause, amount: sum, ...(by ? { by } : {}) });
      this.hurtTally.set(key, sum > 5 || a > 3 ? 0 : sum);
    }
    if (p.health <= 0) this.lose(p, cause, by);
  }
  /** How badly the water, or the air, at a point does this body harm: 0 not at all. */
  harms(x: number, y: number, z: number): number {
    const t = this.traits, c = this.at(x, y, z);
    let bad = Math.max(0, c.temperature - t.heat + 3) / 12;
    if (this.lineage.oxygen === 'poison') bad += Math.max(0, c.oxygen - t.oxygen * 0.94) * 3;
    if (this.stage.micro) bad += Math.max(0, c.uv * 15 - 1.2) * (1 - t.shade) * 0.25;
    return bad;
  }

  /** Upkeep, growth, poison, breath, disease. */
  private live(p: Player, dt: number): void {
    if (!p.alive) return;
    const { traits: t, lineage: L, body: b, open, you, family } = this, c = p.here, led = p === you;
    p.age += dt;
    p.grace = Math.max(0, p.grace - dt);
    p.rich = Math.max(0, p.rich - dt / 16);
    const hurt = (amount: number, cause: Cause) => this.hurt(amount, cause, undefined, p);
    // Those outside shelter those inside.
    const seal = (1 - this.bearing('seal')) * (1 - 0.55 * this.flock.shelter);
    const night = L.light ? (c.light < 0.1 ? 0.75 : 1) : 1;
    // Swimming power rises with the cube of speed; for microbes it is a rounding error.
    const power = this.stage.micro ? 0.15 * p.effort : 0.3 * p.effort + 0.2 * p.effort ** 3;
    const carry = p.onLand ? 1 + 1.4 * (1 - t.support) : 1;
    // Running low, a body shuts down whatever it can do without.
    const spare = 1 - 0.5 * smooth(0.34, 0.06, p.energy / b.storage);
    p.energy -= (0.6 * b.upkeep * night * spare * (1 - this.bearing('thrift')) + power * b.scale ** 1.2 * carry) * dt;

    if (p.energy <= 0) {
      p.energy = 0;
      hurt(3.2 * dt, 'starved');
    } else if (p.health < b.maxHealth && p.virus <= 0) {
      const heal = Math.min(b.maxHealth - p.health, t.repair * dt * (p.energy > b.storage * 0.25 ? 1 : 0.35));
      p.health += heal;
      p.energy -= heal * 0.12;
    }

    // Growth needs energy and matter, and is limited by the slower of the two.
    if (p.pool > 0 && p.energy > b.storage * 0.12 && !this.glue) {
      // A few of them have the water to themselves, and need less until they divide.
      const few = Math.max(0, 1 - (family.length - 1) / 7), need = b.matter * (1 - 0.45 * few), boost = HASTE * (1 + 1.1 * few) * (1 + p.rich) * (1 + 0.9 * this.frenzy);
      // Sisters are not in step with each other, so births come one by one.
      const step = Math.min(t.growth * (0.82 + 0.36 * p.hue) * boost * cl(0.35 + (2.2 * p.pool) / need) * open * dt, p.pool / need, 1 - p.biomass);
      p.biomass += step;
      p.pool -= step * need;
      p.energy -= step * BUILD * b.scale;
    }

    if (c.temperature > t.heat) hurt((c.temperature - t.heat) * 1.1 * seal * dt, 'heat');
    if (L.oxygen === 'poison' && c.oxygen > t.oxygen) hurt((c.oxygen - t.oxygen) * 26 * seal * dt, 'oxygen');
    if (c.uv > 0.02 && this.stage.micro) hurt(Math.max(0, c.uv * 15 - 1.4) * (1 - t.shade) * seal * dt, 'uv');
    if (led) this.breathe(p, seal, dt);
    // The others breathe where the one that leads does. Some of them hold out longer.
    else Object.assign(p, { oxygen: you.oxygen, moisture: you.moisture });
    const weak = led ? 1 : 0.6 + 0.8 * p.hue;
    if (p.oxygen <= 0) hurt(7 * weak * dt, 'suffocated');
    if (p.moisture <= 0) hurt(6 * weak * dt, 'dried');
    if (p.virus > 0) this.ail(p, family.length < 2, dt);
    if (p.alive && p.biomass >= 1) this.divide(p);
  }
  /** Oxygen from the water or the air, and drying out. */
  private breathe(p: Player, seal: number, dt: number): void {
    const { traits: t, lineage: L, body: b } = this, c = p.here;
    if (L.oxygen === 'need') {
      const use = 0.042 * (0.44 + 0.36 * Math.min(1.2, p.effort) + 1.1 * Math.max(0, p.effort - 1.05)) * b.scale ** 0.35;
      const matO2 = L.graze ? 0.42 * c.light * this.mat[this.matCell(p.x, p.z)]! * smooth(6, 0, p.y - this.layout.field.height(p.x, p.z)) : 0;
      const water = c.water ? 0.098 * t.gills * (c.oxygen + matO2) : 0;
      const air = c.water ? 0 : 0.066 * t.lungs * (0.45 + 0.55 * t.support);
      p.oxygen = cl(p.oxygen + ((water + air) * (1 - this.bearing('stifle')) - use) * dt);
      // Gulping at the surface fills the lungs.
      this.gulpTimer -= dt;
      const surface = this.stage.id === 'reef' ? this.stage.ceiling : this.stage.id === 'delta' ? 0 : 1e9;
      if (c.water && t.lungs > 0.15 && p.y > surface - t.size * 0.32 && this.gulpTimer <= 0) {
        this.gulpTimer = 2.6;
        p.oxygen = cl(p.oxygen + 0.55 * t.lungs);
        this.events.push({ type: 'gulp' });
        for (const d of this.deeds) if (d.t.deed.kind === 'gulp') d.progress += 1 / d.t.deed.count;
      }
    }
    if (c.water === 0 && (this.clock.turn?.rain ?? 0) > 0.3) p.moisture = cl(p.moisture + dt * 0.05);
    else if (c.water === 0) p.moisture = cl(p.moisture - 0.03 * (1 - t.skin) * (0.55 + 0.75 * c.light) * seal * dt);
    else p.moisture = cl(p.moisture + dt * 0.22);
  }
  /** A virus copies itself inside. Either the cell gets rid of it in time, or it bursts. */
  private ail(p: Player, alone: boolean, dt: number): void {
    const { immunity } = this.traits;
    p.virus += dt;
    if (this.rng.chance((alone ? 0.05 + 0.62 * immunity : 0.012 + 0.34 * immunity) * dt)) {
      p.virus = 0;
      this.memory = Math.min(1, this.memory + 0.34);
      this.events.push({ type: 'cured' });
    } else if (alone) this.hurt(6.5 * dt, 'virus', undefined, p);
    else if (p.virus > LATENT && this.harm > 0) this.lose(p, 'virus');
  }

  /** The species this genome can take in as a partner, while that is still to be done. */
  partnerDeed(): string | null {
    for (const d of this.deeds) if (d.t.deed.kind === 'engulf' && d.progress < 1) return d.t.deed.species;
    return null;
  }

  /** Progress of whatever this genome makes possible. */
  private advance(dt: number): void {
    const you = this.you, t = this.traits;
    if (this.held) {
      const c = this.held, p = this.holder ?? you;
      const k = Math.min(1, dt * 3);
      c.x = wrap(c.x + wrap(p.x + p.hx * t.size * 0.3 - c.x, this.tile) * k, this.tile);
      c.y += (p.y + p.hy * t.size * 0.3 - c.y) * k;
      c.z = wrap(c.z + wrap(p.z + p.hz * t.size * 0.3 - c.z, this.tile) * k, this.tile);
      p.preyKind = c.sp.id;
      p.prey = Math.min(0.45, p.prey + dt);
    }
    const p = you;
    for (const d of this.deeds) {
      if (d.progress >= 1) continue;
      const k = d.t.deed;
      const floor = this.layout.field.height(p.x, p.z);
      switch (k.kind) {
        case 'rise':
          if (p.y >= k.height) d.progress += dt / k.seconds;
          else d.progress = Math.max(0, d.progress - dt / k.seconds / 2);
          break;
        case 'engulf':
          if (this.held) d.progress += dt / k.seconds;
          break;
        case 'strand':
          if (p.y > this.stage.ceiling - 1.7) d.progress += dt / k.seconds;
          break;
        case 'float':
          if (p.y > floor + t.size * 3) d.progress += dt / k.seconds;
          break;
        case 'settle':
          if (p.y < floor + t.size * 2.4 + 0.5) d.progress += dt / k.seconds;
          else d.progress = Math.max(0, d.progress - dt / k.seconds / 3);
          break;
        case 'walk': {
          const v = Math.hypot(p.vx, p.vz);
          const land = this.stage.id === 'delta';
          if (land ? this.here.water === 0 : p.y < floor + t.size * 0.7) d.progress += (v * dt) / t.size / k.distance;
          else if (land) d.progress = Math.max(0, d.progress - dt * 0.05);
          break;
        }
        case 'evade': {
          const chased = this.hunters.some((c) => c.mark && this.dist(c, p) < 34 + c.size);
          if (chased) d.progress += dt / k.seconds;
          break;
        }
        case 'cells': {
          // Enough of them side by side for a few seconds, and they no longer let go of each other.
          const n = this.family.length, on = n >= k.count && this.flock.tight > 0.8;
          this.glue = cl(this.glue + (on ? dt / GLUE : -dt / 2));
          d.progress = Math.min(1, Math.min(1, n / k.count) * 0.7 + this.glue * 0.3);
          break;
        }
        default:
          break;
      }
    }
    for (const d of this.deeds) if (d.progress > 1) d.progress = 1;
  }
  /** Transitions whose deed is done, by whatever part of the world. This is the only place to ask: nobody is sent word of it. */
  get done(): Transition[] {
    return this.deeds.filter((d) => d.progress >= 1 - 1e-6).map((d) => d.t);
  }

  // --- behaviour of everyone else --------------------------------------------

  private scare(c: Creature, fx: number, fz: number, secs: number): void {
    const dx = wrap(c.x - fx, this.tile), dz = wrap(c.z - fz, this.tile);
    const l = Math.hypot(dx, dz) || 1;
    const side = this.rng.range(-0.7, 0.7);
    if (c.mark) this.leave(c, 0);
    c.state = 'flee';
    c.timer = secs;
    c.gx = dx / l - (dz / l) * side;
    c.gz = dz / l + (dx / l) * side;
    c.gy = c.sp.way === 'swim' || c.sp.way === 'tumble' ? this.rng.range(-0.25, 0.4) : 0;
  }

  /** How far away one of you can be noticed, as a factor. Many are easier to see than one, unless they draw close. */
  visibility(p: Player = this.you): number {
    const n = this.family.length - 1, crowd = (1 + 0.3 * Math.min(1, n / 14)) * (1 - 0.35 * this.flock.shelter);
    const moving = 0.42 + 0.58 * cl(p.effort) + 0.25 * cl(p.effort - 1);
    return crowd * moving * (1 - this.traits.stealth) * (1 - 0.6 * p.cover) * (0.75 + 0.25 * Math.min(1.6, this.body.scale)) * (1 - this.bearing('hide')) * (1 - 0.45 * Math.min(1, this.company / 6));
  }

  private decide(c: Creature, dt: number): void {
    if (c.poise > 0 || c.lunge > 0) return;
    const sp = c.sp, rng = this.rng, { p, d: toYou } = this.nearest(c);
    if (toYou < 26 + c.size && !this.met.has(sp.id)) {
      this.met.add(sp.id);
      this.events.push({ type: 'met', species: sp.id });
    }

    if (sp.wary) {
      // Fear comes first.
      let danger: { x: number; z: number } | null = null, near = 1e9;
      const bold = sp.wary * c.gWary;
      if (p.alive && this.edible(c) && (this.traits.bite > 0 || c.size <= this.traits.size * this.traits.gape * 1.25)) {
        const d = toYou - this.body.radius - this.radius(c);
        const r = bold * (0.55 + 0.6 * cl(p.effort, 0, 1.4)) * (1 - this.traits.stealth * 0.8) * (1 - 0.9 * this.bearing('hide'));
        if (d < r) {
          danger = p;
          near = d;
        }
      }
      for (const o of this.creatures) {
        if (o.state !== 'hunt' || !o.sp.hunts?.includes(sp.id)) continue;
        const d = this.dist(o, c) - o.size * (this.stage.micro ? 1 : 0.4);
        if (d < bold * 1.5 && d < near) {
          danger = o;
          near = d;
        }
      }
      if (danger) {
        this.scare(c, danger.x, danger.z, rng.range(0.9, 1.7));
        return;
      }
    }

    if (sp.hunts && sp.way !== 'fixed' && c.full <= 0) {
      const sight = sp.sense * (0.55 + 0.45 * this.here.light);
      let best = -2, score = 0;
      if (p.alive && sp.hunts.includes('you') && (c.mark || (this.lull <= 0 && p.grace <= 0)) && !this.beached(c, p)) {
        const r = sight * this.visibility(p) * (c.state === 'hunt' ? 1.7 : 1);
        const reach = Math.max(0, toYou - c.size * (this.stage.micro ? 1 : 0.42));
        const ahead = (wrap(p.x - c.x, this.tile) * c.hx + (p.y - c.y) * c.hy + wrap(p.z - c.z, this.tile) * c.hz) / (toYou || 1);
        const cone = 0.45 + 0.55 * smooth(-0.5, 0.35, ahead);
        if (this.menaces(c) && reach < r * cone) c.notice = Math.min(1.2, c.notice + (0.5 + 2 * (1 - reach / (r * cone))) * dt);
        else c.notice = Math.max(0, c.notice - (0.4 + 1.8 * this.bearing('hide')) * dt);
        if (c.notice >= 1 || (c.state === 'hunt' && c.target === -1 && c.notice > 0.35)) {
          best = -1;
          score = 1.4 / (4 + reach);
        }
      } else c.notice = Math.max(0, c.notice - 0.8 * dt);
      for (const o of this.creatures) {
        if (o === c || o.state === 'dead' || o.state === 'held' || !sp.hunts.includes(o.sp.id)) continue;
        if (o.size > c.size * sp.gape * 1.5) continue;
        const d = this.dist(c, o);
        if (d > sight * 0.62) continue;
        const s = 1 / (6 + d);
        if (s > score) {
          score = s;
          best = o.id;
        }
      }
      if (best !== -2 && c.stamina > (c.state === 'hunt' ? 0.05 : 0.55)) {
        if (best === -1) {
          if (!c.mark) {
            this.events.push({ type: 'noticed', by: sp.id });
            Object.assign(c, { toll: 0, missed: 0 });
          }
          // It goes for whoever is closest, but does not change its mind for every inch.
          if (!c.mark?.alive || toYou < this.dist(c, c.mark) * 0.7) c.mark = p;
        } else if (c.mark) this.leave(c, 0);
        c.state = 'hunt';
        c.target = best;
        return;
      }
    }

    if (c.mark && c.full <= 0) this.leave(c, 0);
    if (c.state === 'hunt' || (c.state === 'flee' && c.timer <= 0) || (c.state === 'rest' && c.timer <= 0)) {
      c.state = 'roam';
      c.target = -2;
      c.timer = 0;
    }
    if (c.state !== 'roam') return;
    if (c.timer <= 0) {
      c.timer = rng.range(1.5, 6);
      const turn = rng.range(-1.3, 1.3);
      const cs = Math.cos(turn), sn = Math.sin(turn);
      const l = Math.hypot(c.hx, c.hz) || 1;
      c.gx = (c.hx * cs - c.hz * sn) / l;
      c.gz = (c.hx * sn + c.hz * cs) / l;
      c.gy = rng.range(-0.28, 0.28);
      if (rng.chance(0.18) && !sp.shoal) {
        c.state = 'rest';
        c.timer = rng.range(0.8, 3);
      }
      if (sp.likes) {
        // Sample a few directions and take the best, as a tumbling cell does over time.
        let top = -1e9;
        for (let k = 0; k < 4; k++) {
          const a = rng.range(0, 6.28), up = rng.range(-0.7, 0.7);
          const q = this.at(c.x + Math.cos(a) * 7, c.y + up * 7, c.z + Math.sin(a) * 7);
          const v = sp.likes === 'oxygen' ? -Math.abs(q.oxygen - 0.6) : sp.likes === 'light' ? q.light - q.uv : -q.light - q.oxygen * 0.5;
          if (v > top) {
            top = v;
            c.gx = Math.cos(a);
            c.gz = Math.sin(a);
            c.gy = up;
          }
        }
      }
    }
    if (sp.shoal) this.school(c);
    if (!c.errand) return;
    const dx = wrap(c.errand.x - c.x, this.tile), dz = wrap(c.errand.z - c.z, this.tile), d = Math.hypot(dx, dz);
    if (d <= c.errand.r) return;
    const k = 1.4 * Math.min(1, d / c.errand.r - 0.6);
    c.gx = c.gx * 0.4 + (dx / d) * k;
    c.gz = c.gz * 0.4 + (dz / d) * k;
  }

  private school(c: Creature): void {
    let cx = 0, cy = 0, cz = 0, ax = 0, ay = 0, az = 0, sx = 0, sy = 0, sz = 0, n = 0;
    for (const o of this.creatures) {
      if (o === c || o.sp !== c.sp || o.shoal !== c.shoal) continue;
      const dx = wrap(o.x - c.x, this.tile), dy = o.y - c.y, dz = wrap(o.z - c.z, this.tile);
      const d = Math.hypot(dx, dy, dz) + 1e-3;
      if (d > 34) continue;
      n++;
      cx += dx; cy += dy; cz += dz;
      ax += o.hx; ay += o.hy; az += o.hz;
      const near = c.size * 1.5;
      if (d < near) {
        const k = (near - d) / near / d;
        sx -= dx * k; sy -= dy * k; sz -= dz * k;
      }
    }
    if (!n) return;
    c.gx = c.gx * 0.5 + (ax / n) * 0.9 + (cx / n) * 0.075 + sx * 2.4;
    c.gy = c.gy * 0.4 + (ay / n) * 0.4 + (cy / n) * 0.06 + sy * 2.2;
    c.gz = c.gz * 0.5 + (az / n) * 0.9 + (cz / n) * 0.075 + sz * 2.4;
  }

  private others(dt: number): void {
    this.think += dt;
    const brains = this.think >= DT_THINK;
    if (brains) this.think = 0;
    const p = this.you, micro = this.stage.micro, field = this.layout.field;
    if (brains) this.hunters.length = 0;
    for (const c of this.creatures) {
      if (c.state === 'held') continue;
      const sp = c.sp;
      c.age += dt;
      c.timer -= dt;
      c.full = Math.max(0, c.full - dt);
      c.soft = Math.max(0, c.soft - dt);
      c.jaw = Math.max(0, c.jaw - dt * 1.6);
      if (c.numb > 0) {
        // Paralysed: it glides to a halt and sinks.
        c.numb -= dt;
        if (c.mark) this.leave(c, 0);
        const k = 1 - Math.min(1, dt * (micro ? 9 : 2.5));
        c.vx *= k;
        c.vy = c.vy * k - (micro ? 0 : dt * 1.5);
        c.vz *= k;
        c.x = wrap(c.x + c.vx * dt, this.tile);
        c.y = Math.max(field.height(c.x, c.z) + (sp.way === 'fixed' ? 0 : this.radius(c)), c.y + c.vy * dt);
        c.z = wrap(c.z + c.vz * dt, this.tile);
        c.notice = 0;
        continue;
      }
      if (sp.id === 'phage') {
        this.virusDrift(c, dt);
        continue;
      }
      if (sp.id === 'rival') continue;
      if (brains) {
        if (sp.crowd && !c.errand && this.dist(c, p) > 66) this.recall(c);
        this.decide(c, DT_THINK);
        if (sp.hunts && this.menaces(c) && this.dist(c, p) < 48 + c.size) this.hunters.push(c);
      }

      let top = sp.speed * c.gSpeed, gx = c.gx, gy = c.gy, gz = c.gz;
      const leaps = c.poise > 0 || c.lunge > 0;
      if (leaps) this.pounce(c, dt);
      else if (c.state === 'rest') top *= 0.12;
      // On somebody's trail it takes its time.
      else if (c.errand && sp.hunts && c.state === 'roam') top *= 0.62;
      if (c.state === 'flee') {
        top *= sp.burst * (0.6 + 0.4 * c.stamina);
        c.stamina = Math.max(0, c.stamina - dt / 5);
      } else if (leaps) {
        c.stamina = Math.max(0, c.stamina - dt / 14);
      } else if (c.state === 'hunt') {
        const o = c.target === -1 ? c.mark : this.creatures.find((q) => q.id === c.target);
        if (!o) c.state = 'roam';
        else {
          const mouth = micro ? 0 : c.size * 0.4;
          let dx = wrap(o.x - c.x, this.tile), dy = o.y - c.y, dz = wrap(o.z - c.z, this.tile);
          const d = Math.hypot(dx, dy, dz) || 1;
          // Aim a little ahead of the prey.
          const lead = Math.min(0.6, d / 30);
          dx += o.vx * lead;
          dy += o.vy * lead;
          dz += o.vz * lead;
          gx = dx / d;
          gy = dy / d;
          gz = dz / d;
          top *= 1 + (sp.burst - 1) * smooth(0, 0.25, c.stamina) * smooth(sp.sense, sp.sense * 0.5, d);
          c.stamina = Math.max(0, c.stamina - dt / 8);
          if (d < c.size * 0.9 + mouth) c.jaw = Math.min(1, c.jaw + dt * 4.5);
          if (c.target === -1) this.crouch(c, d - mouth);
          else this.strike(c, o as Creature);
          if (c.stamina <= 0) {
            if (c.mark) this.leave(c, 7);
            c.state = 'rest';
            c.timer = 2;
            c.full = Math.max(c.full, 7);
            c.notice = 0;
          }
        }
      } else c.stamina = Math.min(1, c.stamina + dt / 7);
      if (c.state === 'dead') continue;

      if (sp.way === 'fixed') {
        this.tentacles(c, dt);
        continue;
      }
      // Steer.
      const flat = sp.way === 'crawl';
      if (!leaps) {
        const gl = Math.hypot(gx, gy, gz) || 1;
        const ty = flat ? 0 : gy / gl;
        const rate = sp.turn * dt * (c.state === 'flee' ? 1.5 : 1);
        const before = Math.atan2(c.hz, c.hx);
        const dot = cl(c.hx * (gx / gl) + c.hy * ty + c.hz * (gz / gl), -1, 1);
        const k = cl(rate / (Math.acos(dot) + 1e-3));
        c.hx += (gx / gl - c.hx) * k;
        c.hy += (ty - c.hy) * k;
        c.hz += (gz / gl - c.hz) * k;
        const hl = Math.hypot(c.hx, c.hy, c.hz) || 1;
        c.hx /= hl;
        c.hy /= hl;
        c.hz /= hl;
        let turn = Math.atan2(c.hz, c.hx) - before;
        if (turn > Math.PI) turn -= Math.PI * 2;
        if (turn < -Math.PI) turn += Math.PI * 2;
        c.bend += (turn / dt - c.bend) * Math.min(1, dt * 5);

        const grip = Math.min(1, dt * (micro ? 9 : 2.4));
        c.vx += (c.hx * top - c.vx) * grip;
        c.vy += (c.hy * top - c.vy) * grip;
        c.vz += (c.hz * top - c.vz) * grip;
      }
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      c.z += c.vz * dt;
      if (micro && c.size < 1.4) {
        const b = 0.2 * Math.sqrt(dt / c.size);
        c.x += this.rng.gauss() * b;
        c.y += this.rng.gauss() * b;
        c.z += this.rng.gauss() * b;
      }
      this.collide(c, this.radius(c));
      const f = field.height(c.x, c.z);
      if (flat) c.y = f + (micro ? c.size * 0.72 : 0);
      else {
        const lo = f + (micro ? c.size : 0) + Math.max(sp.band[0], micro ? 0 : c.size * 0.16);
        const hi = Math.min(f + sp.band[1], this.stage.ceiling - (micro ? c.size : 1), this.stage.id === 'delta' ? -c.size * 0.12 : 1e9);
        if (c.y < lo) {
          c.y += (lo - c.y) * Math.min(1, dt * 5);
          c.gy = Math.abs(c.gy) + 0.05;
        }
        if (c.y > hi && c.state !== 'hunt') {
          c.y += (hi - c.y) * Math.min(1, dt * 1.5);
          c.gy = -Math.abs(c.gy) - 0.05;
        } else if (c.y > hi + 6) c.y = hi + 6;
        if (this.stage.id === 'delta') c.y = Math.min(c.y, -c.size * 0.1);
      }
      if (this.stage.id === 'delta') this.shore(c, f, dt);
      c.x = wrap(c.x, this.tile);
      c.z = wrap(c.z, this.tile);
      const v = Math.hypot(c.vx, c.vy, c.vz);
      c.phase += dt * Math.PI * 2 * (micro ? 0.6 + 0.3 * v : 0.3 + (1.5 * v) / c.size);
    }
  }

  /** Swimmers turn back before they strand; land animals turn back before they drown. */
  private shore(c: Creature, f: number, dt: number): void {
    const wrong = c.sp.land ? f < 0.25 : f > -0.55 - c.size * 0.16;
    if (!wrong) return;
    const e = 3, F = this.layout.field;
    const dx = F.height(c.x + e, c.z) - F.height(c.x - e, c.z), dz = F.height(c.x, c.z + e) - F.height(c.x, c.z - e);
    const l = Math.hypot(dx, dz) || 1, s = c.sp.land ? 1 : -1;
    c.gx = (s * dx) / l;
    c.gz = (s * dz) / l;
    c.x += c.gx * dt * 7;
    c.z += c.gz * dt * 7;
    if (c.state === 'hunt') {
      if (c.mark) this.leave(c, 3);
      c.state = 'roam';
      c.notice = 0;
      c.full = Math.max(c.full, 3);
    }
    c.timer = 2;
  }

  /** A hunter close enough to other prey takes it. */
  private strike(c: Creature, prey: Creature): void {
    const micro = this.stage.micro, k = micro ? 0 : 0.42;
    const d = Math.hypot(wrap(prey.x - c.x - c.hx * c.size * k, this.tile), prey.y - c.y - c.hy * c.size * k, wrap(prey.z - c.z - c.hz * c.size * k, this.tile));
    if (d > (micro ? c.size + prey.size * 0.5 : c.size * 0.1 + this.radius(prey))) return;
    c.full = (c.sp.digest ?? 8) * this.rng.range(0.8, 1.3);
    c.state = 'rest';
    c.timer = 1.5;
    c.jaw = 1;
    this.replace(prey);
  }

  /** From how far off it leaps, how fast that is, and how wide it sweeps. */
  leap(c: Creature): { far: number; speed: number; wide: number } {
    const micro = this.stage.micro, crawls = c.sp.way === 'crawl', s = this.traits.size;
    const far = micro ? 3.4 + c.size * 0.5 : (4 + c.size * 0.16 + s * 0.8) * (crawls ? 0.62 : 1), wide = micro ? c.size * 0.92 + s * 0.4 : c.size * 0.1 + this.body.radius * 1.25;
    return { far, wide, speed: (far * 1.3 + wide * 0.4) / LUNGE };
  }
  /** Close enough: it stops, takes aim and opens its mouth. This is the moment to be somewhere else. */
  private crouch(c: Creature, off: number): void {
    const o = c.mark!;
    if (off > this.leap(c).far || o.grace > 0) return;
    const dx = wrap(o.x - c.x, this.tile), dy = c.sp.way === 'crawl' ? 0 : o.y - c.y, dz = wrap(o.z - c.z, this.tile), n = Math.hypot(dx, dy, dz) || 1;
    if ((dx * c.hx + dy * c.hy + dz * c.hz) / n < 0.55) return;
    c.poise = POISE;
    c.got = 0;
    this.events.push({ type: 'poise', id: c.id, by: c.sp.id });
  }
  private pounce(c: Creature, dt: number): void {
    const { tile } = this;
    if (c.poise > 0) {
      c.poise -= dt;
      c.jaw = Math.max(c.jaw, smooth(POISE, LOCK, c.poise));
      const o = c.mark, k = 1 - Math.min(1, dt * 4.5);
      c.vx *= k;
      c.vy *= k;
      c.vz *= k;
      if (o && c.poise > LOCK) {
        const flat = c.sp.way === 'crawl', dx = wrap(o.x + o.vx * 0.2 - c.x, tile), dy = flat ? 0 : o.y + o.vy * 0.2 - c.y, dz = wrap(o.z + o.vz * 0.2 - c.z, tile), n = Math.hypot(dx, dy, dz) || 1, turn = Math.min(1, dt * 7);
        const x = c.hx + (dx / n - c.hx) * turn, y = c.hy + (dy / n - c.hy) * turn, z = c.hz + (dz / n - c.hz) * turn, m = Math.hypot(x, y, z) || 1;
        Object.assign(c, { hx: x / m, hy: y / m, hz: z / m });
      }
      if (c.poise > 0) return;
      c.poise = 0;
      c.lunge = LUNGE;
      return;
    }
    // Straight on. Whoever is in the way goes down.
    const { speed } = this.leap(c), k = Math.min(1, dt * 24), { id } = c;
    c.lunge -= dt;
    c.jaw = 1;
    c.vx += (c.hx * speed - c.vx) * k;
    c.vy += (c.hy * speed - c.vy) * k;
    c.vz += (c.hz * speed - c.vz) * k;
    this.sweep(c);
    // What it bit was poisonous: this is another one now.
    if (c.lunge > 0 || c.id !== id) return;
    c.lunge = 0;
    if (c.state === 'flee') return;
    c.state = 'rest';
    c.timer = 2.7;
    if (c.got) return this.leave(c, (c.sp.digest ?? 8) * this.rng.range(0.7, 1.2));
    c.missed++;
    c.full = 2.4;
    c.notice = 0.8;
    this.events.push({ type: 'missed', by: c.sp.id });
    if (c.missed >= TRIES) this.leave(c, (c.sp.digest ?? 8) * 0.6);
  }
  /** It has had enough, for whatever reason, and the others keep their distance for a while too. */
  private leave(c: Creature, secs: number): void {
    if (!c.toll && this.you.alive) this.events.push({ type: 'lost', by: c.sp.id });
    Object.assign(c, { mark: null, poise: 0, lunge: 0, toll: 0, missed: 0, notice: 0, full: Math.max(c.full, secs) });
    if (c.state === 'hunt') c.state = 'roam';
    if (c.target === -1) c.target = -2;
    this.lull = Math.max(this.lull, 5 + 13 * Math.exp(-this.family.length / 9));
  }
  /** Takes in whoever is in front of its mouth, until that is full. */
  private sweep(c: Creature): void {
    const micro = this.stage.micro, { sp } = c, k = micro ? 0 : 0.42, { wide } = this.leap(c);
    const m = { x: c.x + c.hx * c.size * k, y: c.y + c.hy * c.size * k, z: c.z + c.hz * c.size * k };
    for (const p of this.family.slice()) {
      // Under the sand there is nothing to bite.
      if (p.grace > 0 || this.dist(p, m) > wide || (this.posture?.posture?.ground && this.bearing('hide') > 0.7) || this.beached(c, p)) continue;
      const deed = this.deeds.find((q) => q.t.deed.kind === 'swallowed' && q.t.deed.species === sp.id);
      if (deed) {
        deed.progress = 1;
        c.got++;
        c.full = 30;
        for (const q of this.family) q.grace = 30;
        return;
      }
      if (c.got >= (sp.takes ?? 1)) return;
      c.got++;
      c.toll++;
      this.bitten(c, p);
      if (c.state === 'flee' || !c.got) return;
    }
  }
  private bitten(c: Creature, p: Player): void {
    const { traits: t, rng } = this, { sp } = c, micro = this.stage.micro, alone = this.family.length < 2, shut = this.bearing('guard') > 0.7;
    // Shells and slime make some of them slip out again.
    const slips = !shut && !alone && (rng.chance(this.guard * 0.75) || rng.chance(1 - this.harm)), whole = t.size <= c.size * sp.gape * 1.25;
    if (!micro && !shut) this.trace('blood', p, t.size * 0.2, 1.8);
    if (alone || shut || slips || !whole) {
      this.hurt(sp.bite * (1 - this.guard) * rng.range(0.85, 1.15) * (slips ? 0.6 : 1), micro ? 'digested' : 'eaten', sp.id, p);
      // Thrown clear: a second of luck is all it gets.
      const away = (micro ? 9 : 7 + t.speed) * (shut ? 0.3 : 1);
      p.vx += c.hz * away * (rng.chance(0.5) ? 1 : -1) + c.hx * away * 0.4;
      p.vz += -c.hx * away * 0.4 + c.hz * away * 0.4;
      p.grace = shut ? 2.5 : 1.3;
      p.stamina = Math.max(p.stamina, 0.55);
      if (shut || slips) this.events.push({ type: 'spared', by: sp.id });
    } else this.lose(p, micro ? 'digested' : 'eaten', sp.id);
    if (t.sting <= 0) return;
    // Poison and spines: whoever bites pays for it.
    c.health -= t.sting;
    if (c.health <= 0) this.replace(c);
    else if (rng.chance(cl(t.sting / 26, 0.2, 0.9))) {
      c.full = 5 + t.sting * 0.35;
      this.scare(c, p.x, p.z, 1.5 + t.sting * 0.08);
    }
  }

  /** Stinging polyps sweep the mat around their base. */
  private tentacles(c: Creature, dt: number): void {
    c.phase += dt;
    if (!c.sp.sting || !this.you.alive) return;
    let some = false;
    for (const p of this.family.slice()) {
      if (Math.hypot(wrap(p.x - c.x, this.tile), wrap(p.z - c.z, this.tile)) > c.size * 0.36 + this.body.radius || p.y > c.y + c.size * 1.25) continue;
      some = true;
      if (p.grace > 0) continue;
      this.hurt(c.sp.sting * (1 - this.guard), 'stung', c.sp.id, p);
      p.grace = 1.1;
      p.vx *= 0.35;
      p.vz *= 0.35;
    }
    c.notice += ((some ? 1 : 0) - c.notice) * Math.min(1, dt * 3);
    c.jaw = c.notice;
  }

  /** You are where this swimmer cannot bring its mouth: on the mud, or in water too shallow for a body of its size. */
  beached(c: Creature, p: Player = this.you): boolean {
    return this.stage.id === 'delta' && !c.sp.land && (p.here.water === 0 || this.layout.field.height(p.x, p.z) > SHALLOW);
  }
  /** Whether this ground is deep enough, or dry enough, for a kind of animal. */
  suits(sp: Species, floor: number): boolean {
    if (this.stage.id !== 'delta') return true;
    return sp.land ? floor >= 0.3 : floor < -1.2 - (sp.way === 'swim' ? sp.size[0] * 0.35 : 0);
  }

  /** Brings one of a crowd back to the edge of sight, beside its shoal if that is already there. */
  private recall(c: Creature): void {
    const { rng, you, tile } = this, { field } = this.layout;
    const mate = c.sp.shoal ? this.creatures.find((o) => o !== c && o.sp === c.sp && o.shoal === c.shoal && o.state !== 'dead' && Math.abs(this.dist(o, you) - 54) < 12) : undefined;
    for (let k = 0; k < 12; k++) {
      const a = rng.range(0, 6.28), r = rng.range(46, 62);
      const x = wrap(mate ? mate.x + rng.gauss() * 3 : you.x + Math.cos(a) * r, tile), z = wrap(mate ? mate.z + rng.gauss() * 3 : you.z + Math.sin(a) * r, tile);
      const f = field.height(x, z);
      if (!this.suits(c.sp, f)) continue;
      Object.assign(c, { x, z, y: c.sp.way === 'crawl' && !this.stage.micro ? f : Math.min(this.stage.ceiling - 1, f + c.size + rng.range(c.sp.band[0], c.sp.band[1])) });
      if (this.stage.id === 'delta' && !c.sp.land) c.y = Math.min(c.y, -c.size * 0.15);
      return;
    }
  }

  private virusDrift(c: Creature, dt: number): void {
    // No motor, no senses: a virus arrives by accident.
    const { p, d } = this.nearest(c), b = 1.5 * Math.sqrt(dt), n = this.family.length;
    c.x += this.rng.gauss() * b;
    c.y += this.rng.gauss() * b * 0.7;
    c.z += this.rng.gauss() * b;
    const f = this.layout.field.height(c.x, c.z);
    if (c.y < f + 0.4) c.y = f + 0.4;
    if (c.y > f + c.sp.band[1]) c.y -= dt;
    if (d < 12) this.met.add('phage');
    if (d < this.traits.size + 0.25 && p.alive && p.grace <= 0) {
      // A stray one rarely fits. Those that came out of one of you fit all of you, the more so side by side.
      const lands = 0.75 * (1 - 0.55 * this.traits.armour) * (1 - this.bearing('seal')) * (c.full > 0 ? 1 : n ** -0.35) * (1 + 0.6 * this.flock.shelter);
      if (p.virus <= 0 && this.rng.chance(lands)) {
        // Known viruses are cut up on arrival.
        if (this.rng.chance(Math.min(0.96, this.traits.immunity * 0.75 + 0.6 * this.memory))) this.events.push({ type: 'cured' });
        else {
          p.virus = 0.01;
          this.events.push({ type: 'infected' });
        }
      }
      this.replace(c);
      return;
    }
    if (d > 66) {
      this.recall(c);
      c.y = Math.max(this.layout.field.height(c.x, c.z) + 1, p.y + this.rng.range(-12, 12));
    }
    c.x = wrap(c.x, this.tile);
    c.z = wrap(c.z, this.tile);
    c.phase += dt;
  }

  // --- senses ------------------------------------------------------------------

  /** What the player can currently perceive beyond sight, for the interface. */
  /** Something to eat that neither hunts nor stings, and that this body can get at. */
  private meal(c: Creature): boolean {
    const { traits: t } = this, { sp } = c;
    if (!this.edible(c) || sp.hunts?.includes('you') || sp.id === 'phage' || sp.sting || (c.size > t.size * t.gape * 1.1 && t.bite <= 0)) return false;
    // Without legs, what walks on the bank is out of reach.
    return !(sp.land && t.support < 0.3 && this.layout.field.height(c.x, c.z) > 0.2);
  }
  /** Where the faintest traces in the water lead: the nearest thing to eat beyond the senses. */
  trail(): { x: number; y: number; z: number } | null {
    let near = TRAIL, best: { x: number; y: number; z: number } | null = null;
    for (const q of this.particles) {
      const d = this.dist(q, this.you);
      if (d < near) [near, best] = [d, q];
    }
    for (const c of this.creatures) {
      const d = this.dist(c, this.you);
      if (d < near && this.meal(c)) [near, best] = [d, c];
    }
    return best;
  }
  private smell(): void {
    const p = this.you, t = this.traits, out: Scent[] = [];
    const range = t.sense * this.senses;
    const kin = this.abilities.find((a) => a.shoal)?.shoal;
    this.company = kin ? this.creatures.filter((c) => c.sp.id === kin && c.state !== 'dead' && this.dist(c, p) < 11).length : 0;
    if (this.lineage.fuel) {
      // Best direction of the fuel gradient within range.
      let best = this.here.fuel, bx = 0, by = 0, bz = 0;
      for (let i = 0; i < 26; i++) {
        const a = (i % 8) * 0.785, up = i < 8 ? 0 : i < 16 ? 0.6 : i < 24 ? -0.6 : i === 24 ? 1 : -1;
        const cx = Math.cos(a) * (Math.abs(up) === 1 ? 0 : 1), cz = Math.sin(a) * (Math.abs(up) === 1 ? 0 : 1);
        for (const r of [0.35, 0.7, 1]) {
          const q = this.at(p.x + cx * range * r, Math.max(this.layout.field.height(p.x + cx * range * r, p.z + cz * range * r) + 1, p.y + up * range * r), p.z + cz * range * r);
          if (q.temperature > t.heat - 2 || (this.lineage.oxygen === 'poison' && q.oxygen > t.oxygen)) continue;
          const v = q.fuel / (1 + r * 0.25);
          if (v > best + 0.01) {
            best = v;
            bx = cx * range * r;
            by = up * range * r;
            bz = cz * range * r;
          }
        }
      }
      if (bx || by || bz) out.push({ kind: 'fuel', x: p.x + bx, y: p.y + by, z: p.z + bz, strength: cl(best) });
    }
    const food: Scent[] = [];
    for (const q of this.particles) {
      const d = this.dist(q, p);
      if (d < range) food.push({ kind: 'food', x: q.x, y: q.y, z: q.z, strength: 1 - d / range });
    }
    const deed = this.partnerDeed() ?? this.deeds.map((d) => (d.t.deed.kind === 'swallowed' ? d.t.deed.species : null)).find(Boolean) ?? null;
    const reach = Math.max(range, t.vision);
    const quarry = this.deeds.find((d) => d.t.deed.kind === 'hunt' && d.progress < 1)?.t.deed;
    for (const c of this.creatures) {
      const d = this.dist(c, p) - this.radius(c);
      const hunter = !!c.sp.hunts?.includes('you');
      if (deed === c.sp.id || (quarry?.kind === 'hunt' && this.edible(c) && c.size >= quarry.ratio * t.size && (!hunter || quarry.ratio > 1))) {
        if (d < reach * 2.4) out.push({ kind: 'deed', x: c.x, y: c.y, z: c.z, strength: cl(1.2 - d / (reach * 2.4)), of: c });
        // A hunter that can be brought down is no less dangerous.
        if (deed === c.sp.id || !hunter) continue;
      }
      if (d > reach) continue;
      if (hunter || c.sp.id === 'phage' || c.sp.sting) {
        const close = 1 - d / reach;
        if (c.sp.id === 'phage' && d > reach * 0.5) continue;
        out.push({ kind: 'danger', x: c.x, y: c.y, z: c.z, strength: cl(close * (c.state === 'hunt' && c.target === -1 ? 1.6 : 0.8)), of: c });
      } else if (this.meal(c)) food.push({ kind: 'food', x: c.x, y: c.y, z: c.z, strength: 1 - d / reach, of: c });
    }
    for (const q of this.rivals?.clans ?? []) {
      const c = this.rivals!.closest(p, q)!, d = this.dist(c, p);
      if (d < reach * 1.5 && this.rivals!.odds(q) > 1.05) out.push({ kind: 'danger', x: c.x, y: c.y, z: c.z, strength: cl((q.mood === 'raid' ? 1.5 : 0.8) * (1 - d / (reach * 1.5))), of: c });
    }
    food.sort((a, b) => b.strength - a.strength);
    out.push(...food.slice(0, this.senses > 1.4 ? 9 : 5));
    this.scents = out;
  }
}
