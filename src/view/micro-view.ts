import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { CellBody, ORGANELLE, type Organelle } from '../bio/cell';
import { Filaments } from '../bio/filaments';
import { MicrobeSwarm, type Microbe } from '../bio/microbes';
import type { Environment } from '../env/environment';
import { createMat } from '../env/mat';
import { createSand } from '../env/sand';
import { wrapped } from '../env/scatter';
import { createVent } from '../env/vent';
import { lit } from '../gfx/lit';
import type { MicroWorld } from '../gfx/micro';
import { LAYER, type Pipeline } from '../gfx/pipeline';
import type { Creature, World } from '../sim/world';
import { microBody, neighbour, type MicroBody } from './micro-body';
import { LooseDna } from './loose-dna';
import { Puffs, spilt } from './puffs';
import { aim, Anchor, type Mood, type StageView } from './stage-view';

const C = (r: number, g: number, b: number) => new THREE.Color(r, g, b);
const tv = new THREE.Vector3(), tw = new THREE.Vector3(), tb = new THREE.Vector3(), td = new THREE.Vector3(), ts = new THREE.Vector3();
const tq = new THREE.Quaternion(), roll = new THREE.Quaternion();
const X = new THREE.Vector3(1, 0, 0);
const smooth = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };

interface ActorState {
  pos: THREE.Vector3;
  h: [number, number, number];
  size: number;
  phase: number;
  effort: number;
  bend: number;
  time: number;
  growth?: number;
  divide?: number;
  glow?: number;
  tint?: THREE.Color;
  /** Relative size of what is being digested, and how far that has got. */
  prey?: number;
  digest?: number;
  virus?: number;
  /** Hairs and arms drawn in, 0..1. How round that makes the body, and how thick a wall it builds. */
  shut?: number;
  round?: number;
  wall?: number;
  /** Gas vesicles filled beyond the usual, 0..1. */
  swell?: number;
}

/** How a cell closes itself off, by the gene that lets it. */
const SHUT: Record<string, { round: number; wall: number }> = {
  cyst: { round: 1, wall: 1 }, zygote: { round: 1, wall: 1 }, slow: { round: 0.8, wall: 0.3 }, shell: { round: 0, wall: 0 },
};
const POISON: Record<string, THREE.Color> = { cyano: C(0.66, 0.4, 0.84), alga: C(0.9, 0.74, 0.26) }, SAP = C(0.8, 0.82, 0.66);

/** A detailed cell with its appendages and companions. */
class Actor {
  readonly cell: CellBody;
  private angle = 0;
  private lastPhase = 0;
  private readonly fixed: Organelle[];
  private readonly quat = new THREE.Quaternion();
  private readonly centre = new THREE.Vector3();
  private readonly meal: Organelle = { kind: ORGANELLE.prey, pos: new THREE.Vector3(), radius: 0, axis: X.clone(), stretch: 1, color: C(0.62, 0.8, 0.5) };
  private readonly viral: Organelle[];

  constructor(pipeline: Pipeline, world: MicroWorld, readonly body: MicroBody, hero: boolean) {
    this.cell = new CellBody(pipeline, world, { ...body.form }, hero ? 24 : 18);
    this.fixed = body.organelles;
    this.viral = Array.from({ length: hero ? 7 : 0 }, (_, i) => {
      const a = i * 2.4, y = 1 - (2 * (i + 0.5)) / 7, r = Math.sqrt(1 - y * y);
      return { kind: ORGANELLE.granule, pos: new THREE.Vector3(y * 0.5, Math.cos(a) * r * 0.45, Math.sin(a) * r * 0.45), radius: 0, axis: X.clone(), stretch: 1, color: C(1, 0.35, 0.75) };
    });
  }

  draw(s: ActorState, camera: THREE.PerspectiveCamera, fil: Filaments, swarm: Microbe[]): void {
    const { body: b, cell } = this;
    const dp = s.phase - this.lastPhase;
    this.lastPhase = s.phase;
    if (Math.abs(dp) < 3) this.angle += dp * 0.22 * b.spin;
    aim(...s.h, this.quat).multiply(roll.setFromAxisAngle(X, this.angle));
    const r = s.size * b.scale;
    const grow = (s.growth ?? 0) * 0.38;
    this.centre.copy(b.at).multiplyScalar(s.size).applyQuaternion(this.quat).add(s.pos);

    const shut = s.shut ?? 0, ball = shut * (s.round ?? 1), f = cell.form, o = b.form;
    f.halfAxis = THREE.MathUtils.lerp(o.halfAxis + grow, 0.06 + grow * 0.4, ball);
    f.taperFront = o.taperFront * (1 - ball);
    f.taperRear = o.taperRear * (1 - ball);
    f.wobble = o.wobble * (1 - ball);
    f.wall = shut * (s.wall ?? 0);
    f.density = o.density * (1 + 0.5 * f.wall);
    cell.split = smooth(0.45, 0.95, s.growth ?? 0);
    cell.divide = s.divide ?? 0;
    cell.glow = s.glow ?? 0;
    if (s.tint) cell.glowTint.copy(s.tint);
    cell.bendZ = THREE.MathUtils.clamp(s.bend * 0.03, -0.14, 0.14) / (0.6 + cell.form.halfAxis);
    const list = (cell.organelles.length = 0, cell.organelles);
    for (const o of this.fixed) list.push(s.swell && o.kind === ORGANELLE.vacuole ? { ...o, radius: o.radius * (1 + 0.55 * s.swell) } : o);
    if (s.virus)
      for (const [i, o] of this.viral.entries()) {
        o.radius = 0.1 * smooth(i * 0.5, i * 0.5 + 1.5, s.virus);
        list.push(o);
      }
    const p = s.prey ?? 0;
    if (p > 0.01) {
      const k = s.digest ?? 1;
      const x = THREE.MathUtils.lerp(cell.form.halfAxis + 0.95, 0.12, smooth(0, 0.4, k));
      const rad = Math.min(0.55, p / b.scale) * (1 - 0.35 * k);
      this.meal.pos.set(x, 0, 0);
      this.meal.radius = rad;
      list.push(this.meal);
      cell.prey.set(x, 0, 0, k < 0.45 ? rad : 0);
    } else cell.prey.set(0, 0, 0, 0);

    for (let i = 0; i < 4; i++) {
      const pod = cell.pods[i]!, pods = b.pods * (1 - shut);
      if (pods <= 0.02) {
        pod.set(0, 0, 0, 0);
        continue;
      }
      // Arms push out in turn, more of them forwards when on the move.
      const w = s.time * (0.35 + 0.5 * s.effort) + i * 1.9;
      const e = smooth(-0.5, 0.9, Math.sin(w));
      const a = i * 1.7 + Math.floor((w + 1.57) / 6.283) * 2.3;
      const fwd = 0.4 + 0.5 * Math.min(1, s.effort);
      tv.set(fwd, Math.cos(a) * 0.42, Math.sin(a) * 0.8).normalize();
      const len = (0.75 + 1.15 * e * pods) * (1 + cell.form.halfAxis * 0.4);
      pod.set(tv.x * len, tv.y * len, tv.z * len, (0.34 + 0.12 * (1 - e)) * Math.min(1, pods * 2) * 0.8);
    }
    cell.mesh.visible = true;
    cell.update(this.centre, this.quat, r, camera);

    const near = shut < 0.95 && camera.position.distanceTo(s.pos) < s.size * 26 + 12;
    if (near)
      for (const f of b.hairs) {
        tb.copy(f.base);
        tb.x += Math.sign(tb.x) * grow * Math.min(1, Math.abs(f.base.x) / Math.max(0.3, b.form.halfAxis));
        if (s.divide && s.divide > 0.02) tb.x += Math.sign(tb.x) * s.divide * 0.95;
        tb.multiplyScalar(r).applyQuaternion(this.quat).add(this.centre);
        fil.add({
          base: tb, dir: td.copy(f.dir).applyQuaternion(this.quat), side: ts.copy(f.side).applyQuaternion(this.quat), length: f.length * r * (1 - shut), radius: f.radius * r,
          amp: f.amp * r, waves: f.waves, rate: 0, phase: f.phase + s.phase * f.rate + s.time * f.idle, mode: f.mode, color: f.color,
        });
      }
    for (const o of b.others)
      swarm.push({
        pos: o.pos.clone().multiplyScalar(s.size).applyQuaternion(this.quat).add(s.pos),
        quat: new THREE.Quaternion().setFromUnitVectors(X, tv.copy(o.axis).normalize()).premultiply(this.quat),
        radius: o.radius * s.size, half: o.half, color: o.color, core: o.core, density: o.density, seed: (o.pos.x * 7.13 + o.pos.y * 3.7) % 1, glow: (s.glow ?? 0) * 0.6,
      });
  }

  hide(): void {
    this.cell.mesh.visible = false;
  }
  dispose(): void {
    this.cell.mesh.removeFromParent();
    this.cell.dispose();
  }
}

/** Tailed virus: icosahedral head, contractile tail, six folded fibres. */
function phageGeometry(): THREE.BufferGeometry {
  const head = new THREE.IcosahedronGeometry(0.62, 0).scale(1, 1.18, 1).translate(0, 1.35, 0);
  const tail = new THREE.CylinderGeometry(0.13, 0.13, 1.1, 8, 1).translate(0, 0.15, 0).toNonIndexed();
  const plate = new THREE.CylinderGeometry(0.3, 0.3, 0.12, 6, 1).translate(0, -0.45, 0).toNonIndexed();
  const parts: THREE.BufferGeometry[] = [head, tail, plate];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * 6.283;
    const thigh = new THREE.CylinderGeometry(0.035, 0.035, 0.95, 4, 1).translate(0, 0.47, 0).rotateZ(-0.75).translate(0.2, -0.45, 0).rotateY(a).toNonIndexed();
    const shin = new THREE.CylinderGeometry(0.03, 0.02, 1.15, 4, 1).translate(0, -0.57, 0).rotateZ(0.32).translate(0.85, 0.24, 0).rotateY(a).toNonIndexed();
    parts.push(thigh, shin);
  }
  for (const g of parts) g.deleteAttribute('uv');
  const g = mergeGeometries(parts);
  g.computeVertexNormals();
  return g;
}

const HEROES: Record<string, number> = { flagellate: 5, ciliate: 3, amoeba: 3, host: 4 };

export class MicroView implements StageView {
  readonly framing = { distance: 7, lift: 0.3 };
  readonly pos = new THREE.Vector3();
  private readonly anchor = new Anchor();
  private readonly fil: Filaments;
  private readonly heroFil: Filaments;
  private readonly swarm: MicrobeSwarm;
  private readonly phages: THREE.InstancedMesh;
  private readonly puffs: Puffs;
  private readonly dna = new LooseDna();
  private readonly purple: World['layout']['rocks'];
  private readonly pool = new Map<string, Actor[]>();
  /** Animation time that each paralysed neighbour has missed. */
  private readonly missed = new WeakMap<Creature, number>();
  private player: Actor | null = null;
  private genome: readonly string[] = [];
  private cells = 1;
  private digestMax = 1;
  private readonly m = new THREE.Matrix4();

  private constructor(private readonly pipeline: Pipeline, readonly scene: THREE.Scene, readonly env: Environment, w: World) {
    const world = env.world!;
    this.fil = new Filaments(world, 1400, 34, 4);
    this.heroFil = new Filaments(world, 420, 84, 6);
    this.swarm = new MicrobeSwarm(pipeline, world, 900);
    const geo = phageGeometry();
    const mat = lit(new THREE.MeshStandardMaterial({ color: C(0.95, 0.78, 0.86), roughness: 0.35, metalness: 0, flatShading: true }), wrapped({}));
    this.phages = new THREE.InstancedMesh(geo, mat, 60);
    this.phages.frustumCulled = false;
    this.phages.layers.set(LAYER.opaque);
    this.puffs = new Puffs(pipeline, env.lamp!);
    this.purple = w.layout.rocks.filter((r) => r.kind === 'purple');
    scene.add(this.fil.mesh, this.heroFil.mesh, this.swarm.mesh, this.phages, this.puffs.mesh, this.dna.mesh);
    for (const [id, n] of Object.entries(HEROES)) {
      if (!w.creatures.some((c) => c.sp.id === id)) continue;
      this.pool.set(id, Array.from({ length: n }, (_, i) => {
        const a = new Actor(pipeline, world, neighbour(id, 40 + i * 7), false);
        scene.add(a.cell.mesh);
        return a;
      }));
    }
  }

  static async create(pipeline: Pipeline, w: World): Promise<MicroView> {
    const scene = new THREE.Scene();
    const make = w.stage.id === 'vent' ? createVent : w.stage.id === 'mat' ? createMat : createSand;
    return new MicroView(pipeline, scene, await make(pipeline, scene, w.layout), w);
  }

  adopt(w: World, genome: readonly string[]): void {
    this.genome = genome;
    this.cells = w.you.cells;
    this.player?.dispose();
    const body = microBody(w.lineage.id, genome, this.cells);
    this.player = new Actor(this.pipeline, this.env.world!, body, true);
    this.scene.add(this.player.cell.mesh);
    this.framing.distance = 7 + body.form.halfAxis * 2.6 * body.scale;
  }

  update(w: World, camera: THREE.PerspectiveCamera, mood: Mood): void {
    const { anchor, fil, heroFil } = this;
    if (w.you.cells !== this.cells) this.adopt(w, this.genome);
    anchor.follow(w, mood.lag);
    anchor.player(this.pos);
    const y = w.you;
    this.env.clock?.(w.clock);
    this.env.world!.uniforms.uPixel.value = (2 * Math.tan((camera.fov * Math.PI) / 360)) / this.pipeline.height;
    const swarm: Microbe[] = [];
    fil.begin();
    heroFil.begin();

    if (y.handling > this.digestMax || y.handling === 0) this.digestMax = Math.max(0.2, y.handling);
    if (this.player) {
      const dead = y.alive ? 0 : 1, act = w.posture?.id ?? '', fold = smooth(0, 1, w.fold), shut = SHUT[act];
      this.player.draw({
        pos: this.pos, h: [y.hx, y.hy, y.hz], size: w.traits.size, phase: y.phase, effort: y.effort, bend: y.bend, time: mood.time, growth: w.colony ? 0 : y.biomass, divide: mood.divide,
        glow: mood.pain + dead * 0.5, tint: mood.painTint, prey: w.held ? w.held.size / w.traits.size : y.prey, digest: w.held ? 0.3 : 1 - y.handling / this.digestMax, virus: y.virus,
        ...(shut ? { shut: fold, ...shut } : {}), ...(act === 'vesicles' ? { swell: fold } : {}),
      }, camera, heroFil, swarm);
    }
    this.threads(w, mood);

    this.neighbours(w, camera, mood, swarm);

    const amber = C(1, 0.74, 0.36), salt = C(0.72, 0.95, 1);
    const food = w.lineage.particles;
    let at = 0;
    for (const kind of food) {
      const col = kind.id === 'mineral' ? salt : amber;
      for (let i = 0; i < kind.count; i++) {
        const p = w.particles[at++]!;
        anchor.at(p, tv);
        if (tv.distanceToSquared(camera.position) > 46 * 46) continue;
        swarm.push({ pos: tv.clone(), quat: tq.identity().clone(), radius: p.r * 1.25, half: kind.id === 'mineral' ? 0 : p.seed * 0.9, color: col, core: col, density: 1.5, seed: p.seed, glow: 0.35 });
      }
    }
    for (const [i, r] of this.purple.entries()) {
      anchor.at(r, tv);
      if (tv.distanceToSquared(camera.position) > 62 * 62) continue;
      const t = mood.time * 0.3 + i;
      tv.add(tw.set(Math.sin(t), Math.sin(t * 0.7 + 2) * 0.6, Math.cos(t * 0.8)).multiplyScalar(0.5));
      swarm.push({ pos: tv.clone(), quat: aim(Math.cos(r.spin + t * 0.2), Math.sin(t * 0.5) * 0.6, Math.sin(r.spin + t * 0.2), tq).clone(), radius: r.size * 0.24, half: 0.75, color: C(0.78, 0.2, 0.62), core: C(1, 0.94, 0.62), density: 1.5, seed: (r.variant % 97) / 97, glow: 0.12 });
    }
    this.dna.begin();
    for (const f of w.finds) {
      anchor.at(f, tv);
      if (tv.distanceToSquared(camera.position) > 90 * 90) continue;
      // Enzymes in the water take it apart.
      const whole = 1 - smooth(0.2, 3, f.going ?? 0);
      this.dna.add(tv, 3.6 * whole, f.seed, f.part, mood.time);
      // What is left of its owner.
      if (whole > 0.5) swarm.push({ pos: tv.clone(), quat: aim(f.hx, 0.3, f.hz, tq).clone(), radius: 0.62, half: 0.9, color: C(0.6, 0.68, 0.72), core: C(0.7, 0.78, 0.8), density: 0.3, seed: f.seed, glow: 0.15 });
    }
    this.dna.end();
    this.swarm.update(swarm, camera.position);
    fil.end();
    heroFil.end();

    const { puffs } = this;
    puffs.begin();
    // Water this thick has no eddies: only what is let out of a cell drifts about.
    for (const t of w.traces) if (t.kind === 'spill') puffs.trace(t, anchor.at(t, tv), spilt(t));
    for (const t of w.traces) if (t.kind === 'cloud' || t.kind === 'blood') puffs.trace(t, anchor.at(t, tv), t.kind === 'cloud' ? (POISON[w.lineage.id] ?? SAP) : SAP, t.kind === 'cloud' ? 0.8 : 0.6);
    puffs.end(camera);
  }

  /** What shoots out, reels in or holds on. */
  private threads(w: World, mood: Mood): void {
    const { heroFil, anchor, pos } = this, R = w.traits.size;
    const pull = (to: { x: number; y: number; z: number }, i: number, k: number, o: { radius: number; amp: number; fan: number; color: THREE.Color }) => {
      anchor.at(to, tw);
      const d = td.subVectors(tw, pos).length();
      if (d > R * 16 || d < R * 0.5) return;
      td.divideScalar(d);
      ts.set(Math.sin(i * 2.4 + 0.5), Math.cos(i * 2.4 + 0.5), Math.sin(i * 4.1)).addScaledVector(td, -td.dot(ts)).normalize();
      tb.copy(pos).addScaledVector(td, R * 0.8).addScaledVector(ts, R * o.fan);
      tw.addScaledVector(ts, R * o.fan * 0.45).sub(tb);
      const length = tw.length();
      heroFil.add({ base: tb, dir: td.copy(tw).divideScalar(length), side: ts.addScaledVector(td, -td.dot(ts)).normalize(), length: length * k, radius: o.radius * R, amp: o.amp * R, waves: 1, rate: 0, phase: i * 1.7 + mood.time * 3, mode: 2, color: o.color });
    };
    for (const t of w.traces) {
      if (!t.to) continue;
      const k = t.age / t.life;
      // Harpoons are out within a thousandth of a second, threads take their time.
      if (t.kind === 'dart') for (let i = 0; i < 9; i++) pull(t.to, i, smooth(0, 0.1, k) * (1 - smooth(0.7, 1, k)), { radius: 0.03, amp: 0.02, fan: 0.5, color: C(1.3, 1.3, 1.1) });
      else if (t.kind === 'reel') pull(t.to, t.seed * 40, smooth(0, 0.16, k) * (1 - smooth(0.85, 1, k)), { radius: 0.026, amp: 0.5 * (1 - k), fan: 0.3, color: C(1.1, 1, 0.8) });
    }
    for (const f of w.finds) if (f.part > 0) for (let i = 0; i < 3; i++) pull(f, i * 2.1 + 1, smooth(0, 0.3, f.part), { radius: 0.022, amp: 0.16, fan: 0.25, color: C(0.8, 1.15, 1.5) });
    if (w.partner && w.linked > 0) for (let i = 0; i < 2; i++) pull(w.partner, i * 3, smooth(0, 0.2, w.linked), { radius: 0.055 - i * 0.02, amp: 0.12, fan: 0.12, color: C(0.8, 1.05, 1.4) });
  }

  /** Paralysed cells stop beating, and take up where they left off. */
  private clock(c: Creature, mood: Mood): number {
    const m = (this.missed.get(c) ?? 0) + (c.numb > 0 ? mood.dt : 0);
    if (m > 0) this.missed.set(c, m);
    return mood.time - m;
  }

  private neighbours(w: World, camera: THREE.PerspectiveCamera, mood: Mood, swarm: Microbe[]): void {
    const { anchor, fil } = this;
    let phages = 0;
    const heroes = new Map<string, { c: Creature; d: number }[]>();
    for (const c of [...w.creatures, ...w.remains]) {
      anchor.at(c, tw);
      const d = tw.distanceTo(camera.position);
      if (d > 95) continue;
      const id = c.sp.id;
      if (this.pool.has(id)) {
        const l = heroes.get(id) ?? [];
        l.push({ c, d });
        heroes.set(id, l);
        continue;
      }
      if (id === 'phage') {
        if (phages < 60 && d < 60) {
          tq.setFromEuler(new THREE.Euler(Math.sin(c.phase * 0.9 + c.id) * 2, c.phase * 0.5 + c.id, Math.cos(c.phase * 0.7 + c.id * 2) * 2));
          this.phages.setMatrixAt(phages++, this.m.compose(tw, tq, tv.setScalar(c.size * 1.7)));
        }
        continue;
      }
      if (d > 72) continue;
      this.small(c, d, mood, swarm);
    }
    this.phages.count = phages;
    this.phages.instanceMatrix.needsUpdate = true;

    for (const [id, actors] of this.pool) {
      const near = (heroes.get(id) ?? []).sort((a, b) => a.d - b.d);
      actors.forEach((a, i) => {
        const e = near[i];
        if (!e) {
          a.hide();
          return;
        }
        const c = e.c;
        anchor.at(c, tw);
        a.draw({
          pos: tw.clone(), h: [c.hx, c.hy, c.hz], size: c.size, phase: c.phase, effort: c.numb > 0 ? 0 : c.state === 'hunt' || c.state === 'flee' ? 1.4 : 0.6, bend: c.bend, time: this.clock(c, mood) + c.id * 1.7,
          prey: c.jaw > 0.05 ? 0.3 * c.jaw : 0, digest: 1 - c.jaw * 0.8,
        }, camera, fil, swarm);
      });
      for (const e of near.slice(actors.length)) {
        const c = e.c;
        if (e.d > 80) continue;
        anchor.at(c, tw);
        swarm.push({ pos: tw.clone(), quat: aim(c.hx, c.hy, c.hz, tq).clone(), radius: c.size, half: 0.4, color: C(0.8, 0.8, 0.7), core: C(0.7, 0.62, 0.9), density: 0.4, seed: c.hue, glow: 0 });
      }
    }
  }

  private small(c: Creature, d: number, mood: Mood, swarm: Microbe[]): void {
    const { fil } = this;
    const id = c.sp.id, time = this.clock(c, mood);
    const quat = aim(c.hx, c.hy, c.hz, tq).clone();
    const fwd = td.set(c.hx, c.hy, c.hz).clone();
    const pos = tw.clone();
    const tail = (length: number, radius: number, amp: number, color: THREE.Color, mode = 0, half = 0, n = 1) => {
      if (d > 40) return;
      for (let i = 0; i < n; i++) {
        const side = ts.set(0, 1, 0).applyQuaternion(quat).clone();
        const s = n === 1 ? 0 : (2 * i) / (n - 1) - 1;
        const lateral = new THREE.Vector3(0, 0, s).applyQuaternion(quat);
        const front = mode === 1;
        fil.add({
          base: pos.clone().addScaledVector(fwd, (front ? 1 : -1) * c.size * (half + 0.92)).addScaledVector(lateral, c.size * 0.15), dir: fwd.clone().multiplyScalar(front ? 0.6 : -1).addScaledVector(lateral, front ? 0.9 : 0.42).addScaledVector(side, front ? 0 : (0.5 - Math.abs(s)) * 0.4).normalize(),
          side: front ? lateral : side, length: length * c.size, radius: radius * c.size, amp: amp * c.size, waves: front ? 1.1 : 2.6, rate: 0, phase: c.phase * 6 + time * 6 + c.hue * 9 + i * 3.14, mode, color,
        });
      }
    };
    const one = (radius: number, half: number, color: THREE.Color, core: THREE.Color, density: number, p = pos) =>
      swarm.push({ pos: p, quat, radius, half, color, core, density, seed: c.hue, glow: 0 });
    switch (id) {
      case 'coccus':
        one(c.size, 0, C(0.95, 0.74, 0.52), C(0.95, 0.72, 0.5), 0.95);
        if (c.hue > 0.45) one(c.size * 0.96, 0, C(0.95, 0.74, 0.52), C(0.95, 0.72, 0.5), 0.95, pos.clone().addScaledVector(fwd, c.size * 1.7));
        break;
      case 'chain':
        for (let i = 0; i < 6; i++) {
          const bend = Math.sin(c.phase * 0.2 + i * 0.7) * 0.25 * i;
          one(c.size, 0.18, C(0.2, 0.78, 0.6), C(0.12, 0.62, 0.4), 1.25, pos.clone().addScaledVector(fwd, -i * c.size * 1.85).add(ts.set(0, bend * 0.4, bend).applyQuaternion(quat).multiplyScalar(c.size)));
        }
        break;
      case 'partner':
        one(c.size, 1.1, C(0.5, 0.74, 0.95), C(0.55, 0.7, 1), 1);
        break;
      case 'aerobe':
        one(c.size, 1.25, C(1, 0.58, 0.34), C(1, 0.42, 0.24), 1.2);
        tail(4.6, 0.05, 0.34, C(1, 0.85, 0.7), 0, 1.25, 3);
        break;
      case 'greenAlga':
        one(c.size, 0.18, C(0.42, 0.86, 0.3), C(0.16, 0.74, 0.12), 1.35);
        tail(2.8, 0.05, 0.4, C(0.95, 1, 0.9), 1, 0.18, 2);
        break;
      default: {
        // Rods of many kinds.
        const warm = c.hue;
        const half = 0.8 + 1.5 * warm;
        one(c.size, half, C(0.6 + 0.35 * warm, 0.84 - 0.1 * warm, 0.8 - 0.3 * warm), C(0.95, 0.75, 0.55), 0.8);
        if (c.hue > 0.35) tail(4.4, 0.045, 0.34, C(0.92, 0.96, 0.95), 0, half, 3);
      }
    }
  }

  dispose(): void {
    this.player?.dispose();
    for (const l of this.pool.values()) for (const a of l) a.dispose();
    this.fil.dispose();
    this.heroFil.dispose();
    this.puffs.dispose();
    this.dna.dispose();
    this.swarm.mesh.geometry.dispose();
    this.swarm.mesh.material.dispose();
    this.phages.geometry.dispose();
    (this.phages.material as THREE.Material).dispose();
    this.phages.dispose();
    this.env.dispose();
    this.scene.environment?.dispose();
  }
}
