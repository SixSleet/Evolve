import * as THREE from 'three';
import { Creature, restPose, type Pose } from '../bio/creature';
import { arthropodAt, fishAt, Flock, glassFishAt, softAt, type Maker } from '../bio/flock';
import { auroralumina, buildWorm, cephalopod, combJelly, dickinsonia, frond, hunterWorm, ikariaForm, jellyfish, kimberella, priapulid, spriggina, tribrachidium } from '../bio/soft';
import { anomalocaris, eurypterid, landArachnid, marrella, millipede, opabinia, springtail, trilobite } from '../bio/species-arthropod';
import { acanthodian, bothriolepis, cladoselache, dunkleosteus, haikouichthys, hyneria, rayfin, youngLobefin } from '../bio/species-fish';
import { rgb } from '../bio/skin';
import { createDelta } from '../env/delta';
import { createMarine, type Marine } from '../env/marine';
import { lit, litDepth } from '../gfx/lit';
import { wrapped } from '../env/scatter';
import { LAYER, type Pipeline } from '../gfx/pipeline';
import type { StageId } from '../sim/stages';
import type { LineageId } from '../sim/trees';
import type { Creature as Animal, Find, Trace, World } from '../sim/world';
import { gesture, slacken } from './gesture';
import { earlyScorpion, macroBody, type Gait, type MacroBody } from './macro-body';
import { SPRING } from '../bio/relics';
import { Puffs, spilt } from './puffs';
import { aim, Anchor, type Mood, type StageView } from './stage-view';

const smooth = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const UP = new THREE.Vector3(0, 1, 0), X = new THREE.Vector3(1, 0, 0);
const tq = new THREE.Quaternion(), tv = new THREE.Vector3(), tw = new THREE.Vector3();

interface Look {
  /** Several shapes for one kind; individuals keep theirs. */
  makers: Maker[];
  gait: Gait;
  texture?: number;
  /** Body origin above its lowest point, in body lengths. */
  ride?: number;
  /** How far the mouth opens, radians. */
  gape?: number;
}

const phacopid = () => {
  const f = trilobite();
  f.genal = 0;
  f.pleural = 0;
  f.antennae = 0.36;
  f.eyes = { s: 0.13, q: 0.2, radius: 0.046, stalk: 0, count: 1, flat: 1 };
  f.profile = f.profile.map(([s, a, t, b, w, q]) => [s, a, t * 1.35, b, w * 0.86, q] as const);
  return f;
};

const LOOKS: Record<Exclude<StageId, 'vent' | 'mat' | 'sand'>, Record<string, Look>> = {
  seafloor: {
    dickinsonia: { makers: [softAt(dickinsonia)], gait: 'creep', texture: 1024, ride: 0.004 },
    kimberella: { makers: [softAt(kimberella)], gait: 'creep', ride: 0.05 },
    spriggina: { makers: [softAt(spriggina)], gait: 'creep', ride: 0.028 },
    tribrachidium: { makers: [softAt(tribrachidium)], gait: 'stand', ride: 0.005 },
    frond: { makers: [softAt(() => frond(1)), softAt(() => frond(2, 24))], gait: 'stand' },
    auroralumina: { makers: [softAt(auroralumina)], gait: 'stand' },
    worm: { makers: [softAt(() => buildWorm(ikariaForm()))], gait: 'creep', texture: 256, ride: 0.14 },
    hunterWorm: { makers: [softAt(hunterWorm)], gait: 'creep', ride: 0.045 },
  },
  cambrian: {
    anomalocaris: { makers: [arthropodAt(anomalocaris)], gait: 'swim', texture: 1024 },
    haikouichthys: { makers: [glassFishAt(() => { const f = haikouichthys(); Object.assign(f.skin, { softColor: rgb(0.24, 0.17, 0.06), mouth: rgb(0.7, 0.03, 0.03) }); return f; }, 0.5, true)], gait: 'swim' },
    marrella: { makers: [arthropodAt(marrella)], gait: 'swim' },
    trilobite: { makers: [arthropodAt(trilobite)], gait: 'walk', ride: 0.16 },
    opabinia: { makers: [arthropodAt(opabinia)], gait: 'swim' },
    worm: { makers: [softAt(priapulid)], gait: 'creep', texture: 256, ride: 0.045 },
    jelly: { makers: [softAt(combJelly), softAt(() => jellyfish({ tentacles: 28, length: 0.6, tint: [0.72, 0.62, 0.66] }))], gait: 'pulse' },
  },
  reef: {
    dunkleosteus: { makers: [fishAt(dunkleosteus)], gait: 'swim', texture: 2048, gape: 0.75 },
    cladoselache: { makers: [fishAt(cladoselache)], gait: 'swim', texture: 1024 },
    acanthodian: { makers: [fishAt(acanthodian)], gait: 'swim' },
    rayfin: { makers: [fishAt(rayfin)], gait: 'swim' },
    bothriolepis: { makers: [fishAt(bothriolepis)], gait: 'swim', ride: 0.075 },
    trilobite: { makers: [arthropodAt(phacopid)], gait: 'walk', ride: 0.16 },
    ammonoid: { makers: [softAt(() => cephalopod(true)), softAt(() => cephalopod(false))], gait: 'swim' },
    eurypterid: { makers: [arthropodAt(eurypterid)], gait: 'walk', ride: 0.14, texture: 1024 },
  },
  delta: {
    hyneria: { makers: [fishAt(hyneria)], gait: 'swim', texture: 2048, gape: 0.7 },
    smallfish: { makers: [fishAt(youngLobefin)], gait: 'swim' },
    millipede: { makers: [arthropodAt(millipede)], gait: 'walk', ride: 0.05 },
    trigonotarbid: { makers: [arthropodAt(landArachnid)], gait: 'walk', ride: 0.35 },
    mite: { makers: [arthropodAt(springtail)], gait: 'walk', ride: 0.16 },
    landScorpion: { makers: [arthropodAt(earlyScorpion)], gait: 'walk', ride: 0.3, texture: 1024 },
  },
};

const C = (r: number, g: number, b: number) => new THREE.Color(r, g, b);
/** Haemoglobin is red with or without oxygen. Haemocyanin, the blood of arthropods and molluscs, is faintly blue. The first animals had neither. */
const RED = C(0.4, 0.035, 0.03), BLUE = C(0.34, 0.46, 0.55), PALE = C(0.6, 0.56, 0.46);
const HAEMOGLOBIN = new Set(['haikouichthys', 'dunkleosteus', 'cladoselache', 'acanthodian', 'rayfin', 'bothriolepis', 'hyneria', 'smallfish']);
const STEAM = new THREE.Color(0.95, 0.97, 1);
const HAEMOCYANIN = new Set(['anomalocaris', 'marrella', 'trilobite', 'opabinia', 'ammonoid', 'eurypterid', 'millipede', 'trigonotarbid', 'mite', 'landScorpion']);
const BLEEDS: Partial<Record<LineageId, THREE.Color>> = { chordate: RED, fish: RED, tetrapod: RED, arthropod: BLUE, scorpion: BLUE, arachnid: BLUE };
const SLIME = C(0.82, 0.86, 0.84), SILT = C(0.5, 0.48, 0.42);
const MUD: Partial<Record<StageId, THREE.Color>> = { seafloor: C(0.46, 0.37, 0.24), cambrian: C(0.56, 0.5, 0.4), reef: C(0.78, 0.7, 0.56), delta: C(0.34, 0.25, 0.16) };

interface Kind {
  look: Look;
  flocks: Flock[];
}

/** Drifting food: spiny algal cysts in the water, flakes of organic matter on the mud. */
class Motes {
  readonly mesh: THREE.InstancedMesh;
  private readonly m = new THREE.Matrix4();
  private readonly s = new THREE.Vector3();

  constructor(kind: 'plankton' | 'detritus', count: number, light: Marine['light']) {
    const g = kind === 'plankton' ? cyst() : new THREE.DodecahedronGeometry(1, 0).scale(1, 0.4, 0.8);
    g.deleteAttribute('uv');
    const hooks = wrapped(light);
    const mat = kind === 'plankton'
      ? new THREE.MeshStandardMaterial({ color: new THREE.Color(0.62, 0.5, 0.2), emissive: new THREE.Color(0.16, 0.13, 0.05), roughness: 0.3 })
      : new THREE.MeshStandardMaterial({ color: new THREE.Color(0.34, 0.24, 0.13), roughness: 0.75, flatShading: true });
    this.mesh = new THREE.InstancedMesh(g, lit(mat, hooks), count);
    this.mesh.customDepthMaterial = litDepth(hooks);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = kind === 'detritus';
    this.mesh.receiveShadow = true;
    this.mesh.layers.set(LAYER.opaque);
  }
  begin(): void {
    this.mesh.count = 0;
  }
  add(p: THREE.Vector3, r: number, seed: number, time: number): void {
    const i = this.mesh.count++;
    tq.setFromAxisAngle(tw.set(Math.sin(seed * 40), Math.cos(seed * 57), Math.sin(seed * 23 + 1)).normalize(), seed * 6 + time * 0.25 * (seed - 0.5));
    this.mesh.setMatrixAt(i, this.m.compose(p, tq, this.s.setScalar(r)));
  }
  end(): void {
    this.mesh.instanceMatrix.needsUpdate = true;
  }
  dispose(): void {
    this.mesh.removeFromParent();
    this.mesh.geometry.dispose();
    (this.mesh.material as THREE.Material).dispose();
    this.mesh.dispose();
  }
}

/** An acritarch: a round cyst with hollow spines, the commonest plankton fossils of the Cambrian. */
function cyst(): THREE.BufferGeometry {
  const ball = new THREE.IcosahedronGeometry(0.7, 1);
  const parts = [ball.getAttribute('position').array as Float32Array];
  for (let i = 0; i < 14; i++) {
    const y = 1 - (2 * (i + 0.5)) / 14, r = Math.sqrt(1 - y * y), a = i * 2.39996;
    const spike = new THREE.ConeGeometry(0.1, 0.62, 4, 1, true).translate(0, 0.92, 0).applyQuaternion(tq.setFromUnitVectors(UP, tw.set(Math.cos(a) * r, y, Math.sin(a) * r))).toNonIndexed();
    parts.push(spike.getAttribute('position').array as Float32Array);
  }
  const pos = new Float32Array(parts.reduce((n, p) => n + p.length, 0));
  let o = 0;
  for (const p of parts) {
    pos.set(p, o);
    o += p.length;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}

export class MacroView implements StageView {
  readonly framing = { distance: 3, lift: 0.12, tilt: 0 };
  readonly pos = new THREE.Vector3();
  private readonly anchor = new Anchor();
  private readonly kinds = new Map<string, Kind>();
  private readonly motes: Motes[] = [];
  private readonly puffs: Puffs;
  /** Hot springs large enough to steam. */
  private readonly springs: World['layout']['rocks'];
  private readonly pose = restPose();
  private readonly young = restPose();
  private body: MacroBody | null = null;
  private self: Creature | null = null;
  /** Seconds since death, for sinking and rolling over. */
  private gone = 0;
  private lean = new THREE.Quaternion();

  private constructor(private readonly pipeline: Pipeline, readonly scene: THREE.Scene, readonly env: Marine, w: World) {
    const looks = LOOKS[w.stage.id as keyof typeof LOOKS];
    this.puffs = new Puffs(pipeline, env.lamp!);
    this.springs = w.layout.rocks.filter((r) => r.kind === 'sinter' && r.size > 12);
    scene.add(this.puffs.mesh);
    const count = new Map<string, number>();
    for (const c of [...w.creatures, ...w.remains]) count.set(c.sp.id, (count.get(c.sp.id) ?? 0) + 1);
    for (const [id, n] of count) {
      const look = looks[id];
      if (!look) throw new Error(`No body for ${id}`);
      this.kinds.set(id, { look, flocks: look.makers.map((m) => new Flock(pipeline, scene, m, n, env.light, look.texture ?? 512)) });
    }
    for (const p of w.lineage.particles)
      if (p.id === 'plankton' || p.id === 'detritus') {
        const m = new Motes(p.id, p.count, env.light);
        scene.add(m.mesh);
        this.motes.push(m);
      }
  }

  static async create(pipeline: Pipeline, w: World): Promise<MacroView> {
    const scene = new THREE.Scene();
    const { id } = w.stage;
    const env = id === 'delta' ? await createDelta(pipeline, scene, w.layout, w.lineage.id === 'arachnid') : await createMarine(pipeline, scene, id as 'seafloor' | 'cambrian' | 'reef', w.layout, w.stage.ceiling);
    return new MacroView(pipeline, scene, env, w);
  }

  adopt(w: World, genome: readonly string[]): void {
    this.self?.mesh.removeFromParent();
    this.self?.dispose();
    this.body = macroBody(w.lineage.id, genome);
    this.self = new Creature(this.pipeline, this.body.make(0), 9, this.env.light, 1024);
    this.scene.add(this.self.mesh);
    this.framing.distance = this.body.distance;
    this.framing.lift = this.body.gait === 'stand' ? 0.42 : this.body.gait === 'pulse' ? 0 : 0.1;
    this.framing.tilt = this.body.gait === 'swim' || this.body.gait === 'pulse' ? 0.06 : 0.24;
    this.gone = 0;
  }

  /** How a body lies on the ground: its height, the slope along it, and how far it bends over a rise. `flex` is 0 for a stiff one. */
  private rest(w: World, x: number, z: number, hx: number, hz: number, size: number, n: THREE.Vector3, flex = 0): { y: number; climb: number; arch: number } {
    const F = w.layout.field, l = size * 0.36, k = Math.hypot(hx, hz) || 1;
    const fx = hx / k, fz = hz / k;
    const m = F.height(x, z), a = F.height(x + fx * l, z + fz * l), b = F.height(x - fx * l, z - fz * l);
    const c = F.height(x - fz * l * 0.5, z + fx * l * 0.5), d = F.height(x + fz * l * 0.5, z - fx * l * 0.5);
    const climb = cl((a - b) / (2 * l), -1.2, 1.2), roll = cl((c - d) / l, -1.2, 1.2);
    n.set(-fx * climb + fz * roll, 1, -fz * climb - fx * roll).normalize();
    const arch = cl((flex * (a + b - 2 * m)) / (size * 0.1296), -1.6, 1.6);
    const ends = (a + b) / 2 - arch * size * 0.0648;
    return { y: Math.max(m, ends) * 0.6 + ((m + ends) * 0.5 + (c + d) * 0.5) * 0.2, climb, arch };
  }

  update(w: World, camera: THREE.PerspectiveCamera, mood: Mood): void {
    const { anchor, env } = this;
    anchor.follow(w, mood.lag);
    env.clock?.(w.clock);
    env.graze(w);
    env.sight.look(camera, this.pipeline.height);
    this.player(w, mood);
    for (const k of this.kinds.values()) for (const f of k.flocks) f.begin();
    for (const c of w.creatures) this.other(w, c, mood);
    for (const c of w.remains) this.other(w, c, mood);
    for (const k of this.kinds.values()) for (const f of k.flocks) f.end();

    let at = 0;
    w.lineage.particles.forEach((kind, i) => {
      const m = this.motes[i];
      m?.begin();
      for (let j = 0; j < kind.count; j++) {
        const p = w.particles[at++]!;
        anchor.at(p, tv);
        if (m && tv.distanceToSquared(camera.position) < 60 * 60) m.add(tv, p.r, p.seed, mood.time);
      }
      m?.end();
    });

    this.puffs.begin();
    for (const t of w.traces) if (t.kind !== 'dart' && t.kind !== 'reel') this.puffs.trace(t, anchor.at(t, tv), this.tone(w, t), t.kind === 'cloud' ? 0.6 : 1);
    for (const [n, r] of this.springs.entries()) {
      anchor.at(r, tv);
      if (tv.distanceToSquared(camera.position) > 95 * 95) continue;
      for (let i = 0; i < 22; i++) {
        const s = ((i * 0.618 + n * 0.37) % 1), t = (mood.time * (0.075 + 0.03 * s) + s + i / 22) % 1, a = i * 2.4;
        const wide = r.size * (0.09 + 0.1 * s) * (1 - 0.5 * t);
        this.puffs.add(tv.x + Math.cos(a) * wide + t * t * r.size * 0.55, tv.y + r.size * (SPRING - 0.02 + 0.85 * t), tv.z + Math.sin(a) * wide + t * t * r.size * 0.3, r.size * (0.07 + 0.24 * t), 0.2 * Math.sin(Math.PI * Math.min(1, t * 1.02)) ** 0.8, STEAM, s);
      }
    }
    this.puffs.end(camera);
  }

  /** What a cloud in the water is made of. */
  private tone(w: World, t: Trace): THREE.Color {
    if (t.kind === 'cloud') return SLIME;
    if (t.kind === 'spill') return spilt(t, MUD[w.stage.id]);
    if (t.kind === 'dust') return MUD[w.stage.id] ?? SILT;
    if (t.kind === 'swirl') return SILT;
    if (t.of === 'you') return BLEEDS[w.lineage.id] ?? PALE;
    return HAEMOGLOBIN.has(t.of) ? RED : HAEMOCYANIN.has(t.of) ? BLUE : PALE;
  }

  private player(w: World, mood: Mood): void {
    const { body, self, pose, pos } = this;
    const y = w.you, size = w.traits.size;
    this.anchor.player(pos);
    if (!body || !self) return;
    const clr = w.clearance();
    const gap = Math.max(0, y.y - w.layout.field.height(y.x, y.z) - clr);
    // Close to the floor the body follows its shape; higher up it follows its own heading.
    const near = Math.exp(-gap / (size * 0.3));
    const v = Math.hypot(y.vx, y.vy, y.vz);
    const g = this.rest(w, y.x, y.z, y.hx, y.hz, size, tw, body.gait === 'creep' ? 1 : body.gait === 'walk' ? 0.4 : 0);
    const floor = g.y - w.layout.field.height(y.x, y.z);
    pos.y += near * (body.ride * size - clr + (body.gait === 'swim' ? Math.max(0, floor) : floor));

    pose.size = size;
    pose.phase = y.phase;
    pose.tint.setRGB(1 + mood.pain * 1.1, 1 - mood.pain * 0.45, 1 - mood.pain * 0.5);
    pose.jaw = 0.03 + 0.02 * Math.sin(mood.time * 1.7) + 0.6 * y.jaw;
    pose.grab = 0.12 + 0.08 * Math.sin(mood.time * 0.9) + 0.9 * y.jaw;
    pose.yaw = cl((y.bend * size) / (v + size * 0.8), -0.95, 0.95);
    pose.pitch = 0;
    const drive = y.alive ? y.effort : 0;
    if (body.gait === 'stand' || body.gait === 'pulse') {
      tv.set(y.vx, 0, y.vz).multiplyScalar(body.gait === 'pulse' ? 0.09 : 0.03);
      tv.y = 1;
      if (body.gait === 'stand') tv.add(tw).normalize();
      tq.setFromUnitVectors(UP, tv.normalize());
      this.lean.slerp(tq, 1 - Math.exp(-mood.dt * 4));
      pose.quat.copy(this.lean);
      pose.amp = body.gait === 'pulse' ? 0.45 + 0.6 * Math.min(1.3, drive) : 0;
      pose.phase = y.phase * 0.42;
      pose.yaw = 0;
    } else {
      const crawl = body.gait !== 'swim';
      const k = near * (crawl ? 1 : 0.75);
      const hy = THREE.MathUtils.lerp(y.hy, g.climb * Math.hypot(y.hx, y.hz), k);
      tw.lerp(UP, 1 - k).normalize();
      aim(y.hx, hy, y.hz, pose.quat, tw);
      pose.pitch = g.arch * near;
      if (body.gait === 'swim') pose.amp = 0.2 + 0.85 * Math.min(1.45, drive);
      else if (body.gait === 'creep') pose.amp = 0.35 + 0.9 * Math.min(1.4, drive);
      else pose.amp = 0.2 + 0.9 * Math.min(1.4, drive);
      pose.legPhase = y.phase * 1.5;
      pose.legAmp = Math.min(1.15, 0.08 + 1.1 * drive);
    }
    if (!y.alive) {
      // Muscles let go: it stops, rolls over and drifts.
      this.gone += mood.dt;
      const r = smooth(0, 2.4, this.gone);
      if (body.gait !== 'stand') pose.quat.multiply(tq.setFromAxisAngle(X, r * 2.7));
      pose.amp *= 1 - r;
      pose.legAmp = 0;
      pose.jaw = 0.25 * r;
    }
    pose.pos.copy(pos);
    if (y.alive) gesture(w, body, pose, w.layout.field.height(y.x, y.z), mood.time, (o, out) => this.anchor.at(o, out));
    self.begin();
    self.add(pose);
    if (mood.divide > 0) this.hatch(pose, mood);
    for (const f of w.finds) this.stranger(w, f, mood);
    self.end();
  }

  /** Another of the player's kind, from a line that went its own way: the same body in other colours. */
  private stranger(w: World, f: Find, mood: Mood): void {
    const { young: p, body, self } = this, size = w.traits.size, swims = body!.gait === 'swim' || body!.gait === 'pulse';
    this.anchor.at(f, p.pos);
    if (this.env.sight.lod(p.pos, size) < 0) return;
    const k = 0.55 + 0.9 * f.part, t = mood.time + f.seed * 9;
    Object.assign(p, { size: size * (0.9 + 0.18 * f.seed), phase: t * 5 * k, amp: swims ? 0.35 + 0.3 * f.part : 0.3, yaw: f.part > 0 ? 0.15 * Math.sin(t * 3) : 0.22, pitch: 0, jaw: 0.03, grab: 0.15, legPhase: t * 5 * k, legAmp: swims ? 0.2 : 0.45, tuck: 0 });
    p.tint.setRGB(1.28 + 0.2 * f.seed, 0.92, 0.66 + 0.2 * f.seed);
    if (body!.gait === 'stand' || body!.gait === 'pulse') p.quat.setFromAxisAngle(UP, f.seed * 6);
    else if (swims) aim(f.hx, 0, f.hz, p.quat);
    else {
      const g = this.rest(w, f.x, f.z, f.hx, f.hz, size, tw, body!.gait === 'creep' ? 1 : 0.4);
      p.pos.y = g.y + body!.ride * p.size;
      p.pitch = g.arch;
      aim(f.hx, g.climb, f.hz, p.quat, tw);
    }
    self!.add(p);
  }

  /** Reproduction: small copies leave the parent. */
  private hatch(parent: Pose, mood: Mood): void {
    const { young: p, body, self } = this;
    const d = mood.divide;
    for (let i = 0; i < 5; i++) {
      const a = i * 2.4 + 0.6;
      Object.assign(p, { amp: 1.1, phase: mood.time * 16 + i * 2, legPhase: mood.time * 20 + i, legAmp: 1, yaw: 0.3 * Math.sin(mood.time * 5 + i), pitch: 0, jaw: 0, grab: 0, tuck: 0 });
      p.size = parent.size * (0.12 + 0.12 * smooth(0, 0.8, d));
      p.tint.copy(parent.tint);
      tv.set(Math.cos(a), body!.gait === 'swim' || body!.gait === 'pulse' ? 0.35 * Math.sin(i * 1.9) : 0, Math.sin(a));
      p.pos.copy(parent.pos).addScaledVector(tv, parent.size * (0.1 + 0.75 * d ** 0.8));
      if (body!.gait !== 'swim' && body!.gait !== 'pulse') p.pos.y -= body!.ride * (parent.size - p.size);
      if (body!.gait === 'stand' || body!.gait === 'pulse') p.quat.copy(parent.quat);
      else aim(tv.x, tv.y, tv.z, p.quat);
      self!.add(p);
    }
  }

  private other(w: World, c: Animal, mood: Mood): void {
    const kind = this.kinds.get(c.sp.id)!;
    const { look, flocks } = kind;
    const { pose } = this;
    this.anchor.at(c, pose.pos);
    const size = (pose.size = c.size);
    if (this.env.sight.lod(pose.pos, size) < 0) return;
    const v = Math.hypot(c.vx, c.vy, c.vz);
    const drive = cl(v / Math.max(0.1, c.sp.speed), 0, 1.6);
    const h = c.hue;
    pose.tint.setRGB(0.82 + 0.34 * h, 0.86 + 0.26 * ((h * 7.3) % 1), 0.84 + 0.3 * ((h * 3.9) % 1));
    pose.phase = c.phase;
    pose.yaw = cl((c.bend * size) / (v + size * 0.6), -0.9, 0.9);
    pose.pitch = 0;
    pose.jaw = 0.02 + (look.gape ?? 0.6) * c.jaw;
    pose.grab = 0.1 + 0.08 * Math.sin(mood.time * 0.8 + c.id) + 0.9 * c.jaw;
    pose.legPhase = c.phase * 1.5;
    pose.legAmp = Math.min(1.1, 0.1 + drive);
    const F = w.layout.field;
    if (look.gait === 'stand') {
      // The holdfast lies in the sediment: it reaches down to the lowest ground under its rim.
      let y = F.height(c.x, c.z);
      const r = size * 0.17;
      if (size > 2) for (let i = 0; i < 6; i++) y = Math.min(y, F.height(c.x + r * Math.cos(i * 1.047), c.z + r * Math.sin(i * 1.047)));
      pose.pos.y = y + (look.ride ?? 0) * size - Math.min(size, 20) * 0.006;
      this.rest(w, c.x, c.z, 1, 0, Math.min(size, 6), tw);
      tw.lerp(UP, size > 12 ? 0.75 : 0.25).normalize();
      pose.quat.setFromUnitVectors(UP, tw).multiply(tq.setFromAxisAngle(UP, c.hue * 6.28));
      pose.amp = 0;
      pose.yaw = 0;
    } else if (look.gait === 'pulse') {
      tv.set(c.vx, 1.6, c.vz).normalize();
      pose.quat.setFromUnitVectors(UP, tv).multiply(tq.setFromAxisAngle(UP, c.hue * 6.28));
      pose.amp = 0.75;
      pose.phase = c.phase * 1.3;
      pose.yaw = 0;
    } else if (c.sp.way === 'crawl') {
      const g = this.rest(w, c.x, c.z, c.hx, c.hz, size, tw, look.gait === 'creep' ? 1 : look.gait === 'walk' ? 0.35 : 0);
      pose.pos.y = g.y + (look.ride ?? 0.05) * size;
      pose.pitch = g.arch;
      aim(c.hx, g.climb * Math.hypot(c.hx, c.hz), c.hz, pose.quat, tw);
      pose.amp = 0.2 + 0.9 * drive;
    } else {
      aim(c.hx, c.hy, c.hz, pose.quat);
      pose.amp = 0.22 + 0.8 * drive;
    }
    slacken(c, pose, mood.dt, look.gait !== 'stand' && look.gait !== 'pulse');
    flocks[c.id % flocks.length]!.add(pose, this.env.sight);
  }

  dispose(): void {
    this.self?.dispose();
    for (const k of this.kinds.values()) for (const f of k.flocks) f.dispose();
    for (const m of this.motes) m.dispose();
    this.puffs.dispose();
    this.env.dispose();
    this.scene.environment?.dispose();
  }
}
