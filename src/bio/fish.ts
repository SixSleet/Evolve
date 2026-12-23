import * as THREE from 'three';
import { defaultMotion, type CreatureModel, type Motion } from './creature';
import { ATLAS, MeshBuilder, PART, spineX, spline, vec, type Rect, type Rig, type SurfacePoint, type Vec } from './mesh';
import { defaultSkin, GIRTH_SAMPLES, type Skin } from './skin';

/** [s, axis y, height above axis, depth below axis, half width, squareness (2 = ellipse)] in body lengths. */
export type Knot = readonly [number, number, number, number, number, number];

export interface MedianFin {
  from: number;
  to: number;
  /** Below the body instead of above it. */
  ventral: boolean;
  height: number;
  /** How far the tip leans back, in fin heights. */
  sweep: number;
  /** Tip chord as a fraction of the base. */
  tip: number;
  /** Roundness of the outer edge. */
  round: number;
  /** Bony or dentine spine along the leading edge (thickness in body lengths). */
  spine: number;
}

export interface PairedFin {
  s: number;
  /** Height of the base on the flank: 0 back, 1 belly. */
  q: number;
  chord: number;
  span: number;
  sweep: number;
  tip: number;
  round: number;
  /** Direction: 0 straight out to the side, 1 straight down. */
  droop: number;
  /** Muscular lobe as a fraction of the span. 0 is a pure ray fin. */
  lobe: number;
  lobeRadius: number;
  spine: number;
  /** Radians of twist: nose-up angle of the blade. */
  twist: number;
}

export interface Limb {
  s: number;
  q: number;
  upper: number;
  lower: number;
  hand: number;
  radius: number;
  digits: number;
  /** Fin rays around the hand: 1 full fan, 0 none. */
  rays: number;
  /** Radians: 0 out to the side, up to 1 pointing down. */
  droop: number;
  /** Swept forward (-) or back (+). */
  sweep: number;
}

export interface FishForm {
  profile: Knot[];
  /** Mouth: hinge s, start s (0 = tip of snout), gape limit (rad), lip thickness. */
  mouth: [number, number, number, number];
  jawless: boolean;
  /** Eye: s, q, radius, bulge. */
  eye: [number, number, number, number];
  teeth: number;
  toothSize: number;
  /** Shearing bone plates instead of teeth (placoderms). */
  blades: number;
  median: MedianFin[];
  paired: PairedFin[];
  limbs: Limb[];
  /** Tail fin: root s, [x back, y] of the upper tip, fork, lower tip; relative to the tail tip. */
  tail: { root: number; upper: [number, number]; fork: [number, number]; lower: [number, number]; round: number };
  /** Paired tentacles or barbels at the snout: length, count. */
  barbels: [number, number];
  /** Jointed bony arms (antiarch placoderms): length. */
  arms: number;
  skin: Skin;
  motion: Motion;
}

export const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export class Trunk {
  private readonly f: (s: number) => number[];
  readonly end: number;
  constructor(profile: readonly Knot[]) {
    this.f = spline(profile);
    this.end = profile[profile.length - 1]![0];
  }
  at(s: number) {
    const [axis, top, bottom, width, square] = this.f(s) as [number, number, number, number, number];
    return { axis, top, bottom, width, square };
  }
  /** q: 0 back, 1 belly. side: +1 right, -1 left. */
  point(s: number, q: number, side: number, out = vec()): Vec {
    const k = this.at(s);
    const th = q * Math.PI;
    const p = 2 / k.square;
    const c = Math.cos(th), n = Math.sin(th);
    const y = Math.sign(c) * Math.abs(c) ** p * (c > 0 ? k.top : k.bottom);
    return out.set(spineX(s), k.axis + y, side * Math.abs(n) ** p * k.width);
  }
  normal(s: number, q: number, side: number): Vec {
    const e = 2e-3;
    const a = this.point(Math.min(this.end, s + e), q, side).sub(this.point(Math.max(0, s - e), q, side));
    const b = this.point(s, Math.min(1, q + e * 4), side).sub(this.point(s, Math.max(0, q - e * 4), side));
    return a.cross(b).multiplyScalar(side).normalize();
  }
  girth(): number[] {
    return Array.from({ length: GIRTH_SAMPLES }, (_, i) => {
      const s = (i / (GIRTH_SAMPLES - 1)) * this.end;
      let len = 0;
      const a = this.point(s, 0, 1), b = vec();
      for (let j = 1; j <= 24; j++) {
        this.point(s, j / 24, 1, b);
        len += a.distanceTo(b);
        a.copy(b);
      }
      return Math.max(len, 0.004);
    });
  }
}

export interface Detail { rings: number; segs: number }
export const HERO: Detail = { rings: 110, segs: 22 };
export const CROWD: Detail = { rings: 34, segs: 9 };

/** What shows through the skin of a glassy body: the stiff rod along the back, the gut, and a heart. */
export function viscera(profile: readonly Knot[], heart: boolean): THREE.BufferGeometry {
  const mb = new MeshBuilder(), trunk = new Trunk(profile);
  const cord = (rect: Rect, from: number, to: number, y: (k: ReturnType<Trunk['at']>, s: number) => number, r: (k: ReturnType<Trunk['at']>, a: number) => number) =>
    mb.surface({ nu: 60, nv: 10, rect, rig: { s: 0 } }, (a, b) => {
      const s = from + (to - from) * a, k = trunk.at(s), th = b * Math.PI * 2, R = Math.min(r(k, a), 0.66 * k.width) * Math.sin(Math.PI * Math.min(1, Math.max(0, a * 0.96 + 0.02))) ** 0.35;
      return { p: vec(spineX(s), y(k, s) + Math.cos(th) * R, Math.sin(th) * R), s, t: 0 };
    });
  cord(ATLAS.hard, 0.03, trunk.end * 0.97, (k) => k.axis + 0.36 * k.top, (k) => 0.1 * (k.top + k.bottom));
  cord(ATLAS.soft, 0.1, 0.76, (k, s) => k.axis - 0.28 * k.bottom + 0.004 * Math.sin(s * 40), (k, a) => (0.15 + 0.05 * Math.sin(a * 23) + 0.08 * Math.exp(-(((a - 0.25) / 0.12) ** 2))) * (k.top + k.bottom));
  if (heart) {
    const k = trunk.at(0.2);
    mb.ball(vec(spineX(0.2), k.axis - 0.68 * k.bottom, 0), vec(1, 0, 0), Math.min(0.24 * k.bottom, 0.5 * k.width), { s: 0.2 }, ATLAS.mouth, 1, 8, 12, 0.9);
  }
  return mb.build();
}

export function buildFish(f: FishForm, detail: Detail = HERO): CreatureModel {
  const mb = new MeshBuilder();
  const trunk = new Trunk(f.profile);
  const L = trunk.end;
  const [hinge, mouthStart, , lip] = f.mouth;
  const jawPivot = trunk.point(hinge, 0.5, 1).setZ(0);
  const jawRig: Rig = { s: 0, kind: PART.jaw, pivot: jawPivot };
  const jawWeight = (s: number) => (f.jawless ? 0 : 1 - smooth(hinge - 0.012, hinge + 0.045, s));

  // Trunk. Denser rings at the head, where the detail is.
  const ringAt = (a: number) => (0.42 * a + 0.58 * a * a) * L;
  const sheet = (side: number, lower: boolean, s0: number, s1: number, jaw: boolean) => {
    const n = Math.max(3, Math.round(detail.rings * ((s1 - s0) / L) ** 0.7));
    const map = s0 === 0 && s1 === L ? ringAt : (a: number) => s0 + (s1 - s0) * a;
    mb.surface(
      {
        nu: n,
        nv: detail.segs,
        rect: ATLAS.body,
        rig: jaw ? jawRig : { s: 0 },
        flip: (side > 0) === true,
        uv: (a, b) => [map(a) / L, lower ? 0.5 + b * 0.5 : b * 0.5],
      },
      (a, b) => {
        const s = map(a);
        const q = lower ? 0.5 + b * 0.5 : b * 0.5;
        const p = trunk.point(s, q, side);
        if (!f.jawless && s < hinge) {
          // Lips: swell slightly at the mouth line.
          const d = Math.abs(q - 0.5);
          const k = Math.exp(-((d / 0.05) ** 2)) * smooth(mouthStart, mouthStart + 0.02, s) * smooth(hinge, hinge - 0.03, s);
          p.z += side * lip * k;
        }
        return { p, s, t: jaw ? jawWeight(s) : 0 };
      },
    );
  };
  mb.group(() => {
    for (const side of [1, -1]) {
      sheet(side, false, 0, L, false);
      if (f.jawless) sheet(side, true, 0, L, false);
      else {
        if (mouthStart > 0) sheet(side, true, 0, mouthStart, false);
        sheet(side, true, mouthStart, L, true);
      }
    }
  });

  if (!f.jawless) mouthCavity(mb, trunk, f, jawRig, jawWeight);
  if (f.teeth > 0) teeth(mb, trunk, f, jawRig);
  if (f.blades > 0) blades(mb, trunk, f, jawRig);

  // Eyes, with a socket rim.
  const [es, eq, er, bulge] = f.eye;
  if (er > 0)
    for (const side of [1, -1]) {
      const n = trunk.normal(es, eq, side);
      const c = trunk.point(es, eq, side).addScaledVector(n, er * (bulge - 0.75));
      const look = n.clone().add(vec(0.12, 0.05, 0)).normalize();
      mb.ball(c, look, er, { s: es }, ATLAS.eye, 1, 14, 24, 0.62);
    }

  for (const m of f.median) medianFin(mb, trunk, m, detail);
  for (const side of [1, -1]) {
    f.paired.forEach((p, i) => pairedFin(mb, trunk, p, side, i, detail));
    f.limbs.forEach((l, i) => limb(mb, trunk, l, side, i));
    if (f.arms > 0) bonyArm(mb, trunk, f.arms, side);
  }
  tailFin(mb, trunk, f, detail);

  const [bl, bn] = f.barbels;
  for (const side of [1, -1])
    for (let i = 0; i < bn; i++) {
      const s = 0.012 + i * 0.012;
      const base = trunk.point(s, 0.38 + i * 0.1, side);
      const dir = vec(0.75 - i * 0.15, 0.25 - i * 0.3, side * 0.6).normalize();
      mb.tube({
        path: (t) => base.clone().addScaledVector(dir, t * bl).add(vec(-0.25 * bl * t * t, 0.12 * bl * t * t, 0)),
        radius: (t) => { const r = bl * 0.055 * (1 - 0.8 * t); return [r, r]; },
        side: vec(0, 1, 0), nu: 10, nv: 6, rect: ATLAS.soft,
        rig: { s, kind: PART.soft, pivot: base, axis: vec(0, 1, 0), phase: i * 1.3 + side },
      });
    }

  return { geometry: mb.build(), skin: f.skin, girth: trunk.girth(), motion: f.motion };
}

function mouthCavity(mb: MeshBuilder, trunk: Trunk, f: FishForm, jawRig: Rig, weight: (s: number) => number): void {
  const [hinge, start] = f.mouth;
  const back = hinge + 0.06;
  for (const lower of [false, true])
    mb.surface(
      { nu: 16, nv: 12, rect: ATLAS.mouth, rig: lower ? jawRig : { s: 0 }, flip: lower },
      (a, b) => {
        const s = start + (back - start) * a;
        const k = trunk.at(s);
        const w = b * 2 - 1;
        const throat = smooth(hinge - 0.02, back, s);
        const half = k.width * 0.93 * (1 - 0.55 * throat);
        const arch = Math.sqrt(Math.max(0, 1 - w * w));
        const depth = (lower ? -k.bottom * 0.62 : k.top * 0.42) * arch * (1 - 0.85 * throat);
        return { p: vec(spineX(s), k.axis + depth, w * half), s, t: weight(s) };
      },
    );
  if (start > 0) {
    // Close the front of an underslung lower jaw.
    mb.surface({ nu: 3, nv: 14, rect: { ...ATLAS.body, u: 0.02, w: 0.05 }, rig: jawRig }, (a, b) => {
      const th = b * Math.PI;
      const k = trunk.at(start);
      return { p: vec(spineX(start) - 0.001, k.axis - Math.sin(th) * k.bottom * (1 - a), Math.cos(th) * k.width * (1 - a)), s: start, t: 1 };
    });
  }
}

function lipPoint(trunk: Trunk, s: number, side: number): Vec {
  const k = trunk.at(s);
  return vec(spineX(s), k.axis, side * k.width * 0.9);
}

function teeth(mb: MeshBuilder, trunk: Trunk, f: FishForm, jawRig: Rig): void {
  const [hinge, start] = f.mouth;
  for (const side of [1, -1])
    for (const lower of [false, true])
      for (let i = 0; i < f.teeth; i++) {
        const a = (i + (lower ? 0.55 : 0.2)) / f.teeth;
        const s = start + 0.004 + (hinge - start) * 0.82 * a;
        const base = lipPoint(trunk, s, side);
        const size = f.toothSize * (0.62 + 0.5 * Math.abs(Math.sin(i * 2.7 + (lower ? 1 : 0)))) * (1 - 0.45 * a);
        const dir = vec(-0.18, lower ? 1 : -1, -side * 0.16);
        base.y += lower ? -size * 0.1 : size * 0.1;
        mb.spike(base, base.clone().addScaledVector(dir, size), size * 0.2, lower ? { ...jawRig, s } : { s }, ATLAS.hard, { curve: vec(size * 0.08, 0, 0), segs: 3, sides: 5 });
      }
}

/** Self-sharpening bone blades of a placoderm: fangs in front, shearing edges behind. */
function blades(mb: MeshBuilder, trunk: Trunk, f: FishForm, jawRig: Rig): void {
  const [hinge, start] = f.mouth;
  const S = f.blades;
  for (const side of [1, -1])
    for (const lower of [false, true]) {
      const s0 = start + 0.002, s1 = start + (hinge - start) * 0.8;
      mb.surface(
        { nu: 18, nv: 6, rect: ATLAS.hard, rig: lower ? jawRig : { s: 0 }, uv: (a, b) => [0.25 + 0.7 * Math.abs(b * 2 - 1) * 0 + 0.6 * (1 - Math.abs(b * 2 - 1)), a] },
        (a, b) => {
          const s = s0 + (s1 - s0) * a;
          const p = lipPoint(trunk, s, side);
          // One tall fang at the front, a notch, then a low shearing blade.
          const h = S * (1.0 * Math.exp(-(((a - 0.1) / 0.1) ** 2)) + 0.42 * smooth(0.22, 0.4, a) * (1 - 0.7 * smooth(0.75, 1, a)));
          const edge = 1 - Math.abs(b * 2 - 1);
          const dir = lower ? 1 : -1;
          p.y += dir * (h * edge - S * 0.18);
          p.z += (b - 0.5) * 0.012 - side * (0.004 + 0.012 * (1 - a));
          return { p, s, t: 1 };
        },
      );
    }
}

export function medianFin(mb: MeshBuilder, trunk: Trunk, m: MedianFin, d: Detail): void {
  const up = m.ventral ? -1 : 1;
  const base = m.to - m.from;
  const nu = Math.max(8, Math.round(d.segs * 1.1)), nv = Math.max(6, Math.round(d.segs * 0.7));
  const mid = (m.from + m.to) / 2;
  const at = (a: number, b: number): Vec => {
    const s = m.from + base * a;
    const k = trunk.at(Math.min(s, trunk.end));
    const root = vec(spineX(s), k.axis + up * (m.ventral ? k.bottom : k.top) * 0.93, 0);
    const kt = trunk.at(mid);
    const e = 2 * a - 1;
    const top = vec(spineX(mid) - m.sweep * m.height - (a - 0.5) * base * m.tip, kt.axis + up * ((m.ventral ? kt.bottom : kt.top) + m.height * (1 - m.round * 0.35 * e * e)), 0);
    const p = root.lerp(top, b);
    p.x -= m.round * 0.18 * base * Math.sin(b * Math.PI) * e;
    return p;
  };
  const thick = base * 0.09;
  mb.group(() => {
    for (const face of [1, -1])
      mb.surface(
        { nu, nv, rect: ATLAS.fin, rig: { s: mid, kind: PART.fin, axis: vec(0, 0, 1) }, flip: face < 0 },
        (a, b) => {
          const p = at(a, b);
          p.z = face * thick * 0.5 * (1 - b) ** 0.8 * Math.sin(Math.PI * a) ** 0.6 * (1.25 - 0.5 * a);
          return { p, s: 0.5 - p.x, t: b };
        },
      );
  });
  if (m.spine > 0) {
    const n = 14;
    mb.tube({
      path: (t) => at(0, t * 1.04).add(vec(m.spine * 0.3, 0, 0)),
      radius: (t) => { const r = m.spine * (1 - 0.82 * t); return [r, r * 0.6]; },
      side: vec(1, 0, 0), nu: n, nv: 8, rect: ATLAS.hard,
      rig: { s: m.from }, weight: () => 0, uv: (a, b) => [0.15 + a * 0.6, b],
    });
  }
}

/**
 * Fan of rays between a root curve and an outer edge. b runs along the edge, a outward.
 * With `thick`, it is a closed blade: fat near the root and leading edge, sharp at the rim.
 */
export function fan(mb: MeshBuilder, nu: number, nv: number, rig: Rig, root: (b: number) => Vec, edge: (b: number) => Vec, o: { t0?: number; follow?: boolean; normal?: Vec; thick?: number } = {}): void {
  const th = o.thick ?? 0;
  const sheet = (face: number) =>
    mb.surface(
      { nu, nv, rect: ATLAS.fin, rig, flip: face < 0, uv: (a, b) => [b, a] },
      (a, b) => {
        const p = root(b).lerp(edge(b), a);
        if (th > 0) p.addScaledVector(o.normal!, face * th * 0.5 * (1 - a) ** 0.8 * Math.sin(Math.PI * Math.min(1, b * 0.9 + 0.1 * b)) ** 0.6 * (1.25 - 0.5 * b));
        const q: SurfacePoint = { p, t: (o.t0 ?? 0) + (1 - (o.t0 ?? 0)) * a };
        if (o.follow) q.s = 0.5 - p.x;
        return q;
      },
    );
  if (th > 0) mb.group(() => { sheet(1); sheet(-1); });
  else sheet(1);
}

export function pairedFin(mb: MeshBuilder, trunk: Trunk, f: PairedFin, side: number, index: number, d: Detail, lag = index * 1.1): void {
  const root = trunk.point(f.s, f.q, side);
  const down = f.droop * (Math.PI / 2);
  const out = vec(-0.12, -Math.sin(down), side * Math.cos(down)).normalize();

  const chord = vec(1, 0, 0).applyAxisAngle(out, side * f.twist).normalize();


  const normal = out.clone().cross(chord).normalize();
  const rig: Rig = { s: f.s, kind: PART.flap, pivot: root.clone().addScaledVector(out, -0.01), axis: chord, phase: lag };
  const back = (x: number, y: number) => root.clone().addScaledVector(chord, -x).addScaledVector(out, y);
  const nu = Math.max(8, Math.round(d.segs * 0.9)), nv = Math.max(10, Math.round(d.segs * 1.2));
  const tipX = f.sweep * f.span;
  // Outer edge: leading root corner, around the tip, to the trailing root corner.
  const edge = (b: number): Vec => {
    const yy = Math.sin(b * Math.PI) ** 0.75;
    const cut = 2.4 + 9 * (1 - f.round);
    const c = f.chord * (1 - yy + f.tip * yy) * Math.sqrt(Math.max(0, 1 - yy ** cut));
    return back(tipX * yy ** 1.25 + Math.sign(b - 0.5) * 0.5 * c, f.span * yy);
  };
  // Muscle and cartilage make the fin thick at its root and its leading edge.
  const thick = f.chord * 0.1 * (f.lobe > 0 ? 0.35 : 1);
  if (f.lobe > 0) {
    const len = f.lobe * f.span;
    const R = f.lobeRadius;
    const axisAt = (t: number) => back(tipX * f.lobe * t * t, -0.012 + (len + 0.012) * t);
    mb.tube({
      path: axisAt,
      radius: (t) => { const k = (1 - 0.72 * t ** 1.5) * (0.75 + 0.35 * Math.sin(Math.min(1, t * 1.6) * Math.PI * 0.5)); return [R * 1.25 * k * (1 - 0.6 * smooth(0.86, 1, t)), R * 0.6 * k * (1 - 0.75 * smooth(0.86, 1, t))]; },
      side: chord, nu: 18, nv: 16, rect: ATLAS.limb, rig, weight: (t) => t * f.lobe,
    });
    const rim = (b: number): Vec => {
      // Around the lobe from its leading edge, over the tip, to its trailing edge.
      const e = 1 - Math.abs(2 * b - 1);
      const t = 0.3 + 0.68 * smooth(0, 1, e);
      const p = axisAt(t);
      const k = 1 - 0.72 * t ** 1.5;
      return p.addScaledVector(chord, Math.sign(0.5 - b) * R * 0.85 * k * (1 - smooth(0.75, 1, e)));
    };
    fan(mb, nu, nv, rig, rim, edge, { t0: 0.3, normal, thick });
  } else {
    const rootEdge = (b: number) => back((b - 0.5) * f.chord, -0.012);
    fan(mb, nu, nv, rig, rootEdge, edge, { normal, thick });
  }
  if (f.spine > 0) {
    const base = back(-f.chord * 0.5, -0.006), tip = edge(0.42).addScaledVector(out, f.span * 0.05);
    mb.spike(base, tip, f.spine, rig, ATLAS.hard, { segs: 12, sides: 8, flat: 0.7, curve: chord.clone().multiplyScalar(f.span * 0.06), weight: 0.6 });
  }

}

function tailFin(mb: MeshBuilder, trunk: Trunk, f: FishForm, d: Detail): void {
  const { root, upper, fork, lower, round } = f.tail;
  const end = trunk.at(trunk.end);
  const tip = vec(spineX(trunk.end), end.axis, 0);
  const U = tip.clone().add(vec(-upper[0], upper[1], 0));
  const F = tip.clone().add(vec(-fork[0], fork[1], 0));
  const D = tip.clone().add(vec(-lower[0], lower[1], 0));
  const rootAt = (b: number): Vec => {
    // From the belly side of the tail stem, round its tip, to the back side.
    const e = Math.abs(2 * b - 1);
    const s = root + (trunk.end - root) * (1 - e ** 1.3);
    const k = trunk.at(s);
    return vec(spineX(s) + 0.002, k.axis + (b < 0.5 ? -k.bottom : k.top) * 0.7 * Math.min(1, e * 4), 0);
  };
  const edge = (b: number): Vec => {
    // Lower corner, down the leading edge to the lower tip, across the fork, up to the upper tip, back.
    const lowRoot = rootAt(0), highRoot = rootAt(1);
    const seg = (p: Vec, q: Vec, t: number, bulge: Vec) => p.clone().lerp(q, t).addScaledVector(bulge, 4 * t * (1 - t));
    const m = 0.24;
    if (b < m) return seg(lowRoot, D, b / m, vec(0.0, -0.012 * round, 0));
    if (b < 0.5) return seg(D, F, (b - m) / (0.5 - m), vec(-0.05 * round, -0.01 * round, 0));
    if (b < 1 - m) return seg(F, U, (b - 0.5) / (0.5 - m), vec(-0.05 * round, 0.01 * round, 0));
    return seg(U, highRoot, (b - (1 - m)) / m, vec(0, 0.012 * round, 0));
  };
  fan(mb, Math.max(8, Math.round(d.segs * 0.9)), Math.max(24, d.segs * 3), { s: 1, kind: PART.fin, axis: vec(0, 0, 1) }, rootAt, edge, { follow: true, normal: vec(0, 0, 1), thick: 0.012 });
}

function limb(mb: MeshBuilder, trunk: Trunk, l: Limb, side: number, index: number): void {
  const root = trunk.point(l.s, l.q, side);
  const rig0: Rig = { s: l.s, kind: PART.leg, pivot: root.clone(), phase: (index % 2 ? Math.PI : 0) + (side > 0 ? 0 : Math.PI) };
  const upDir = vec(-l.sweep, -l.droop * 0.35, side).normalize();
  const elbow = root.clone().addScaledVector(upDir, l.upper);
  const downDir = vec(-l.sweep * 0.4 + 0.1, -0.55 - l.droop, side * 0.42).normalize();
  const wrist = elbow.clone().addScaledVector(downDir, l.lower);
  const kneeAxis = vec(1, 0, 0);
  const rig: Rig = { ...rig0, knee: elbow, axis: kneeAxis };
  const R = l.radius;
  const start = root.clone().addScaledVector(upDir, -0.03);
  const curve = new THREE.CatmullRomCurve3([start, root.clone().addScaledVector(upDir, l.upper * 0.45), elbow, elbow.clone().lerp(wrist, 0.55), wrist, wrist.clone().add(vec(0.02, -0.002, side * l.hand * 0.45))], false, 'centripetal');
  mb.tube({
    path: (t) => curve.getPoint(t),
    radius: (t) => {
      const k = 1.35 - 1.0 * smooth(0, 0.35, t) * 0.55 + 0.16 * Math.exp(-(((t - 0.42) / 0.09) ** 2)) - 0.42 * smooth(0.45, 0.82, t) + 0.12 * smooth(0.82, 0.95, t);
      const flat = 1 - 0.45 * smooth(0.7, 0.95, t);
      const cap = 1 - 0.85 * smooth(0.95, 1, t);
      return [R * k * cap * (1 + 0.5 * smooth(0.72, 0.92, t)), R * k * flat * cap];
    },
    side: vec(1, 0, 0), nu: 34, nv: 16, rect: ATLAS.limb, rig, weight: (t) => t * 0.92, square: 2.3,
  });
  // Hand or fin fan.
  const palm = curve.getPoint(0.93);
  if (l.digits > 0) {
    for (let i = 0; i < l.digits; i++) {
      const e = l.digits === 1 ? 0 : (i / (l.digits - 1)) * 2 - 1;
      const dir = vec(-e * 0.95 + 0.18, -0.1, side * (1 - 0.35 * Math.abs(e))).normalize();
      const len = l.hand * (0.95 - 0.28 * Math.abs(e + 0.15));
      const b = palm.clone().add(vec(-e * R * 0.95, -R * 0.12, 0));
      const tip = b.clone().addScaledVector(dir, len);
      mb.tube({
        path: (t) => b.clone().lerp(tip, t).add(vec(0, 0.14 * len * Math.sin(t * Math.PI) - 0.02 * len * t, 0)),
        radius: (t) => { const r = R * 0.3 * (1 - 0.35 * t) * (1 + 0.12 * Math.sin(t * 19)) * (1 - 0.9 * smooth(0.9, 1, t)); return [r, r * 0.85]; },
        side: vec(0, 1, 0), nu: 12, nv: 8, rect: ATLAS.limb, rig, weight: (t) => 0.92 + 0.08 * t,
      });
    }
  }
  if (l.rays > 0) {
    // Fin rays fringe the lower limb and hand, longest at the tip.
    const at = (b: number) => {
      const e = Math.sin(b * Math.PI);
      return { t: 0.6 + 0.38 * e ** 0.6, w: Math.cos(b * Math.PI) };
    };
    const inner = (b: number) => { const { t, w } = at(b); return curve.getPoint(t).add(vec(w * R * 0.75, 0, 0)); };
    const outer = (b: number) => {
      const { t, w } = at(b);
      const along = curve.getTangent(Math.min(0.97, t));
      const e = Math.sin(b * Math.PI);
      const len = l.hand * l.rays * (0.45 + 1.0 * e) * (w < 0 ? 1.15 : 0.8);
      const dir = vec(w * (1.1 - 0.5 * e), 0, 0).addScaledVector(along, 0.35 + 0.9 * e).add(vec(-0.25 * e, 0, 0)).normalize();
      return curve.getPoint(t).add(vec(w * R * 0.75, 0, 0)).addScaledVector(dir, len);
    };
    fan(mb, 12, 26, rig, inner, outer, { t0: 0.9, normal: vec(0, 1, 0), thick: R * 0.25 });
  }
}

/** Antiarch placoderm forelimb: a tube of bone with one joint, like a crab's leg. */
function bonyArm(mb: MeshBuilder, trunk: Trunk, len: number, side: number): void {
  const root = trunk.point(0.23, 0.66, side);
  const mid = root.clone().add(vec(-len * 0.42, -len * 0.1, side * len * 0.4));
  const tip = mid.clone().add(vec(-len * 0.52, -len * 0.05, side * len * 0.02));
  const rig: Rig = { s: 0.23, kind: PART.flap, pivot: root, axis: vec(1, 0, 0), phase: 0 };
  const path = (t: number) => (t < 0.5 ? root.clone().lerp(mid, t * 2) : mid.clone().lerp(tip, (t - 0.5) * 2));
  mb.tube({
    path, side: vec(0, 1, 0), nu: 24, nv: 10, rect: ATLAS.limb, rig, square: 2.6,
    radius: (t) => { const r = len * 0.075 * (1 - 0.75 * t) * (1 + 0.25 * Math.exp(-(((t - 0.5) / 0.03) ** 2))) + 0.0005; return [r * 0.6, r * 1.2]; },
  });
  for (let i = 0; i < 9; i++) {
    const t = 0.12 + i * 0.095;
    const b = path(t);
    mb.spike(b, b.clone().add(vec(-0.004, -0.002, side * 0.012)), 0.0022, rig, ATLAS.hard, { segs: 2, sides: 4, weight: t });
  }
}

export const median = (p: Partial<MedianFin>): MedianFin => ({ from: 0.4, to: 0.55, ventral: false, height: 0.09, sweep: 0.6, tip: 0.4, round: 0.4, spine: 0, ...p });
export const paired = (p: Partial<PairedFin>): PairedFin => ({ s: 0.27, q: 0.7, chord: 0.07, span: 0.14, sweep: 0.6, tip: 0.4, round: 0.4, droop: 0.35, lobe: 0, lobeRadius: 0.02, spine: 0, twist: 0.25, ...p });
export const limbForm = (p: Partial<Limb>): Limb => ({ s: 0.3, q: 0.68, upper: 0.07, lower: 0.06, hand: 0.05, radius: 0.02, digits: 0, rays: 1, droop: 0.4, sweep: 0.2, ...p });

export const defaultFish = (): FishForm => ({
  profile: [
    [0, 0, 0.004, 0.004, 0.004, 2],
    [0.02, 0.002, 0.022, 0.02, 0.018, 2],
    [0.1, 0.004, 0.055, 0.048, 0.042, 2.1],
    [0.22, 0.004, 0.08, 0.075, 0.058, 2.1],
    [0.4, 0.004, 0.088, 0.085, 0.056, 2],
    [0.6, 0.004, 0.062, 0.06, 0.038, 2],
    [0.8, 0.006, 0.034, 0.032, 0.018, 2],
    [0.92, 0.01, 0.026, 0.024, 0.009, 2],
    [1, 0.012, 0.012, 0.012, 0.003, 2],
  ],
  mouth: [0.1, 0, 0.7, 0.002],
  jawless: false,
  eye: [0.085, 0.32, 0.016, 0.5],
  teeth: 0,
  toothSize: 0.01,
  blades: 0,
  median: [median({})],
  paired: [paired({}), paired({ s: 0.52, q: 0.86, span: 0.08, chord: 0.05, droop: 0.6 })],
  limbs: [],
  tail: { root: 0.86, upper: [0.12, 0.12], fork: [0.05, 0], lower: [0.12, -0.12], round: 0.4 },
  barbels: [0, 0],
  arms: 0,
  skin: defaultSkin(),
  motion: defaultMotion(),
});
