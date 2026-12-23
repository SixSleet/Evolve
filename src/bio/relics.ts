/** What stands and lies at the landmarks of the larger stages: builders, shells, and what the dead left behind. */
import * as THREE from 'three';
import { Rng } from '../core/rng';
import type { CreatureModel } from './creature';
import { smooth } from './fish';
import { ATLAS, MeshBuilder, PART, spline, vec, type Rig } from './mesh';
import { PATTERN, rgb } from './skin';
import { flatGirth, lathe, ROOT, softSkin, still } from './soft';

const TAU = Math.PI * 2;
const UP = vec(0, 1, 0);
/** Height of one terrace of sinter, in widths. */
const RISE = 0.052;
/** Where the steam of a hot spring begins, in widths above the ground. */
export const SPRING = RISE * 5;

/** *Funisia*: ropes of beads that all settled at the same time, so all of them are the same height. */
export function funisia(seed: number): CreatureModel {
  const mb = new MeshBuilder(), rng = new Rng(seed);
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4 + rng.range(-0.3, 0.3), d = 0.035 + 0.045 * Math.sqrt(i), base = vec(Math.cos(a) * d, -0.02, Math.sin(a) * d), h = rng.range(0.88, 1), out = rng.range(0.05, 0.2);
    const rig: Rig = { s: ROOT, kind: PART.soft, pivot: base, axis: vec(-Math.sin(a), 0, Math.cos(a)), phase: i * 0.7 + seed };
    const beads = 26, w1 = rng.range(0, 6);
    mb.tube({
      path: (t) => base.clone().add(vec(Math.cos(a) * out * t ** 1.7 + 0.022 * Math.sin(t * 6 + w1), h * t, Math.sin(a) * out * t ** 1.7 + 0.022 * Math.cos(t * 5 + w1))),
      radius: (t) => {
        const e = ((t * beads) % 1) * 2 - 1, r = 0.021 * (1 - 0.35 * t) * (0.72 + 0.28 * Math.sqrt(Math.max(0, 1 - e * e))) * smooth(1.004, 0.985, t);
        return [r + 1e-4, r + 1e-4];
      },
      side: vec(0.3, 0.1, 0.95), nu: beads * 6, nv: 9, rect: ATLAS.limb, rig, weight: (t) => t * 0.55,
    });
    mb.ball(base.clone().setY(0), UP, 0.034, { s: ROOT }, ATLAS.body, 0.55, 6, 12, 0.6);
  }
  return { geometry: mb.build(), girth: flatGirth(0.2), motion: { ...still(), sway: [0.26, 0.4] }, skin: softSkin({ back: rgb(0.42, 0.3, 0.2), limbColor: rgb(0.6, 0.4, 0.26), limbThin: 0.55, limbJoints: 0, rough: [0.3, 0.5], seed }) };
}

/** Stromatolite: a cushion that a mat of microbes has built, layer on layer. */
export function stromatolite(seed: number): CreatureModel {
  const mb = new MeshBuilder(), rng = new Rng(seed);
  const p = [0, 1, 2, 3].map(() => rng.range(0, 6));
  lathe(mb, [[0, 0.33, -0.08], [0.12, 0.37, 0.02], [0.3, 0.47, 0.18], [0.48, 0.52, 0.34], [0.64, 0.47, 0.46], [0.8, 0.33, 0.55], [0.92, 0.15, 0.585], [1, 0, 0.59]], {
    nu: 110, nv: 110,
    shape: (t, th, r, y) => {
      const lob = 1 + 0.08 * Math.sin(th * 3 + p[0]!) + 0.055 * Math.sin(th * 5 + p[1]!) + 0.035 * Math.sin(th * 8 + p[2]! + y * 4);
      // Layers stand out where the softer ones between them have worn away.
      const wall = smooth(0.78, 0.5, t), lam = y * 34 + 0.9 * Math.sin(th * 4 + p[1]!) + 0.5 * Math.sin(th * 9 + p[3]!);
      const ledge = 0.02 * (Math.abs(((lam % 1) + 1) % 1 - 0.5) * 2) ** 0.6 * wall;
      const knob = 0.022 * Math.sin(th * 7 + r * 16 + p[2]!) * Math.sin(r * 21 + p[0]! + th * 3) * smooth(0.45, 0.7, t);
      return [r * lob * (1 - 0.06 * wall) + ledge, y + knob];
    },
  });
  return { geometry: mb.build(), girth: flatGirth(1.6), motion: still(), skin: softSkin({ back: rgb(0.24, 0.23, 0.13), flank: rgb(0.33, 0.29, 0.18), belly: rgb(0.27, 0.26, 0.15), accent: rgb(0.1, 0.13, 0.05), pattern: PATTERN.mottle, patternScale: 7, patternAmount: 0.6, pores: [0.009, 0.4], tubercle: 0.05, rough: [0.62, 0.92], thin: 0.02, seed }) };
}

/** Archaeocyath: a cup inside a cup, with walls like the spokes of a wheel between them. */
export function archaeocyath(seed: number): CreatureModel {
  const mb = new MeshBuilder(), rng = new Rng(seed);
  for (let c = 0; c < 3; c++) {
    const a = rng.range(0, TAU), at = c ? vec(Math.cos(a) * 0.2, 0, Math.sin(a) * 0.2) : vec(), h = c ? rng.range(0.4, 0.7) : 1, lean = vec(Math.cos(a) * (c ? 0.16 : 0.05), 0, Math.sin(a) * (c ? 0.16 : 0.05)), k = c ? 0.72 : 1;
    const p1 = rng.range(0, 6), axis = (y: number) => at.clone().addScaledVector(lean, (Math.max(0, y) / h) ** 1.4);
    const outer = spline([[0, 0.055, -0.03], [0.08, 0.05, 0.03], [0.3, 0.105, h * 0.3], [0.65, 0.18, h * 0.66], [0.92, 0.215, h * 0.93], [1, 0.214, h]]);
    // Folds run round the cup, and no two of them are the same size.
    const fold = (y: number, th: number) => 1 + 0.045 * Math.sin(y * 31 + p1) + 0.03 * Math.sin(y * 13 + p1 * 2) + 0.03 * Math.sin(th * 3 + p1);
    const rim = outer(1)[0]! * k, lip = (th: number) => 0.012 * Math.sin(th * 4 + p1);
    const ring = (r: number, y: number, th: number) => axis(y).add(vec(Math.cos(th) * r, y + lip(th) * smooth(0.6 * h, h, y), Math.sin(th) * r));
    mb.surface({ nu: 60, nv: 52, rect: ATLAS.body, rig: { s: ROOT }, uv: (u, v) => [u * h, 1 - Math.abs(2 * v - 1)] }, (u, v) => {
      const [r, y] = outer(u) as [number, number];
      return { p: ring(r * k * fold(y, v * TAU), y, v * TAU) };
    });
    const inner = rim * 0.58, floor = h * 0.93;
    mb.surface({ nu: 2, nv: 52, rect: ATLAS.mouth, rig: { s: ROOT }, uv: (u, v) => [0.55 + 0.3 * u, v] }, (u, v) => ({ p: ring(rim * 0.97 - (rim * 0.97 - inner) * u, floor, v * TAU) }));
    mb.surface({ nu: 16, nv: 52, rect: ATLAS.body, rig: { s: ROOT }, uv: (u, v) => [u * 0.6, 1 - Math.abs(2 * v - 1)] }, (u, v) => ({ p: ring(inner * (1 - 0.55 * u ** 2), h * (1 - 0.62 * u) - 0.006, v * TAU) }));
    mb.surface({ nu: 1, nv: 30, rect: ATLAS.mouth, rig: { s: ROOT }, uv: (u, v) => [0.75 + 0.2 * u, v] }, (u, v) => ({ p: ring(inner * 0.45 * (1 - u * 0.98), h * 0.38, v * TAU) }));
    const walls = c ? 20 : 30;
    for (let i = 0; i < walls; i++) {
      const th = (i / walls) * TAU, w = 0.0032;
      for (const s of [-1, 1])
        mb.surface({ nu: 3, nv: 3, rect: ATLAS.body, rig: { s: ROOT }, flip: s > 0, uv: (u, v) => [0.2 + 0.1 * u, 0.3 + 0.1 * v] }, (u, v) => ({ p: ring(inner + (rim * 0.98 - inner) * u, floor + (h - 0.004 - floor) * v, th + (s * w) / (inner + (rim - inner) * u)) }));
    }
  }
  return { geometry: mb.build(), girth: flatGirth(0.7), motion: still(), skin: softSkin({ back: rgb(0.62, 0.42, 0.33), flank: rgb(0.7, 0.5, 0.4), belly: rgb(0.6, 0.44, 0.36), accent: rgb(0.32, 0.14, 0.12), pattern: PATTERN.mottle, patternScale: 6, patternAmount: 0.4, pores: [0.0125, 0.42], rough: [0.55, 0.85], thin: 0.12, mouth: rgb(0.24, 0.12, 0.1), seed }) };
}

/** Straight shell of a nautiloid, lying on its side. The open end is at +x. */
export function orthocone(seed: number): CreatureModel {
  const mb = new MeshBuilder(), rng = new Rng(seed), R = 0.078, bent = rng.range(-0.012, 0.012);
  const path = (t: number) => vec(-0.5 + t, 0.05 + bent * Math.sin(t * Math.PI), 0);
  const width = (t: number) => 0.004 + (R - 0.004) * t ** 0.94;
  mb.tube({ path, radius: (t) => { const r = width(t) * (1 + 0.014 * Math.sin(t * 150) + 0.01 * Math.sin(t * 61)); return [r, r]; }, side: UP, nu: 170, nv: 30, rect: ATLAS.body, rig: { s: ROOT }, uv: (a, b) => [a, 1 - Math.abs(2 * b - 1)], weight: () => 0 });
  // The chamber where the animal lived is empty now, and full of shadow.
  mb.surface({ nu: 10, nv: 30, rect: ATLAS.mouth, rig: { s: ROOT }, uv: (u, v) => [0.1 + 0.85 * u, v] }, (u, v) => {
    const t = 1 - 0.34 * u, r = width(t) * (u < 0.02 ? 1 : 0.9) * (1 - 0.9 * smooth(0.86, 1, u)), th = v * TAU;
    return { p: path(t).add(vec(0, Math.cos(th) * r, Math.sin(th) * r)) };
  });
  const pale = rng.range(0, 0.12);
  return { geometry: mb.build(), girth: flatGirth(0.42), motion: still(), skin: softSkin({ back: rgb(0.66 + pale, 0.52 + pale, 0.36 + pale), flank: rgb(0.8, 0.72, 0.58), belly: rgb(0.82, 0.76, 0.64), accent: rgb(0.38, 0.17, 0.08), pattern: PATTERN.bars, patternScale: 15, patternAmount: 0.6, rough: [0.26, 0.5], thin: 0.05, mouth: rgb(0.2, 0.15, 0.11), seed }) };
}

/** Sinter: silica that a hot spring lays down in terraces, stained by the microbes that live in the runoff. Hot water stands in the uppermost basin. */
export function sinter(seed: number): CreatureModel {
  const mb = new MeshBuilder(), rng = new Rng(seed), p = [0, 1, 2].map(() => rng.range(0, 6)), steps = 5;
  const lobes = (th: number, i: number) => 1 + 0.09 * Math.sin(th * 3 + p[0]! + i * 1.3) + 0.06 * Math.sin(th * 7 + p[1]! + i * 2.1) + 0.02 * Math.sin(th * 17 + i);
  lathe(mb, [[0, 0.52, -0.12], [0.1, 0.5, 0], [1, 0, 0.3]], {
    nu: 120, nv: 120,
    shape: (t, th) => {
      if (t < 0.1) return [0.52 - 0.2 * t, -0.12 + 1.2 * t];
      // Basins with raised rims, one above the other.
      const u = (t - 0.1) / 0.9, k = u * steps, i = Math.min(steps - 1, Math.floor(k)), f = k - i;
      const lob = lobes(th, i);
      const r0 = 0.5 * (1 - 0.15 * i), r1 = i === steps - 1 ? 0 : 0.5 * (1 - 0.15 * (i + 1)), rise = RISE;
      const rr = f < 0.35 ? r0 : r0 - (r0 - r1) * ((f - 0.35) / 0.65);
      const y = i * rise + (f < 0.35 ? rise * 1.22 * smooth(0, 0.33, f) : rise * (1.22 - 0.42 * smooth(0.35, 0.5, f) + 0.2 * smooth(0.6, 1, f)));
      return [Math.max(0, rr * lob + 0.008 * Math.sin(y * 160 + th * 5) * (f < 0.35 ? 1 : 0)), y + 0.004 * Math.sin(th * 23 + p[2]!)];
    },
  });
  const e = ATLAS.eye, level = RISE * (steps - 1 + 1.06);
  mb.surface({ nu: 10, nv: 48, rect: { ...e }, rig: { s: ROOT }, uv: (u, v) => [0.5 + 0.49 * u * Math.cos(v * TAU), 0.5 + 0.49 * u * Math.sin(v * TAU)] }, (u, v) => { const r = u * 0.194 * lobes(v * TAU, steps - 1); return { p: vec(Math.cos(v * TAU) * r, level, Math.sin(v * TAU) * r) }; });
  return { geometry: mb.build(), girth: flatGirth(1.6), motion: still(), skin: softSkin({ back: rgb(0.78, 0.72, 0.62), flank: rgb(0.86, 0.83, 0.76), belly: rgb(0.74, 0.62, 0.44), accent: rgb(0.52, 0.24, 0.07), pattern: PATTERN.mottle, patternScale: 5, patternAmount: 0.75, pores: [0.007, 0.35], rough: [0.3, 0.7], thin: 0.1, compound: -1, seed }) };
}

/** What is left of an armoured fish once the soft parts are gone: helmet, collar and jaws, with holes where the eyes were. */
export function helmet(model: CreatureModel, end: number): CreatureModel {
  const g = model.geometry, body = g.getAttribute('aBody'), uv = g.getAttribute('uv'), pos = g.getAttribute('position'), idx = g.index!, keep: number[] = [];
  const e = ATLAS.eye, soft = (v: number) => {
    const kind = body.getY(v), s = 0.5 - pos.getX(v);
    return s > end + 0.02 * Math.sin(pos.getY(v) * 60 + pos.getZ(v) * 40) || kind === PART.fin || kind === PART.flap || kind === PART.soft || kind === PART.leg || (uv.getX(v) >= e.u && uv.getX(v) <= e.u + e.w && uv.getY(v) >= e.v && uv.getY(v) <= e.v + e.h);
  };
  for (let i = 0; i < idx.count; i += 3) {
    const t = [idx.getX(i), idx.getX(i + 1), idx.getX(i + 2)];
    if (!t.some(soft)) keep.push(...t);
  }
  g.setIndex(new THREE.Uint32BufferAttribute(keep, 1));
  const bone = rgb(0.86, 0.78, 0.62), stain = rgb(0.66, 0.57, 0.4);
  return { ...model, geometry: g, motion: { ...model.motion, wave: [1, 0, 0, 1] }, skin: { ...model.skin, back: stain, flank: bone, belly: rgb(0.9, 0.83, 0.68), accent: rgb(0.4, 0.34, 0.17), pattern: PATTERN.mottle, patternScale: 6, patternAmount: 0.55, mouth: rgb(0.3, 0.24, 0.16), hard: rgb(0.8, 0.74, 0.6), silver: 0, thin: 0.02, rough: [0.55, 0.85] } };
}
