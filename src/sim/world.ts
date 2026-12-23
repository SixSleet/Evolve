/** One generation in one place. Pure TypeScript, fixed step, deterministic for a seed. */
import { Rng } from '../core/rng';
import { blank, clockAt, sample, type Clock, type Conditions } from './conditions';
import { layoutOf, wrap, type Layout, type Rock } from './layout';
import { LINEAGES, type Lineage, type Particle, type Transition } from './lineages';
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
}
export const idle = (): Input => ({ mx: 0, my: 0, mz: 0, burst: false, act: false });

export type Cause = 'heat' | 'starved' | 'virus' | 'oxygen' | 'uv' | 'eaten' | 'stung' | 'suffocated' | 'dried' | 'digested';

export type GameEvent =
  | { type: 'eat'; what: string; x: number; y: number; z: number; big: boolean }
  | { type: 'hurt'; cause: Cause; amount: number; by?: string }
  | { type: 'death'; cause: Cause; by?: string }
  | { type: 'ready' }
  | { type: 'bite'; hit: boolean; what?: string }
  | { type: 'kill'; what: string; ratio: number }
  | { type: 'noticed'; by: string }
  | { type: 'infected' }
  | { type: 'cured' }
  | { type: 'gulp' }
  | { type: 'splash'; out: boolean }
  | { type: 'cells'; count: number }
  | { type: 'deed'; id: string }
  | { type: 'met'; species: string };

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
}

export interface Player {
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  hx: number; hy: number; hz: number;
  bend: number;
  pitch: number;
  /** 0..storage. */
  energy: number;
  /** Building blocks waiting to be used. */
  pool: number;
  /** 0..1: ready to reproduce at 1. */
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
  cells: number;
  onLand: boolean;
  /** Fraction of cruising speed. */
  effort: number;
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
const smooth = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };

export interface WorldOptions {
  lineage: LineageId;
  genome: string[];
  legacy?: Fx[];
  seed: number;
  /** How far through the stage, 0..1. */
  age: number;
  /** Damage taken, 1 = realistic. */
  harm?: number;
  /** Start of day, 0..1. */
  start?: number;
}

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
  readonly here: Conditions = blank();
  readonly you: Player;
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
  private together = false;
  private nextId = 1;
  private readonly tmp = blank();
  private readonly grid = new Map<number, Rock[]>();
  private think = 0;
  private scentTimer = 0;
  private hurtTally = new Map<string, number>();
  private readonly start: number;
  readonly harm: number;
  private readyTold = false;
  private gulpTimer = 0;
  private lastWater = 1;

  constructor(readonly opts: WorldOptions) {
    this.lineage = LINEAGES[opts.lineage];
    this.stage = STAGES[this.lineage.stage];
    this.layout = layoutOf(this.stage.id);
    this.tile = this.layout.field.size;
    this.rng = new Rng(opts.seed);
    this.start = opts.start ?? 0.3;
    this.harm = opts.harm ?? 1;
    this.traits = this.phenotype(opts.genome);
    this.body = this.measure(this.traits);
    this.clock = clockAt(this.stage, 0, opts.age, this.start);
    this.deeds = this.lineage.transitions.filter((t) => t.needs.every((n) => opts.genome.includes(n))).map((t) => ({ t, progress: 0 }));
    for (const r of this.layout.rocks) this.index(r);

    this.mat = new Float32Array(this.matRes * this.matRes);
    if (this.lineage.graze) for (let i = 0; i < this.mat.length; i++) this.mat[i] = 0.35 + 0.65 * this.rng.next();

    this.you = this.birth();
    for (const sp of SPECIES[this.stage.id]) {
      if (sp.only && !sp.only.includes(this.lineage.id)) continue;
      if (sp.after !== undefined && opts.age < sp.after) continue;
      for (let i = 0; i < sp.count; i++) this.creatures.push(this.spawn(sp, i, null, 24));
    }
    for (const p of this.lineage.particles) for (let i = 0; i < p.count; i++) this.particles.push(this.scatter(p, 0));
    sample(this.stage, this.layout, this.clock, this.you.x, this.you.y, this.you.z, this.here);
    this.smell();
  }

  phenotype(genome: readonly string[]): Traits {
    const nodes = TREES[this.lineage.id].nodes;
    return applyFx(this.lineage.base, [...(this.opts.legacy ?? []), ...genome.map((g) => nodes.find((n) => n.id === g)?.fx)]);
  }

  measure(t: Traits): Body {
    const scale = t.size / this.lineage.base.size;
    return {
      scale,
      maxHealth: 100 * scale ** 0.8,
      storage: t.storage * scale ** 1.2,
      upkeep: t.upkeep * scale ** (3 * this.lineage.scaling * 0.62),
      matter: 100 * scale ** 1.1,
      radius: this.stage.micro ? t.size : t.size * 0.17,
    };
  }

  private birth(): Player {
    const { stage, layout, rng, traits } = this;
    let x = 0, z = 0;
    if (layout.plumes.length) {
      const p = layout.plumes[0]!;
      const a = rng.range(0, 6.28);
      x = p.x + Math.cos(a) * p.width * 1.7;
      z = p.z + Math.sin(a) * p.width * 1.7;
    } else {
      for (let k = 0; k < 60; k++) {
        x = rng.range(-30, 30);
        z = rng.range(-30, 30);
        const f = layout.field.height(x, z);
        if (stage.id === 'delta' ? f < -3.5 && f > -9 : this.free(x, f + traits.size, z, traits.size)) break;
      }
    }
    const f = layout.field.height(x, z);
    const lift = traits.swim > 0.5 ? (stage.micro ? 6 : traits.size * 1.1) : 0;
    const y = this.lineage.light ? Math.max(f + 6, stage.ceiling * 0.45) : f + this.clearance() + lift;
    const a = rng.range(0, 6.28);
    return {
      x, y: stage.id === 'delta' ? Math.min(y, -traits.size * 0.3) : y, z, vx: 0, vy: 0, vz: 0, hx: Math.cos(a), hy: 0, hz: Math.sin(a), bend: 0, pitch: 0,
      energy: this.body.storage * 0.7, pool: 0, biomass: 0.12, health: this.body.maxHealth, oxygen: 1, moisture: 1, stamina: 1, virus: 0,
      handling: 0, prey: 0, preyKind: '', phase: 0, jaw: 0, bite: 0, grace: 5, cover: 0, cells: 1, onLand: false, effort: 0, alive: true,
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
  private free(x: number, y: number, z: number, pad: number): boolean {
    for (const r of this.layout.rocks) if (Math.hypot(wrap(x - r.x, this.tile), y - r.y, wrap(z - r.z, this.tile)) < r.r + pad) return false;
    return true;
  }
  /** Pushes a point out of rocks. Returns how close it is to one: 1 touching, 0 further than its own size. */
  private collide(o: { x: number; y: number; z: number; vx: number; vy: number; vz: number }, rad: number): number {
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

  // --- population of others -------------------------------------------------

  private spawn(sp: Species, i: number, parent: Creature | null, away: number): Creature {
    const { rng, layout } = this;
    const half = this.tile / 2;
    let x = 0, z = 0, f = 0;
    for (let k = 0; k < 50; k++) {
      x = rng.range(-half, half);
      z = rng.range(-half, half);
      f = layout.field.height(x, z);
      if (Math.hypot(wrap(x - this.you.x, this.tile), wrap(z - this.you.z, this.tile)) < away + sp.size[1] * (sp.hunts ? 1.2 : 0.6)) continue;
      if (this.stage.id === 'delta') {
        const wet = f < -1.2 - (sp.way === 'swim' ? sp.size[0] * 0.35 : 0);
        if (sp.land ? f < 0.3 : !wet) continue;
      }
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
      gx: Math.cos(a), gy: 0, gz: Math.sin(a), phase: rng.range(0, 6.28), jaw: 0, age: 0, shoal,
    };
  }

  /** The dead are replaced by offspring of survivors, so whatever kills shapes the next generation. */
  private replace(c: Creature): void {
    const kin = this.creatures.filter((o) => o.sp === c.sp && o !== c && o.state !== 'dead');
    let parent: Creature | null = null;
    if (kin.length) {
      const a = this.rng.pick(kin), b = this.rng.pick(kin);
      // Being fast and nervous is not free: the thriftier one raises more young.
      const price = (o: Creature) => (o.gSpeed - 1) * 0.7 + (o.gWary - 1) * 0.35;
      parent = this.rng.chance(cl(0.5 + (price(b) - price(a)) * 1.5)) ? a : b;
    }
    Object.assign(c, this.spawn(c.sp, c.shoal * (c.sp.shoal ? 15 : 1), parent, 62));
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

  private scatter(p: Particle, away: number): Grain {
    const { rng, layout } = this;
    const ox = this.you?.x ?? 0, oz = this.you?.z ?? 0;
    let x = 0, z = 0;
    for (let k = 0; k < 8; k++) {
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
    if (!this.you.alive) {
      this.time += STEP;
      this.others(STEP);
      return;
    }
    const dt = STEP;
    this.time += dt;
    this.clock = clockAt(this.stage, this.time, this.opts.age, this.start);
    sample(this.stage, this.layout, this.clock, this.you.x, this.you.y, this.you.z, this.here);
    this.move(input, dt);
    this.feed(input, dt);
    this.live(dt);
    this.others(dt);
    this.advance(dt);
    this.scentTimer -= dt;
    if (this.scentTimer <= 0) {
      this.scentTimer = 0.25;
      this.smell();
    }
  }

  private move(input: Input, dt: number): void {
    const p = this.you, t = this.traits, micro = this.stage.micro;
    let { mx, my, mz } = input;
    let want = Math.hypot(mx, my, mz);
    if (want > 1) {
      mx /= want;
      my /= want;
      mz /= want;
      want = 1;
    }
    const floor = this.layout.field.height(p.x, p.z) + this.clearance();
    const inAir = this.here.water === 0;
    p.onLand = this.stage.id === 'delta' && floor > -t.size * 0.12;
    const crawler = t.swim < 0.3 || p.onLand;
    if (crawler) my = 0;

    // Steering: the body can only turn so fast.
    if (want > 0.05) {
      const l = Math.hypot(mx, my, mz) || 1;
      const tx = mx / l, ty = my / l, tz = mz / l;
      const rate = t.turn * (p.onLand ? 0.6 : 1) * dt * (micro ? 2.2 : 1.5);
      const before = Math.atan2(p.hz, p.hx);
      const k = cl(rate / (Math.acos(cl(p.hx * tx + p.hy * ty + p.hz * tz, -1, 1)) + 1e-4));
      p.hx += (tx - p.hx) * k + (k < 1 ? -p.hz * 0.001 : 0);
      p.hy += (ty - p.hy) * k;
      p.hz += (tz - p.hz) * k;
      const n = Math.hypot(p.hx, p.hy, p.hz) || 1;
      p.hx /= n;
      p.hy /= n;
      p.hz /= n;
      let turn = Math.atan2(p.hz, p.hx) - before;
      if (turn > Math.PI) turn -= Math.PI * 2;
      if (turn < -Math.PI) turn += Math.PI * 2;
      p.bend += (turn / dt - p.bend) * Math.min(1, dt * 7);
    } else p.bend *= 1 - Math.min(1, dt * 5);

    const sprint = input.burst && want > 0.1 && p.stamina > 0.02 && p.energy > 0;
    // Muscles and membranes recover faster at rest.
    p.stamina = cl(p.stamina + (sprint ? -dt / 4.2 : (dt / 9) * (1.6 - 0.6 * cl(p.effort * 1.5))));
    let top = t.speed * (sprint ? t.burst : 1);
    if (p.energy <= 0) top *= 0.5;
    if (p.handling > 0 && micro) top *= 0.75;
    if (p.onLand) top *= 0.1 + 0.62 * t.support;
    // Walkers can only make short hops off the bottom.
    const hop = !crawler && t.swim < 0.7 ? 1 - cl((p.y - floor) / (t.size * (1 + 5 * t.swim))) : 1;
    const target = top * want;
    const grip = micro ? 14 : p.onLand ? 9 : sprint ? 3.4 : 2.1;
    const kx = p.hx * target, ky = (crawler ? 0 : p.hy * target) * (p.hy > 0 ? hop : 1), kz = p.hz * target;
    p.vx += (kx - p.vx) * Math.min(1, grip * dt);
    p.vy += (ky - p.vy) * Math.min(1, grip * dt);
    p.vz += (kz - p.vz) * Math.min(1, grip * dt);
    if (!micro && (crawler || t.swim < 1) && !(input.my > 0.2 && hop > 0.2)) p.vy -= dt * (inAir ? 22 : 7);
    p.effort = Math.hypot(p.vx, p.vy, p.vz) / Math.max(0.1, t.speed);

    const drift = micro ? 1 : 0.6;
    p.x += (p.vx + this.here.flowX * drift) * dt;
    p.y += (p.vy + this.here.flowY * drift * (crawler ? 0 : 1)) * dt;
    p.z += (p.vz + this.here.flowZ * drift) * dt;
    if (micro) {
      // Brownian motion: water molecules jostle anything this small.
      const b = 0.16 / Math.sqrt(t.size) * Math.sqrt(dt);
      p.x += this.rng.gauss() * b;
      p.y += this.rng.gauss() * b;
      p.z += this.rng.gauss() * b;
    }
    const near = this.collide(p, this.body.radius);
    const f2 = this.layout.field.height(p.x, p.z) + this.clearance();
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

    const w = this.here.water;
    if (w !== this.lastWater && this.stage.id === 'delta') this.events.push({ type: 'splash', out: w === 0 });
    this.lastWater = w;
  }

  /** Energy and matter coming in. */
  private feed(input: Input, dt: number): void {
    const p = this.you, t = this.traits, L = this.lineage, c = this.here;
    if (L.fuel) {
      // Monod uptake. `affinity` lowers the half-saturation constant.
      const S = c.fuel;
      p.energy += 5.4 * t.uptake * t.yield * (S / (0.26 / t.affinity + S)) * dt;
    }
    if (L.light || t.light > 0) p.energy += t.light * t.yield * (c.light / (0.22 + c.light)) * dt;
    if (L.graze) this.grazeMat(dt);

    p.handling = Math.max(0, p.handling - dt);
    if (p.handling === 0 && p.prey > 0) p.prey = Math.max(0, p.prey - dt * 1.5);
    p.bite = Math.max(0, p.bite - dt);
    p.jaw += ((p.bite > 0.32 ? 1 : 0) - p.jaw) * Math.min(1, dt * 18);

    // Particles drift with the water and are taken up on contact.
    const reach = this.body.radius * (this.stage.micro ? 1 + t.reach : 1.8 + t.reach * 2.4);
    const slow = this.time * 0.35;
    for (let i = 0; i < this.particles.length; i++) {
      const q = this.particles[i]!;
      const s = q.seed * 40;
      q.x += (Math.sin(slow + s) * 0.35 + c.flowX * 0.5) * dt;
      q.y += Math.cos(slow * 1.3 + s * 1.7) * 0.22 * dt;
      q.z += Math.sin(slow * 0.8 + s * 2.3) * 0.35 * dt;
      const dx = wrap(q.x - p.x, this.tile), dz = wrap(q.z - p.z, this.tile);
      if (dx > 6 || dx < -6 || dz > 6 || dz < -6) {
        // Out of sight behind you: let it drift in again from ahead.
        if (dx * dx + dz * dz > FAR * FAR) this.particles[i] = this.scatter(this.particleKind(i), 34);
        continue;
      }
      const dy = q.y - p.y;
      if (dx * dx + dy * dy + dz * dz > (reach + q.r) ** 2) continue;
      const k = this.particleKind(i);
      // A weaker affinity means some scarce minerals slip away.
      const keep = k.id === 'mineral' ? cl(0.55 + 0.45 * t.affinity, 0.4, 1.35) : 1;
      this.gain(k.energy, k.matter * keep);
      this.events.push({ type: 'eat', what: k.id, x: q.x, y: q.y, z: q.z, big: false });
      this.particles[i] = this.scatter(k, 26);
    }

    this.catch_(input, dt);
    p.energy = Math.min(p.energy, this.body.storage);
    p.pool = Math.min(p.pool, 60 * this.body.scale);
  }

  private gain(energy: number, matter: number): void {
    const p = this.you, t = this.traits;
    p.energy = Math.min(this.body.storage, p.energy + energy * t.yield * (0.6 + 0.4 * t.digest));
    p.pool += matter * t.digest;
  }

  private grazeMat(dt: number): void {
    const p = this.you, n = this.matRes, t = this.traits;
    // Daylight and time bring the mat back.
    if ((this.matVersion++ & 31) === 0) {
      const grow = 32 * STEP * 0.006 * (0.4 + this.here.light);
      for (let i = 0; i < this.mat.length; i++) this.mat[i] = Math.min(1, this.mat[i]! + grow * (0.15 + this.mat[i]!));
    }
    if (p.y > this.layout.field.height(p.x, p.z) + this.clearance() * 2.5) return;
    const i = this.matCell(p.x, p.z);
    const have = this.mat[i]!;
    const bite = Math.min(have, 0.2 * (0.5 + 0.5 * cl(p.effort * 2)) * (1 + 0.5 * t.reach) * dt);
    if (have < 0.06) return;
    this.mat[i] = have - bite;
    this.gain(bite * 44, bite * 38);
    void n;
  }
  matCell(x: number, z: number): number {
    const n = this.matRes;
    const i = Math.floor((((x / this.tile) % 1) + 1) % 1 * n), j = Math.floor((((z / this.tile) % 1) + 1) % 1 * n);
    return j * n + i;
  }

  /** Mouth of the player, slightly ahead of the body centre. */
  private mouth(): [number, number, number] {
    const p = this.you, k = this.stage.micro ? 0.35 : 0.42;
    return [p.x + p.hx * this.traits.size * k, p.y + p.hy * this.traits.size * k, p.z + p.hz * this.traits.size * k];
  }
  radius(c: Creature): number {
    return this.stage.micro ? c.size : c.size * 0.17;
  }
  edible(c: Creature): boolean {
    return c.sp.energy > 0 && c.state !== 'held' && c.state !== 'dead';
  }
  /** Small enough to go down whole. */
  fits(c: Creature): boolean {
    return c.size <= this.traits.size * this.traits.gape * (this.stage.micro ? 1.25 : 1.05);
  }

  private catch_(input: Input, dt: number): void {
    const p = this.you, t = this.traits, micro = this.stage.micro;
    const [mx, my, mz] = this.mouth();
    const reach = micro ? t.size * (0.75 + t.reach) : t.size * (0.13 + 0.2 * t.reach);
    const strike = input.act && p.bite <= 0;
    if (strike) {
      p.bite = 0.62;
      if (!micro) {
        const kick = t.speed * (p.onLand ? 0.25 : 0.75);
        p.vx += p.hx * kick;
        p.vy += p.onLand ? 0 : p.hy * kick;
        p.vz += p.hz * kick;
      }
    }
    let best: Creature | null = null, gap = 1e9;
    for (const c of this.creatures) {
      if (!this.edible(c)) continue;
      const d = Math.hypot(wrap(c.x - mx, this.tile), c.y - my, wrap(c.z - mz, this.tile)) - this.radius(c) - reach;
      if (d < gap) {
        gap = d;
        best = c;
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
        best.state = 'held';
      }
      return;
    }
    const lunge = strike ? t.size * 0.22 : 0;
    if (gap < lunge && this.fits(best) && p.handling <= 0) {
      this.swallow(best);
      return;
    }
    if (!strike) return;
    if (gap < lunge && t.bite > 0) {
      const dmg = t.bite * (1 - (best.sp.armour ?? 0)) * (0.85 + 0.3 * this.rng.next());
      best.health -= dmg;
      best.stamina = Math.max(best.stamina, 0.5);
      this.events.push({ type: 'bite', hit: true, what: best.sp.id });
      if (best.sp.sting) this.hurt(best.sp.sting * 0.5, 'stung', best.sp.id);
      if (best.health <= 0) this.swallow(best);
      else this.scare(best, p.x, p.z, 2.5);
    } else this.events.push({ type: 'bite', hit: false });
    void dt;
  }

  private swallow(c: Creature): void {
    const p = this.you;
    const rel = c.size / ((c.sp.size[0] + c.sp.size[1]) / 2);
    const worth = rel ** 2;
    this.gain(c.sp.energy * worth, c.sp.matter * worth);
    // Holling's handling time: the larger the catch, the longer the meal.
    p.handling = this.stage.micro ? 0.5 + (1.1 * (c.size / this.traits.size / Math.max(0.1, this.traits.gape))) / this.traits.digest : 0.4;
    p.prey = cl(c.size / this.traits.size, 0.12, 0.6);
    p.preyKind = c.sp.id;
    p.jaw = 1;
    const ratio = c.size / this.traits.size;
    this.events.push({ type: 'eat', what: c.sp.id, x: c.x, y: c.y, z: c.z, big: true }, { type: 'kill', what: c.sp.id, ratio });
    for (const d of this.deeds) if (d.t.deed.kind === 'hunt' && ratio >= d.t.deed.ratio) d.progress += 1 / d.t.deed.count;
    this.replace(c);
  }

  hurt(amount: number, cause: Cause, by?: string): void {
    const p = this.you;
    if (!p.alive || amount <= 0) return;
    const a = amount * this.harm;
    p.health -= a;
    // Slow damage is reported about once a second, bites at once.
    const key = cause + (by ?? '');
    const sum = (this.hurtTally.get(key) ?? 0) + a;
    if (sum > 5 || a > 3) {
      this.events.push({ type: 'hurt', cause, amount: sum, ...(by ? { by } : {}) });
      this.hurtTally.set(key, 0);
    } else this.hurtTally.set(key, sum);
    if (p.health <= 0) {
      p.health = 0;
      p.alive = false;
      this.events.push({ type: 'death', cause, ...(by ? { by } : {}) });
    }
  }

  /** Upkeep, growth, poison, breath, disease. */
  private live(dt: number): void {
    const p = this.you, t = this.traits, L = this.lineage, c = this.here, b = this.body;
    p.grace = Math.max(0, p.grace - dt);
    const night = L.light ? (c.light < 0.1 ? 0.75 : 1) : 1;
    // Swimming power rises with the cube of speed; for microbes it is a rounding error.
    const power = this.stage.micro ? 0.35 * p.effort : 0.4 * p.effort + 0.28 * p.effort ** 3;
    const carry = p.onLand ? 1 + 1.4 * (1 - t.support) : 1;
    p.energy -= (0.95 * b.upkeep * night + power * b.scale ** 1.2 * carry) * dt;

    if (p.energy <= 0) {
      p.energy = 0;
      this.hurt(3.2 * dt, 'starved');
    } else if (p.health < b.maxHealth && p.virus <= 0) {
      const heal = Math.min(b.maxHealth - p.health, t.repair * dt * (p.energy > b.storage * 0.25 ? 1 : 0.35));
      p.health += heal;
      p.energy -= heal * 0.12;
    }

    // Growth needs energy and matter, and is limited by the slower of the two.
    if (p.biomass < 1 && p.pool > 0 && p.energy > b.storage * 0.18) {
      const boost = this.together ? 2.3 : 1;
      const need = b.matter * (this.together ? 0.55 : 1);
      const rate = t.growth * boost * cl(0.35 + p.pool / (22 * b.scale));
      const step = Math.min(rate * dt, p.pool / need, 1 - p.biomass);
      p.biomass += step;
      p.pool -= step * need;
      p.energy -= step * 42 * b.scale;
    }
    if (p.biomass >= 1 && !this.readyTold) {
      if (this.together) this.addCells();
      else {
        this.readyTold = true;
        this.events.push({ type: 'ready' });
      }
    }

    if (c.temperature > t.heat) this.hurt((c.temperature - t.heat) * 1.1 * dt, 'heat');
    if (L.oxygen === 'poison' && c.oxygen > t.oxygen) this.hurt((c.oxygen - t.oxygen) * 26 * dt, 'oxygen');
    if (c.uv > 0.02 && this.stage.micro) this.hurt(Math.max(0, c.uv * 15 - 1.4) * (1 - t.shade) * dt, 'uv');

    if (L.oxygen === 'need') {
      const use = 0.042 * (0.6 + 0.65 * Math.min(1.2, p.effort) + 1.1 * Math.max(0, p.effort - 1.05)) * b.scale ** 0.35;
      const matO2 = L.graze ? 0.42 * c.light * this.mat[this.matCell(p.x, p.z)]! * smooth(6, 0, p.y - this.layout.field.height(p.x, p.z)) : 0;
      const water = c.water ? 0.098 * t.gills * (c.oxygen + matO2) : 0;
      const air = c.water ? 0 : 0.066 * t.lungs * (0.45 + 0.55 * t.support);
      p.oxygen = cl(p.oxygen + (water + air - use) * dt);
      if (p.oxygen <= 0) this.hurt(7 * dt, 'suffocated');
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

    if (c.water === 0) {
      p.moisture = cl(p.moisture - 0.03 * (1 - t.skin) * (0.55 + 0.75 * c.light) * dt);
      if (p.moisture <= 0) this.hurt(6 * dt, 'dried');
    } else p.moisture = cl(p.moisture + dt * 0.22);

    if (p.virus > 0) {
      p.virus += dt;
      this.hurt(6.5 * dt, 'virus');
      if (this.rng.chance((0.05 + 0.62 * t.immunity) * dt)) {
        p.virus = 0;
        this.events.push({ type: 'cured' });
      }
    }
  }

  private addCells(): void {
    const p = this.you;
    p.cells *= 2;
    p.biomass = 0.12;
    this.events.push({ type: 'cells', count: p.cells });
    const t = this.traits;
    // More cells, more mouths: together they sweep more water.
    this.traits = { ...t, size: t.size * 1.17, gape: t.gape / 1.1, speed: t.speed * 0.96, reach: t.reach + 0.12, digest: t.digest * 1.2 };
    this.body = { ...this.body, radius: this.traits.size };
    for (const d of this.deeds) if (d.t.deed.kind === 'cells') d.progress = Math.log2(p.cells) / Math.log2(d.t.deed.count);
  }

  /** Starts the colony: the next divisions add cells instead of offspring. */
  stayTogether(): void {
    if (this.together || !this.deeds.some((d) => d.t.deed.kind === 'cells')) return;
    this.together = true;
    this.readyTold = false;
    if (this.you.biomass >= 1) this.addCells();
  }
  get colony(): boolean {
    return this.together;
  }

  /** The species this genome can take in as a partner, while that is still to be done. */
  partnerDeed(): string | null {
    for (const d of this.deeds) if (d.t.deed.kind === 'engulf' && d.progress < 1) return d.t.deed.species;
    return null;
  }

  /** Progress of whatever this genome makes possible. */
  private advance(dt: number): void {
    const p = this.you, t = this.traits;
    if (this.held) {
      const c = this.held;
      const k = Math.min(1, dt * 3);
      c.x = wrap(c.x + wrap(p.x + p.hx * t.size * 0.3 - c.x, this.tile) * k, this.tile);
      c.y += (p.y + p.hy * t.size * 0.3 - c.y) * k;
      c.z = wrap(c.z + wrap(p.z + p.hz * t.size * 0.3 - c.z, this.tile) * k, this.tile);
      p.preyKind = c.sp.id;
      p.prey = Math.min(0.45, p.prey + dt);
    }
    for (const d of this.deeds) {
      if (d.progress >= 1) continue;
      const k = d.t.deed;
      const was = d.progress;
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
        case 'walk': {
          const v = Math.hypot(p.vx, p.vz);
          const land = this.stage.id === 'delta';
          if (land ? this.here.water === 0 : p.y < floor + t.size * 0.7) d.progress += (v * dt) / t.size / k.distance;
          else if (land) d.progress = Math.max(0, d.progress - dt * 0.05);
          break;
        }
        case 'evade': {
          const chased = this.creatures.some((c) => c.state === 'hunt' && c.target === -1 && this.dist(c, p) < 34 + c.size);
          if (chased) d.progress += dt / k.seconds;
          break;
        }
        default:
          break;
      }
      d.progress = Math.min(1, d.progress);
      if (was < 1 && d.progress >= 1) this.events.push({ type: 'deed', id: d.t.id });
    }
    for (const d of this.deeds) if (d.progress > 1) d.progress = 1;
  }
  /** Transitions whose deed is done. */
  get done(): Transition[] {
    return this.deeds.filter((d) => d.progress >= 1 - 1e-6).map((d) => d.t);
  }

  // --- behaviour of everyone else --------------------------------------------

  private scare(c: Creature, fx: number, fz: number, secs: number): void {
    const dx = wrap(c.x - fx, this.tile), dz = wrap(c.z - fz, this.tile);
    const l = Math.hypot(dx, dz) || 1;
    const side = this.rng.range(-0.7, 0.7);
    c.state = 'flee';
    c.timer = secs;
    c.gx = dx / l - (dz / l) * side;
    c.gz = dz / l + (dx / l) * side;
    c.gy = c.sp.way === 'swim' || c.sp.way === 'tumble' ? this.rng.range(-0.25, 0.4) : 0;
  }

  /** How far away the player can be noticed, as a factor. */
  visibility(): number {
    const p = this.you;
    const moving = 0.42 + 0.58 * cl(p.effort) + 0.25 * cl(p.effort - 1);
    return moving * (1 - this.traits.stealth) * (1 - 0.6 * p.cover) * (0.75 + 0.25 * Math.min(1.6, this.body.scale));
  }

  private decide(c: Creature, dt: number): void {
    const sp = c.sp, p = this.you, rng = this.rng;
    const toYou = this.dist(c, p);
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
        const r = bold * (0.55 + 0.6 * cl(p.effort, 0, 1.4)) * (1 - this.traits.stealth * 0.8);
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

    if (sp.hunts && c.full <= 0) {
      const sight = sp.sense * (0.55 + 0.45 * this.here.light);
      let best = -2, score = 0;
      if (p.alive && sp.hunts.includes('you') && p.grace <= 0 && !(this.stage.id === 'delta' && !sp.land && this.here.water === 0)) {
        const fits = this.traits.size <= c.size * sp.gape * 1.25 || sp.bite > 0;
        const r = sight * this.visibility() * (c.state === 'hunt' ? 1.7 : 1);
        const reach = Math.max(0, toYou - c.size * (this.stage.micro ? 1 : 0.42));
        const ahead = (wrap(p.x - c.x, this.tile) * c.hx + (p.y - c.y) * c.hy + wrap(p.z - c.z, this.tile) * c.hz) / (toYou || 1);
        const cone = 0.45 + 0.55 * smooth(-0.5, 0.35, ahead);
        // A body of glued cells is more than a mouthful.
        const tooBig = this.traits.size > c.size * sp.gape * 1.6 && this.stage.micro;
        if (fits && !tooBig && reach < r * cone) c.notice = Math.min(1.2, c.notice + (0.5 + 2 * (1 - reach / (r * cone))) * dt);
        else c.notice = Math.max(0, c.notice - 0.4 * dt);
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
        if (best === -1 && !(c.state === 'hunt' && c.target === -1)) this.events.push({ type: 'noticed', by: sp.id });
        c.state = 'hunt';
        c.target = best;
        return;
      }
    }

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
    for (const c of this.creatures) {
      if (c.state === 'held') continue;
      const sp = c.sp;
      c.age += dt;
      c.timer -= dt;
      c.full = Math.max(0, c.full - dt);
      c.jaw = Math.max(0, c.jaw - dt * 1.6);
      if (sp.id === 'phage') {
        this.virusDrift(c, dt);
        continue;
      }
      if (brains) {
        if (sp.crowd && this.dist(c, p) > 66) this.recall(c);
        this.decide(c, DT_THINK);
      }

      let top = sp.speed * c.gSpeed, gx = c.gx, gy = c.gy, gz = c.gz;
      if (c.state === 'rest') top *= 0.12;
      if (c.state === 'flee') {
        top *= sp.burst * (0.6 + 0.4 * c.stamina);
        c.stamina = Math.max(0, c.stamina - dt / 5);
      } else if (c.state === 'hunt') {
        const o = c.target === -1 ? p : this.creatures.find((q) => q.id === c.target);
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
          this.strike(c, o === p ? null : (o as Creature));
          if (c.stamina <= 0) {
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
      const gl = Math.hypot(gx, gy, gz) || 1;
      const flat = sp.way === 'crawl';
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
      c.state = 'roam';
      c.notice = 0;
      c.full = Math.max(c.full, 3);
    }
    c.timer = 2;
  }

  /** A hunter close enough to bite does so. */
  private strike(c: Creature, prey: Creature | null): void {
    const micro = this.stage.micro, p = this.you, sp = c.sp;
    const k = micro ? 0 : 0.42;
    const mx = c.x + c.hx * c.size * k, my = c.y + c.hy * c.size * k, mz = c.z + c.hz * c.size * k;
    if (prey) {
      const d = Math.hypot(wrap(prey.x - mx, this.tile), prey.y - my, wrap(prey.z - mz, this.tile));
      if (d > (micro ? c.size + prey.size * 0.5 : c.size * 0.1 + this.radius(prey))) return;
      c.full = (sp.digest ?? 8) * this.rng.range(0.8, 1.3);
      c.state = 'rest';
      c.timer = 1.5;
      c.jaw = 1;
      this.replace(prey);
      return;
    }
    const d = Math.hypot(wrap(p.x - mx, this.tile), p.y - my, wrap(p.z - mz, this.tile));
    if (d > (micro ? c.size * 0.95 + this.traits.size * 0.6 : c.size * 0.09 + this.body.radius * 1.1) || p.grace > 0) return;
    c.jaw = 1;
    const swallowed = this.deeds.find((q) => q.t.deed.kind === 'swallowed' && q.t.deed.species === sp.id);
    if (swallowed) {
      swallowed.progress = 1;
      this.events.push({ type: 'deed', id: swallowed.t.id });
      c.full = 30;
      c.state = 'rest';
      c.timer = 3;
      p.grace = 30;
      return;
    }
    this.hurt(sp.bite * (1 - this.traits.armour) * this.rng.range(0.85, 1.15), micro ? 'digested' : 'eaten', sp.id);
    // Thrown clear: a second of luck is all you get.
    const away = this.stage.micro ? 9 : 7 + this.traits.speed;
    p.vx += c.hz * away * (this.rng.chance(0.5) ? 1 : -1) + c.hx * away * 0.4;
    p.vz += -c.hx * away * 0.4 + c.hz * away * 0.4;
    p.grace = 1.3;
    p.stamina = Math.max(p.stamina, 0.55);
    if (this.traits.sting > 0) {
      c.health -= this.traits.sting;
      c.full = 5 + this.traits.sting * 0.35;
      c.notice = 0;
      this.scare(c, p.x, p.z, 1.5 + this.traits.sting * 0.08);
      if (c.health <= 0) this.replace(c);
    } else {
      // A big body carries on past you and needs time to come round again.
      c.full = micro ? 3 : 5.5;
      c.state = 'rest';
      c.timer = 1.4;
      c.notice = 0.5;
    }
  }

  /** Stinging polyps sweep the mat around their base. */
  private tentacles(c: Creature, dt: number): void {
    const p = this.you;
    c.phase += dt;
    if (!c.sp.sting || !p.alive) return;
    const d = Math.hypot(wrap(p.x - c.x, this.tile), wrap(p.z - c.z, this.tile));
    const inside = d < c.size * 0.36 + this.body.radius && p.y < c.y + c.size * 1.25;
    c.notice += ((inside ? 1 : 0) - c.notice) * Math.min(1, dt * 3);
    c.jaw = c.notice;
    if (inside && p.grace <= 0) {
      this.hurt(c.sp.sting * (1 - this.traits.armour), 'stung', c.sp.id);
      p.grace = 1.1;
      p.vx *= 0.35;
      p.vz *= 0.35;
    }
  }

  /** Brings one of a crowd back to the edge of sight. */
  private recall(c: Creature): void {
    const a = this.rng.range(0, 6.28), r = this.rng.range(46, 62);
    c.x = wrap(this.you.x + Math.cos(a) * r, this.tile);
    c.z = wrap(this.you.z + Math.sin(a) * r, this.tile);
    const f = this.layout.field.height(c.x, c.z);
    c.y = Math.min(this.stage.ceiling - 1, f + c.size + this.rng.range(c.sp.band[0], c.sp.band[1]));
  }

  private virusDrift(c: Creature, dt: number): void {
    // No motor, no senses: a virus arrives by accident.
    const p = this.you, b = 1.5 * Math.sqrt(dt);
    c.x += this.rng.gauss() * b;
    c.y += this.rng.gauss() * b * 0.7;
    c.z += this.rng.gauss() * b;
    const f = this.layout.field.height(c.x, c.z);
    if (c.y < f + 0.4) c.y = f + 0.4;
    if (c.y > f + c.sp.band[1]) c.y -= dt;
    const d = this.dist(c, p);
    if (d < 12) this.met.add('phage');
    if (d < this.traits.size + 0.25 && p.alive && p.grace <= 0) {
      const lands = 0.75 * (1 - 0.55 * this.traits.armour);
      if (p.virus <= 0 && this.rng.chance(lands)) {
        // Known viruses are cut up on arrival.
        if (this.rng.chance(this.traits.immunity * 0.75)) this.events.push({ type: 'cured' });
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
  private smell(): void {
    const p = this.you, t = this.traits, out: Scent[] = [];
    const range = t.sense;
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
      if (deed === c.sp.id || (quarry?.kind === 'hunt' && this.edible(c) && !c.sp.hunts?.includes('you') && c.size >= quarry.ratio * t.size)) {
        if (d < reach * 2.4) out.push({ kind: 'deed', x: c.x, y: c.y, z: c.z, strength: cl(1.2 - d / (reach * 2.4)) });
        continue;
      }
      if (d > reach) continue;
      if (c.sp.hunts?.includes('you') || c.sp.id === 'phage' || c.sp.sting) {
        const close = 1 - d / reach;
        if (c.sp.id === 'phage' && d > reach * 0.5) continue;
        out.push({ kind: 'danger', x: c.x, y: c.y, z: c.z, strength: cl(close * (c.state === 'hunt' && c.target === -1 ? 1.6 : 0.8)) });
      } else if (this.edible(c) && (c.size <= t.size * t.gape * 1.1 || t.bite > 0)) food.push({ kind: 'food', x: c.x, y: c.y, z: c.z, strength: 1 - d / reach });
    }
    food.sort((a, b) => b.strength - a.strength);
    out.push(...food.slice(0, 5));
    this.scents = out;
  }
}
