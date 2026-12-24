/**
 * The player's family of animals. Each of them is drawn as it is at this moment: grown up or just hatched,
 * swimming, creeping or biting, while new genes run through all of them and the dead sink to the ground.
 */
import * as THREE from 'three';
import { Creature, restPose, type Pose } from '../bio/creature';
import type { Marine } from '../env/marine';
import type { Pipeline } from '../gfx/pipeline';
import type { Find, Player, World } from '../sim/world';
import { gesture } from './gesture';
import { Leaver } from './leaver';
import { macroBody, type MacroBody } from './macro-body';
import { aim, Follow, type Anchor, type Mood } from './stage-view';

const smooth = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const UP = new THREE.Vector3(0, 1, 0), X = new THREE.Vector3(1, 0, 0);
const tq = new THREE.Quaternion(), tv = new THREE.Vector3(), tw = new THREE.Vector3();

/** Size of the young next to their parent, and the seconds in which one grows up. */
const YOUNG = 0.2, RAISE = 6;
/** Seconds a dead body is seen, and those that leave. How many of those there are at most. */
const FADE = 3, LEAVE = 6, LEAVERS = 6;
/** Units per second at which new genes run through the family, and the seconds within which everyone has them. */
const SWEEP = 2.4, LAST = 1.8;
/** How many are drawn with every scale, and how many there is room for in all. */
const CLOSE = 7, ROOM = 48;

/** A body plan with its skin on, for looking at closely and for a crowd. */
interface Dressed { key: string; body: MacroBody; near: Creature; far: Creature }

interface Member {
  p: Player;
  look: Dressed;
  next: Dressed | null;
  due: number;
  /** Where it was drawn last, and from where the body is to where it is drawn. */
  at: THREE.Vector3;
  slip: THREE.Vector3;
  grown: number;
  young: number;
  /** For those that stand upright. */
  lean: THREE.Quaternion;
  shade: THREE.Color;
  /** 1 at the moment it changes. */
  flash: number;
  /** Seconds since it died. */
  gone: number;
}

/** How a body lies on the ground: its height, the slope along it, and how far it bends over a rise. `flex` is 0 for a stiff one. */
export function lie(w: World, x: number, z: number, hx: number, hz: number, size: number, n: THREE.Vector3, flex = 0): { y: number; climb: number; arch: number } {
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

export class MacroFamily {
  readonly follow = new Follow();
  readonly framing = { distance: 3, lift: 0.12, tilt: 0 };
  private readonly members = new Map<number, Member>();
  /** Bodies seen lately: painting a skin takes a moment. The last one was used last. */
  private readonly wardrobe: Dressed[] = [];
  private leavers: { way: Leaver; look: Dressed; shade: THREE.Color }[] = [];
  private look: Dressed | null = null;
  private readonly pose = restPose();
  /** Size of a grown body as drawn, and how far off the lens is, in sizes of the body. */
  private size = NaN;
  private reach = 3;

  constructor(private readonly pipeline: Pipeline, private readonly scene: THREE.Scene, private readonly env: Marine) {}

  private dress(w: World, genome: readonly string[]): Dressed {
    const key = `${w.lineage.id}:${[...genome].sort().join()}`, at = this.wardrobe.findIndex((d) => d.key === key);
    const d = at >= 0 ? this.wardrobe.splice(at, 1)[0]! : (() => {
      const body = macroBody(w.lineage.id, genome), near = new Creature(this.pipeline, body.make(0), CLOSE + 5, this.env.light, 1024), far = new Creature(this.pipeline, body.make(1), ROOM, this.env.light, near);
      this.scene.add(near.mesh, far.mesh);
      return { key, body, near, far };
    })();
    this.wardrobe.push(d);
    const worn = new Set([d, this.look, ...this.leavers.map((k) => k.look), ...[...this.members.values()].flatMap((m) => [m.look, m.next])]);
    while (this.wardrobe.length > 4) {
      const i = this.wardrobe.findIndex((q) => !worn.has(q));
      if (i < 0) break;
      this.undress(this.wardrobe.splice(i, 1)[0]!);
    }
    return d;
  }
  private undress(d: Dressed): void {
    // The skin belongs to the first of the two.
    for (const c of [d.far, d.near]) {
      c.mesh.removeFromParent();
      c.dispose();
    }
  }
  /** Colours differ a little from one to the next. */
  private shade(hue: number): THREE.Color {
    return new THREE.Color(1 + 0.16 * (hue - 0.5), 1 + 0.12 * (((hue * 7.3) % 1) - 0.5), 1 + 0.16 * (((hue * 3.9) % 1) - 0.5));
  }
  private member(p: Player): Member {
    const m: Member = { p, look: this.look!, next: null, due: 0, at: new THREE.Vector3(), slip: new THREE.Vector3(), grown: 1, young: p.young, lean: new THREE.Quaternion(), shade: this.shade(p.hue), flash: 0, gone: 0 };
    this.members.set(p.id, m);
    return m;
  }

  /** The family has these genes now. With `secs` the change runs from the one that leads to the others. */
  adopt(w: World, genome: readonly string[], secs: number): void {
    const look = (this.look = this.dress(w, genome)), lead = this.members.get(w.you.id);
    for (const m of this.members.values()) {
      m.next = secs && m.look !== look ? look : null;
      m.due = lead ? Math.min(LAST, m.at.distanceTo(lead.at) / SWEEP / w.traits.size) + 0.15 : 0;
      if (!secs) m.look = look;
    }
    // The first body has no size to change from.
    if (secs && !Number.isNaN(this.size)) return;
    this.size = w.traits.size;
    this.reach = this.wide(w);
    for (const m of this.members.values()) m.grown = 1;
  }
  /** How far off the lens should be: far enough for all of them. */
  private wide(w: World): number {
    return Math.max(this.look!.body.distance, 2.1 * w.flock.loose);
  }

  /** Who has had young, who is new, and who is no longer there. */
  private roll(w: World, anchor: Anchor): void {
    const { members } = this;
    for (const m of [...members.values()]) {
      const { p } = m;
      if (m.gone || p.young === m.young) continue;
      m.young = p.young;
      const twin = w.family.find((q) => q.mother === p.id && !members.has(q.id)), side = Math.sin(p.phase * 7 + p.id) < 0 ? -1 : 1;
      // Out of the side of the body, a little ahead.
      const from = tw.copy(m.at).addScaledVector(tv.set(p.hx - p.hz * side, 0, p.hz + p.hx * side), this.size * m.grown * 0.13).clone();
      if (twin) {
        const t = this.member(twin);
        t.grown = YOUNG;
        t.slip.copy(from).sub(anchor.at(twin, tv)).setY(0);
        continue;
      }
      // No room for one more here: it goes and looks for a place of its own.
      const { gait } = m.look.body, floats = gait === 'swim' || gait === 'pulse';
      if (this.leavers.length >= LEAVERS) this.leavers.shift();
      this.leavers.push({ way: new Leaver(w, from, tv.set(p.hx, 0, p.hz).normalize(), this.follow.eye, this.size * 0.3, p.phase, { cruise: gait === 'stand' ? 0 : 1.2 + this.size * 0.7, turn: 1.9 * side, rise: floats ? 0.1 : 0 }), look: m.look, shade: this.shade((p.hue + 0.37) % 1) });
    }
    for (const p of w.family) if (!members.has(p.id)) this.member(p);
    if (members.size === w.family.length) return;
    const here = new Set(w.family.map((p) => p.id));
    for (const [id, m] of members) {
      if (here.has(id) || m.gone) continue;
      // Whoever has lost the others lives on out of sight.
      if (!m.p.alive) m.gone = 1e-3;
      else members.delete(id);
    }
  }

  update(w: World, anchor: Anchor, camera: THREE.PerspectiveCamera, mood: Mood): void {
    const { follow, framing, look, members } = this, { dt } = mood;
    follow.begin(anchor, camera);
    if (!look) return;
    this.roll(w, anchor);
    this.size += (w.traits.size - this.size) * (1 - Math.exp(-dt * 1.4));
    this.reach += (this.wide(w) - this.reach) * (1 - Math.exp(-dt * 1.4));
    for (const d of this.wardrobe) {
      d.near.begin();
      d.far.begin();
    }
    const near = [...members.values()].sort((a, b) => a.at.distanceToSquared(camera.position) - b.at.distanceToSquared(camera.position));
    for (const [i, m] of near.entries()) this.one(w, anchor, m, i, mood);
    const { gait } = look.body, k = this.size / w.traits.size;
    framing.distance = this.reach * k;
    framing.lift = (gait === 'stand' ? 0.42 : gait === 'pulse' ? 0 : 0.1) * k;
    framing.tilt = gait === 'swim' || gait === 'pulse' ? 0.06 : 0.24;
    follow.end(w, anchor, dt);
    for (const f of w.finds) this.stranger(w, anchor, f, mood);
    this.leave(w, dt);
    for (const d of this.wardrobe) {
      d.near.end();
      d.far.end();
    }
  }
  /** Draws a body with as much detail as it needs. */
  private put(look: Dressed, pose: Pose, close: boolean): void {
    const lod = this.env.sight.lod(pose.pos, pose.size);
    if (lod >= 0) (close || (lod === 0 && look.near.mesh.count < CLOSE) ? look.near : look.far).add(pose);
  }

  private one(w: World, anchor: Anchor, m: Member, rank: number, mood: Mood): void {
    const { pose, follow } = this, { p, at, slip } = m, { dt } = mood, leads = p === w.you, field = w.layout.field;
    if (m.gone) m.gone += dt;
    if (m.gone > (p.end === 'eaten' || p.end === 'digested' ? 0.14 : FADE)) return void this.members.delete(p.id);
    if (m.next) {
      m.due -= dt;
      m.flash = smooth(0.16, 0, m.due);
      if (m.due <= 0) {
        m.look = m.next;
        m.next = null;
      }
    } else m.flash = Math.max(0, m.flash - dt / 0.9);
    slip.multiplyScalar(Math.exp(-dt * 2.6));
    m.grown = Math.min(1, m.grown + (dt / RAISE) * (0.3 + m.grown));
    if (leads) at.copy(follow.pos);
    else anchor.at(p, at);
    at.add(slip);

    const { body } = m.look, { gait } = body, size = this.size * m.grown * (1 + (p.hue - 0.5) * 0.12) * (1 - smooth(FADE - 0.7, FADE, m.gone));
    // Only sideways: how high it is drawn follows from the ground. Close to it the body follows its shape, higher up its own heading.
    const clr = w.clearance(), gap = Math.max(0, p.y - field.height(p.x, p.z) - clr), low = Math.exp(-gap / (w.traits.size * 0.3)), v = Math.hypot(p.vx, p.vy, p.vz);
    const g = lie(w, p.x, p.z, p.hx, p.hz, size, tw, gait === 'creep' ? 1 : gait === 'walk' ? 0.4 : 0), floor = g.y - field.height(p.x, p.z);
    at.y += low * (body.ride * size - clr + (gait === 'swim' ? Math.max(0, floor) : floor));
    if (leads) follow.shown.copy(at);

    // Those that have just hatched are all over the place.
    const fresh = Math.max(0, 1 - p.age / 1.6) * (p.mother >= 0 ? 1 : 0), hurt = leads ? mood.pain : 0, bright = 1.22 + 2.4 * m.flash;
    pose.size = size;
    pose.phase = p.phase + fresh * mood.time * 9;
    pose.tint.setRGB(1 + hurt * 1.1, 1 - hurt * 0.45, 1 - hurt * 0.5).multiply(m.shade).multiplyScalar(bright);
    pose.jaw = 0.03 + 0.02 * Math.sin(mood.time * 1.7 + p.id) + 0.6 * p.jaw;
    pose.grab = 0.12 + 0.08 * Math.sin(mood.time * 0.9 + p.id) + 0.9 * p.jaw;
    pose.yaw = cl((p.bend * size) / (v + size * 0.8), -0.95, 0.95) + 0.35 * fresh * Math.sin(mood.time * 11 + p.id);
    pose.pitch = 0;
    const drive = p.alive ? p.effort : 0;
    if (gait === 'stand' || gait === 'pulse') {
      tv.set(p.vx, 0, p.vz).multiplyScalar(gait === 'pulse' ? 0.09 : 0.03);
      tv.y = 1;
      if (gait === 'stand') tv.add(tw).normalize();
      m.lean.slerp(tq.setFromUnitVectors(UP, tv.normalize()), 1 - Math.exp(-dt * 4));
      pose.quat.copy(m.lean);
      pose.amp = gait === 'pulse' ? 0.45 + 0.6 * Math.min(1.3, drive) : 0;
      pose.phase = p.phase * 0.42;
      pose.yaw = 0;
      pose.legAmp = 0;
    } else {
      const k = low * (gait === 'swim' ? 0.75 : 1), hy = THREE.MathUtils.lerp(p.hy, g.climb * Math.hypot(p.hx, p.hz), k);
      tw.lerp(UP, 1 - k).normalize();
      aim(p.hx, hy, p.hz, pose.quat, tw);
      pose.pitch = g.arch * low;
      pose.amp = (gait === 'swim' ? 0.2 + 0.85 * Math.min(1.45, drive) : gait === 'creep' ? 0.35 + 0.9 * Math.min(1.4, drive) : 0.2 + 0.9 * Math.min(1.4, drive)) + 0.6 * fresh;
      pose.legPhase = p.phase * 1.5 + fresh * mood.time * 12;
      pose.legAmp = Math.min(1.15, 0.08 + 1.1 * drive + fresh);
    }
    pose.pos.copy(at);
    if (p.alive) gesture(w, p, body, pose, field.height(p.x, p.z), mood.time, (o, out) => anchor.at(o, out));
    else {
      // Muscles let go: it stops, rolls over and sinks.
      const t = m.gone || (m.gone = 1e-3), r = smooth(0, 2.4, t);
      if (gait !== 'stand') pose.quat.multiply(tq.setFromAxisAngle(X, r * 2.7));
      pose.amp *= 1 - r;
      pose.legAmp = 0;
      pose.jaw = 0.25 * r;
      if (!leads && gait === 'swim') pose.pos.y = Math.max(field.height(p.x, p.z) + size * 0.06, pose.pos.y - 0.35 * t * t * w.traits.size);
    }
    this.put(m.look, pose, leads || rank < 3);
  }

  /** Those there was no room for, on their way out of the picture. */
  private leave(w: World, dt: number): void {
    const { pose: p } = this;
    this.leavers = this.leavers.filter(({ way, look, shade }) => {
      const { gait, ride } = look.body, floats = gait === 'swim' || gait === 'pulse', left = Math.min(1, LEAVE - way.t);
      if (!way.step(w, this.follow.eye, dt, floats) || left <= 0) return false;
      const size = way.size * left, { h } = way, drive = Math.min(1.2, way.speed / (0.8 + way.size));
      Object.assign(p, { size, phase: way.phase, legPhase: way.phase * 1.5, legAmp: Math.min(1.1, 0.08 + drive), amp: 0.22 + 0.8 * drive, yaw: 0, pitch: 0, jaw: 0.03, grab: 0.12, tuck: 0 });
      p.tint.copy(shade);
      p.pos.copy(way.pos);
      if (gait === 'swim') aim(h.x, h.y, h.z, p.quat);
      else if (gait === 'pulse') {
        p.quat.setFromUnitVectors(UP, tv.set(h.x * 0.3, 1, h.z * 0.3).normalize());
        p.phase = way.phase * 0.42;
      } else {
        const g = lie(w, way.pos.x, way.pos.z, h.x, h.z, size, tw, gait === 'creep' ? 1 : 0.4);
        p.pos.y = g.y + ride * size;
        if (gait === 'stand') {
          p.quat.setFromUnitVectors(UP, tw.lerp(UP, 0.25).normalize());
          p.amp = 0;
        } else {
          p.pitch = g.arch;
          aim(h.x, g.climb * Math.hypot(h.x, h.z), h.z, p.quat, tw);
        }
      }
      this.put(look, p, false);
      return true;
    });
  }

  /** Another of the player's kind, from a line that went its own way: the same body in other colours. */
  private stranger(w: World, anchor: Anchor, f: Find, mood: Mood): void {
    const { pose: p } = this, look = this.look!, { body } = look, size = w.traits.size, swims = body.gait === 'swim' || body.gait === 'pulse';
    anchor.at(f, p.pos);
    const k = 0.55 + 0.9 * f.part, t = mood.time + f.seed * 9;
    Object.assign(p, { size: size * (0.9 + 0.18 * f.seed), phase: t * 5 * k, amp: swims ? 0.35 + 0.3 * f.part : 0.3, yaw: f.part > 0 ? 0.15 * Math.sin(t * 3) : 0.22, pitch: 0, jaw: 0.03, grab: 0.15, legPhase: t * 5 * k, legAmp: swims ? 0.2 : 0.45, tuck: 0 });
    p.tint.setRGB(1.28 + 0.2 * f.seed, 0.92, 0.66 + 0.2 * f.seed);
    if (body.gait === 'stand' || body.gait === 'pulse') p.quat.setFromAxisAngle(UP, f.seed * 6);
    else if (swims) aim(f.hx, 0, f.hz, p.quat);
    else {
      const g = lie(w, f.x, f.z, f.hx, f.hz, size, tw, body.gait === 'creep' ? 1 : 0.4);
      p.pos.y = g.y + body.ride * p.size;
      p.pitch = g.arch;
      aim(f.hx, g.climb, f.hz, p.quat, tw);
    }
    this.put(look, p, false);
  }

  dispose(): void {
    for (const d of this.wardrobe) this.undress(d);
    this.wardrobe.length = 0;
    this.members.clear();
    this.leavers = [];
  }
}
