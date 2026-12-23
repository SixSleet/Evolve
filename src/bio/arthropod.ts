import * as THREE from 'three';
import type { CreatureModel, Motion } from './creature';
import { defaultMotion } from './creature';
import { fan, HERO, paired, pairedFin, smooth, Trunk, type Detail, type Knot, type PairedFin } from './fish';
import { ATLAS, MeshBuilder, PART, spineX, vec, type Rig, type Vec } from './mesh';
import { defaultSkin, type Skin } from './skin';

export interface LegSet {
  /** Attachment range along the body and number of pairs. */
  from: number;
  to: number;
  count: number;
  length: number;
  radius: number;
  joints: number;
  /** 0 sprawled flat, 1 folded under the body. */
  tuck: number;
  /** Relative length of the first and last pair. */
  taper: [number, number];
}

export interface FrontalLimb {
  kind: 'comb' | 'pincer' | 'claw';
  s: number;
  q: number;
  length: number;
  radius: number;
  spines: number;
  spineLength: number;
}

export interface ArthropodForm {
  profile: Knot[];
  /** First segment boundary, last boundary, number of segments. */
  segments: [number, number, number];
  /** How far the rear edge of a plate stands proud of the next. */
  step: number;
  /** 0 round body, 1 three-lobed like a trilobite. */
  lobes: number;
  /** Length of the backward spines on each segment's flank. */
  pleural: number;
  /** Spines at the rear corners of the head shield. */
  genal: number;
  horns: { base: [number, number]; to: [number, number, number]; curve: [number, number, number]; radius: number }[];
  eyes: { s: number; q: number; radius: number; stalk: number; count: number; flat: number };
  flaps: { from: number; to: number; count: number; span: number; overlap: number; droop: number; lag: number };
  legs: LegSet | null;
  paddles: PairedFin | null;
  frontal: FrontalLimb | null;
  /** Length of a pair of whip antennae. */
  antennae: number;
  tail: { kind: 'none' | 'spine' | 'fan' | 'plate'; length: number; width: number };
  /** Radius of a radiodont's ring-shaped mouth. */
  cone: number;
  /** Flexible trunk ending in a claw (*Opabinia*). */
  proboscis: number;
  skin: Skin;
  motion: Motion;
}

export const defaultArthropod = (): ArthropodForm => ({
  profile: [
    [0, 0, 0.004, 0.004, 0.01, 2.2],
    [0.03, 0, 0.03, 0.018, 0.06, 2.2],
    [0.14, 0, 0.055, 0.03, 0.1, 2.2],
    [0.4, 0, 0.055, 0.03, 0.1, 2.2],
    [0.75, 0, 0.035, 0.022, 0.06, 2.2],
    [1, 0, 0.008, 0.008, 0.01, 2.2],
  ],
  segments: [0.2, 0.95, 13],
  step: 0.006,
  lobes: 0,
  pleural: 0,
  genal: 0,
  horns: [],
  eyes: { s: 0.06, q: 0.3, radius: 0.018, stalk: 0, count: 1, flat: 1 },
  flaps: { from: 0, to: 0, count: 0, span: 0, overlap: 1.6, droop: 0.1, lag: 0.55 },
  legs: null,
  paddles: null,
  frontal: null,
  antennae: 0,
  tail: { kind: 'none', length: 0, width: 0 },
  cone: 0,
  proboscis: 0,
  skin: { ...defaultSkin(), scale: 0, chitin: 1, finRays: 14, finThin: 0.7, compound: 1, relief: 1 },
  motion: { ...defaultMotion(), wave: [0.6, 0.004, 0.012, 1.4], vertical: 1, flap: [0.55, 1.6, 0.06, 0.012], leg: [0.42, 0.3, 0.5] },
});

export const legSet = (p: Partial<LegSet>): LegSet => ({ from: 0.1, to: 0.3, count: 4, length: 0.2, radius: 0.012, joints: 6, tuck: 0.3, taper: [0.8, 1], ...p });

export function buildArthropod(f: ArthropodForm, detail: Detail = HERO): CreatureModel {
  const mb = new MeshBuilder();
  const base = new Trunk(f.profile);
  const [s0, s1, n] = f.segments;
  const bounds = Array.from({ length: n + 1 }, (_, i) => s0 + ((s1 - s0) * i) / n);
  const rings: number[] = [];
  const fine = detail.rings > 60 ? 5 : 2;
  const headRings = Math.max(6, Math.round(detail.rings * 0.2));
  for (let i = 0; i < headRings; i++) rings.push(s0 * (i / headRings) ** 1.4);
  for (let i = 0; i < n; i++) {
    const [a, b] = [bounds[i]!, bounds[i + 1]!];
    for (let k = 0; k < fine; k++) rings.push(a + (b - a) * (0.0005 + (k / fine) * 0.96));
    rings.push(a + (b - a) * 0.995);
  }
  const tailRings = 6;
  for (let i = 0; i <= tailRings; i++) rings.push(s1 + (base.end - s1) * (i / tailRings));

  const skinRings = bounds.slice(0, 40);
  /** Surface with plates: each one flares towards its rear edge. */
  const point = (s: number, q: number, side: number): Vec => {
    const k = base.at(s);
    let y: number, z: number;
    if (f.lobes > 0 && q < 0.5) {
      // Raised axis, furrow, domed pleurae.
      const w = Math.sin(q * Math.PI);
      const ax = 0.38;
      const axis = Math.sqrt(Math.max(0, 1 - (w / ax) ** 2)) * 1.0;
      const pl = w > ax * 0.9 ? Math.sin(Math.min(1, (w - ax * 0.9) / (1 - ax * 0.9)) * Math.PI * 0.86 + 0.42) * 0.62 : 0;
      const round = Math.cos(q * Math.PI);
      y = k.axis + k.top * (round * (1 - f.lobes) + Math.max(axis, pl) * f.lobes);
      z = side * w * k.width;
    } else {
      const p = base.point(s, q, side);
      y = p.y;
      z = p.z;
    }
    if (s >= s0 && s < s1) {
      const u = ((s - s0) / (s1 - s0)) * n;
      const e = u - Math.floor(u);
      const out = f.step * (e ** 1.6 - 0.25) * (q < 0.62 ? 1 : 0.35);
      const l = Math.hypot(y - k.axis, z) || 1;
      y += ((y - k.axis) / l) * out;
      z += (z / l) * out;
    }
    return vec(spineX(s), y, z);
  };
  /** Segments move as rigid plates: every ring of one plate shares a hinge position. */
  const hinge = (s: number) => {
    if (s < s0) return s0 * 0.55 + s * 0.45;
    if (s >= s1) return s;
    const i = Math.min(n - 1, Math.floor(((s - s0) / (s1 - s0)) * n + 1e-6));
    return (bounds[i]! + bounds[i + 1]!) / 2;
  };
  mb.group(() => {
    for (const side of [1, -1])
      mb.surface(
        { nu: rings.length - 1, nv: detail.segs * (f.lobes > 0 ? 2 : 1) + 8, rect: ATLAS.body, rig: { s: 0 }, flip: side > 0, uv: (a, b) => [rings[Math.round(a * (rings.length - 1))]! / base.end, b] },
        (a, b) => {
          const s = rings[Math.round(a * (rings.length - 1))]!;
          return { p: point(s, b, side), s: hinge(s) };
        },
      );
  });

  const lateral = (s: number, side: number) => point(s, 0.5, side);
  for (const side of [1, -1]) {
    if (f.pleural > 0)
      for (let i = 0; i < n; i++) {
        const s = bounds[i]! + (bounds[i + 1]! - bounds[i]!) * 0.75;
        const b = lateral(s, side).add(vec(0, 0, -side * 0.004));
        const l = f.pleural * (0.75 + 0.5 * Math.sin((i / n) * Math.PI));
        mb.spike(b, b.clone().add(vec(-l * 0.8, -l * 0.15, side * l * 0.6)), l * 0.16 + 0.0015, { s: hinge(s) }, ATLAS.hard, { flat: 0.5, segs: 4, sides: 6, curve: vec(0, 0, side * l * 0.12) });
      }
    if (f.genal > 0) {
      const b = lateral(s0 * 0.8, side).add(vec(0, 0, -side * 0.012));
      mb.spike(b, b.clone().add(vec(-f.genal, -0.004, side * f.genal * 0.12)), 0.011, { s: s0 * 0.7 }, ATLAS.hard, { flat: 0.55, segs: 10, sides: 8, curve: vec(0, 0, side * f.genal * 0.09) });
    }
    for (const h of f.horns) {
      const b = point(h.base[0], h.base[1], side);
      mb.spike(b, b.clone().add(vec(h.to[0], h.to[1], side * h.to[2])), h.radius, { s: h.base[0] }, ATLAS.hard, { segs: 16, sides: 8, curve: vec(h.curve[0], h.curve[1], side * h.curve[2]) });
    }
    for (let i = 0; i < f.flaps.count; i++) {
      const a = f.flaps.count === 1 ? 0 : i / (f.flaps.count - 1);
      const s = f.flaps.from + (f.flaps.to - f.flaps.from) * a;
      const pitch = (f.flaps.to - f.flaps.from) / Math.max(1, f.flaps.count - 1);
      const env = 0.42 + 0.58 * Math.sin(Math.PI * Math.min(1, 0.16 + a * 0.92)) ** 0.8;
      const fin = paired({ s, q: 0.54, chord: pitch * f.flaps.overlap, span: f.flaps.span * env, sweep: 0.42, tip: 0.8, round: 0.75, droop: f.flaps.droop, twist: 0.22, lobe: 0 });
      pairedFin(mb, base, fin, side, 0, { rings: detail.rings, segs: Math.max(9, detail.segs * 0.6) }, i * f.flaps.lag);
    }
    if (f.legs) legs(mb, base, f.legs, side, detail);
    if (f.paddles) paddle(mb, base, f.paddles, side);
    if (f.frontal) frontal(mb, base, f.frontal, side, detail);
    if (f.antennae > 0) {
      const b = base.point(0.018, 0.62, side).add(vec(0, 0, -side * 0.01));
      const L = f.antennae;
      mb.tube({
        path: (t) => b.clone().add(vec(L * (0.75 * t - 0.35 * t * t), L * 0.1 * Math.sin(t * 2.4), side * L * (0.32 * t + 0.42 * t * t))),
        radius: (t) => { const r = L * 0.012 * (1 - 0.85 * t) * (1 + 0.15 * Math.sin(t * 160)); return [r, r]; },
        side: vec(0, 1, 0), nu: 30, nv: 6, rect: ATLAS.limb, rig: { s: 0.02, kind: PART.soft, pivot: b, axis: vec(0, 1, 0), phase: side },
      });
    }
    eyes(mb, base, f, side);
  }

  if (f.tail.kind === 'spine') {
    const b = vec(spineX(base.end - 0.01), base.at(base.end).axis, 0);
    mb.spike(b, b.clone().add(vec(-f.tail.length, f.tail.length * 0.06, 0)), f.tail.width, { s: base.end }, ATLAS.hard, { segs: 14, sides: 8, flat: 0.7 });
  } else if (f.tail.kind === 'plate') {
    const e = base.at(base.end - 0.01);
    const rig: Rig = { s: base.end };
    fan(mb, 10, 24, rig,
      (b) => vec(spineX(base.end - 0.012), e.axis, (b - 0.5) * 2 * e.width),
      (b) => { const t = b * Math.PI; return vec(spineX(base.end) - f.tail.length * Math.sin(t) ** 0.7, e.axis, -Math.cos(t) * (e.width + (f.tail.width - e.width) * Math.sin(t) ** 0.5)); },
      { normal: vec(0, 1, 0), thick: 0.012, t0: 0 });
  } else if (f.tail.kind === 'fan') {
    for (const side of [1, -1])
      for (let i = 0; i < 3; i++) {
        const s = base.end - 0.075 + i * 0.03;
        const root = base.point(s, 0.32, side);
        const up = 0.45 + i * 0.2;
        const out = vec(-0.65, up, side * (0.95 - i * 0.28)).normalize();
        const chord = vec(1, 0.2, 0).normalize();
        const normal = out.clone().cross(chord).normalize();
        const L = f.tail.length * (1 - i * 0.12), W = f.tail.width;
        fan(mb, 8, 18, { s, kind: PART.flap, pivot: root, axis: chord, phase: 0.4 },
          (b) => root.clone().addScaledVector(chord, (0.5 - b) * W * 0.6),
          (b) => { const yy = Math.sin(b * Math.PI) ** 0.7; const c = W * (0.6 + 0.5 * yy) * Math.sqrt(Math.max(0, 1 - yy ** 5)); return root.clone().addScaledVector(out, L * yy).addScaledVector(chord, Math.sign(0.5 - b) * c * 0.5 - 0.0); },
          { normal, thick: W * 0.08 });
      }
  }
  if (f.cone > 0) oralCone(mb, base, f.cone);
  if (f.proboscis > 0) {
    const L = f.proboscis;
    const b = vec(spineX(0.01), base.at(0.01).axis - 0.012, 0);
    const path = (t: number) => b.clone().add(vec(L * (Math.sin(t * 1.9) * 0.62), -L * (0.85 * Math.sin(t * Math.PI * 0.75) - 0.35 * t * t), 0));
    const rig: Rig = { s: 0.01, kind: PART.grasp, pivot: b, axis: vec(0, 0, 1), knee: path(0.5) };
    mb.tube({ path, radius: (t) => { const r = L * 0.05 * (1 + 0.14 * Math.sin(t * 150)) * (1 - 0.3 * t); return [r, r]; }, side: vec(0, 0, 1), nu: 90, nv: 10, rect: ATLAS.limb, rig });
    for (const d of [1, -1]) {
      const p = path(1);
      for (let i = 0; i < 4; i++) {
        const q = p.clone().add(vec(L * 0.05 * i, L * 0.03 * d * (1 + i * 0.3), 0));
        mb.spike(q, q.clone().add(vec(L * 0.035, -d * L * 0.035, 0)), L * 0.008, rig, ATLAS.hard, { segs: 2, sides: 5 });
      }
      mb.spike(p, p.clone().add(vec(L * 0.22, L * 0.04 * d, 0)), L * 0.03, rig, ATLAS.hard, { segs: 5, sides: 6, curve: vec(0, L * 0.045 * d, 0) });
    }
  }
  const skin: Skin = { ...f.skin, rings: skinRings };
  return { geometry: mb.build(), skin, girth: base.girth(), motion: f.motion };
}

function eyes(mb: MeshBuilder, trunk: Trunk, f: ArthropodForm, side: number): void {
  const e = f.eyes;
  for (let i = 0; i < e.count; i++) {
    const s = e.s + i * e.radius * 1.6;
    const q = e.q - i * 0.1;
    const n = trunk.normal(s, q, side);
    const p = trunk.point(s, q, side);
    const c = p.clone().addScaledVector(n, e.stalk + e.radius * (e.stalk > 0 ? 0.7 : 0.15)).add(vec(e.stalk * 0.35, e.stalk * 0.25, 0));
    const rig: Rig = { s };
    if (e.stalk > 0)
      mb.tube({ path: (t) => p.clone().lerp(c, t), radius: (t) => { const r = e.radius * (0.42 + 0.2 * t); return [r, r]; }, side: vec(1, 0, 0), nu: 6, nv: 10, rect: ATLAS.limb, rig });
    mb.ball(c, n.clone().add(vec(0.4, 0.1, 0)).normalize(), e.radius, rig, ATLAS.eye, e.flat, 14, 22, e.stalk > 0 ? 1 : 0.62);
  }
}

/** Jointed walking legs: up and out from the body, over the knee, down to a claw. */
function legs(mb: MeshBuilder, trunk: Trunk, l: LegSet, side: number, d: Detail): void {
  for (let i = 0; i < l.count; i++) {
    const a = l.count === 1 ? 0 : i / (l.count - 1);
    const s = l.from + (l.to - l.from) * a;
    const L = l.length * (l.taper[0] + (1 - l.taper[0]) * smooth(0, 0.35, a)) * (1 - (1 - l.taper[1]) * smooth(0.5, 1, a));
    const root = trunk.point(s, 0.74, side);
    const lean = (0.42 - a) * 0.8;
    const knee = root.clone().add(vec(lean * L * 0.3, L * (0.2 - 0.34 * l.tuck), side * L * (0.48 - 0.2 * l.tuck)));
    const foot = knee.clone().add(vec(lean * L * 0.34, -L * 0.62, side * L * (0.26 - 0.18 * l.tuck)));
    const curve = new THREE.CatmullRomCurve3([root, knee, knee.clone().lerp(foot, 0.5).add(vec(0, L * 0.04, side * L * 0.05)), foot], false, 'centripetal');
    const rig: Rig = { s, kind: PART.leg, pivot: root, knee, axis: vec(1, 0, 0), phase: (i * 2.4) + (side > 0 ? 0 : Math.PI) };
    mb.tube({
      path: (t) => curve.getPoint(t),
      radius: (t) => {
        const x = t * l.joints;
        const e = x - Math.floor(x);
        const joint = 0.82 + 0.3 * Math.sin(Math.min(1, e * 1.05) * Math.PI) ** 0.6;
        const r = l.radius * (1 - 0.78 * t) * joint * (1 - 0.8 * smooth(0.96, 1, t)) + 0.0004;
        return [r, r * 1.15];
      },
      side: vec(1, 0, 0), nu: d.rings > 60 ? l.joints * 6 : l.joints * 2, nv: d.rings > 60 ? 9 : 5, rect: ATLAS.limb, rig,
    });
  }
}

/** Swimming leg of a eurypterid: slim arm, broad oar. */
function paddle(mb: MeshBuilder, trunk: Trunk, p: PairedFin, side: number): void {
  const root = trunk.point(p.s, p.q, side);
  const L = p.span;
  const knee = root.clone().add(vec(-L * 0.12, L * 0.02, side * L * 0.45));
  const tip = knee.clone().add(vec(-L * 0.5, -L * 0.05, side * L * 0.32));
  const curve = new THREE.CatmullRomCurve3([root, knee, tip], false, 'centripetal');
  const rig: Rig = { s: p.s, kind: PART.leg, pivot: root, knee, axis: vec(0, 1, 0), phase: side > 0 ? 0 : Math.PI * 0 };
  mb.tube({
    path: (t) => curve.getPoint(t),
    radius: (t) => {
      const arm = 0.02 + 0.016 * (1 - t);
      const oar = p.chord * 0.5 * smooth(0.5, 0.82, t) * Math.sqrt(Math.max(0, 1 - Math.max(0, (t - 0.8) / 0.2) ** 2.6));
      const joint = 1 + 0.16 * Math.sin(t * 5 * Math.PI) ** 2;
      const end = 1 - 0.98 * smooth(0.975, 1, t);
      return [Math.max(L * arm * joint, oar) * end + 0.0005, L * 0.05 * (1 - 0.72 * smooth(0.4, 0.8, t)) * joint * end + 0.0004];
    },
    side: vec(1, 0, -side * 0.6).normalize(), nu: 44, nv: 16, rect: ATLAS.limb, rig,
  });
}

function frontal(mb: MeshBuilder, trunk: Trunk, f: FrontalLimb, side: number, d: Detail): void {
  const root = trunk.point(f.s, f.q, side).add(vec(-0.01, 0.004, -side * 0.012));
  const L = f.length;
  if (f.kind === 'comb') {
    // Anomalocaris: a chain of blocks curling down and back, with paired spines on the inside.
    const path = (t: number) => root.clone().add(vec(L * 0.62 * Math.sin(t * 2.25), L * (0.1 * Math.sin(t * 3) - 0.6 * (1 - Math.cos(t * 1.75))), side * L * (0.1 * Math.sin(t * 2.6))));
    const rig: Rig = { s: f.s, kind: PART.grasp, pivot: root, axis: vec(0, 0, -1), knee: path(0.45) };
    const joints = 13;
    mb.tube({
      path,
      radius: (t) => {
        const x = t * joints, e = x - Math.floor(x);
        const r = f.radius * (1 - 0.72 * t) * (0.8 + 0.28 * Math.sin(Math.min(1, e * 1.08) * Math.PI) ** 0.5) * (1 - 0.8 * smooth(0.96, 1, t));
        return [r * 0.82, r * 1.12];
      },
      side: vec(0, 0, 1), nu: d.rings > 60 ? joints * 6 : joints * 2, nv: 12, rect: ATLAS.limb, rig,
    });
    for (let i = 1; i < joints; i++) {
      const t = (i + 0.35) / joints;
      const p = path(t);
      const tan = path(Math.min(1, t + 0.01)).sub(p).normalize();
      const inward = vec(tan.y, -tan.x, 0).multiplyScalar(1).normalize();
      const len = f.spineLength * (i % 2 ? 1 : 0.62) * (1 - 0.5 * t);
      for (const w of [-1, 1])
        mb.spike(p.clone().addScaledVector(inward, f.radius * 0.5 * (1 - 0.7 * t)), p.clone().addScaledVector(inward, len).addScaledVector(tan, len * 0.35).add(vec(0, 0, w * len * 0.22)), len * 0.085, rig, ATLAS.hard, { segs: 4, sides: 5, weight: t });
    }
    return;
  }
  // Pincers: arm of three segments and a two-fingered claw.
  const far = f.kind === 'pincer' ? 1 : 0.7;
  const elbow = root.clone().add(vec(L * 0.4, L * 0.03, side * L * 0.26));
  const wrist = elbow.clone().add(vec(L * 0.42 * far, -L * 0.03, -side * L * 0.08));
  const curve = new THREE.CatmullRomCurve3([root, elbow, wrist], false, 'centripetal');
  const rig: Rig = { s: f.s, kind: PART.grasp, pivot: root, knee: elbow, axis: vec(0, side, 0) };
  mb.tube({
    path: (t) => curve.getPoint(t),
    radius: (t) => { const x = t * 3, e = x - Math.floor(x); const r = f.radius * (0.85 + 0.3 * Math.sin(e * Math.PI) ** 0.7) * (0.7 + 0.5 * t); return [r, r * 0.8]; },
    side: vec(0, 1, 0), nu: 30, nv: 12, rect: ATLAS.limb, rig,
  });
  const claw = L * 0.42;
  for (const w of [1, -1]) {
    const b = wrist.clone().add(vec(-0.004, 0, w * f.radius * 0.35));
    const tip = wrist.clone().add(vec(claw, 0, -w * side * f.radius * 0.1 + w * f.radius * 0.15));
    const r = f.radius * (w * side > 0 ? 0.8 : 0.62);
    mb.tube({
      path: (t) => b.clone().lerp(tip, t).add(vec(0, 0, w * f.radius * 1.5 * Math.sin(t * Math.PI) ** 0.8)),
      radius: (t) => { const k = r * (1 - t) ** 0.55 * (1 - 0.1 * t) + 0.0004; return [k, k * 0.75]; },
      side: vec(0, 1, 0), nu: 18, nv: 10, rect: ATLAS.limb, rig, weight: () => 1,
    });
    for (let i = 1; i < f.spines; i++) {
      const t = i / f.spines;
      const p = b.clone().lerp(tip, t).add(vec(0, 0, w * f.radius * 1.5 * Math.sin(t * Math.PI) ** 0.8));
      mb.spike(p, p.clone().add(vec(0.003, 0, -w * f.spineLength * (i % 3 === 0 ? 1.5 : 0.8))), f.spineLength * 0.24, rig, ATLAS.hard, { segs: 2, sides: 5 });
    }
  }
}

/** Ring of overlapping plates around a radiodont's mouth, on the underside of the head. */
function oralCone(mb: MeshBuilder, trunk: Trunk, r: number): void {
  const s = 0.085;
  const c = vec(spineX(s), trunk.at(s).axis - trunk.at(s).bottom - 0.002, 0);
  mb.surface({ nu: 10, nv: 64, rect: ATLAS.hard, rig: { s }, uv: (a, b) => [0.3 + a * 0.5, b] }, (a, b) => {
    const t = b * Math.PI * 2;
    const big = Math.abs(Math.cos(t * 2)) ** 14;
    const plate = 1 + 0.08 * Math.sin(b * Math.PI * 64) + 0.12 * big;
    const R = r * (1 - 0.72 * a) * plate;
    return { p: c.clone().add(vec(Math.cos(t) * R, -r * 0.3 * Math.sin(a * Math.PI * 0.8) + r * 0.32 * a * a, Math.sin(t) * R)) };
  });
}
