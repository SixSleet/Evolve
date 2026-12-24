/** One cell drawn in full: its body with everything inside, its hairs, and the cells that travel with it. */
import * as THREE from 'three';
import { CellBody, ORGANELLE, type Organelle } from '../bio/cell';
import type { Filaments } from '../bio/filaments';
import type { Microbe } from '../bio/microbes';
import type { MicroWorld } from '../gfx/micro';
import type { Pipeline } from '../gfx/pipeline';
import { breakAt, carry, daughter, drift, GROWTH, halves, Morph, share } from './fission';
import type { MicroBody } from './micro-body';
import { aim } from './stage-view';

const C = (r: number, g: number, b: number) => new THREE.Color(r, g, b);
const tv = new THREE.Vector3(), tb = new THREE.Vector3(), td = new THREE.Vector3(), ts = new THREE.Vector3();
const roll = new THREE.Quaternion();
const X = new THREE.Vector3(1, 0, 0);
export const smooth = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };

export interface ActorState {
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
  /** How much of its coat of hairs is drawn, 0..1. */
  detail?: number;
}

/** How a cell closes itself off, by the gene that lets it. */
export const SHUT: Record<string, { round: number; wall: number }> = {
  cyst: { round: 1, wall: 1 }, zygote: { round: 1, wall: 1 }, slow: { round: 0.8, wall: 0.3 }, shell: { round: 0, wall: 0 },
};

/** Which hairs of a coat go first when it is thinned out: how much of it has to be drawn for them to show. */
const RANK = [0, 0.5, 0.25, 0.75];

/** A detailed cell with its appendages and companions. */
export class Actor {
  readonly cell: CellBody;
  /** What it looks like at the moment. */
  body: MicroBody;
  private morph: Morph | null = null;
  private done = 1;
  private pace = 1;
  private angle = 0;
  private lastPhase = 0;
  private lastTime = 0;
  /** Growth as drawn. After a birth that does not split the cell it takes a while to go back. */
  private growth = NaN;
  readonly quat = new THREE.Quaternion();
  private readonly centre = new THREE.Vector3();
  private readonly meal: Organelle = { kind: ORGANELLE.prey, pos: new THREE.Vector3(), radius: 0, axis: X.clone(), stretch: 1, color: C(0.62, 0.8, 0.5) };
  private readonly viral: Organelle[];
  /** What sets it apart from its sisters, -0.5..0.5. */
  private odd = 0;

  constructor(pipeline: Pipeline, world: MicroWorld, body: MicroBody, hero: boolean) {
    const f = body.form;
    // The colours are bound to the material, so it needs its own.
    this.cell = new CellBody(pipeline, world, { ...f, tint: f.tint.clone(), absorb: f.absorb.clone(), rim: f.rim.clone(), nucleoidColor: f.nucleoidColor.clone(), wallTint: f.wallTint.clone() }, hero ? 30 : 18);
    this.body = body;
    this.viral = Array.from({ length: hero ? 7 : 0 }, (_, i) => {
      const a = i * 2.4, y = 1 - (2 * (i + 0.5)) / 7, r = Math.sqrt(1 - y * y);
      return { kind: ORGANELLE.granule, pos: new THREE.Vector3(y * 0.5, Math.cos(a) * r * 0.45, Math.sin(a) * r * 0.45), radius: 0, axis: X.clone(), stretch: 1, color: C(1, 0.35, 0.75) };
    });
  }

  /** Turns into another body, at once or bit by bit. */
  become(next: MicroBody, secs = 0): void {
    // Its hairs and companions keep their own time, so the list of them is its own.
    this.morph = secs > 0 ? new Morph(this.body, { ...next }, this.lastPhase, this.lastTime) : null;
    this.done = 0;
    this.pace = 1 / Math.max(0.01, secs);
    this.wear(this.morph?.now ?? next);
  }
  /** Somebody else from now on. `hue` 0..1 is what makes it a little different, `seed` decides how its inside lies. */
  begin(body: MicroBody, hue: number, seed: number): this {
    this.odd = hue - 0.5;
    this.growth = this.lastPhase = NaN;
    this.angle = seed * 2.4;
    this.cell.stuff.set((seed * 37.1) % 512, (seed * 11.7) % 512, (seed * 23.3) % 512, 1);
    this.become(body);
    return this;
  }
  private wear(b: MicroBody): void {
    const f = this.cell.form, { form } = this.body = b;
    for (const k of ['tint', 'absorb', 'rim', 'nucleoidColor', 'wallTint'] as const) f[k].copy(form[k]);
    if (this.odd) f.tint.offsetHSL(this.odd * 0.05, 0, this.odd * 0.07);
    for (const k of ['flatten', 'wobbleFreq', 'granules', 'nucleoid', 'noiseScale', 'bump', 'gloss', 'lattice', 'capsule', 'ior'] as const) f[k] = form[k];
  }

  /** It has divided: this is one half now. `newborn` is the growth it starts with. */
  halve(side: 1 | -1, newborn: number, whole: { body: MicroBody; stuff: THREE.Vector4 } = this): void {
    const { x, y, z, w } = whole.stuff, { c, r } = halves(whole.body.form.halfAxis + GROWTH, 1);
    this.morph = null;
    this.growth = newborn;
    this.cell.stuff.set((x + side * c * w) % 512, y, z, w * r);
    this.wear(daughter(whole.body, side, newborn));
  }
  get stuff(): THREE.Vector4 {
    return this.cell.stuff;
  }
  /** Takes over the pose of another, before it is drawn for the first time. */
  like(o: Actor): this {
    [this.angle, this.lastPhase, this.lastTime, this.growth] = [o.angle, o.lastPhase, o.lastTime, o.growth];
    this.quat.copy(o.quat);
    return this;
  }

  draw(s: ActorState, camera: THREE.PerspectiveCamera, fil: Filaments, swarm: Microbe[]): void {
    const { cell } = this, dt = Math.min(0.1, Math.max(0, s.time - this.lastTime));
    this.lastTime = s.time;
    if (this.morph) {
      this.done += dt * this.pace;
      this.morph.set(this.done);
      // The grain of the cell goes back to its usual size.
      cell.stuff.w += (1 - cell.stuff.w) * Math.min(1, this.done);
      if (this.done >= 1) {
        const { to } = this.morph;
        this.morph = null;
        cell.stuff.w = 1;
        this.wear(to);
      } else this.wear(this.morph.now);
    }
    const b = this.body, split = b.way === 'split', want = s.growth ?? 0;
    this.growth = Number.isNaN(this.growth) || want > this.growth ? want : this.growth + (want - this.growth) * (1 - Math.exp(-dt * 2));
    const dp = s.phase - this.lastPhase;
    this.lastPhase = s.phase;
    // Not a number at the very first time.
    if (Math.abs(dp) < 3) this.angle += dp * 0.22 * b.spin;
    aim(...s.h, this.quat).multiply(roll.setFromAxisAngle(X, this.angle));
    const r = s.size * b.scale;
    const grow = this.growth * GROWTH, d = split ? (s.divide ?? 0) : 0;
    this.centre.copy(b.at).multiplyScalar(s.size).applyQuaternion(this.quat).add(s.pos);

    const shut = s.shut ?? 0, ball = shut * (s.round ?? 1), f = cell.form, o = b.form;
    f.halfAxis = THREE.MathUtils.lerp(o.halfAxis + grow, 0.06 + grow * 0.4, ball);
    f.taperFront = o.taperFront * (1 - ball);
    f.taperRear = o.taperRear * (1 - ball);
    f.wobble = o.wobble * (1 - ball);
    f.wall = shut * (s.wall ?? 0);
    f.density = o.density * (1 + 0.5 * f.wall);
    cell.split = smooth(0.45, 0.95, this.growth);
    cell.divide = d;
    cell.glow = s.glow ?? 0;
    if (s.tint) cell.glowTint.copy(s.tint);
    cell.bendZ = THREE.MathUtils.clamp(s.bend * 0.03, -0.14, 0.14) / (0.6 + cell.form.halfAxis);
    const list = (cell.organelles.length = 0, cell.organelles);
    const put = (o: Organelle) => void list.push(s.swell && o.kind === ORGANELLE.vacuole ? { ...o, radius: o.radius * (1 + 0.55 * s.swell) } : o);
    if (split && cell.split > 0 && ball < 0.5) share(b.organelles, f.halfAxis, cell.split, d, put);
    else for (const o of b.organelles) put(o);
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
      const pod = cell.pods[i]!, pods = b.pods * (1 - shut) * (1 - smooth(0, 0.35, d));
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

    const far = s.size * 34 + 14, near = (1 - shut) * (1 - smooth(0.8 * far, far, camera.position.distanceTo(s.pos))), keep = b.hairs.length < 36 ? 1 : (s.detail ?? 1), thick = 1 + 0.6 * (1 - keep);
    if (near > 0.05)
      for (const [i, f] of b.hairs.entries()) {
        // A dense coat is thinned out from afar. Whips and long arms are what it is known by, so they stay.
        const k = f.length > 1.05 || f.mode < 2 ? 1 : Math.min(1, (keep - RANK[i & 3]!) * 5);
        if (k <= 0) continue;
        carry(tb.copy(f.base), td.copy(f.dir), b.form.halfAxis, grow, d);
        tb.multiplyScalar(r).applyQuaternion(this.quat).add(this.centre);
        fil.add({
          base: tb, dir: td.applyQuaternion(this.quat), side: ts.copy(f.side).applyQuaternion(this.quat), length: f.length * r * near * k, radius: f.radius * r * thick,
          amp: f.amp * r, waves: f.waves, rate: 0, phase: f.phase + s.phase * f.rate + s.time * f.idle, mode: f.mode, color: f.color,
        });
      }
    // A thread that breaks lets go of its rear half.
    const gone = b.way === 'break' ? breakAt(b) : Infinity, gap = b.way === 'break' ? 1.3 * b.scale * smooth(0, 1, s.divide ?? 0) : 0;
    for (const [i, o] of b.others.entries()) {
      const pos = o.pos.clone();
      if (d > 0) drift(pos, b.form.halfAxis, grow, d);
      if (i >= gone) pos.x -= gap;
      swarm.push({
        pos: pos.multiplyScalar(s.size).applyQuaternion(this.quat).add(s.pos),
        quat: new THREE.Quaternion().setFromUnitVectors(X, tv.copy(o.axis).normalize()).premultiply(this.quat),
        radius: o.radius * s.size, half: o.half, color: o.color, core: o.core, density: o.density, seed: o.seed ?? 0.5, glow: (s.glow ?? 0) * 0.6,
      });
    }
  }

  hide(): void {
    this.cell.mesh.visible = false;
  }
  dispose(): void {
    this.cell.mesh.removeFromParent();
    this.cell.dispose();
  }
}
