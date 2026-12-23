/** Soft, sessile and colonial life: everything that is neither fish nor arthropod. */
import * as THREE from 'three';
import { defaultMotion, type CreatureModel, type Motion } from './creature';
import { smooth, Trunk, type Knot } from './fish';
import { ATLAS, MeshBuilder, PART, spineX, spline, vec, type Rig, type Vec } from './mesh';
import { defaultSkin, GIRTH_SAMPLES, PATTERN, rgb, type Skin } from './skin';
import { Rng } from '../core/rng';

export const still = (): Motion => ({ ...defaultMotion(), wave: [1, 0, 0, 1], flap: [0, 0, 0, 0], ripple: [0, 1], sway: [0.22, 0.4] });
export const softSkin = (o: Partial<Skin>): Skin => ({ ...defaultSkin(), scale: 0, finRays: 0, rough: [0.3, 0.5], thin: 0.35, bands: [0.35, 0.75], ...o });
/** Sessile bodies stand on y = 0 and are one unit tall. Their hinge is a fixed point of the spine. */
export const ROOT = 0.4;
const TAU = Math.PI * 2;

/** Surface of revolution about y. knots: [t, radius, y]. Uses the body part of the atlas. */
export function lathe(mb: MeshBuilder, knots: [number, number, number][], o: { nu?: number; nv?: number; rig?: Rig; weight?: (t: number) => number; shape?: (t: number, th: number, r: number, y: number) => [number, number]; at?: Vec; range?: [number, number]; flip?: boolean } = {}): void {
  const f = spline(knots);
  const at = o.at ?? vec();
  const [u0, u1] = o.range ?? [0, 1];
  mb.surface(
    { nu: o.nu ?? 40, nv: o.nv ?? 48, rect: ATLAS.body, rig: o.rig ?? { s: ROOT }, flip: !(o.flip ?? false), uv: (a, b) => [u0 + (u1 - u0) * a, 1 - Math.abs(2 * b - 1)] },
    (a, b) => {
      const [r, y] = f(a) as [number, number];
      const th = b * TAU;
      const [rr, yy] = o.shape ? o.shape(a, th, r, y) : [r, y];
      return { p: at.clone().add(vec(Math.cos(th) * rr, yy, Math.sin(th) * rr)), t: o.weight ? o.weight(a) : 0 };
    },
  );
}

export const flatGirth = (g: number) => new Array<number>(GIRTH_SAMPLES).fill(g);

/** Worm-like bodies built on the same trunk as fish: *Ikaria*, *Kimberella*'s foot, priapulids. */
export interface WormForm {
  profile: Knot[];
  rings: number;
  ringDepth: number;
  /** Mouth tentacles: count, length. */
  tentacles: [number, number];
  /** Eyespots: radius. */
  eyespot: number;
  /** Fold of skin along the flank (parapodia or frill): width, waves, height of the waves. */
  frill: [number, number, number?];
  /** Bristles of moving cilia along the belly are drawn by the skin. */
  skin: Skin;
  motion: Motion;
  clear: number;
}

export const ikariaForm = (): WormForm => ({
  profile: [
    [0, -0.02, 0.05, 0.04, 0.05, 2.1],
    [0.03, -0.02, 0.1, 0.08, 0.1, 2.1],
    [0.15, -0.01, 0.165, 0.14, 0.175, 2.1],
    [0.4, 0, 0.185, 0.155, 0.2, 2.1],
    [0.7, 0, 0.16, 0.14, 0.17, 2.1],
    [0.92, 0, 0.09, 0.08, 0.09, 2.1],
    [1, 0, 0.02, 0.02, 0.02, 2.1],
  ],
  rings: 0,
  ringDepth: 0,
  tentacles: [0, 0],
  eyespot: 0,
  frill: [0, 0],
  skin: softSkin({ back: rgb(0.5, 0.3, 0.2), flank: rgb(0.62, 0.42, 0.3), belly: rgb(0.72, 0.58, 0.46), accent: rgb(0.3, 0.12, 0.07), pattern: PATTERN.stripe, patternAmount: 0.35, thin: 0.7, rough: [0.2, 0.4], mouth: rgb(0.45, 0.16, 0.12) }),
  motion: { ...defaultMotion(), wave: [0.8, 0.01, 0.035, 1.2], vertical: 0, flap: [0.3, 1, 0, 0.01], ripple: [0.012, 3], sway: [0.5, 0.6] },
  clear: 0.35,
});

export function buildWorm(f: WormForm): CreatureModel {
  const mb = new MeshBuilder();
  const trunk = new Trunk(f.profile);
  const nu = f.rings > 0 ? Math.min(150, f.rings * 7) : 60;
  mb.group(() => {
    for (const side of [1, -1])
      mb.surface({ nu, nv: 22, rect: ATLAS.body, rig: { s: 0 }, flip: side > 0 }, (a, b) => {
        const s = a;
        const p = trunk.point(s, b, side);
        if (f.rings > 0) {
          const k = trunk.at(s);
          const e = Math.abs(((s * f.rings) % 1) * 2 - 1);
          const c = 1 - f.ringDepth * (1 - Math.sqrt(1 - e * e)) * smooth(0.02, 0.1, s) * smooth(1, 0.94, s);
          p.y = k.axis + (p.y - k.axis) * c;
          p.z *= c;
        }
        if (s < 0.02) p.x -= (0.02 - s) * 0.6; // blunt snout around the mouth
        return { p, s };
      });
  });
  // Mouth: a dark funnel at the front.
  const k = trunk.at(0.012);
  mb.surface({ nu: 6, nv: 20, rect: ATLAS.mouth, rig: { s: 0 } }, (a, b) => {
    const th = b * TAU, r = 0.62 * (1 - a * 0.85);
    return { p: vec(spineX(0.004) - 0.05 * a, k.axis + Math.cos(th) * k.top * r, Math.sin(th) * k.width * r), s: 0.01 };
  });
  const [n, len] = f.tentacles;
  for (let i = 0; i < n; i++) {
    const th = (i / n) * TAU + 0.3;
    const b = vec(spineX(0.01), k.axis + Math.cos(th) * k.top * 0.75, Math.sin(th) * k.width * 0.75);
    const d = vec(1, Math.cos(th) * 0.55, Math.sin(th) * 0.55).normalize();
    mb.tube({ path: (t) => b.clone().addScaledVector(d, len * t).add(vec(0, 0, 0).addScaledVector(d, -0.12 * len * t * t)), radius: (t) => { const r = len * 0.07 * (1 - 0.7 * t); return [r, r]; }, side: vec(0.1, 0.9, 0.3), nu: 9, nv: 7, rect: ATLAS.soft, rig: { s: 0.01, kind: PART.soft, pivot: b, axis: vec(0, Math.sin(th), -Math.cos(th)).normalize(), phase: i * 1.9 } });
  }
  if (f.eyespot > 0)
    for (const side of [1, -1]) {
      const q = 0.24, s = 0.07;
      const nrm = trunk.normal(s, q, side);
      mb.ball(trunk.point(s, q, side).addScaledVector(nrm, -f.eyespot * 0.45), nrm, f.eyespot, { s }, ATLAS.eye, 1, 8, 14, 0.6);
    }
  if (f.frill[0] > 0)
    for (const side of [1, -1])
      mb.surface({ nu: Math.max(60, Math.round(f.frill[1] * 11)), nv: 6, rect: ATLAS.fin, rig: (a) => ({ s: a, kind: PART.fin, axis: vec(0, 1, 0), phase: side }) }, (a, b) => {
        const s = 0.04 + a * 0.93;
        const r = trunk.point(s, 0.62, side);
        const w = f.frill[0] * Math.sin(Math.PI * Math.min(1, a * 0.96 + 0.02)) ** 0.5;
        const ruffle = Math.sin(a * f.frill[1] * TAU) * b * b * w * (f.frill[2] ?? 0.35);
        return { p: r.add(vec(0, -w * 0.18 * b + ruffle, side * w * b)), s, t: b };
      });
  const skin = f.rings > 0 ? { ...f.skin, rings: Array.from({ length: Math.min(40, f.rings) }, (_, i) => (i + 1) / f.rings), ringRelief: 0.6 } : f.skin;
  return { geometry: mb.build(), skin, girth: trunk.girth(), motion: f.motion, clear: f.clear };
}

/** *Dickinsonia*: a quilted mat-grazer, up to 1.4 m but mostly palm-sized. */
export function dickinsonia(): CreatureModel {
  const mb = new MeshBuilder();
  const trunk = new Trunk([
    [0, 0, 0.004, 0.003, 0.1, 2],
    [0.04, 0, 0.018, 0.004, 0.24, 2.3],
    [0.2, 0, 0.034, 0.005, 0.38, 2.6],
    [0.45, 0, 0.038, 0.005, 0.41, 2.6],
    [0.75, 0, 0.03, 0.005, 0.32, 2.5],
    [0.95, 0, 0.014, 0.004, 0.15, 2.2],
    [1, 0, 0.004, 0.003, 0.05, 2],
  ]);
  const ribs = 34, sweep = 0.55;
  mb.group(() => {
    for (const side of [1, -1])
      mb.surface({ nu: 200, nv: 26, rect: ATLAS.body, rig: { s: 0 }, flip: side > 0 }, (a, b) => {
        const p = trunk.point(a, b, side);
        if (b < 0.5) {
          const y = b * 2;
          const x = (a + (a - 0.35) * sweep * y * y + sweep * 0.12 * y) * ribs + (side > 0 ? 0 : 0.5);
          const e = Math.abs((((x % 1) + 1) % 1) - 0.5) * 2;
          p.y += (Math.sqrt(1 - e * e) - 0.7) * 0.0075 * smooth(0, 0.12, y) * smooth(1, 0.8, y);
        }
        return { p, s: a };
      });
  });
  return {
    geometry: mb.build(), girth: trunk.girth(),
    skin: softSkin({ back: rgb(0.44, 0.24, 0.17), flank: rgb(0.56, 0.32, 0.22), belly: rgb(0.5, 0.36, 0.26), accent: rgb(0.24, 0.09, 0.07), pattern: PATTERN.mottle, patternScale: 5, patternAmount: 0.5, bands: [0.12, 0.6], quilt: [ribs, sweep, 1], thin: 0.45, rough: [0.34, 0.6] }),
    motion: { ...defaultMotion(), wave: [1.4, 0.004, 0.006, 1], vertical: 1 },
  };
}

/** *Kimberella*: an early animal with a tough cap, a frilled foot and a scraping snout. */
export function kimberella(): CreatureModel {
  const f = ikariaForm();
  f.profile = [
    [0, -0.04, 0.02, 0.01, 0.05, 2.2],
    [0.05, -0.04, 0.08, 0.016, 0.13, 2.2],
    [0.25, -0.04, 0.17, 0.02, 0.23, 2.3],
    [0.5, -0.04, 0.185, 0.02, 0.25, 2.3],
    [0.8, -0.04, 0.12, 0.018, 0.18, 2.2],
    [1, -0.04, 0.02, 0.01, 0.04, 2],
  ];
  f.frill = [0.13, 15];
  f.tentacles = [1, 0.2];
  f.skin = softSkin({ back: rgb(0.34, 0.22, 0.13), flank: rgb(0.46, 0.33, 0.2), belly: rgb(0.56, 0.42, 0.3), accent: rgb(0.16, 0.08, 0.05), pattern: PATTERN.spots, patternScale: 9, patternAmount: 0.6, tubercle: 0.03, rough: [0.32, 0.55], thin: 0.25, finColor: rgb(0.62, 0.4, 0.28), finEdge: rgb(0.5, 0.28, 0.2), finThin: 0.8, finRays: 20 });
  f.motion.wave = [0.8, 0.004, 0.012, 1];
  f.clear = 0;
  return buildWorm(f);
}

/** *Spriggina*: many short segments behind a crescent head. */
export function spriggina(): CreatureModel {
  const f = ikariaForm();
  f.profile = [
    [0, -0.02, 0.012, 0.004, 0.06, 2.2],
    [0.03, -0.02, 0.032, 0.006, 0.15, 2.3],
    [0.09, -0.02, 0.044, 0.008, 0.165, 2.2],
    [0.13, -0.02, 0.042, 0.008, 0.13, 2.2],
    [0.4, -0.02, 0.044, 0.008, 0.125, 2.2],
    [0.8, -0.02, 0.028, 0.006, 0.07, 2.1],
    [1, -0.02, 0.006, 0.004, 0.012, 2],
  ];
  f.rings = 38;
  f.ringDepth = 0.22;
  f.skin = softSkin({ back: rgb(0.3, 0.2, 0.16), flank: rgb(0.44, 0.3, 0.24), belly: rgb(0.5, 0.4, 0.3), accent: rgb(0.14, 0.07, 0.06), pattern: PATTERN.stripe, patternAmount: 0.4, quilt: [38, 0.3, 0.7], rough: [0.3, 0.5], thin: 0.3 });
  f.motion.wave = [1.1, 0.01, 0.03, 1.2];
  f.clear = 0;
  return buildWorm(f);
}

/** Arborea, Charniodiscus and Charnia: a frond on a stalk, held to the mat by a disc. */
export function frond(seed = 1, pinnate = 17): CreatureModel {
  const mb = new MeshBuilder();
  const rig: Rig = { s: ROOT, kind: PART.soft, pivot: vec(0, 0.02, 0), axis: vec(0, 0, 1), phase: seed };
  lathe(mb, [[0, 0.1, -0.012], [0.35, 0.078, 0.005], [0.7, 0.036, 0.017], [1, 0.016, 0.06]], { nu: 16, nv: 40, range: [0, 0.1], shape: (_, th, r, y) => [r * (1 + 0.05 * Math.sin(th * 3 + seed) + 0.03 * Math.sin(th * 7 + seed * 2)), y + 0.0015 * Math.sin(r * 420)] });
  const axis = (t: number) => vec(0.02 * Math.sin(t * 3), 0.05 + 0.95 * t, 0.03 * t * t);
  mb.tube({ path: axis, radius: (t) => { const r = 0.016 * (1 - 0.8 * t) + 0.002; return [r, r]; }, side: vec(1, 0, 0), nu: 40, nv: 10, rect: ATLAS.limb, rig });
  // Side branches: soft overlapping leaves, each ribbed.
  for (const side of [1, -1])
    for (let i = 0; i < pinnate; i++) {
      const a = i / (pinnate - 1);
      const t0 = 0.24 + 0.72 * a + (side > 0 ? 0 : 0.014);
      const base = axis(t0);
      const L = 0.24 * Math.sin(Math.PI * (0.16 + 0.8 * a)) ** 0.8;
      const up = 0.55 + 0.35 * a;
      const dir = vec(0, up, side).normalize();
      const w = 0.036;
      mb.surface({ nu: 14, nv: 12, rect: ATLAS.fin, rig, uv: (u, v) => [v, u] }, (u, v) => {
        const c = Math.sin(Math.PI * Math.min(1, u * 0.93 + 0.05)) ** 0.55;
        const e = 2 * v - 1;
        const p = base.clone().addScaledVector(dir, L * u);
        p.y += e * w * c;
        p.x += 0.012 * Math.sqrt(Math.max(0, 1 - e * e)) * c + 0.05 * u * u * (0.6 + 0.4 * Math.sin(i)) + 0.0035 * Math.sin(u * 34) * c;
        return { p, t: Math.min(1, t0 + u * 0.2) };
      });
    }
  return {
    geometry: mb.build(), girth: flatGirth(0.12), motion: still(),
    skin: softSkin({ back: rgb(0.1, 0.075, 0.04), flank: rgb(0.12, 0.085, 0.045), belly: rgb(0.1, 0.075, 0.04), limbColor: rgb(0.5, 0.32, 0.26), limbThin: 0.4, finRays: 9, finColor: rgb(0.62, 0.38, 0.32), finEdge: rgb(0.74, 0.55, 0.45), finThin: 0.75, seed }),
  };
}

/** *Tribrachidium*: three-fold symmetry, seen in no living animal. */
export function tribrachidium(): CreatureModel {
  const mb = new MeshBuilder();
  lathe(mb, [[0, 0.5, 0], [0.12, 0.49, 0.045], [0.4, 0.38, 0.115], [0.75, 0.17, 0.155], [1, 0, 0.165]], {
    nu: 60, nv: 132,
    shape: (t, th, r, y) => {
      const spiral = th * 3 + (1 - r / 0.5) * 4.2;
      const arm = Math.max(0, Math.cos(spiral)) ** 6 * smooth(0.02, 0.2, t) * smooth(1, 0.75, t);
      const fine = Math.sin(th * 54 + (1 - r / 0.5) * 22) * 0.0045 * smooth(0, 0.1, t) * smooth(0.8, 0.5, t);
      return [r * (1 + 0.012 * Math.cos(th * 3)), y + arm * 0.05 + fine];
    },
  });
  return { geometry: mb.build(), girth: flatGirth(1.2), motion: still(), skin: softSkin({ back: rgb(0.5, 0.34, 0.24), flank: rgb(0.42, 0.26, 0.18), belly: rgb(0.52, 0.36, 0.25), thin: 0.3, rough: [0.34, 0.6], pattern: PATTERN.mottle, patternScale: 5, patternAmount: 0.3, accent: rgb(0.25, 0.13, 0.09) }) };
}

/** *Auroralumina*: a goblet on a stalk with a crown of stinging tentacles; the first animal predator. */
export function auroralumina(): CreatureModel {
  const mb = new MeshBuilder();
  const goblets = [vec(0, 0, 0), vec(0.13, 0, 0.05)];
  goblets.forEach((at, g) => {
    const h = g ? 0.62 : 0.72;
    const shape = (t: number, th: number, r: number, y: number): [number, number] => [r * (1 + 0.05 * Math.abs(Math.cos(th * 4)) * smooth(0.3, 0.6, t)), y];
    lathe(mb, [[0, 0.05, 0], [0.12, 0.022, 0.03], [0.4, 0.02, h * 0.4], [0.62, 0.05, h * 0.55], [0.86, 0.098, h * 0.84], [1, 0.105, h]], { nu: 46, nv: 48, at, shape });
    lathe(mb, [[0, 0.105, h], [0.3, 0.09, h * 0.99], [0.7, 0.05, h * 0.86], [1, 0.0, h * 0.72]], { nu: 14, nv: 40, at, shape, flip: true, range: [0.8, 0.98] });
    for (let i = 0; i < 26; i++) {
      const th = (i / 26) * TAU, ring = i % 2;
      const b = at.clone().add(vec(Math.cos(th) * (0.092 - ring * 0.02), h - 0.004, Math.sin(th) * (0.092 - ring * 0.02)));
      const L = 0.2 + 0.05 * Math.sin(i * 5.3);
      const out = vec(Math.cos(th), 0, Math.sin(th));
      mb.tube({ path: (t) => b.clone().addScaledVector(out, L * (0.55 * t + 0.2 * t * t)).add(vec(0, L * (0.95 * t - 0.42 * t * t), 0)), radius: (t) => { const r = 0.0072 * (1 - 0.75 * t); return [r, r]; }, side: vec(0.2, 0.3, 0.9), nu: 16, nv: 6, rect: ATLAS.soft, rig: { s: ROOT, kind: PART.soft, pivot: b, axis: vec(-out.z, 0, out.x), phase: i * 1.7 + g } });
    }
  });
  return { geometry: mb.build(), girth: flatGirth(0.3), motion: { ...still(), sway: [0.6, 0.5] }, skin: softSkin({ back: rgb(0.5, 0.42, 0.3), flank: rgb(0.44, 0.36, 0.26), belly: rgb(0.55, 0.45, 0.33), softColor: rgb(0.72, 0.42, 0.34), thin: 0.3, rough: [0.4, 0.65] }) };
}

/** Jellyfish. `size` is the bell diameter; the body axis is y. */
export function jellyfish(o: { tentacles?: number; length?: number; tint?: [number, number, number]; flat?: number } = {}): CreatureModel {
  const mb = new MeshBuilder();
  const flat = o.flat ?? 0.62;
  const bell: Rig = { s: ROOT, kind: PART.bell, pivot: vec() };
  const outer: [number, number, number][] = [[0, 0, 0.36 * flat], [0.25, 0.2, 0.33 * flat], [0.55, 0.39, 0.2 * flat], [0.85, 0.49, 0.0], [1, 0.485, -0.045]];
  const lappet = (t: number, th: number, r: number, y: number): [number, number] => [r * (1 + 0.012 * Math.cos(th * 16) * smooth(0.8, 1, t)), y - 0.014 * Math.abs(Math.cos(th * 8)) * smooth(0.88, 1, t)];
  lathe(mb, outer, { nu: 36, nv: 72, rig: bell, weight: (t) => t, shape: lappet, range: [0, 0.6], flip: true });
  lathe(mb, [[0, 0, 0.16 * flat], [0.3, 0.17, 0.15 * flat], [0.65, 0.36, 0.06 * flat], [0.9, 0.465, -0.02], [1, 0.482, -0.045]], { nu: 24, nv: 72, rig: bell, weight: (t) => t, shape: lappet, range: [0.6, 1] });
  // Seen through the bell: four horseshoe gonads and frilled mouth arms.
  const inside = new MeshBuilder();
  for (let g = 0; g < 4; g++) {
    const c = (g / 4) * TAU + 0.4;
    inside.tube({ path: (t) => { const a = (t - 0.5) * 4.6; const q = vec(0.13 + 0.055 * Math.cos(a), 0.17 * flat, 0.062 * Math.sin(a)); return q.applyAxisAngle(vec(0, 1, 0), c); }, radius: () => [0.014, 0.012], side: vec(0, 1, 0), nu: 20, nv: 8, rect: ATLAS.limb, rig: bell, weight: () => 0.25 });
    const L = 0.55;
    inside.surface({ nu: 34, nv: 8, rect: ATLAS.fin, rig: { ...bell, phase: g * 0.4 }, uv: (a, b) => [b, a * 0.9] }, (a, b) => {
      const w = 0.075 * (1 - 0.75 * a) * (b - 0.5) * 2;
      const p = vec(0.05 + 0.02 * a + 0.018 * Math.sin(a * 30 + b * 9) * Math.abs(b - 0.5) * 2, 0.12 * flat - L * a, w + 0.015 * Math.sin(a * 21));
      return { p: p.applyAxisAngle(vec(0, 1, 0), c), t: 0.3 + 1.6 * a };
    });
  }
  const n = o.tentacles ?? 40, L = o.length ?? 0.75;
  for (let i = 0; i < n; i++) {
    const th = (i / n) * TAU;
    const len = L * (0.75 + 0.35 * Math.sin(i * 7.7));
    const b = vec(Math.cos(th) * 0.478, -0.05, Math.sin(th) * 0.478);
    inside.tube({ path: (t) => b.clone().add(vec(0.02 * Math.sin(t * 9 + i), -len * t, 0.02 * Math.cos(t * 8 + i))), radius: (t) => { const r = 0.0042 * (1 - 0.7 * t); return [r, r]; }, side: vec(1, 0, 0), nu: 22, nv: 4, rect: ATLAS.soft, rig: { ...bell, phase: i * 0.37 }, weight: (t) => 1 + t });
  }
  const [r, g, b] = o.tint ?? [0.75, 0.6, 0.62];
  return {
    geometry: mb.build(), core: inside.build(), girth: flatGirth(0.9), clear: 0.93, motion: { ...still(), wave: [1, 0, 0, 1] },
    skin: softSkin({ back: rgb(r * 0.95, g * 0.9, b * 0.95), flank: rgb(r, g, b), belly: rgb(r * 0.9, g * 0.85, b * 0.9), accent: rgb(r * 0.6, g * 0.35, b * 0.4), pattern: PATTERN.spots, patternScale: 14, patternAmount: 0.3, thin: 0.95, rough: [0.1, 0.22], limbColor: rgb(0.82, 0.52, 0.42), limbThin: 0.7, finColor: rgb(0.85, 0.66, 0.6), finEdge: rgb(0.9, 0.75, 0.7), finThin: 0.9, finRays: 6, softColor: rgb(0.8, 0.6, 0.55) }),
  };
}

/** Sponge: tall tubes with a porous wall. */
export function sponge(seed: number, o: { tubes?: number; tint?: [number, number, number]; slim?: number } = {}): CreatureModel {
  const mb = new MeshBuilder();
  const rng = new Rng(seed);
  const n = o.tubes ?? 5, slim = o.slim ?? 1;
  for (let i = 0; i < n; i++) {
    const a = rng.range(0, TAU), d = i === 0 ? 0 : rng.range(0.07, 0.2);
    const h = i === 0 ? 1 : rng.range(0.45, 0.9);
    const at = vec(Math.cos(a) * d, 0, Math.sin(a) * d);
    const lean = vec(Math.cos(a) * d * 1.1, 0, Math.sin(a) * d * 1.1);
    const R = rng.range(0.075, 0.12) / slim * (0.6 + 0.4 * h);
    const wob = rng.range(0, 6), bend = rng.range(-0.05, 0.05), tilt = rng.range(-0.045, 0.045);
    const wall = spline([[0, R * 0.95, -0.02], [0.08, R * 0.68, h * 0.05], [0.3, R * 0.82, h * 0.3], [0.6, R * 1.02, h * 0.62], [0.86, R * 1.1, h * 0.9], [0.95, R * 1.04, h * 0.985], [1, R * 0.86, h]]);
    // No two openings are level or round, and the walls bulge where the animal grew faster.
    const lumpy = (y: number, th: number) => 1 + 0.09 * Math.sin(y * 9 + wob) * Math.cos(th + wob) + 0.07 * Math.sin(th * 2 + y * 7 + wob * 2) + 0.045 * Math.sin(th * 5 - y * 19 + wob) + 0.03 * Math.sin(y * 41 + th * 3);
    const lip = (th: number, y: number) => (tilt * Math.cos(th + wob) + 0.012 * Math.sin(th * 3 + wob)) * smooth(0.6 * h, h, y);
    const axis = (y: number) => at.clone().addScaledVector(lean, (Math.max(0, y) / h) ** 1.5).add(vec(bend * Math.sin((y / h) * 3), 0, bend * Math.sin((y / h) * 2.2 + 1)));
    mb.surface({ nu: 48, nv: 34, rect: ATLAS.body, rig: { s: ROOT }, uv: (u, v) => [u * h, 1 - Math.abs(2 * v - 1)] }, (u, v) => {
      const [r0, y] = wall(u) as [number, number];
      const th = v * TAU, r = r0 * lumpy(y, th);
      return { p: axis(y).add(vec(Math.cos(th) * r, y + lip(th, y), Math.sin(th) * r)) };
    });
    mb.surface({ nu: 9, nv: 30, rect: ATLAS.mouth, rig: { s: ROOT } }, (u, v) => {
      const th = v * TAU, r = R * 0.86 * (1 - 0.3 * u) * lumpy(h, th), y = h - h * 0.45 * u;
      return { p: axis(y).add(vec(Math.cos(th) * r, y + lip(th, h) * (1 - u), Math.sin(th) * r)) };
    });
  }
  const [r, g, b] = o.tint ?? [0.55, 0.32, 0.12];
  return { geometry: mb.build(), girth: flatGirth(0.32 / slim), motion: still(), skin: softSkin({ back: rgb(r, g, b), flank: rgb(r * 0.9, g * 0.9, b * 0.9), belly: rgb(r * 0.8, g * 0.8, b * 0.85), accent: rgb(r * 0.4, g * 0.35, b * 0.4), pattern: PATTERN.mottle, patternScale: 5, patternAmount: 0.4, pores: [0.0135, -0.8], thin: 0.24, rough: [0.62, 0.86], mouth: rgb(r * 0.4, g * 0.32, b * 0.34) }) };
}

/** Rugose "horn" corals: solitary cones with a polyp on top. */
export function hornCorals(seed: number): CreatureModel {
  const mb = new MeshBuilder();
  const rng = new Rng(seed);
  for (let i = 0; i < 6; i++) {
    const a = rng.range(0, TAU), d = i === 0 ? 0.03 : rng.range(0.16, 0.36);
    const at = vec(Math.cos(a) * d, 0, Math.sin(a) * d);
    const h = rng.range(0.4, 0.85), R = rng.range(0.1, 0.16), lean = vec(Math.cos(a) * 0.22, 0, Math.sin(a) * 0.22);
    const ribs = 26;
    mb.surface({ nu: 18, nv: 52, rect: ATLAS.body, rig: { s: ROOT }, uv: (u, v) => [u * h, 1 - Math.abs(2 * v - 1)] }, (u, v) => {
      const th = v * TAU;
      const grow = 0.22 + 0.78 * u ** 0.8;
      const r = R * grow * (1 + 0.035 * Math.sin(th * ribs) + 0.05 * Math.sin(u * 23) + 0.03 * Math.sin(u * 61));
      return { p: at.clone().addScaledVector(lean, u * u).add(vec(Math.cos(th) * r, h * u, Math.sin(th) * r)) };
    });
    const top = at.clone().add(lean).add(vec(0, h, 0));
    mb.surface({ nu: 6, nv: 52, rect: ATLAS.mouth, rig: { s: ROOT }, uv: (u, v) => [u * 0.62, v] }, (u, v) => {
      const th = v * TAU;
      const r = R * (1 - u);
      const sept = 0.012 * Math.max(0, Math.sin(th * ribs)) * smooth(0, 0.2, u) * smooth(1, 0.7, u);
      return { p: top.clone().add(vec(Math.cos(th) * r, 0.02 * Math.sin(u * Math.PI * 1.1) - 0.075 * smooth(0.1, 0.8, u) + sept, Math.sin(th) * r)) };
    });
    for (let k = 0; k < 26; k++) {
      const th = (k / 26) * TAU;
      const out = vec(Math.cos(th), 0, Math.sin(th));
      const b = top.clone().addScaledVector(out, R * 0.86).add(vec(0, 0.004, 0));
      const L = R * rng.range(0.75, 1.05);
      mb.tube({ path: (t) => b.clone().addScaledVector(out, L * 0.7 * t).add(vec(0, L * (0.9 * t - 0.35 * t * t), 0)), radius: (t) => { const r = R * 0.062 * (1 - 0.55 * t); return [r, r]; }, side: vec(0.3, 0.2, 0.9), nu: 4, nv: 4, rect: ATLAS.soft, rig: { s: ROOT, kind: PART.soft, pivot: b, axis: vec(-out.z, 0, out.x), phase: k + i } });
    }
  }
  return { geometry: mb.build(), girth: flatGirth(0.4), motion: { ...still(), sway: [0.5, 0.5] }, skin: softSkin({ back: rgb(0.42, 0.33, 0.24), flank: rgb(0.36, 0.28, 0.2), belly: rgb(0.44, 0.35, 0.26), accent: rgb(0.2, 0.22, 0.12), pattern: PATTERN.mottle, patternScale: 6, patternAmount: 0.4, tubercle: 0.02, rough: [0.6, 0.86], thin: 0.05, mouth: rgb(0.34, 0.5, 0.26), softColor: rgb(0.42, 0.62, 0.34) }) };
}

/** Tabulate coral (*Favosites*) or stromatoporoid: a dome of honeycomb or layered skeleton. */
export function domeCoral(seed: number, honeycomb: boolean, old = false): CreatureModel {
  const mb = new MeshBuilder();
  const rng = new Rng(seed);
  const p1 = rng.range(0, 6), p2 = rng.range(0, 6);
  lathe(mb, [[0, 0.52, -0.05], [0.12, 0.56, 0.06], [0.4, 0.5, 0.26], [0.7, 0.32, 0.4], [0.9, 0.12, 0.45], [1, 0, 0.455]], {
    nu: old ? 110 : 46, nv: old ? 190 : 78,
    shape: (t, th, r, y) => {
      // An old head has died back in places and grown on in others.
      const lob = 1 + 0.1 * Math.sin(th * 3 + p1) + 0.07 * Math.sin(th * 5 + p2) + 0.05 * Math.sin(th * 9 + y * 9) + (old ? 0.045 * Math.sin(th * 14 + y * 22 + p2) * Math.sin(y * 17 + p1) + 0.02 * Math.sin(th * 31 + y * 40) : 0);
      const layer = honeycomb ? 0 : 0.012 * Math.abs(Math.sin(y * 46 + Math.sin(th * 4) * 0.8));
      const knob = honeycomb ? 0.02 * Math.sin(th * 7 + y * 14 + p1) : 0.03 * Math.max(0, Math.sin(th * 11 + p2) * Math.sin(y * 25 + p1));
      return [r * lob + layer * smooth(0.95, 0.6, t), y + knob * smooth(0.02, 0.3, t)];
    },
  });
  return { geometry: mb.build(), girth: flatGirth(1.5), motion: still(), skin: softSkin({ back: honeycomb ? rgb(0.36, 0.42, 0.2) : rgb(0.42, 0.3, 0.24), flank: honeycomb ? rgb(0.46, 0.46, 0.24) : rgb(0.5, 0.36, 0.3), belly: honeycomb ? rgb(0.3, 0.32, 0.16) : rgb(0.36, 0.26, 0.2), accent: honeycomb ? rgb(0.2, 0.28, 0.1) : rgb(0.24, 0.13, 0.13), pattern: PATTERN.mottle, patternScale: 4, patternAmount: 0.5, pores: old ? [0.0085, 0.8] : honeycomb ? [0.02, 1] : [0.011, 0.45], tubercle: honeycomb ? 0 : 0.05, rough: [0.55, 0.85], thin: 0.06 }) };
}

/** Crinoid: a jointed stalk and a crown of feathered arms that strain the current. */
export function crinoid(seed: number, arms = 14): CreatureModel {
  const mb = new MeshBuilder();
  const rng = new Rng(seed);
  const rig: Rig = { s: ROOT, kind: PART.soft, pivot: vec(0, 0, 0), axis: vec(0, 0, 1), phase: seed };
  const stem = (t: number) => vec(0.05 * Math.sin(t * 2.2 + seed), 0.62 * t, 0.04 * Math.sin(t * 1.7));
  mb.tube({ path: stem, radius: (t) => { const r = 0.013 * (1 + 0.16 * Math.sign(Math.sin(t * 260))) * (1 - 0.25 * t); return [r, r]; }, side: vec(1, 0, 0), nu: 120, nv: 10, rect: ATLAS.hard, rig, weight: (t) => 0.45 * t, uv: (a, b) => [0.5 + 0.4 * a, b] });
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU;
    mb.spike(vec(0, 0.015, 0), vec(Math.cos(a) * 0.1, -0.02, Math.sin(a) * 0.1), 0.01, { s: ROOT }, ATLAS.hard, { segs: 5, sides: 6 });
  }
  const top = stem(1);
  mb.ball(top.clone().add(vec(0, 0.02, 0)), vec(0, 1, 0), 0.042, rig, { ...ATLAS.hard, u: 0.62, w: 0.1 }, 1.1, 10, 18);
  for (let i = 0; i < arms; i++) {
    const a = (i / arms) * TAU + rng.range(-0.08, 0.08);
    const out = vec(Math.cos(a), 0, Math.sin(a));
    const b = top.clone().addScaledVector(out, 0.03).add(vec(0, 0.035, 0));
    const L = 0.36 * rng.range(0.88, 1.1);
    const path = (t: number) => b.clone().addScaledVector(out, L * (0.75 * t - 0.32 * t * t)).add(vec(0, L * (0.28 * t + 0.62 * t * t), 0));
    const armRig: Rig = { s: ROOT, kind: PART.soft, pivot: vec(0, 0, 0), axis: vec(0, 0, 1), phase: seed };
    mb.tube({ path, radius: (t) => { const r = 0.0085 * (1 - 0.75 * t); return [r, r]; }, side: vec(0.1, 0.9, 0.2), nu: 24, nv: 6, rect: ATLAS.soft, rig: armRig, weight: (t) => 0.45 + 0.55 * t });
    // Pinnules: two feathered blades along each arm.
    for (const w of [1, -1])
      mb.surface({ nu: 22, nv: 3, rect: ATLAS.fin, rig: armRig, uv: (u, v) => [u, 0.1 + 0.75 * v] }, (u, v) => {
        const p = path(u);
        const side = vec(-out.z, 0, out.x).multiplyScalar(w);
        const len = 0.062 * Math.sin(Math.PI * Math.min(1, 0.12 + u * 0.9)) ** 0.6;
        return { p: p.addScaledVector(side, len * v).add(vec(0, len * 0.55 * v, 0)), t: 0.45 + 0.55 * u };
      });
  }
  const tint = rng.pick<[number, number, number]>([[0.62, 0.3, 0.12], [0.5, 0.16, 0.14], [0.6, 0.48, 0.2]]);
  return { geometry: mb.build(), girth: flatGirth(0.1), motion: { ...still(), sway: [0.2, 0.25] }, skin: softSkin({ hard: rgb(0.62, 0.52, 0.4), softColor: rgb(...tint), finRays: 26, finColor: rgb(...tint), finEdge: rgb(tint[0] * 1.2, tint[1] * 1.3, tint[2] * 1.3), finThin: 0.9, rough: [0.45, 0.7] }) };
}

/** Coiled ammonoid or straight orthocone with a tentacled animal in its mouth. */
export function cephalopod(coiled: boolean): CreatureModel {
  const mb = new MeshBuilder();
  const n1 = vec(), n2 = vec(0, 0, 1);
  if (coiled) {
    // Logarithmic spiral in the x-y plane; the shell grows by a fixed ratio each turn.
    const turns = 3.1, W = 2.25;
    const spiral = (t: number) => {
      const th = -t * turns * TAU + 1.9;
      const r = 0.27 * W ** ((t - 1) * turns);
      return { c: vec(-0.02 + Math.cos(th) * r, Math.sin(th) * r, 0), r: r * 0.42, th };
    };
    mb.surface({ nu: 240, nv: 24, rect: ATLAS.body, rig: { s: ROOT }, uv: (a, b) => [a ** 2, 1 - Math.abs(2 * b - 1)], flip: true }, (a, b) => {
      const { c, r, th } = spiral(a);
      const ph = b * TAU;
      n1.set(Math.cos(th), Math.sin(th), 0);
      const rib = 1 + 0.045 * Math.sin(a * turns * 26 * TAU / 6.28) * smooth(0.2, 0.5, a);
      return { p: c.clone().addScaledVector(n1, Math.cos(ph) * r * rib).addScaledVector(n2, Math.sin(ph) * r * 0.72 * rib) };
    });
    const m = spiral(1);
    soft(mb, m.c, vec(-Math.sin(m.th), Math.cos(m.th), 0).multiplyScalar(-1), m.r);
  } else {
    lathe(mb, [[0, 0.001, 0], [0.5, 0.045, 0.5], [0.9, 0.082, 0.9], [1, 0.084, 1]], { nu: 60, nv: 28 });
  }
  if (!coiled) {
    // Lay the cone along x, opening forward.
    const g = mb.build();
    g.rotateZ(-Math.PI / 2);
    g.translate(-0.62, 0, 0);
    const m2 = new MeshBuilder();
    soft(m2, vec(0.38, 0, 0), vec(1, 0, 0), 0.08);
    return { geometry: merge(g, m2.build()), girth: flatGirth(0.26), motion: { ...still(), sway: [0.55, 0.6] }, skin: shellSkin(false) };
  }
  return { geometry: mb.build(), girth: flatGirth(0.3), motion: { ...still(), sway: [0.55, 0.6] }, skin: shellSkin(true) };

  function soft(b: MeshBuilder, at: Vec, dir: Vec, r: number): void {
    const d = dir.clone().normalize();
    b.ball(at.clone().addScaledVector(d, -r * 0.2), d, r * 0.86, { s: ROOT }, ATLAS.limb, 1.1, 12, 20);
    for (const s of [1, -1]) b.ball(at.clone().addScaledVector(d, r * 0.25).add(vec(0, r * 0.12, s * r * 0.72)), vec(0.2, 0.1, s), r * 0.3, { s: ROOT }, ATLAS.eye, 1, 10, 16, 0.7);
    const u = Math.abs(d.y) > 0.8 ? vec(1, 0, 0) : vec(0, 1, 0);
    const e1 = d.clone().cross(u).normalize(), e2 = d.clone().cross(e1);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * TAU;
      const o = e1.clone().multiplyScalar(Math.cos(a)).addScaledVector(e2, Math.sin(a));
      const p = at.clone().addScaledVector(d, r * 0.55).addScaledVector(o, r * 0.45);
      const L = r * 2.6;
      b.tube({ path: (t) => p.clone().addScaledVector(d, L * t).addScaledVector(o, L * (0.3 * t - 0.2 * t * t)), radius: (t) => { const k = r * 0.15 * (1 - 0.8 * t); return [k, k]; }, side: e1.clone().add(e2).normalize(), nu: 14, nv: 7, rect: ATLAS.soft, rig: { s: ROOT, kind: PART.soft, pivot: p, axis: o.clone().cross(d).normalize(), phase: i * 1.4 } });
    }
  }
  function shellSkin(c: boolean): Skin {
    return softSkin({ back: rgb(0.4, 0.2, 0.1), flank: rgb(0.62, 0.48, 0.32), belly: rgb(0.74, 0.66, 0.52), accent: rgb(0.2, 0.08, 0.04), pattern: PATTERN.bars, patternScale: c ? 16 : 9, patternAmount: 0.75, thin: 0.12, rough: [0.16, 0.36], limbColor: rgb(0.55, 0.28, 0.2), softColor: rgb(0.62, 0.32, 0.24), iris: rgb(0.5, 0.4, 0.2), pupil: 0.24 });
  }
}

/** Dichotomous plants of the earliest land flora (*Cooksonia*, *Rhynia*): bare green forks tipped with spore cases. */
export function rhyniophyte(seed: number): CreatureModel {
  const mb = new MeshBuilder();
  const rng = new Rng(seed);
  const rig: Rig = { s: ROOT, kind: PART.soft, pivot: vec(), axis: vec(0, 0, 1), phase: seed };
  const branch = (p: Vec, dir: Vec, len: number, r: number, depth: number) => {
    const bend = vec(rng.gauss() * 0.12, 0.12, rng.gauss() * 0.12).multiplyScalar(len);
    const end = p.clone().addScaledVector(dir, len).add(bend);
    mb.tube({ path: (t) => p.clone().addScaledVector(dir, len * t).addScaledVector(bend, t * t), radius: (t) => { const k = r * (1 - 0.18 * t); return [k, k]; }, side: vec(0.7, 0.1, 0.7), nu: 8, nv: 7, rect: ATLAS.limb, rig, weight: (t) => Math.min(1, p.y + (end.y - p.y) * t) });
    if (depth === 0) {
      mb.ball(end.clone().add(vec(0, r * 1.2, 0)), vec(0, 1, 0), r * 2.1, { ...rig }, { ...ATLAS.hard, u: 0.6, w: 0.12 }, 1.2, 8, 12);
      return;
    }
    const a = rng.range(0, TAU);
    const o = vec(Math.cos(a), 0, Math.sin(a));
    for (const s of [1, -1]) branch(end, dir.clone().multiplyScalar(0.85).addScaledVector(o, s * 0.5).add(vec(0, 0.25, 0)).normalize(), len * rng.range(0.62, 0.8), r * 0.82, depth - 1);
  };
  for (let i = 0; i < 7; i++) {
    const a = rng.range(0, TAU), d = rng.range(0, 0.22);
    branch(vec(Math.cos(a) * d, -0.02, Math.sin(a) * d), vec(rng.gauss() * 0.2, 1, rng.gauss() * 0.2).normalize(), rng.range(0.28, 0.42), 0.011, 2 + rng.int(2));
  }
  return { geometry: mb.build(), girth: flatGirth(0.1), motion: { ...still(), sway: [0.1, 0.2] }, skin: softSkin({ limbColor: rgb(0.12, 0.24, 0.05), limbThin: 0.4, hard: rgb(0.34, 0.26, 0.08), rough: [0.36, 0.6] }) };
}

/** *Prototaxites*: smooth columns up to eight metres tall, most likely a fungus or a line of life of its own that has died out. */
export function prototaxites(seed: number): CreatureModel {
  const mb = new MeshBuilder();
  const rng = new Rng(seed);
  const n = 1 + rng.int(3);
  for (let i = 0; i < n; i++) {
    const h = i ? rng.range(0.3, 0.62) : 1, r = 0.034 * (i ? 0.75 : 1), a = rng.range(0, TAU), d = i ? 0.075 : 0;
    const wob = rng.range(0, 6), lean = rng.range(0.02, 0.07);
    lathe(mb, [[0, r * 1.9, -0.05], [0.05, r * 1.5, 0], [0.12, r * 1.12, h * 0.06], [0.4, r, h * 0.36], [0.75, r * 0.9, h * 0.75], [0.93, r * 0.74, h * 0.955], [0.98, r * 0.42, h * 0.993], [1, 0.0005, h]], {
      nu: 56, nv: 26, at: vec(Math.cos(a) * d, 0, Math.sin(a) * d), range: [0, h],
      shape: (_, th, q, y) => [q * (1 + 0.05 * Math.sin(th * 3 + wob + y * 5) + 0.035 * Math.sin(y * 34 + wob) + 0.02 * Math.sin(th * 7 - y * 60)) + lean * Math.max(0, y) ** 2 * Math.cos(th - a), y],
    });
  }
  return { geometry: mb.build(), girth: flatGirth(0.11), motion: { ...still(), sway: [0, 0] }, skin: softSkin({ back: rgb(0.34, 0.3, 0.23), flank: rgb(0.3, 0.26, 0.19), belly: rgb(0.36, 0.32, 0.25), accent: rgb(0.13, 0.12, 0.08), pattern: PATTERN.mottle, patternScale: 16, patternAmount: 0.65, tubercle: 0.005, thin: 0, rough: [0.72, 0.95] }) };
}

/** Seaweed: a tuft of ribbons or threads from one holdfast, moving with the swell. */
export function seaweed(seed: number, o: { blades?: number; width?: number; fork?: boolean; tint?: [number, number, number] } = {}): CreatureModel {
  const mb = new MeshBuilder();
  const rng = new Rng(seed);
  const n = o.blades ?? 16, w = o.width ?? 0.03;
  for (let i = 0; i < n; i++) {
    const a = rng.range(0, TAU), d = rng.range(0, 0.07);
    const base = vec(Math.cos(a) * d, -0.01, Math.sin(a) * d);
    const lean = rng.range(0.12, 0.55), L = rng.range(0.55, 1);
    const out = vec(Math.cos(a), 0, Math.sin(a)), across = vec(-out.z, 0, out.x);
    const rig: Rig = { s: ROOT, kind: PART.soft, pivot: base, axis: across, phase: i * 1.7 };
    const wave = rng.range(5, 9), at = rng.range(0, 6);
    const path = (t: number) => base.clone().addScaledVector(out, L * lean * t * t).add(vec(0, L * (t - 0.12 * t * t), 0)).addScaledVector(across, 0.025 * Math.sin(t * wave + at));
    const blade = (p: (t: number) => Vec, width: number, from: number, tw: number) =>
      mb.surface({ nu: 14, nv: 2, rect: ATLAS.fin, rig, uv: (u, v) => [0.06 + 0.88 * u, v] }, (u, v) => {
        const k = width * Math.sin(Math.PI * Math.min(1, 0.12 + u * 0.88)) ** 0.6;
        const twist = at + tw * u;
        const dir = across.clone().multiplyScalar(Math.cos(twist)).addScaledVector(out, Math.sin(twist));
        return { p: p(u).addScaledVector(dir, (v - 0.5) * k), t: from + (1 - from) * u };
      });
    blade(path, w * rng.range(0.7, 1.3), 0, rng.range(-1.6, 1.6));
    if (o.fork)
      for (const s of [1, -1]) {
        const t0 = rng.range(0.4, 0.66), b = path(t0), l = L * rng.range(0.24, 0.4);
        const dir = vec(0, 0.85, 0).addScaledVector(across, s * 0.6).addScaledVector(out, 0.25).normalize();
        blade((t) => b.clone().addScaledVector(dir, l * t).add(vec(0, 0.05 * l * t * t, 0)), w * 0.8, t0, 1);
      }
  }
  const [r, g, b] = o.tint ?? [0.2, 0.26, 0.07];
  return {
    geometry: mb.build(), girth: flatGirth(0.1), motion: { ...still(), sway: [0.3, 0.45] },
    skin: softSkin({ finColor: rgb(r, g, b), finEdge: rgb(r * 0.7, g * 0.7, b * 0.6), finThin: 0.85, finRays: 5, rough: [0.3, 0.55] }),
  };
}

/** A solitary polyp: a muscular column, a ring of tentacles and a mouth on top. One unit across its crown. */
export function polyp(o: { tentacles?: number; length?: number; column?: number; stinging?: boolean; tint?: [number, number, number] } = {}): CreatureModel {
  const mb = new MeshBuilder();
  const h = o.column ?? 0.5, n = o.tentacles ?? 24, L = o.length ?? 0.42;
  const fold = (t: number, th: number, r: number, y: number): [number, number] => [r * (1 + 0.035 * Math.cos(th * 12) * smooth(0.1, 0.5, t)), y];
  lathe(mb, [[0, 0.2, 0], [0.08, 0.205, 0.02], [0.25, 0.15, h * 0.2], [0.6, 0.145, h * 0.62], [0.85, 0.2, h * 0.93], [1, 0.215, h]], { nu: 30, nv: 48, shape: fold });
  lathe(mb, [[0, 0.215, h], [0.25, 0.18, h * 1.015], [0.65, 0.07, h * 1.0], [0.82, 0.045, h * 1.05], [1, 0.012, h * 0.98]], { nu: 16, nv: 40, shape: fold, flip: true, range: [0.8, 0.98] });
  for (let i = 0; i < n; i++) {
    const ring = i % 2, th = (i / n) * TAU;
    const out = vec(Math.cos(th), 0, Math.sin(th));
    const b = vec(0, h * 1.005, 0).addScaledVector(out, 0.2 - ring * 0.035);
    const l = L * (ring ? 0.82 : 1);
    mb.tube({
      path: (t) => b.clone().addScaledVector(out, l * (0.75 * t + 0.1 * t * t)).add(vec(0, l * (0.75 * t - 0.62 * t * t), 0)),
      // Rings of stinging cells make the tentacle knobbly.
      radius: (t) => { const r = 0.02 * (1 - 0.72 * t) * (1 + (o.stinging ? 0.22 : 0.05) * Math.sin(t * 60)); return [r, r]; },
      side: vec(0.2, 0.3, 0.9), nu: 26, nv: 8, rect: ATLAS.soft, rig: { s: ROOT, kind: PART.soft, pivot: b, axis: vec(-out.z, 0, out.x), phase: i * 1.7 },
    });
  }
  const [r, g, b] = o.tint ?? [0.6, 0.34, 0.24];
  return {
    geometry: mb.build(), girth: flatGirth(0.4), motion: { ...still(), sway: [0.55, 0.5] }, clear: 0.3,
    skin: softSkin({ back: rgb(r, g, b), flank: rgb(r * 0.95, g, b), belly: rgb(r * 1.1, g * 1.3, b * 1.3), accent: rgb(r * 0.4, g * 0.25, b * 0.25), pattern: PATTERN.bars, patternScale: 5, patternAmount: 0.3, thin: 0.7, rough: [0.18, 0.4], softColor: rgb(Math.min(0.9, r * 1.3), g * 1.4, b * 1.3) }),
  };
}

/** Priapulid worm (*Ottoia*): ringed trunk behind a proboscis set with hooks; lived in burrows in the mud. */
export function priapulid(): CreatureModel {
  const f = ikariaForm();
  f.profile = [
    [0, 0, 0.018, 0.018, 0.02, 2.1], [0.04, 0, 0.05, 0.048, 0.054, 2.1], [0.12, 0, 0.066, 0.062, 0.07, 2.1], [0.18, 0, 0.05, 0.048, 0.053, 2.1],
    [0.26, 0, 0.068, 0.062, 0.072, 2.1], [0.7, 0, 0.074, 0.066, 0.078, 2.1], [0.93, 0, 0.056, 0.05, 0.058, 2.1], [1, 0, 0.018, 0.018, 0.02, 2.1],
  ];
  f.rings = 36;
  f.ringDepth = 0.11;
  f.tentacles = [16, 0.045];
  f.skin = softSkin({ back: rgb(0.52, 0.26, 0.19), flank: rgb(0.64, 0.38, 0.28), belly: rgb(0.7, 0.5, 0.4), accent: rgb(0.24, 0.09, 0.07), pattern: PATTERN.stripe, patternAmount: 0.3, thin: 0.45, rough: [0.16, 0.36], tubercle: 0.01, mouth: rgb(0.4, 0.12, 0.1), softColor: rgb(0.42, 0.2, 0.12) });
  f.motion.wave = [1.1, 0.02, 0.05, 1];
  f.clear = 0;
  return buildWorm(f);
}

/** A worm that eats other worms: long, ringed, quick, with feelers at its mouth. */
export function hunterWorm(): CreatureModel {
  const f = ikariaForm();
  f.profile = [
    [0, -0.01, 0.022, 0.018, 0.026, 2.1], [0.03, -0.01, 0.052, 0.04, 0.062, 2.2], [0.1, -0.006, 0.062, 0.046, 0.072, 2.2], [0.18, 0, 0.05, 0.04, 0.058, 2.2],
    [0.5, 0, 0.056, 0.044, 0.064, 2.2], [0.85, 0, 0.036, 0.03, 0.042, 2.1], [1, 0, 0.008, 0.008, 0.01, 2],
  ];
  f.rings = 34;
  f.ringDepth = 0.18;
  f.tentacles = [6, 0.11];
  f.eyespot = 0.011;
  f.frill = [0.045, 26];
  f.skin = softSkin({ back: rgb(0.3, 0.07, 0.05), flank: rgb(0.52, 0.17, 0.1), belly: rgb(0.62, 0.36, 0.26), accent: rgb(0.13, 0.02, 0.02), pattern: PATTERN.bars, patternScale: 17, patternAmount: 0.5, thin: 0.4, rough: [0.12, 0.3], finColor: rgb(0.62, 0.26, 0.16), finEdge: rgb(0.72, 0.42, 0.26), finThin: 0.85, finRays: 34, softColor: rgb(0.55, 0.24, 0.16), mouth: rgb(0.35, 0.05, 0.05) });
  f.motion.wave = [1.5, 0.02, 0.075, 1];
  f.clear = 0;
  return buildWorm(f);
}

/** Comb jelly: a glass egg driven by eight rows of beating combs. The body axis is y. */
export function combJelly(): CreatureModel {
  const mb = new MeshBuilder();
  const bell: Rig = { s: ROOT, kind: PART.bell, pivot: vec() };
  const wall: [number, number, number][] = [[0, 0.015, 0.5], [0.12, 0.2, 0.44], [0.4, 0.33, 0.12], [0.7, 0.3, -0.24], [0.92, 0.2, -0.46], [1, 0.16, -0.48]];
  const rib = (t: number, th: number, r: number, y: number): [number, number] => [r * (1 + 0.055 * Math.cos(th * 8) * smooth(0, 0.2, t)), y];
  lathe(mb, wall, { nu: 34, nv: 72, rig: bell, weight: (t) => t * 0.4, shape: rib, range: [0, 0.8], flip: true });
  const inside = new MeshBuilder();
  lathe(inside, [[0, 0.02, 0.3], [0.4, 0.09, 0.1], [0.8, 0.13, -0.3], [1, 0.16, -0.48]], { nu: 18, nv: 36, rig: bell, weight: (t) => t * 0.4, range: [0.8, 1] });
  const f = spline(wall);
  for (let i = 0; i < 8; i++) {
    const th = (i / 8) * TAU;
    const out = vec(Math.cos(th), 0, Math.sin(th)), side = vec(-out.z, 0, out.x);
    mb.surface({ nu: 52, nv: 2, rect: ATLAS.fin, rig: bell, uv: (a, b) => [a, b] }, (a, b) => {
      const [r, y] = f(0.1 + 0.78 * a) as [number, number];
      const comb = 0.008 * Math.abs(Math.sin(a * 26 * Math.PI));
      return { p: out.clone().multiplyScalar(r * 1.055 + 0.004 + comb).add(vec(0, y, 0)).addScaledVector(side, (b - 0.5) * 0.045), t: a * 0.4 };
    });
  }
  return {
    geometry: mb.build(), core: inside.build(), girth: flatGirth(0.9), clear: 0.95, motion: { ...still(), wave: [1, 0, 0, 1] },
    skin: softSkin({ back: rgb(0.62, 0.72, 0.78), flank: rgb(0.66, 0.74, 0.78), belly: rgb(0.6, 0.66, 0.7), thin: 1, rough: [0.06, 0.14], finColor: rgb(0.75, 0.9, 1), finEdge: rgb(1, 0.72, 0.85), finThin: 0.35, finRays: 26 }),
  };
}

function merge(a: THREE.BufferGeometry, b: THREE.BufferGeometry): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry();
  for (const name of Object.keys(a.attributes)) {
    const x = a.getAttribute(name) as THREE.BufferAttribute, y = b.getAttribute(name) as THREE.BufferAttribute;
    const out = new Float32Array(x.array.length + y.array.length);
    out.set(x.array as Float32Array);
    out.set(y.array as Float32Array, x.array.length);
    g.setAttribute(name, new THREE.BufferAttribute(out, x.itemSize));
  }
  const off = a.getAttribute('position').count;
  const ia = a.getIndex()!.array, ib = b.getIndex()!.array;
  const idx = new Uint32Array(ia.length + ib.length);
  idx.set(ia);
  for (let i = 0; i < ib.length; i++) idx[ia.length + i] = ib[i]! + off;
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  return g;
}

export const SOFT: Record<string, () => CreatureModel> = {
  ikaria: () => buildWorm(ikariaForm()),
  dickinsonia,
  kimberella,
  spriggina,
  arborea: () => frond(1),
  charnia: () => frond(2, 24),
  tribrachidium,
  auroralumina,
  jellyfish: () => jellyfish(),
  sponge: () => sponge(3),
  hornCorals: () => hornCorals(4),
  honeycomb: () => domeCoral(5, true),
  stromatoporoid: () => domeCoral(6, false),
  crinoid: () => crinoid(7),
  ammonoid: () => cephalopod(true),
  orthocone: () => cephalopod(false),
  cooksonia: () => rhyniophyte(8),
  seaweed: () => seaweed(9),
  threads: () => seaweed(10, { blades: 34, width: 0.012, fork: true, tint: [0.3, 0.1, 0.08] }),
  polyp: () => polyp(),
  priapulid,
  hunterWorm,
  combJelly,
};
