import * as THREE from 'three';
import { restPose } from '../bio/creature';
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
import { POISE, World, type Creature as Animal, type Trace } from '../sim/world';
import { coil, slacken } from './gesture';
import { earlyScorpion, type Gait } from './macro-body';
import { lie, MacroFamily } from './macro-family';
import { SPRING } from '../bio/relics';
import { Puffs, spilt } from './puffs';
import { aim, Anchor, type Mood, type Place, type StageView } from './stage-view';

const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const UP = new THREE.Vector3(0, 1, 0);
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
  readonly framing: { distance: number; lift: number; tilt: number };
  readonly pos: THREE.Vector3;
  readonly shown: THREE.Vector3;
  readonly centre: THREE.Vector3;
  private readonly anchor = new Anchor();
  private readonly motes: Motes[] = [];
  private readonly puffs: Puffs;
  /** Hot springs large enough to steam. */
  private readonly springs: World['layout']['rocks'];
  private readonly family: MacroFamily;
  private readonly theirs = restPose();

  private constructor(private readonly pipeline: Pipeline, readonly scene: THREE.Scene, readonly env: Marine, private readonly kinds: ReadonlyMap<string, Kind>, w: Place) {
    this.family = new MacroFamily(pipeline, scene, env);
    this.framing = this.family.framing;
    ({ pos: this.pos, shown: this.shown, centre: this.centre } = this.family.follow);
    this.puffs = new Puffs(pipeline, env.lamp!);
    this.springs = w.layout.rocks.filter((r) => r.kind === 'sinter' && r.size > 12);
    scene.add(this.puffs.mesh);
    for (const p of w.lineage.particles)
      if (p.id === 'plankton' || p.id === 'detritus') {
        const m = new Motes(p.id, p.count, env.light);
        scene.add(m.mesh);
        this.motes.push(m);
      }
  }

  static async create(pipeline: Pipeline, w: Place): Promise<MacroView> {
    const scene = new THREE.Scene();
    const { id } = w.stage;
    const env = id === 'delta' ? await createDelta(pipeline, scene, w.layout, w.lineage.id === 'arachnid') : await createMarine(pipeline, scene, id as 'seafloor' | 'cambrian' | 'reef', w.layout, w.stage.ceiling);
    // Everyone who ever lives here gets a body now, and there is room for a few that have just died.
    const kinds = new Map<string, Kind>();
    for (const sp of World.cast(w.lineage.id)) {
      const look = LOOKS[id as keyof typeof LOOKS][sp.id], flocks: Flock[] = [];
      if (!look) throw new Error(`No body for ${sp.id}`);
      for (const m of look.makers) flocks.push(await Flock.create(pipeline, scene, m, sp.count + 4, env.light, look.texture ?? 512));
      kinds.set(sp.id, { look, flocks });
    }
    return new MacroView(pipeline, scene, env, kinds, w);
  }

  adopt(w: World, genome: readonly string[], secs = 0): void {
    this.family.adopt(w, genome, secs);
  }

  update(w: World, camera: THREE.PerspectiveCamera, mood: Mood): void {
    const { anchor, env } = this;
    anchor.follow(w, mood.lag);
    env.clock?.(w.clock);
    env.graze(w);
    env.sight.look(camera, this.pipeline.height);
    this.family.update(w, anchor, camera, mood);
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

  private other(w: World, c: Animal, mood: Mood): void {
    const kind = this.kinds.get(c.sp.id)!;
    const { look, flocks } = kind;
    const pose = this.theirs;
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
      lie(w, c.x, c.z, 1, 0, Math.min(size, 6), tw);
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
      const g = lie(w, c.x, c.z, c.hx, c.hz, size, tw, look.gait === 'creep' ? 1 : look.gait === 'walk' ? 0.35 : 0);
      pose.pos.y = g.y + (look.ride ?? 0.05) * size;
      pose.pitch = g.arch;
      aim(c.hx, g.climb * Math.hypot(c.hx, c.hz), c.hz, pose.quat, tw);
      pose.amp = 0.2 + 0.9 * drive;
    } else {
      aim(c.hx, c.hy, c.hz, pose.quat);
      pose.amp = 0.22 + 0.8 * drive;
    }
    if (c.poise > 0) coil(c.id, 1 - c.poise / POISE, c, pose, mood.time, look.gait === 'swim');
    slacken(c, pose, mood.dt, look.gait !== 'stand' && look.gait !== 'pulse');
    flocks[c.id % flocks.length]!.add(pose, this.env.sight);
  }

  dispose(): void {
    this.family.dispose();
    for (const k of this.kinds.values()) for (const f of k.flocks) f.dispose();
    for (const m of this.motes) m.dispose();
    this.puffs.dispose();
    this.env.dispose();
    this.scene.environment?.dispose();
  }
}
