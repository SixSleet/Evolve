import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { breathe } from '../core/breath';
import { Filaments } from '../bio/filaments';
import { MicrobeSwarm, type Microbe } from '../bio/microbes';
import type { Environment } from '../env/environment';
import { createMat } from '../env/mat';
import { createSand } from '../env/sand';
import { wrapped } from '../env/scatter';
import { createVent } from '../env/vent';
import { lit } from '../gfx/lit';
import { LAYER, type Pipeline } from '../gfx/pipeline';
import { POISE, World, type Creature } from '../sim/world';
import { Actor, smooth } from './actor';
import { neighbour } from './micro-body';
import { MicroFamily } from './micro-family';
import { LooseDna } from './loose-dna';
import { Puffs, spilt } from './puffs';
import { aim, Anchor, type Mood, type Place, type StageView } from './stage-view';

const C = (r: number, g: number, b: number) => new THREE.Color(r, g, b);
const tv = new THREE.Vector3(), tw = new THREE.Vector3(), tb = new THREE.Vector3(), td = new THREE.Vector3(), ts = new THREE.Vector3();
const tq = new THREE.Quaternion();
const POISON: Record<string, THREE.Color> = { cyano: C(0.66, 0.4, 0.84), alga: C(0.9, 0.74, 0.26) }, SAP = C(0.8, 0.82, 0.66);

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

/** Other families: skin and what shows through it. */
const CLANS = [[C(1, 0.36, 0.24), C(1, 0.62, 0.3)], [C(0.86, 0.3, 0.86), C(1, 0.55, 0.72)], [C(1, 0.62, 0.14), C(1, 0.36, 0.2)]] as const, PALE = C(0.62, 0.64, 0.62), SPEAR = C(1.25, 1.05, 0.9);

const HEROES: Record<string, number> = { flagellate: 5, ciliate: 3, amoeba: 3, host: 4 };
/** Most viruses in the picture. */
const PHAGES = 110;

export class MicroView implements StageView {
  readonly framing = { distance: 7, lift: 0.3 };
  readonly pos: THREE.Vector3;
  readonly shown: THREE.Vector3;
  readonly centre: THREE.Vector3;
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
  private readonly family: MicroFamily;
  private readonly m = new THREE.Matrix4();

  private constructor(private readonly pipeline: Pipeline, readonly scene: THREE.Scene, readonly env: Environment, w: Place) {
    const world = env.world!;
    this.family = new MicroFamily(pipeline, scene, world);
    ({ pos: this.pos, shown: this.shown, centre: this.centre } = this.family.follow);
    this.fil = new Filaments(world, 3200, 34, 4);
    this.heroFil = new Filaments(world, 420, 84, 6);
    this.swarm = new MicrobeSwarm(pipeline, world, 1800);
    const geo = phageGeometry();
    const mat = lit(new THREE.MeshStandardMaterial({ color: C(0.95, 0.78, 0.86), roughness: 0.35, metalness: 0, flatShading: true }), wrapped({}));
    this.phages = new THREE.InstancedMesh(geo, mat, PHAGES);
    this.phages.frustumCulled = false;
    this.phages.layers.set(LAYER.opaque);
    this.puffs = new Puffs(pipeline, env.lamp!);
    this.purple = w.layout.rocks.filter((r) => r.kind === 'purple');
    scene.add(this.fil.mesh, this.heroFil.mesh, this.swarm.mesh, this.phages, this.puffs.mesh, this.dna.mesh);
    for (const [id, n] of Object.entries(HEROES)) {
      // Those that come later in the history of this place are ready too.
      if (!World.cast(w.lineage.id).some((sp) => sp.id === id)) continue;
      this.pool.set(id, Array.from({ length: n }, (_, i) => {
        const a = new Actor(pipeline, world, neighbour(id, 40 + i * 7), false);
        scene.add(a.cell.mesh);
        return a;
      }));
    }
  }

  static async create(pipeline: Pipeline, w: Place): Promise<MicroView> {
    const scene = new THREE.Scene();
    const make = w.stage.id === 'vent' ? createVent : w.stage.id === 'mat' ? createMat : createSand;
    const env = await make(pipeline, scene, w.layout);
    await breathe();
    return new MicroView(pipeline, scene, env, w);
  }

  adopt(w: World, genome: readonly string[], secs = 0, from?: StageView): void {
    this.family.adopt(w, genome, secs, from instanceof MicroView ? from.family : undefined);
  }

  update(w: World, camera: THREE.PerspectiveCamera, mood: Mood): void {
    const { anchor, fil, heroFil, family, framing } = this;
    anchor.follow(w, mood.lag);
    this.env.clock?.(w.clock);
    this.env.world!.uniforms.uPixel.value = (2 * Math.tan((camera.fov * Math.PI) / 360)) / this.pipeline.height;
    const swarm: Microbe[] = [];
    fil.begin();
    heroFil.begin();
    family.update(w, anchor, camera, mood, heroFil, fil, swarm);
    framing.distance = family.reach * family.scale(w);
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
        if (phages < PHAGES && d < 60) {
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
        // It draws itself up before it shoots forward.
        if (c.poise > 0) tw.addScaledVector(tv.set(c.hx, c.hy, c.hz), -0.3 * c.size * smooth(0, 1, 1 - c.poise / POISE)).addScaledVector(ts.set(-c.hz, 0, c.hx), 0.02 * c.size * Math.sin(mood.time * 47));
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
      case 'rival': {
        const [skin, core] = CLANS[c.shoal % CLANS.length]!, k = 1 - Math.max(0, c.health) / c.sp.health;
        swarm.push({ pos, quat, radius: c.size, half: 0.3, color: skin.clone().lerp(PALE, 0.75 * k), core: core.clone().lerp(PALE, 0.6 * k), density: 1.15 - 0.6 * k, seed: c.hue, glow: 0.08 + 0.35 * c.jaw });
        if (d > 46) break;
        // Spears all round, and further out while they are in somebody.
        const up = new THREE.Vector3(0, 1, 0).applyQuaternion(quat), out = new THREE.Vector3(0, 0, 1).applyQuaternion(quat);
        for (let i = 0; i < 8; i++) {
          const a = i * 2.4 + c.hue * 6, lean = 0.35 + (i / 8) * 1.5;
          const dir = fwd.clone().multiplyScalar(Math.cos(lean)).addScaledVector(up, Math.sin(lean) * Math.cos(a)).addScaledVector(out, Math.sin(lean) * Math.sin(a));
          fil.add({ base: pos.clone().addScaledVector(dir, c.size * 0.96).addScaledVector(fwd, c.size * 0.3 * Math.cos(lean)), dir, side: up, length: c.size * (0.34 + 0.55 * c.jaw * Math.abs(Math.sin(mood.time * 9 + i * 1.9 + c.hue * 9))), radius: 0.045 * c.size, amp: 0, waves: 0, rate: 0, phase: 0, mode: 2, color: SPEAR });
        }
        break;
      }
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
    this.family.dispose();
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
