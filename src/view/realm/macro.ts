/** Crowds of animals seen from above: on the sea floor, on the reef and in the river mouth. */
import * as THREE from 'three';
import { restPose, type Pose } from '../../bio/creature';
import { breathe } from '../../core/breath';
import { createDelta } from '../../env/delta';
import { createMarine, type Marine } from '../../env/marine';
import type { Pipeline } from '../../gfx/pipeline';
import type { Layout } from '../../sim/layout';
import { LINEAGES } from '../../sim/lineages';
import { HUNTERS } from '../../sim/realm/hunters';
import type { News, Realm } from '../../sim/realm/realm';
import type { Stage } from '../../sim/stages';
import type { LineageId } from '../../sim/trees';
import { aim } from '../aim';
import { macroBody, type MacroBody } from '../macro-body';
import { BEASTS, LOCALS, type Local, type Look } from './beasts';
import { left, type Body } from './crowd';
import { Ground } from './ground';
import { Herd } from './herd';
import type { MapCamera } from './map-camera';
import { RealmScene, type Moment } from './scene';
import { SIDES } from './sides';

const C = (r: number, g: number, b: number) => new THREE.Color(r, g, b);
const cl = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const smooth = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const UP = new THREE.Vector3(0, 1, 0), X = new THREE.Vector3(1, 0, 0);
const tq = new THREE.Quaternion(), tn = new THREE.Vector3(), tv = new THREE.Vector3();

/** Length of an ordinary body on the map, world units. Everybody has to be seen among the others. */
const SPAN: Partial<Record<LineageId, number>> = { animal: 3.3, chordate: 5.4, arthropod: 4, fish: 5.2, scorpion: 5, tetrapod: 6, arachnid: 4 };
/** Haemoglobin is red. The blood of arthropods and molluscs is faintly blue. The first animals had neither. */
const RED = C(0.42, 0.035, 0.03), BLUE = C(0.34, 0.46, 0.55), PALE = C(0.6, 0.56, 0.46);
const BLOOD: Partial<Record<LineageId, THREE.Color>> = { chordate: RED, fish: RED, tetrapod: RED, arthropod: BLUE, scorpion: BLUE, arachnid: BLUE };
const SICK = C(0.95, 0.92, 0.42), HIT = C(2.1, 0.5, 0.4), GENES = C(0.75, 1.15, 1.75);

/** What a species looks like, and how it looked until a moment ago. */
interface Dress {
  key: string;
  body: MacroBody;
  herd: Herd;
}

export class MacroRealm extends RealmScene {
  private readonly now: (Dress | undefined)[] = [];
  /** New genes run through a species: those they have not reached yet still look as before. */
  private readonly was: (Dress | undefined)[] = [];
  private readonly stale = new Set<number>();
  private readonly pose: Pose = restPose();
  private readonly wild = new Map<number, number>();
  private wounds = 0;

  private constructor(pipeline: Pipeline, scene: THREE.Scene, private readonly sea: Marine, ground: Ground, private readonly stage: Stage, private readonly air: number[], private readonly locals: { is: Local; herd: Herd }[], private readonly beasts: Map<string, { is: Look; herd: Herd }>) {
    super(pipeline, scene, sea, ground, (lift, c) => (air[c] ?? 0) * (0.7 + 4.6 * lift), () => true);
  }
  static async create(pipeline: Pipeline, stage: Stage, layout: Layout, lineage: LineageId): Promise<MacroRealm> {
    const scene = new THREE.Scene(), { id } = stage;
    const sea = id === 'delta' ? await createDelta(pipeline, scene, layout, lineage === 'arachnid') : await createMarine(pipeline, scene, id as 'seafloor' | 'cambrian' | 'reef', layout, stage.ceiling);
    await breathe();
    const locals: { is: Local; herd: Herd }[] = [], beasts = new Map<string, { is: Look; herd: Herd }>();
    for (const is of LOCALS[id]!) {
      locals.push({ is, herd: new Herd(pipeline, scene, is.make, sea.light, null, is.texture ?? 512, [6, 60, 170]) });
      await breathe();
    }
    for (const k of HUNTERS[id]) {
      const is = BEASTS[k.id]!;
      beasts.set(k.id, { is, herd: new Herd(pipeline, scene, is.make, sea.light, null, is.texture ?? 512, [2, 2, 2]) });
      await breathe();
    }
    return new MacroRealm(pipeline, scene, sea, new Ground(layout), stage, [], locals, beasts);
  }

  dress(_r: Realm, c: number): void {
    if (c !== 1) this.stale.add(c);
  }
  /** Sews what has been ordered. */
  private sew(r: Realm): void {
    for (const c of this.stale) {
      const { lineage, run, look } = this.shown(r, c), key = `${look}:${lineage}:${run.genome.join()}`, had = this.now[c];
      if (had?.key === key) continue;
      const body = macroBody(lineage, run.genome);
      this.was[c]?.herd.dispose();
      this.was[c] = had;
      this.now[c] = { key, body, herd: new Herd(this.pipeline, this.scene, body.make, this.sea.light, SIDES[look]!.skin, 512) };
      this.air[c] = body.gait === 'swim' ? 0.8 : body.gait === 'pulse' ? 1.2 : 0;
    }
    this.stale.clear();
  }
  override adopt(r: Realm): void {
    super.adopt(r);
    this.wild.clear();
    // Living mat grows where there is much to graze, and is gone where the current sweeps the ground.
    const n = 64, mat = new Float32Array(n * n), { size } = r;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) / n) * size, z = ((j + 0.5) / n) * size;
      let v = 0.72 + 0.2 * Math.sin(i * 1.7 + j * 0.6) * Math.sin(j * 1.3 - i * 0.4);
      for (const p of r.places) {
        const k = smooth(p.r * 1.7, p.r * 0.5, r.apart(p, { x, z }));
        if (k > 0) v += (cl(p.food / 34 - 0.16 - (p.asks.current ? 0.8 : 0)) - v) * k;
      }
      mat[j * n + i] = cl(v);
    }
    this.sea.graze(mat);
  }

  protected clear(r: Realm, cam: MapCamera, m: Moment): void {
    this.clock(r, m);
    this.sea.clear(cam.dist);
  }

  protected draw(r: Realm, cam: MapCamera, m: Moment): void {
    const { sea, now, was, crowd, locals, beasts } = this;
    this.sew(r);
    sea.sight.look(cam.camera, this.pipeline.height);
    const herds = [...now, ...was].flatMap((d) => (d ? [d.herd] : [])).concat(locals.map((l) => l.herd), [...beasts.values()].map((b) => b.herd));
    for (const h of herds) h.begin();
    const waits = new Set<number>();
    for (const b of crowd.list) {
      if (b.seen < 0.03) continue;
      const { c } = b.u;
      if (c === 1) this.local(r, b, m);
      else {
        const old = b.due > 0 ? was[c] : undefined, d = old ?? now[c];
        if (b.due > 0) waits.add(c);
        if (!d) continue;
        const { lineage, traits } = r.clades[c]!;
        this.one(r, b, d.body, d.herd, SPAN[lineage]! * cl(traits.size / LINEAGES[lineage].base.size, 0.75, 1.6), m);
      }
    }
    this.hunt(r, cam);
    for (const h of herds) h.end();
    for (const [c, d] of was.entries()) if (d && !waits.has(c)) {
      d.herd.dispose();
      was[c] = undefined;
    }
  }

  private local(r: Realm, b: Body, m: Moment): void {
    const { u } = b, { locals, wild } = this;
    let k = wild.get(u.id);
    if (k === undefined) {
      // Every place has its own kind, and a few of another one.
      const p = r.places[u.at], dry = this.stage.id === 'delta' && this.ground.floor(u.x, u.z) > -0.4, fit = locals.map((_, i) => i).filter((i) => locals[i]!.is.land === undefined || locals[i]!.is.land === dry);
      k = fit[((p?.i ?? 0) + (u.seed > 0.84 ? 1 : 0)) % fit.length]!;
      wild.set(u.id, k);
    }
    const { is, herd } = locals[k]!;
    this.one(r, b, is, herd, is.size, m, is.gait === 'swim' ? 0.8 * (0.4 + 3.4 * u.lift) : 0);
  }

  /** One animal, as it is at this moment. */
  private one(r: Realm, b: Body, body: Pick<MacroBody, 'gait' | 'ride'>, herd: Herd, span: number, m: Moment, over = 0): void {
    const { pose: p, ground, sea } = this, { u } = b, { gait, ride } = body, alive = left(b), dead = b.gone > 0, odd = u.seed * 40;
    const size = (p.size = span * (0.9 + 0.2 * u.seed) * (0.32 + 0.68 * b.grown) * smooth(0, 0.35, alive) * b.seen);
    if (size < 0.05) return;
    const shut = u.shut > r.time, busy = b.bite * (0.5 + 0.5 * Math.sin(m.time * 8 + odd)), drive = dead || shut ? 0 : cl(b.v / 6, 0, 1.4), hit = b.hurt < 0.35 ? 1 - b.hurt / 0.35 : 0;
    const fx = Math.cos(b.h), fz = Math.sin(b.h), lunge = 0.16 * size * b.bite * Math.sin(m.time * 8 + odd), x = b.x + fx * lunge, z = b.z + fz * lunge, quick = gait === 'swim' ? 2.1 : gait === 'creep' ? 1.3 : 1.6;
    p.phase = b.phase * quick + (shut ? 0 : m.time * (gait === 'pulse' ? 2.4 : 0.8)) + odd;
    p.legPhase = p.phase * 1.5;
    p.yaw = cl((b.bend * size) / (b.v + size * 0.8), -0.9, 0.9) * (dead ? 0 : 1) + 0.3 * hit * Math.sin(m.time * 23 + odd);
    p.pitch = 0;
    p.jaw = 0.03 + 0.62 * busy;
    p.grab = 0.12 + 0.08 * Math.sin(m.time * 0.9 + odd) + 0.9 * busy;
    p.tuck = shut ? 0.9 : 0;
    // How it lies, stands or swims.
    if (gait === 'pulse') {
      p.pos.set(x, b.y + ride * size, z);
      this.sink(p, size);
      p.quat.setFromUnitVectors(UP, tv.set(fx * 0.09 * b.v, 1, fz * 0.09 * b.v).normalize()).multiply(tq.setFromAxisAngle(UP, odd));
      p.amp = shut ? 0.1 : 0.45 + 0.5 * drive + 0.3 * b.bite;
      p.yaw = 0;
      p.legAmp = 0;
    } else {
      const g = ground.lie(x, z, fx, fz, size, tn, gait === 'creep' ? 1 : gait === 'walk' ? 0.35 : 0), low = g.y + ride * size;
      if (gait === 'stand') {
        p.pos.set(x, low - 0.02 * size, z);
        p.quat.setFromUnitVectors(UP, tn.lerp(UP, 0.3).normalize()).multiply(tq.setFromAxisAngle(UP, odd));
        p.amp = p.yaw = p.legAmp = 0;
      } else if (gait === 'swim') {
        // Not above the water where it is shallow: there it pushes itself along on the ground.
        const free = this.stage.id === 'delta' ? -0.14 * size : Infinity, y = Math.max(low, Math.min(over ? low + over : b.y + ride * size, free)), k = smooth(0.12 * size, 0.7 * size, y - low);
        p.pos.set(x, y, z);
        aim(fx, g.climb * (1 - k) + 0.05 * Math.sin(m.time * 0.8 + odd) * k, fz, p.quat, tn.lerp(UP, k).normalize());
        p.amp = shut ? 0.05 : 0.22 + 0.8 * drive + 0.4 * b.bite;
        p.legAmp = shut ? 0 : 0.08 + (1.1 - 0.6 * k) * drive;
      } else {
        p.pos.set(x, low, z);
        aim(fx, g.climb, fz, p.quat, tn);
        p.pitch = g.arch;
        p.amp = shut ? 0 : 0.2 + 0.8 * drive + 0.4 * b.bite;
        p.legAmp = shut ? 0 : Math.min(1.15, 0.06 + 1.15 * drive);
      }
    }
    if (dead) {
      // Muscles let go: it rolls over and sinks, or shrivels away where it starved.
      const t = smooth(0, 0.8, 1 - alive);
      if (gait !== 'stand' && gait !== 'pulse') p.quat.multiply(tq.setFromAxisAngle(X, t * (u.seed > 0.5 ? 2.5 : -2.5)));
      p.pos.y = Math.max(ground.floor(p.pos.x, p.pos.z) + 0.05 * size, p.pos.y - 1.2 * t * t);
      p.amp = p.legAmp = 0;
    }
    // A little different from one to the next, and what happens to them.
    p.tint.setRGB(1.12 + 0.24 * (u.seed - 0.5), 1.12 + 0.2 * (((u.seed * 7.3) % 1) - 0.5), 1.12 + 0.24 * (((u.seed * 3.9) % 1) - 0.5));
    const weak = 1 - cl(u.hp);
    p.tint.multiplyScalar(1 - 0.4 * weak);
    if (u.ill > 0 && !dead) p.tint.lerp(SICK, 0.5 + 0.35 * Math.sin(m.time * 6 + odd));
    if (hit > 0) p.tint.lerp(HIT, 0.75 * hit);
    if (b.flash > 0) p.tint.lerp(GENES, 0.5 * b.flash).multiplyScalar(1 + 2.2 * Math.sin(Math.PI * b.flash) ** 2);
    herd.add(p, sea.sight);
  }
  /** Keeps it below the surface. */
  private sink(p: Pose, size: number): void {
    if (this.stage.id === 'delta') p.pos.y = Math.min(p.pos.y, -0.3 * size);
  }

  private hunt(r: Realm, cam: MapCamera): void {
    const { pose: p, ground } = this;
    for (const h of r.hunters.list) {
      const is = this.beasts.get(h.kind.id);
      if (!is || !r.sees(h.x, h.z)) continue;
      const { gait, ride, gape } = is.is, since = r.time - h.since, dead = h.state === 'dead' ? smooth(0, 3, since) : 0, size = h.kind.size * (h.state === 'dead' ? 1 - smooth(6, 9, since) : 1);
      const v = Math.hypot(h.vx, h.vz), gulp = h.state === 'hunt' ? Math.sin(Math.PI * cl(since / 0.7)) : 0, fx = Math.cos(h.h), fz = Math.sin(h.h), hit = cl(1 - (r.time - h.hit) / 0.25);
      cam.near(h.x + h.vx * r.ahead, 0, h.z + h.vz * r.ahead, tv);
      const x = tv.x, z = tv.z, g = ground.lie(x, z, fx, fz, size * 0.8, tn, gait === 'creep' ? 1 : 0.2), low = g.y + ride * size;
      const y = gait === 'swim' ? Math.max(low, Math.min(low + 1.6 + 0.06 * size, this.stage.id === 'delta' ? -0.1 * size : Infinity)) : low, k = gait === 'swim' ? 0.8 : 0;
      p.size = size;
      p.phase = r.time * (gait === 'swim' ? 1.4 + (0.42 * v) / Math.sqrt(size / 8) : 1 + 0.5 * v);
      p.legPhase = p.phase * 1.4;
      p.amp = (0.3 + 0.75 * cl(v / h.kind.speed, 0, 1.3)) * (1 - dead);
      p.legAmp = Math.min(1.1, 0.1 + v / h.kind.speed) * (1 - dead);
      p.yaw = 0.16 * Math.sin(r.time * 0.5 + h.id);
      p.pitch = g.arch * (1 - k);
      p.jaw = 0.05 + (gape ?? 0.6) * Math.max(gulp, 0.3 * dead);
      p.grab = 0.1 + 0.9 * gulp;
      p.tuck = 0;
      p.pos.set(x, y, z);
      aim(fx, g.climb * (1 - k), fz, p.quat, tn.lerp(UP, k).normalize());
      if (dead) p.quat.multiply(tq.setFromAxisAngle(X, 2.4 * dead));
      p.tint.setScalar(1.15).lerp(HIT, 0.5 * hit);
      is.herd.add(p, this.sea.sight);
    }
  }

  /** A little blood where somebody falls. */
  override tell(n: News, r: Realm, cam: MapCamera): void {
    super.tell(n, r, cam);
    if (n.t !== 'fell' || this.wounds > 12 || !r.sees(n.u.x, n.u.z)) return;
    const at = cam.near(n.u.x, this.ground.top(n.u.x, n.u.z) + 1.4, n.u.z, tv);
    if (at.distanceTo(cam.at) > cam.dist) return;
    this.wounds++;
    this.spill({ kind: 'blood', x: at.x, y: at.y, z: at.z, r: 1.5, life: 2.4, color: BLOOD[r.clades[n.u.c]!.lineage] ?? PALE, dense: 0.8 });
  }
  protected override extra(): void {
    this.wounds = this.traces.reduce((s, t) => s + (t.kind === 'blood' ? 1 : 0), 0);
  }

  override dispose(): void {
    for (const d of [...this.now, ...this.was]) d?.herd.dispose();
    for (const l of this.locals) l.herd.dispose();
    for (const b of this.beasts.values()) b.herd.dispose();
    super.dispose();
  }
}
