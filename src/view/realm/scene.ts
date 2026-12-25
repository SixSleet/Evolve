/** A habitat seen from above: the scenery, everybody in it, whose ground it is, and what the Earth is doing to it. */
import * as THREE from 'three';
import type { Environment } from '../../env/environment';
import { globals } from '../../gfx/globals';
import type { FrameInput, Pipeline } from '../../gfx/pipeline';
import { BLOW, RICH, WARN, type Jet } from '../../sim/jets';
import type { Clade } from '../../sim/realm/clade';
import type { News, Realm } from '../../sim/realm/realm';
import type { Turn } from '../../sim/realm/turns';
import type { Turn as Strain } from '../../sim/conditions';
import { Puffs, spilt, type Cloud, type Trace } from '../puffs';
import { Crowd } from './crowd';
import { Ground } from './ground';
import { Land, type Pointing } from './land';
import type { MapCamera } from './map-camera';

/** One picture: the clock of the world and that in front of the screen, and what the pointer does. */
export interface Moment {
  time: number;
  /** Seconds that passed in the world, and in front of the screen. */
  dt: number;
  real: number;
  at: Pointing;
}

const cl = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const smooth = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const C = (r: number, g: number, b: number) => new THREE.Color(r, g, b);
/** What hangs in the water while something goes on, by the kind of it. */
const CLOUD: Record<string, { of: Cloud; color?: THREE.Color; r: number; dense: number }> = {
  mud: { of: 'mud', r: 17, dense: 0.85 }, slide: { of: 'mud', r: 19, dense: 1.1 }, flood: { of: 'mud', r: 17, dense: 0.8 }, storm: { of: 'mud', r: 15, dense: 0.5 },
  ash: { of: 'ash', r: 17, dense: 0.9 }, bloom: { of: 'bloom', r: 17, dense: 0.7 }, stale: { of: 'mud', color: C(0.09, 0.12, 0.07), r: 17, dense: 0.75 }, dead: { of: 'mud', color: C(0.05, 0.08, 0.05), r: 19, dense: 0.9 },
  oxygen: { of: 'sap', color: C(0.75, 0.95, 1.05), r: 14, dense: 0.28 }, plague: { of: 'sap', color: C(0.72, 0.42, 0.62), r: 12, dense: 0.3 },
};

export abstract class RealmScene {
  readonly crowd: Crowd;
  protected readonly land = new Land();
  protected readonly puffs: Puffs;
  protected traces: Trace[] = [];
  private readonly tint = new WeakMap<Trace, { color?: THREE.Color; dense: number }>();
  protected jets: Jet[] = [];
  private readonly sun: THREE.DirectionalLight | null = null;
  /** How far things are along, for the picture as a whole. */
  protected cold = 0;
  protected wet = 0;
  private first = true;
  /** Brightness of the picture. */
  protected gain = 1;
  /** How much of what is not in focus is blurred, as the player likes it. */
  lens = 0.5;
  private spilled = new Set<string>();

  protected constructor(protected readonly pipeline: Pipeline, readonly scene: THREE.Scene, readonly env: Environment, readonly ground: Ground, floats: (lift: number, c: number) => number, onTop: (c: number) => boolean) {
    this.crowd = new Crowd(ground, floats, onTop);
    this.puffs = new Puffs(pipeline, env.lamp!, 900);
    scene.add(this.puffs.mesh);
    let sun: THREE.DirectionalLight | null = null;
    scene.traverse((o) => { if (o instanceof THREE.DirectionalLight && o.castShadow) sun = o; });
    this.sun = sun;
  }

  /** Draws everybody. */
  protected abstract draw(r: Realm, cam: MapCamera, m: Moment): void;
  /** Sets the water and the light for how far away the lens is. */
  protected abstract clear(r: Realm, cam: MapCamera, m: Moment): void;

  update(r: Realm, cam: MapCamera, m: Moment): void {
    const { env, scene, sun } = this, { camera, at } = cam;
    this.land.update(r, cam, m.at, m.real, this.first);
    this.crowd.update(r, cam, m.dt, m.real);
    this.first = false;
    this.happen(r, m);
    globals.uBlur.value = this.blur(cam);
    globals.uEye.value.copy(at);
    this.clear(r, cam, m);
    env.update(camera, at, m.time, cam.dist);
    if (sun) {
      const span = Math.min(120, cam.dist * 1.05 + 10), s = sun.shadow.camera;
      Object.assign(s, { left: -span, right: span, top: span, bottom: -span, far: 420 });
      s.updateProjectionMatrix();
      sun.position.sub(sun.target.position).setLength(200).add(sun.target.position);
      sun.updateMatrixWorld();
    }
    this.draw(r, cam, m);
    this.puffs.begin();
    for (const t of this.traces) {
      t.age += m.dt;
      const { size } = r, look = this.tint.get(t);
      this.puffs.trace(t, new THREE.Vector3(t.x + size * Math.round((at.x - t.x) / size), t.y, t.z + size * Math.round((at.z - t.z) / size)), look?.color ?? spilt(t), look?.dense ?? 1);
    }
    this.traces = this.traces.filter((t) => t.age < t.life);
    this.extra(r, cam, m);
    this.puffs.end(camera);
    scene.updateMatrixWorld();
  }
  /** More clouds, drawn with the others. */
  protected extra(_r: Realm, _cam: MapCamera, _m: Moment): void {}

  private blur(cam: MapCamera): number {
    return 1.2 * this.lens * smooth(34, 14, cam.dist);
  }
  /** Everything a pass over the whole picture needs. */
  frame(cam: MapCamera, time: number, fade = 0): FrameInput {
    const { env, cold, wet } = this, k = this.blur(cam), { look } = env;
    const slope = look.slope.clone(), offset = look.offset.clone();
    if (cold > 0) slope.multiply(new THREE.Vector3(1 - 0.24 * cold, 1 - 0.1 * cold, 1 + 0.1 * cold));
    if (wet > 0) slope.multiplyScalar(1 - 0.08 * wet);
    return {
      scene: this.scene, camera: cam.camera, time, focus: cam.dist, fade,
      look: { ...look, slope, offset, aperture: look.aperture * k, aberration: look.aberration * 0.4, vignette: look.vignette * 0.7, saturation: look.saturation * (1 - 0.3 * cold), exposure: look.exposure * this.gain * (1 - 0.12 * cold) },
      background: env.background, medium: env.medium,
    };
  }

  // ── What goes on ───────────────────────────────────────────────────────

  /** The clock the scenery goes by. */
  protected clock(r: Realm, m: Moment): void {
    const day = 0.5 + 0.11 * Math.sin(r.time * 0.011 + 0.6), turn: Strain = { ...(this.jets.length && { jets: this.jets }), ...(this.wet > 0 && { rain: this.wet }) };
    this.env.clock?.({ t: m.time, day, sun: -Math.cos(day * Math.PI * 2) * (1 - 0.45 * this.cold), age: 0.2, turn });
  }
  private happen(r: Realm, m: Moment): void {
    this.jets = [];
    let cold = 0, wet = 0;
    for (const t of r.turns.list) {
      const { kind } = t, on = r.time - t.at, warn = cl((r.time - t.told) / kind.warn);
      if (kind.id === 'ice') cold = Math.max(cold, t.state === 'on' ? 1 : t.state === 'warn' ? 0.25 * warn : 0);
      if (kind.id === 'rain') wet = Math.max(wet, t.state === 'on' ? 1 : t.state === 'warn' ? 0.15 * warn : 0);
      if (kind.id === 'eruption') for (const i of t.places) {
        const p = r.places[i]!, a = kind.after!.life;
        const s = t.state === 'warn' ? WARN * (0.25 + 0.72 * warn ** 1.6) : t.state === 'on' ? WARN + (on / kind.life) * BLOW : WARN + BLOW + Math.min(1, (on - kind.life) / a) * RICH;
        this.jets.push({ id: t.id, x: p.x, z: p.z, y: p.y, r: p.r * 0.55, t: s });
        this.once(t, 'on', i, () => this.traces.push({ kind: 'gush', x: p.x, y: p.y, z: p.z, age: 0, life: BLOW + 5, r: p.r * 0.62, seed: Math.random(), of: 'ash' }));
      }
      const cloud = CLOUD[kind.id];
      if (cloud) for (const i of t.places.slice(0, 9)) if (r.known[i])
        this.once(t, 'on', i, () => {
          const p = r.places[i]!, trace: Trace = { kind: 'spill', x: p.x, y: p.y + 4, z: p.z, age: 0, life: kind.life + 9, r: cloud.r, seed: Math.random(), of: cloud.of };
          this.traces.push(trace);
          this.tint.set(trace, { ...(cloud.color && { color: cloud.color }), dense: cloud.dense * (t.places.length > 4 ? 0.7 : 1) });
        });
    }
    const k = 1 - Math.exp(-m.real * 0.9);
    this.cold += (cold - this.cold) * k;
    this.wet += (wet - this.wet) * k;
    if (this.cold < 0.004) this.cold = 0;
    if (this.wet < 0.004) this.wet = 0;
  }
  private once(t: Turn, state: Turn['state'], place: number, go: () => void): void {
    const key = `${t.id}:${place}`;
    if (t.state !== state || this.spilled.has(key)) return;
    this.spilled.add(key);
    go();
  }
  /** Lets something out into the water. */
  protected spill(of: { kind: Trace['kind']; x: number; y: number; z: number; r: number; life: number; color: THREE.Color; dense?: number }): void {
    const t: Trace = { kind: of.kind, x: of.x, y: of.y, z: of.z, r: of.r, life: of.life, age: 0, seed: Math.random(), of: 'sap' };
    this.traces.push(t);
    this.tint.set(t, { color: of.color, dense: of.dense ?? 1 });
  }

  /** Something has happened that can be seen. */
  tell(n: News, r: Realm, cam: MapCamera): void {
    this.crowd.tell(n);
    if (n.t === 'mutated') {
      if (n.c !== r.wild.i) this.crowd.sweep(r, n.c, cam);
      this.dress(r, n.c);
    } else if (n.t === 'split' || n.t === 'branched') {
      this.dress(r, n.into);
      this.crowd.sweep(r, n.into, cam);
    } else if (n.t === 'power' && n.power.kind === 'poison') {
      const p = r.places[n.place]!;
      this.spill({ kind: 'cloud', x: p.x, y: this.ground.top(p.x, p.z) + 2, z: p.z, r: p.r * 1.05, life: 5, color: C(0.66, 0.4, 0.84), dense: 1.5 });
    } else if (n.t === 'turn' && n.state === 'on' && n.turn.kind.harm) {
      const p = r.places[n.turn.places[0]!]!, d = r.apart(p, { x: cam.at.x, z: cam.at.z });
      cam.jolt(cl(1.1 - d / 110) * (n.turn.kind.id === 'eruption' ? 0.9 : 0.6));
    }
  }
  /** Genes that yours are shown with, while you try some on in the web. */
  protected worn: readonly string[] | null = null;
  wear(r: Realm, genome: readonly string[] | null): void {
    if (genome?.join() === this.worn?.join()) return;
    this.worn = genome;
    this.dress(r, r.lead);
  }
  /** A species as it looks right now. */
  protected shown(r: Realm, c: number): Clade {
    const k = r.clades[c]!;
    return c === r.lead && this.worn ? { ...k, run: { ...k.run, genome: [...this.worn] } } : k;
  }
  /** Another realm on the same ground: everybody is new. */
  adopt(r: Realm): void {
    this.crowd.clear();
    this.traces = [];
    this.spilled.clear();
    this.first = true;
    for (const c of r.clades) this.dress(r, c.i);
  }
  /** The genes of a species have changed: it looks different now. */
  abstract dress(r: Realm, c: number): void;

  dispose(): void {
    this.land.dispose();
    this.puffs.dispose();
    this.env.dispose();
    this.scene.environment?.dispose();
  }
}
