import { PATTERN, SCALE, rgb } from './skin';
import { defaultFish, limbForm, median, paired, type FishForm } from './fish';
import * as THREE from 'three';

const seam = (...p: [number, number, number, number][]) => p.map((e) => new THREE.Vector4(...e));

/** *Dunkleosteus terrelli*: arthrodire placoderm, Late Devonian, about 3.4 m (Engelman 2023). */
export function dunkleosteus(): FishForm {
  const f = defaultFish();
  f.profile = [
    [0, -0.012, 0.02, 0.012, 0.026, 2.3],
    [0.018, -0.012, 0.052, 0.036, 0.052, 2.4],
    [0.06, -0.014, 0.088, 0.066, 0.076, 2.5],
    [0.13, -0.018, 0.118, 0.088, 0.096, 2.5],
    [0.22, -0.012, 0.136, 0.112, 0.106, 2.4],
    [0.32, -0.006, 0.138, 0.118, 0.1, 2.2],
    [0.4, -0.002, 0.124, 0.108, 0.082, 2],
    [0.55, 0.004, 0.086, 0.078, 0.054, 2],
    [0.72, 0.012, 0.05, 0.046, 0.03, 2],
    [0.86, 0.03, 0.028, 0.028, 0.015, 2],
    [1, 0.082, 0.008, 0.008, 0.004, 2],
  ];
  f.mouth = [0.135, 0, 0.75, 0.004];
  f.eye = [0.062, 0.3, 0.0135, 0.62];
  f.blades = 0.042;
  f.median = [median({ from: 0.44, to: 0.62, height: 0.105, sweep: 0.75, tip: 0.3, round: 0.6 }), median({ from: 0.7, to: 0.79, ventral: true, height: 0.05, sweep: 0.8, tip: 0.35, round: 0.6 })];
  f.paired = [paired({ s: 0.36, q: 0.74, chord: 0.135, span: 0.17, sweep: 0.42, tip: 0.5, round: 0.8, droop: 0.3, twist: 0.18 }), paired({ s: 0.6, q: 0.88, chord: 0.085, span: 0.08, sweep: 0.5, tip: 0.5, round: 0.8, droop: 0.45 })];
  f.tail = { root: 0.84, upper: [0.05, 0.105], fork: [-0.045, -0.055], lower: [0.0, -0.215], round: 0.25 };
  const k = f.skin;
  Object.assign(k, {
    back: rgb(0.045, 0.05, 0.048), flank: rgb(0.17, 0.165, 0.14), belly: rgb(0.52, 0.49, 0.42), accent: rgb(0.025, 0.026, 0.026),
    bands: [0.36, 0.7], pattern: PATTERN.mottle, patternScale: 9, patternAmount: 0.45, scale: 0, tubercle: 0.0075, relief: 1.1, plateEnd: 0.345,
    rough: [0.36, 0.62], thin: 0.03, finRays: 0, finColor: rgb(0.12, 0.12, 0.1), finEdge: rgb(0.03, 0.03, 0.03), finThin: 0.35, iris: rgb(0.32, 0.2, 0.07), pupil: 0.2,
    hard: rgb(0.62, 0.55, 0.4), mouth: rgb(0.42, 0.14, 0.12),
  });
  // Head shield, cheek, and trunk shield plates, with the neck joint at s = 0.2.
  k.sutures = seam(
    [0.2, 0, 0.196, 0.3], [0.196, 0.3, 0.215, 0.52], [0.215, 0.52, 0.2, 0.75], [0.2, 0.75, 0.21, 1],
    [0.0, 0.2, 0.075, 0.12], [0.075, 0.12, 0.13, 0.17], [0.13, 0.17, 0.196, 0.12],
    [0.075, 0.12, 0.07, 0], [0.13, 0.17, 0.125, 0.33], [0.125, 0.33, 0.19, 0.34],
    [0.03, 0.42, 0.125, 0.33], [0.125, 0.33, 0.145, 0.5],
    [0.345, 0, 0.35, 0.22], [0.35, 0.22, 0.325, 0.45], [0.325, 0.45, 0.35, 0.7], [0.35, 0.7, 0.34, 1],
    [0.196, 0.22, 0.27, 0.26], [0.27, 0.26, 0.35, 0.22], [0.215, 0.5, 0.325, 0.47], [0.21, 0.78, 0.35, 0.74], [0.27, 0.26, 0.268, 0.49],
  );
  f.motion.wave = [0.85, 0.008, 0.075, 2.3];
  f.motion.flap = [0.16, 0.5, 0.05, 0];
  f.motion.ripple = [0.002, 2];
  return f;
}

/** *Cladoselache*: early shark relative, Late Devonian, up to 1.8 m. Terminal mouth, lunate tail. */
export function cladoselache(): FishForm {
  const f = defaultFish();
  f.profile = [
    [0, 0.0, 0.007, 0.006, 0.01, 2],
    [0.018, 0.0, 0.02, 0.016, 0.026, 2.1],
    [0.07, -0.002, 0.04, 0.034, 0.042, 2.1],
    [0.16, -0.002, 0.056, 0.05, 0.05, 2],
    [0.3, 0, 0.066, 0.062, 0.052, 2],
    [0.45, 0.002, 0.06, 0.056, 0.044, 2],
    [0.65, 0.004, 0.04, 0.038, 0.028, 2],
    [0.82, 0.008, 0.021, 0.02, 0.019, 1.8],
    [0.91, 0.022, 0.014, 0.014, 0.012, 2],
    [1, 0.085, 0.006, 0.006, 0.003, 2],
  ];
  f.mouth = [0.105, 0, 0.7, 0.002];
  f.eye = [0.055, 0.33, 0.0135, 0.55];
  f.teeth = 14;
  f.toothSize = 0.0085;
  f.median = [
    median({ from: 0.24, to: 0.36, height: 0.075, sweep: 0.75, tip: 0.35, round: 0.35, spine: 0.008 }),
    median({ from: 0.56, to: 0.66, height: 0.055, sweep: 0.8, tip: 0.35, round: 0.35 }),
  ];
  f.paired = [paired({ s: 0.3, q: 0.73, chord: 0.13, span: 0.175, sweep: 0.62, tip: 0.3, round: 0.55, droop: 0.22, twist: 0.12 }), paired({ s: 0.57, q: 0.88, chord: 0.075, span: 0.06, sweep: 0.55, tip: 0.4, round: 0.6, droop: 0.4 })];
  f.tail = { root: 0.88, upper: [0.035, 0.08], fork: [-0.055, -0.06], lower: [0.035, -0.23], round: 0.12 };
  Object.assign(f.skin, {
    back: rgb(0.028, 0.042, 0.055), flank: rgb(0.12, 0.15, 0.165), belly: rgb(0.62, 0.62, 0.58), accent: rgb(0.02, 0.028, 0.035), bands: [0.42, 0.66],
    pattern: PATTERN.none, scale: 0.0032, scaleKind: SCALE.denticle, relief: 1, rough: [0.42, 0.62], thin: 0.05,
    finRays: 0, finColor: rgb(0.07, 0.09, 0.1), finEdge: rgb(0.02, 0.025, 0.03), finThin: 0.4, gills: [0.165, 0.0135, 5, 0.2], iris: rgb(0.1, 0.12, 0.1), pupil: 0.23, hard: rgb(0.85, 0.82, 0.74),
  });
  f.motion.wave = [0.9, 0.012, 0.09, 2.1];
  f.motion.flap = [0.1, 0.5, 0.04, 0];
  f.motion.ripple = [0.0015, 2];
  return f;
}

/** Spiny shark (*Acanthodes*-like): small, silvery, a stout spine in front of every fin. */
export function acanthodian(): FishForm {
  const f = defaultFish();
  f.profile = [
    [0, 0, 0.008, 0.006, 0.008, 2],
    [0.02, 0, 0.022, 0.018, 0.018, 2],
    [0.08, 0, 0.044, 0.038, 0.032, 2],
    [0.2, 0, 0.062, 0.062, 0.042, 2],
    [0.4, 0, 0.062, 0.066, 0.038, 2],
    [0.65, 0.002, 0.042, 0.042, 0.024, 2],
    [0.84, 0.01, 0.022, 0.022, 0.011, 2],
    [1, 0.06, 0.006, 0.006, 0.003, 2],
  ];
  f.mouth = [0.085, 0, 0.65, 0.0015];
  f.eye = [0.045, 0.35, 0.017, 0.5];
  f.median = [median({ from: 0.6, to: 0.7, height: 0.07, sweep: 0.75, tip: 0.2, round: 0.2, spine: 0.0055 }), median({ from: 0.62, to: 0.72, ventral: true, height: 0.06, sweep: 0.75, tip: 0.2, round: 0.2, spine: 0.005 })];
  f.paired = [paired({ s: 0.23, q: 0.78, chord: 0.05, span: 0.12, sweep: 0.75, tip: 0.2, round: 0.2, droop: 0.42, spine: 0.0065 }), paired({ s: 0.46, q: 0.93, chord: 0.04, span: 0.06, sweep: 0.8, tip: 0.2, round: 0.2, droop: 0.55, spine: 0.004 })];
  f.tail = { root: 0.85, upper: [0.03, 0.03], fork: [-0.05, -0.055], lower: [0.005, -0.15], round: 0.2 };
  Object.assign(f.skin, {
    back: rgb(0.05, 0.11, 0.12), flank: rgb(0.52, 0.56, 0.54), belly: rgb(0.78, 0.78, 0.74), bands: [0.28, 0.7], scale: 0.011, scaleKind: SCALE.ganoid, relief: 0.8, rough: [0.2, 0.42], silver: 0.75,
    operculum: [0.155, 0.52, 0.34, 0.7], lateralLine: 0.8, finColor: rgb(0.3, 0.34, 0.3), finThin: 0.8, iris: rgb(0.7, 0.62, 0.35), pupil: 0.18, hard: rgb(0.5, 0.45, 0.34), thin: 0.06,
  });
  return f;
}

/** *Cheirolepis*-like early ray-finned fish. */
export function rayfin(): FishForm {
  const f = defaultFish();
  f.profile = [
    [0, -0.004, 0.012, 0.008, 0.012, 2.1],
    [0.02, -0.004, 0.028, 0.02, 0.022, 2.1],
    [0.09, -0.004, 0.052, 0.042, 0.036, 2.1],
    [0.2, -0.002, 0.066, 0.06, 0.044, 2.1],
    [0.4, 0, 0.062, 0.062, 0.04, 2],
    [0.62, 0.002, 0.044, 0.044, 0.026, 2],
    [0.82, 0.012, 0.024, 0.024, 0.012, 2],
    [1, 0.075, 0.006, 0.006, 0.003, 2],
  ];
  f.mouth = [0.125, 0, 0.8, 0.0018];
  f.eye = [0.042, 0.33, 0.015, 0.5];
  f.teeth = 12;
  f.toothSize = 0.006;
  f.median = [median({ from: 0.62, to: 0.77, height: 0.1, sweep: 0.55, tip: 0.3, round: 0.3 }), median({ from: 0.6, to: 0.74, ventral: true, height: 0.09, sweep: 0.6, tip: 0.3, round: 0.3 })];
  f.paired = [paired({ s: 0.21, q: 0.74, chord: 0.05, span: 0.12, sweep: 0.65, tip: 0.5, round: 0.5, droop: 0.3, lobe: 0.18, lobeRadius: 0.013 }), paired({ s: 0.45, q: 0.92, chord: 0.1, span: 0.07, sweep: 0.7, tip: 0.4, round: 0.4, droop: 0.5 })];
  f.tail = { root: 0.82, upper: [0.02, 0.028], fork: [-0.04, -0.045], lower: [0.03, -0.17], round: 0.2 };
  Object.assign(f.skin, {
    back: rgb(0.05, 0.075, 0.03), flank: rgb(0.34, 0.31, 0.14), belly: rgb(0.7, 0.66, 0.5), accent: rgb(0.035, 0.045, 0.02), pattern: PATTERN.spots, patternScale: 26, patternAmount: 0.55, bands: [0.3, 0.72],
    scale: 0.008, scaleKind: SCALE.ganoid, relief: 1, rough: [0.22, 0.42], silver: 0.35, operculum: [0.145, 0.52, 0.4, 0.9], lateralLine: 0.7,
    finColor: rgb(0.42, 0.26, 0.09), finEdge: rgb(0.12, 0.08, 0.03), finRays: 26, iris: rgb(0.75, 0.5, 0.15), pupil: 0.18, thin: 0.06,
  });
  return f;
}

/** *Eusthenopteron*: lobe-finned fish close to the ancestry of limbs, about 385 Ma, up to 1.8 m. */
export function eusthenopteron(): FishForm {
  const f = defaultFish();
  f.profile = [
    [0, -0.006, 0.012, 0.01, 0.018, 2.2],
    [0.018, -0.006, 0.028, 0.022, 0.032, 2.2],
    [0.08, -0.008, 0.05, 0.042, 0.05, 2.3],
    [0.18, -0.004, 0.066, 0.058, 0.06, 2.2],
    [0.36, 0, 0.07, 0.068, 0.058, 2.1],
    [0.55, 0.002, 0.062, 0.06, 0.046, 2],
    [0.75, 0.003, 0.046, 0.044, 0.028, 2],
    [0.88, 0.003, 0.03, 0.03, 0.014, 2],
    [1, 0.003, 0.008, 0.008, 0.003, 2],
  ];
  f.mouth = [0.135, 0, 0.72, 0.0028];
  f.eye = [0.06, 0.29, 0.0115, 0.5];
  f.teeth = 15;
  f.toothSize = 0.0105;
  f.median = [
    median({ from: 0.56, to: 0.63, height: 0.075, sweep: 0.65, tip: 0.9, round: 0.8 }),
    median({ from: 0.7, to: 0.785, height: 0.09, sweep: 0.65, tip: 0.9, round: 0.8 }),
    median({ from: 0.72, to: 0.8, ventral: true, height: 0.085, sweep: 0.65, tip: 0.9, round: 0.8 }),
  ];
  f.paired = [paired({ s: 0.24, q: 0.72, chord: 0.05, span: 0.135, sweep: 0.55, tip: 1.3, round: 0.9, droop: 0.42, lobe: 0.58, lobeRadius: 0.021 }), paired({ s: 0.57, q: 0.88, chord: 0.045, span: 0.105, sweep: 0.6, tip: 1.2, round: 0.9, droop: 0.5, lobe: 0.52, lobeRadius: 0.016 })];
  f.tail = { root: 0.83, upper: [-0.005, 0.105], fork: [0.075, 0], lower: [-0.005, -0.105], round: 0.55 };
  Object.assign(f.skin, {
    back: rgb(0.055, 0.06, 0.035), flank: rgb(0.24, 0.21, 0.12), belly: rgb(0.58, 0.5, 0.34), accent: rgb(0.035, 0.035, 0.022), pattern: PATTERN.mottle, patternScale: 13, patternAmount: 0.6, bands: [0.34, 0.74],
    scale: 0.021, scaleKind: SCALE.cycloid, relief: 1.15, rough: [0.3, 0.52], operculum: [0.165, 0.5, 0.42, 1.0], lateralLine: 0.7,
    finColor: rgb(0.2, 0.16, 0.08), finEdge: rgb(0.05, 0.045, 0.03), finRays: 28, finThin: 0.6, limbColor: rgb(0.2, 0.18, 0.1), iris: rgb(0.6, 0.42, 0.14), pupil: 0.19, hard: rgb(0.86, 0.82, 0.7),
  });
  f.motion.wave = [0.95, 0.01, 0.085, 1.9];
  return f;
}

/** *Hyneria*: a lobe-finned hunter of the last Devonian rivers, two and a half to three metres long. */
export function hyneria(): FishForm {
  const f = eusthenopteron();
  f.profile = f.profile.map(([s, a, t, b, w, q]) => [s, a, t * (1.06 - 0.08 * s), b * 1.1, w * 1.18, q] as const);
  f.mouth = [0.168, 0, 0.7, 0.0034];
  f.eye = [0.05, 0.26, 0.0075, 0.5];
  f.teeth = 12;
  f.toothSize = 0.017;
  Object.assign(f.skin, { back: rgb(0.035, 0.04, 0.026), flank: rgb(0.15, 0.13, 0.075), belly: rgb(0.48, 0.4, 0.26), patternScale: 8, patternAmount: 0.7, scale: 0.0165, relief: 1.35 });
  f.motion.wave = [0.9, 0.008, 0.08, 2];
  return f;
}

/** A young lobe-finned fish: big eyes, a short body, still silvery. */
export function youngLobefin(): FishForm {
  const f = eusthenopteron();
  f.profile = f.profile.map(([s, a, t, b, w, q]) => [s, a, t * 1.08, b * 1.12, w * 1.05, q] as const);
  f.eye = [0.066, 0.29, 0.0185, 0.55];
  f.teeth = 7;
  f.toothSize = 0.006;
  Object.assign(f.skin, { back: rgb(0.09, 0.1, 0.05), flank: rgb(0.38, 0.35, 0.2), belly: rgb(0.68, 0.62, 0.46), patternScale: 11, scale: 0.027, silver: 0.3 });
  return f;
}

/** *Haikouichthys*: jawless early vertebrate, Chengjiang, about 518 Ma, 25-30 mm. */
export function haikouichthys(): FishForm {
  const f = defaultFish();
  f.jawless = true;
  f.profile = [
    [0, 0, 0.006, 0.005, 0.006, 2],
    [0.03, 0, 0.022, 0.018, 0.018, 2],
    [0.12, 0, 0.044, 0.046, 0.028, 2],
    [0.28, 0, 0.062, 0.07, 0.034, 2],
    [0.45, 0, 0.062, 0.064, 0.03, 2],
    [0.7, 0, 0.044, 0.042, 0.018, 2],
    [0.88, 0, 0.024, 0.022, 0.008, 2],
    [1, 0, 0.006, 0.006, 0.002, 2],
  ];
  f.eye = [0.032, 0.36, 0.0125, 0.55];
  f.median = [median({ from: 0.18, to: 0.84, height: 0.062, sweep: 0.5, tip: 0.75, round: 0.8 }), median({ from: 0.52, to: 0.9, ventral: true, height: 0.036, sweep: 0.5, tip: 0.8, round: 0.8 })];
  f.paired = [];
  f.tail = { root: 0.86, upper: [0.01, 0.05], fork: [0.06, 0], lower: [0.01, -0.05], round: 0.8 };
  Object.assign(f.skin, {
    back: rgb(0.3, 0.2, 0.13), flank: rgb(0.6, 0.42, 0.3), belly: rgb(0.7, 0.52, 0.4), accent: rgb(0.1, 0.06, 0.04), pattern: PATTERN.stripe, patternAmount: 0.45, scale: 0, thin: 0.72, myomeres: 25,
    gills: [0.1, 0.026, 6, 0.2], rough: [0.22, 0.4], finRays: 40, finThin: 0.95, finColor: rgb(0.62, 0.48, 0.36), finEdge: rgb(0.4, 0.28, 0.2), iris: rgb(0.25, 0.2, 0.12), pupil: 0.24, bands: [0.24, 0.8],
  });
  f.motion.wave = [1.15, 0.015, 0.1, 1.5];
  f.motion.ripple = [0.004, 2.5];
  return f;
}

/** *Pikaia*-like chordate: leaf-shaped, swims by muscle blocks along a notochord. */
export function lancelet(): FishForm {
  const f = haikouichthys();
  f.profile = [
    [0, 0, 0.004, 0.004, 0.003, 2],
    [0.03, 0, 0.012, 0.011, 0.008, 2],
    [0.12, 0, 0.026, 0.028, 0.014, 2],
    [0.35, 0, 0.05, 0.056, 0.02, 2],
    [0.6, 0, 0.052, 0.056, 0.019, 2],
    [0.85, 0, 0.03, 0.032, 0.01, 2],
    [1, 0, 0.004, 0.004, 0.002, 2],
  ];
  f.eye = [0.02, 0.4, 0, 0];
  f.barbels = [0.05, 1];
  f.median = [median({ from: 0.2, to: 0.96, height: 0.02, sweep: 0.3, tip: 0.95, round: 0.8 }), median({ from: 0.6, to: 0.96, ventral: true, height: 0.018, sweep: 0.3, tip: 0.95, round: 0.8 })];
  f.tail = { root: 0.9, upper: [0.0, 0.03], fork: [0.035, 0], lower: [0.0, -0.03], round: 0.8 };
  Object.assign(f.skin, { myomeres: 60, thin: 0.85, gills: [0, 0, 0, 0], pattern: PATTERN.none, flank: rgb(0.68, 0.46, 0.36), back: rgb(0.5, 0.32, 0.24) });
  f.motion.wave = [1.3, 0.03, 0.1, 1.1];
  return f;
}

/** *Bothriolepis*: box-armoured antiarch placoderm that fed on mud, 30 cm. */
export function bothriolepis(): FishForm {
  const f = defaultFish();
  f.profile = [
    [0, -0.02, 0.014, 0.008, 0.03, 2.6],
    [0.025, -0.02, 0.04, 0.016, 0.06, 2.8],
    [0.1, -0.022, 0.078, 0.022, 0.09, 3],
    [0.22, -0.022, 0.115, 0.026, 0.104, 3],
    [0.36, -0.02, 0.105, 0.026, 0.096, 3],
    [0.45, -0.01, 0.07, 0.03, 0.066, 2.4],
    [0.62, 0, 0.044, 0.036, 0.036, 2],
    [0.82, 0.014, 0.024, 0.024, 0.016, 2],
    [1, 0.07, 0.006, 0.006, 0.003, 2],
  ];
  f.mouth = [0.045, 0.012, 0.4, 0.001];
  f.eye = [0.062, 0.1, 0.009, 0.6];
  f.arms = 0.26;
  f.median = [median({ from: 0.5, to: 0.62, height: 0.1, sweep: 0.5, tip: 0.5, round: 0.7 })];
  f.paired = [];
  f.tail = { root: 0.84, upper: [0.02, 0.03], fork: [-0.05, -0.05], lower: [0.0, -0.1], round: 0.3 };
  Object.assign(f.skin, {
    back: rgb(0.1, 0.075, 0.045), flank: rgb(0.24, 0.17, 0.09), belly: rgb(0.45, 0.36, 0.24), accent: rgb(0.05, 0.035, 0.02), pattern: PATTERN.net, patternScale: 30, patternAmount: 0.4, scale: 0, tubercle: 0.006, relief: 1.2, plateEnd: 0.42,
    rough: [0.4, 0.66], finRays: 0, finThin: 0.45, finColor: rgb(0.2, 0.14, 0.08), limbColor: rgb(0.24, 0.17, 0.09), limbJoints: 2, hard: rgb(0.45, 0.36, 0.22),
  });
  f.skin.sutures = seam(
    [0.13, 0, 0.13, 0.42], [0.13, 0.42, 0.16, 1], [0.04, 0.25, 0.13, 0.2], [0.27, 0, 0.27, 0.35], [0.27, 0.35, 0.42, 0.33], [0.13, 0.33, 0.27, 0.35],
    [0.13, 0.42, 0.42, 0.44], [0.27, 0.44, 0.28, 1], [0.42, 0, 0.42, 1], [0.05, 0, 0.055, 0.16], [0.055, 0.16, 0.085, 0.14],
  );
  return f;
}

/** *Tiktaalik roseae*: flat head, neck, wrists inside its fins; about 375 Ma, up to 2.5 m or more. */
export function tiktaalik(): FishForm {
  const f = eusthenopteron();
  f.profile = [
    [0, -0.008, 0.006, 0.006, 0.026, 2.4],
    [0.015, -0.008, 0.014, 0.014, 0.046, 2.5],
    [0.07, -0.008, 0.026, 0.024, 0.066, 2.6],
    [0.14, -0.008, 0.034, 0.03, 0.078, 2.5],
    [0.19, -0.004, 0.038, 0.034, 0.066, 2.3],
    [0.3, 0, 0.05, 0.046, 0.074, 2.3],
    [0.45, 0, 0.05, 0.046, 0.07, 2.2],
    [0.62, 0, 0.042, 0.04, 0.048, 2.1],
    [0.8, 0, 0.03, 0.028, 0.026, 2],
    [0.92, 0, 0.02, 0.018, 0.012, 2],
    [1, 0, 0.006, 0.006, 0.003, 2],
  ];
  f.mouth = [0.15, 0, 0.6, 0.003];
  f.eye = [0.1, 0.13, 0.0105, 0.8];
  f.teeth = 18;
  f.toothSize = 0.0085;
  f.median = [];
  f.paired = [];
  f.limbs = [limbForm({ s: 0.24, q: 0.72, upper: 0.055, lower: 0.05, hand: 0.045, radius: 0.019, rays: 1, droop: 0.35, sweep: 0.35 }), limbForm({ s: 0.58, q: 0.78, upper: 0.05, lower: 0.045, hand: 0.04, radius: 0.016, rays: 1, droop: 0.35, sweep: 0.5 })];
  f.tail = { root: 0.7, upper: [-0.03, 0.05], fork: [0.03, 0], lower: [-0.03, -0.045], round: 0.9 };
  Object.assign(f.skin, { back: rgb(0.05, 0.055, 0.03), flank: rgb(0.2, 0.18, 0.09), belly: rgb(0.5, 0.42, 0.26), scale: 0.0125, scaleKind: SCALE.ganoid, operculum: [0, 0, 0, 0], pattern: PATTERN.mottle, patternScale: 17, limbColor: rgb(0.17, 0.155, 0.08), pupil: 0.16 });
  f.motion.wave = [0.9, 0.006, 0.075, 1.8];
  return f;
}

export const FISH: Record<string, () => FishForm> = { dunkleosteus, cladoselache, acanthodian, rayfin, eusthenopteron, haikouichthys, lancelet, bothriolepis, tiktaalik, hyneria, youngLobefin };
