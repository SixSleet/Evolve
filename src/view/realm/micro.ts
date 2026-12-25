/** Crowds of cells seen from above. Far away each is a simple body with its colours, close by it is drawn in full. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { ORGANELLE } from '../../bio/cell';
import { Filaments } from '../../bio/filaments';
import { MicrobeSwarm, type Microbe } from '../../bio/microbes';
import { breathe } from '../../core/breath';
import type { Environment } from '../../env/environment';
import { createMat } from '../../env/mat';
import { createSand } from '../../env/sand';
import { wrapped } from '../../env/scatter';
import { createVent } from '../../env/vent';
import { lit } from '../../gfx/lit';
import { LAYER, type Pipeline } from '../../gfx/pipeline';
import type { Layout } from '../../sim/layout';
import type { Clade } from '../../sim/realm/clade';
import { HUNTERS } from '../../sim/realm/hunters';
import type { Realm } from '../../sim/realm/realm';
import type { StageId } from '../../sim/stages';
import { Actor } from '../actor';
import { aim } from '../aim';
import { LooseDna } from '../loose-dna';
import { microBody, neighbour, type Hair, type MicroBody, type Satellite } from '../micro-body';
import { left, type Body } from './crowd';
import { Ground } from './ground';
import type { MapCamera } from './map-camera';
import { RealmScene, type Moment } from './scene';
import { SIDES, type Side } from './sides';

const C = (r: number, g: number, b: number) => new THREE.Color(r, g, b);
const cl = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const smooth = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const X = new THREE.Vector3(1, 0, 0);
const tv = new THREE.Vector3(), tq = new THREE.Quaternion(), tr = new THREE.Quaternion(), base = new THREE.Vector3(), dir = new THREE.Vector3(), side = new THREE.Vector3(), tm = new THREE.Matrix4();
const SICK = C(0.62, 0.6, 0.36), WHITE = C(1, 1, 1), PALE = C(0.55, 0.57, 0.54), FLASH = C(0.5, 0.85, 1.3);

/** So many are drawn in full when the lens is close, from this distance on. */
const ACTORS = 9, CLOSE = 30;
/** Most cells and parts of cells in one picture, hairs, and viruses. */
const CELLS = 3600, HAIRS = 3000, PHAGES = 90, SHADES = 900;

interface Piece { pos: THREE.Vector3; quat: THREE.Quaternion; radius: number; half: number; color: THREE.Color; core: THREE.Color; density: number; seed: number }
/** What everybody of a species looks like. */
interface Skin {
  key: string;
  body: MicroBody;
  pieces: Piece[];
  /** Hairs that show what it is, the most telling first. */
  hairs: Hair[];
  size: number;
  spin: number;
}

/** The body the genes make, in the colours of its side. */
function dye(body: MicroBody, s: Side): MicroBody {
  const f = body.form, form = { ...f, tint: f.tint.clone().lerp(s.skin, 0.6), rim: f.rim.clone().lerp(s.skin, 0.55), absorb: f.absorb.clone().lerp(C(1 - 0.8 * Math.min(1, s.skin.r), 1 - 0.8 * Math.min(1, s.skin.g), 1 - 0.8 * Math.min(1, s.skin.b)), 0.6), nucleoidColor: f.nucleoidColor.clone().lerp(s.core, 0.4) };
  return { ...body, form, others: body.others.map((o) => ({ ...o, color: o.color.clone().lerp(s.skin, 0.62), core: o.core.clone().lerp(s.core, 0.3) })) };
}
function skinOf(c: Clade): Skin {
  const s = SIDES[c.look]!, body = dye(microBody(c.lineage, c.run.genome), s), { form } = body;
  // What it holds inside shows through: green for those that live on light, orange for grains of sulfur, and so on.
  const inside = s.core.clone();
  let n = 0;
  for (const o of body.organelles) if (o.kind === ORGANELLE.thylakoid || o.kind === ORGANELLE.chloroplast || o.kind === ORGANELLE.granule) n++, inside.lerp(o.color, 0.35);
  const parts: (Satellite & { at?: true })[] = [{ pos: body.at.clone(), axis: X.clone(), radius: body.scale, half: form.halfAxis, color: s.skin.clone().lerp(form.tint, 0.35), core: inside, density: cl(0.72 + 0.28 * form.density, 0.8, 1.35) }];
  // The largest of the others: too many make no difference from up here.
  const others = [...body.others].sort((a, b) => b.radius - a.radius).slice(0, body.others.length > 30 ? 40 : 9).filter((o) => o.radius > 0.07);
  const pieces = [...parts, ...others].map((o, i): Piece => ({ pos: o.pos.clone(), quat: new THREE.Quaternion().setFromUnitVectors(X, tv.copy(o.axis).normalize()), radius: o.radius, half: o.half, color: o.color, core: o.core, density: o.density, seed: (i * 0.618) % 1 }));
  const long = body.hairs.filter((h) => h.length > 1.05 || h.mode < 2), short = body.hairs.filter((h) => !long.includes(h)), step = Math.max(1, Math.floor(short.length / 14));
  return { key: c.run.genome.join(), body, pieces, hairs: [...long.slice(0, 12), ...short.filter((_, i) => i % step === 0).slice(0, 14)], size: cl(c.traits.size, 0.85, 1.55), spin: body.spin };
}
/** Those who live here anyway: simple cells of the place. */
function local(stage: StageId, k: number): Skin {
  const w = SIDES[1]!, piece = (pos: THREE.Vector3, radius: number, half: number, color: THREE.Color, core: THREE.Color, density = 0.95): Piece => ({ pos, quat: new THREE.Quaternion(), radius, half, color: color.lerp(w.skin, 0.45), core: core.lerp(w.core, 0.3), density, seed: pos.x * 0.37 % 1 });
  const V = (x: number, y = 0, z = 0) => new THREE.Vector3(x, y, z);
  const body = neighbour('flagellate', 3);
  const kinds: Record<string, Piece[][]> = {
    vent: [[piece(V(-0.8), 0.86, 0, C(0.95, 0.74, 0.52), C(0.95, 0.72, 0.5)), piece(V(0.8), 0.84, 0, C(0.95, 0.74, 0.52), C(0.95, 0.72, 0.5))], [piece(V(0), 0.62, 1.9, C(0.8, 0.8, 0.62), C(0.95, 0.75, 0.55))]],
    mat: [Array.from({ length: 6 }, (_, i) => piece(V(2.9 - i * 1.18, 0, Math.sin(i * 0.8) * 0.22), 0.64, 0.18, C(0.3, 0.7, 0.5), C(0.12, 0.62, 0.4), 1.2)), [piece(V(0), 0.7, 1.2, C(0.8, 0.45, 0.62), C(0.8, 0.4, 0.6))]],
    sand: [[piece(V(0), 0.95, 0.18, C(0.5, 0.84, 0.36), C(0.16, 0.74, 0.12), 1.35)], [piece(V(0), 0.55, 1.7, C(0.72, 0.6, 0.3), C(0.5, 0.42, 0.12), 1.3)]],
  };
  const list = kinds[stage] ?? kinds.vent!;
  return { key: '', body, pieces: list[k % list.length]!, hairs: [], size: 0.92, spin: 0.4 };
}

/** Tailed virus: icosahedral head, contractile tail, six folded fibres. */
function phageGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [
    new THREE.IcosahedronGeometry(0.62, 0).scale(1, 1.18, 1).translate(0, 1.35, 0),
    new THREE.CylinderGeometry(0.13, 0.13, 1.1, 8, 1).translate(0, 0.15, 0).toNonIndexed(),
    new THREE.CylinderGeometry(0.3, 0.3, 0.12, 6, 1).translate(0, -0.45, 0).toNonIndexed(),
  ];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * 6.283;
    parts.push(
      new THREE.CylinderGeometry(0.05, 0.05, 0.95, 4, 1).translate(0, 0.47, 0).rotateZ(-0.75).translate(0.2, -0.45, 0).rotateY(a).toNonIndexed(),
      new THREE.CylinderGeometry(0.045, 0.03, 1.15, 4, 1).translate(0, -0.57, 0).rotateZ(0.32).translate(0.85, 0.24, 0).rotateY(a).toNonIndexed(),
    );
  }
  for (const g of parts) g.deleteAttribute('uv');
  const g = mergeGeometries(parts);
  g.computeVertexNormals();
  return g;
}

export class MicroRealm extends RealmScene {
  private readonly swarm: MicrobeSwarm;
  private readonly fil: Filaments;
  private readonly phages: THREE.InstancedMesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
  private readonly dna = new LooseDna();
  /** Never drawn itself: it only throws the shadows of the crowd on the ground. */
  private readonly shade: THREE.InstancedMesh<THREE.IcosahedronGeometry, THREE.MeshBasicMaterial>;
  private readonly skins: (Skin | null)[] = [];
  private readonly locals: Skin[];
  private readonly pool: Microbe[] = [];
  private used = 0;
  private readonly actors: { a: Actor; id: number; skin: string }[] = [];
  private readonly beasts = new Map<string, Actor[]>();
  private readonly haze: number;
  private readonly frustum = new THREE.Frustum();
  private readonly ball = new THREE.Sphere();

  private constructor(pipeline: Pipeline, scene: THREE.Scene, env: Environment, ground: Ground, private readonly stage: StageId) {
    super(pipeline, scene, env, ground, (lift, c) => (c === 1 ? 0.9 + 1.4 * lift : 1.2 + 3.4 * lift), () => true);
    const world = env.world!;
    this.haze = world.haze.value;
    // Pale grains fill the picture from up here.
    if (stage === 'sand') this.gain = 0.86;
    this.swarm = new MicrobeSwarm(pipeline, world, CELLS);
    this.fil = new Filaments(world, HAIRS, 22, 4);
    this.locals = [local(stage, 0), local(stage, 1)];
    this.phages = new THREE.InstancedMesh(phageGeometry(), lit(new THREE.MeshStandardMaterial({ color: C(0.95, 0.5, 0.78), emissive: C(0.16, 0.03, 0.1), roughness: 0.35, flatShading: true }), { ...wrapped({}), land: false }), PHAGES);
    this.phages.frustumCulled = false;
    this.phages.layers.set(LAYER.opaque);
    this.shade = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.94, 1), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }), SHADES);
    this.shade.frustumCulled = false;
    this.shade.castShadow = true;
    this.shade.layers.set(LAYER.opaque);
    scene.add(this.swarm.mesh, this.fil.mesh, this.phages, this.dna.mesh, this.shade);
    for (const k of HUNTERS[stage]) this.beasts.set(k.id, [0, 1].map((i) => {
      const a = new Actor(pipeline, world, neighbour(k.id, 40 + i * 7), false);
      a.hide();
      scene.add(a.cell.mesh);
      return a;
    }));
  }
  static async create(pipeline: Pipeline, stage: StageId, layout: Layout): Promise<MicroRealm> {
    const scene = new THREE.Scene(), env = await (stage === 'vent' ? createVent : stage === 'mat' ? createMat : createSand)(pipeline, scene, layout);
    await breathe();
    return new MicroRealm(pipeline, scene, env, new Ground(layout), stage);
  }

  dress(_r: Realm, c: number): void {
    this.skins[c] = null;
  }
  private skin(r: Realm, b: Body): Skin {
    const { c } = b.u;
    return c === 1 ? this.locals[Math.floor(b.u.seed * 7) % 5 === 0 ? 1 : 0]! : (this.skins[c] ??= skinOf(this.shown(r, c)));
  }
  private cell(): Microbe {
    const i = this.used++;
    return (this.pool[i] ??= { pos: new THREE.Vector3(), quat: new THREE.Quaternion(), radius: 1, half: 0, color: new THREE.Color(), core: new THREE.Color(), density: 1, seed: 0, glow: 0 });
  }

  protected clear(r: Realm, cam: MapCamera, m: Moment): void {
    const world = this.env.world!;
    this.clock(r, m);
    // From afar as clear as from close by: a map has to be read.
    world.haze.value = this.haze * Math.min(1, 13 / cam.dist) * (1 + 0.8 * this.cold);
    world.uniforms.uPixel.value = (2 * Math.tan((cam.camera.fov * Math.PI) / 360)) / this.pipeline.height;
    if (this.stage !== 'vent') return;
    // The hotter a vent, the more it glows.
    this.ground.layout.plumes.forEach((p, i) => {
      const spot = r.places.find((q) => q.plume === p)!, turn = r.turns.at(spot.i).find((t) => t.state === 'on')?.kind.id;
      world.plumes[i]!.w = 0.05 + 0.1 * cl((spot.asks.heat! - 60) / 52) * (turn === 'fade' ? 0.2 : turn === 'surge' ? 2.1 : 1);
    });
  }

  protected draw(r: Realm, cam: MapCamera, m: Moment): void {
    const { fil, crowd, frustum, ball } = this, { camera } = cam, eye = camera.position;
    this.used = this.shade.count = 0;
    fil.begin();
    frustum.setFromProjectionMatrix(tm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    const near = cam.dist < CLOSE + 6 ? this.nearest(cam) : new Set<Body>(), hairy = smooth(82, 50, cam.dist);
    for (const b of crowd.list) {
      if (b.seen < 0.03) continue;
      ball.center.set(b.x, b.y, b.z);
      ball.radius = 6;
      if (near.has(b) || !frustum.intersectsSphere(ball)) continue;
      this.one(r, b, eye, m, hairy);
    }
    this.close(r, near, cam, m);
    this.hunt(r, cam, m);
    this.swarm.update(this.pool.slice(0, this.used), eye);
    this.shade.instanceMatrix.needsUpdate = true;
    fil.end();
    this.plague(r, cam, m);
    this.dna.begin();
    for (const p of r.places) if (p.perk === 'dna' && r.known[p.i] && r.seen[p.i]) {
      cam.near(p.x, this.ground.top(p.x, p.z) + 5.5, p.z, tv);
      if (tv.distanceTo(cam.at) < 90) this.dna.add(tv, 4.2, 0.37 + p.i, 0, m.time);
    }
    this.dna.end();
  }

  /** Those in the middle of the picture. */
  private nearest(cam: MapCamera): Set<Body> {
    const l: { b: Body; d: number }[] = [];
    for (const b of this.crowd.list) {
      if (b.u.c === 1 || b.gone || b.seen < 0.5) continue;
      const d = (b.x - cam.at.x) ** 2 + (b.z - cam.at.z) ** 2;
      if (d < 260) l.push({ b, d });
    }
    return new Set(l.sort((a, b) => a.d - b.d).slice(0, ACTORS).map((o) => o.b));
  }

  /** Where it is drawn, and which way it faces. */
  private pose(b: Body, m: Moment, pos: THREE.Vector3, q: THREE.Quaternion, spin: number): void {
    const { u } = b, t = m.time + u.seed * 50, s = 0.32 * b.bite * Math.sin(m.time * 9 + u.seed * 40);
    pos.set(b.x + Math.cos(b.h) * s + 0.14 * Math.sin(t * 0.9), b.y + 0.2 * Math.sin(t * 1.3), b.z + Math.sin(b.h) * s + 0.14 * Math.cos(t * 0.8));
    aim(Math.cos(b.h), 0.1 * Math.sin(t * 0.7), Math.sin(b.h), q);
    q.multiply(tr.setFromAxisAngle(X, b.phase * 0.24 * spin));
  }
  private one(r: Realm, b: Body, eye: THREE.Vector3, m: Moment, hairy: number): void {
    const { u } = b, skin = this.skin(r, b), pos = base, q = tq, alive = left(b);
    this.pose(b, m, pos, q, skin.spin);
    // Whoever bursts swells first, whoever starves shrinks away.
    const swell = b.gone ? (b.starved ? 0.35 + 0.65 * alive : 1 + 0.6 * (1 - alive)) : 1, size = skin.size * (0.92 + 0.16 * u.seed) * smooth(0, 1, 0.25 + 0.75 * b.grown) * swell * b.seen * (1 + 0.16 * b.flash);
    const shut = u.shut > r.time, weak = 1 - cl(u.hp), ill = u.ill > 0 && !b.gone, hit = b.hurt < 0.4 ? 1 - b.hurt / 0.4 : 0, odd = 0.86 + 0.28 * ((u.seed * 7.3) % 1);
    if (this.shade.count < SHADES && !b.gone) {
      const o = skin.pieces[0]!;
      this.shade.setMatrixAt(this.shade.count++, tm.compose(pos, tr.copy(q).multiply(o.quat), dir.set(1 + o.half, 1, 1).multiplyScalar(o.radius * size)));
    }
    for (const [i, o] of skin.pieces.entries()) {
      if (this.used >= CELLS) return;
      const c = this.cell();
      c.pos.copy(o.pos).multiplyScalar(size).applyQuaternion(q).add(pos);
      c.quat.copy(q).multiply(o.quat);
      c.radius = o.radius * size * (shut ? 1.08 : 1);
      c.half = o.half * (shut && !i ? 0.3 : 1) * (b.grown < 1 ? 0.5 + 0.5 * b.grown : 1);
      c.color.copy(o.color).multiplyScalar(odd).lerp(PALE, 0.55 * weak);
      c.core.copy(o.core).lerp(PALE, 0.5 * weak);
      if (ill) c.color.lerp(SICK, 0.5 + 0.3 * Math.sin(m.time * 6 + u.seed * 9));
      if (shut) c.color.lerp(WHITE, 0.45);
      if (b.flash > 0) {
        const k = Math.sin(Math.PI * b.flash) ** 0.7;
        c.color.lerp(FLASH, 0.6 * k).multiplyScalar(1 + 1.5 * k);
        c.core.multiplyScalar(1 + 1.6 * k);
      }
      c.density = o.density * (1 - 0.45 * weak) * (shut ? 1.5 : 1) * (b.gone ? alive : 1);
      c.seed = (o.seed + u.seed) % 1;
      c.glow = hit * 0.8;
    }
    const d = eye.distanceTo(pos);
    if (hairy <= 0 || b.gone || shut || d > 92) return;
    // Fewer of them from farther away: what is left still shows what it is.
    const most = Math.round((d < 34 ? 24 : d < 50 ? 14 : 8) * hairy);
    for (let i = 0; i < Math.min(most, skin.hairs.length); i++) {
      const h = skin.hairs[i]!;
      fil3(h, size * skin.body.scale, q, pos);
      this.fil.add({ base: hb, dir, side, length: h.length * size * skin.body.scale, radius: h.radius * size * (d > 40 ? 1.7 : 1.25), amp: h.amp * size, waves: h.waves, rate: 0, phase: h.phase + b.phase * h.rate * 0.7 + m.time * h.idle * 0.5, mode: h.mode, color: h.color });
    }
  }

  /** The few that the lens is close to, with everything inside them. */
  private close(r: Realm, near: Set<Body>, cam: MapCamera, m: Moment): void {
    const { actors } = this, k = 1 - smooth(CLOSE - 2, CLOSE + 4, cam.dist);
    const free = actors.filter((o) => ![...near].some((b) => b.u.id === o.id));
    const swarm: Microbe[] = [];
    for (const b of near) {
      const skin = this.skin(r, b), { u } = b;
      let own = actors.find((o) => o.id === u.id);
      if (!own) {
        own = free.pop();
        if (!own) {
          own = { a: new Actor(this.pipeline, this.env.world!, skin.body, false), id: -1, skin: '' };
          this.scene.add(own.a.cell.mesh);
          actors.push(own);
        }
        own.a.begin(skin.body, u.seed, u.id);
        Object.assign(own, { id: u.id, skin: skin.key + u.c });
      }
      if (own.skin !== skin.key + u.c) {
        own.a.become(skin.body, 1.6);
        own.skin = skin.key + u.c;
      }
      this.pose(b, m, base, tq, 0);
      if (this.shade.count < SHADES) this.shade.setMatrixAt(this.shade.count++, tm.compose(base, tq, dir.set(1 + skin.body.form.halfAxis, 1, 1).multiplyScalar(skin.size * (0.35 + 0.65 * b.grown))));
      const hit = b.hurt < 0.4 ? 1 - b.hurt / 0.4 : 0;
      own.a.draw({
        pos: base.clone(), h: [Math.cos(b.h), 0.1 * Math.sin(m.time * 0.7 + u.seed * 35), Math.sin(b.h)], size: skin.size * (0.92 + 0.16 * u.seed) * (0.35 + 0.65 * b.grown) * (0.6 + 0.4 * k), phase: b.phase, effort: cl(b.v / 6, 0, 1.4), bend: b.bend, time: m.time + u.seed * 30,
        growth: 0, glow: Math.max(hit * 0.9, 0.5 * Math.sin(Math.PI * b.flash) ** 2), tint: hit > 0 ? C(1.3, 0.4, 0.2) : FLASH, detail: 0.6, ...(u.shut > r.time ? { shut: 1, round: 0.9, wall: 0.8 } : {}),
      }, cam.camera, this.fil, swarm);
    }
    for (const o of actors) if (![...near].some((b) => b.u.id === o.id)) {
      o.a.hide();
      o.id = -1;
    }
    for (const o of swarm) {
      if (this.used >= CELLS) break;
      const c = this.cell();
      Object.assign(c, { radius: o.radius, half: o.half, density: o.density, seed: o.seed, glow: o.glow });
      c.pos.copy(o.pos);
      c.quat.copy(o.quat);
      c.color.copy(o.color);
      c.core.copy(o.core);
    }
  }
  private hunt(r: Realm, cam: MapCamera, m: Moment): void {
    const swarm: Microbe[] = [];
    for (const [id, list] of this.beasts) {
      const here = r.hunters.list.filter((h) => h.kind.id === id && r.sees(h.x, h.z));
      list.forEach((a, i) => {
        const h = here[i];
        if (!h) return a.hide();
        const dead = h.state === 'dead' ? cl((r.time - h.since) / 9) : 0, size = h.kind.size * (1 - 0.7 * dead), v = Math.hypot(h.vx, h.vz), gulp = h.state === 'hunt' ? cl(1 - (r.time - h.since) / 0.9) : 0;
        cam.near(h.x + h.vx * r.ahead, this.ground.top(h.x, h.z) + size * 0.8, h.z + h.vz * r.ahead, base);
        a.draw({
          pos: base.clone(), h: [Math.cos(h.h), 0, Math.sin(h.h)], size, phase: r.time * (0.6 + 0.2 * v), effort: dead ? 0 : 1, bend: 0, time: m.time, prey: 0.3 * gulp, digest: 1 - gulp,
          glow: dead ? 0 : cl(1 - (r.time - h.hit) / 0.3) * 0.5, tint: C(1.3, 0.5, 0.25), detail: 1,
        }, cam.camera, this.fil, swarm);
      });
    }
    for (const o of swarm) if (this.used < CELLS) Object.assign(this.cell(), o);
  }
  /** Viruses around a place where they are about, and on those they have got into. */
  private plague(r: Realm, cam: MapCamera, m: Moment): void {
    let n = 0;
    const put = (x: number, y: number, z: number, size: number, k: number) => {
      if (n >= PHAGES) return;
      tq.setFromAxisAngle(side.set(Math.sin(k * 3.1), Math.cos(k * 1.7), Math.sin(k * 5.3)).normalize(), k * 7 + m.time * 0.7);
      this.phages.setMatrixAt(n++, tm.compose(cam.near(x, y, z, tv), tq, dir.setScalar(size)));
    };
    for (const t of r.turns.list) if (t.kind.virus && (t.state === 'warn' || t.state === 'on')) for (const i of t.places) if (r.seen[i]) {
      const p = r.places[i]!, k = t.state === 'on' ? 1 : cl((r.time - t.told) / t.kind.warn);
      for (let j = 0; j < 42 * k; j++) {
        const a = j * 2.4 + m.time * (0.05 + 0.03 * (j % 3)), d = p.r * (0.2 + 0.95 * ((j * 0.618) % 1)) * (1.9 - 0.9 * k);
        const x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d;
        put(x, this.ground.top(x, z) + 2 + 5 * ((j * 0.37) % 1) + Math.sin(m.time * 0.9 + j), z, 0.42, j + 1);
      }
    }
    for (const b of this.crowd.list) if (b.u.ill > 0 && !b.gone && b.seen > 0.5) for (let j = 0; j < 2; j++) {
      const a = j * 3 + b.u.seed * 6;
      put(b.x + Math.cos(a) * 1.15, b.y + 0.75, b.z + Math.sin(a) * 1.15, 0.36, b.u.seed * 9 + j);
    }
    this.phages.count = n;
    this.phages.visible = n > 0;
    this.phages.instanceMatrix.needsUpdate = true;
  }

  override dispose(): void {
    for (const o of this.actors) o.a.dispose();
    for (const l of this.beasts.values()) for (const a of l) a.dispose();
    this.swarm.dispose();
    this.fil.dispose();
    this.dna.dispose();
    for (const o of [this.phages, this.shade]) {
      o.geometry.dispose();
      o.material.dispose();
      o.dispose();
    }
    super.dispose();
  }
}

const hb = new THREE.Vector3();
/** Puts a hair of a body where it is in the world. */
function fil3(h: Hair, size: number, q: THREE.Quaternion, at: THREE.Vector3): void {
  hb.copy(h.base).multiplyScalar(size).applyQuaternion(q).add(at);
  dir.copy(h.dir).applyQuaternion(q);
  side.copy(h.side).applyQuaternion(q);
}
