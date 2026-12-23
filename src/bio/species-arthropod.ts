import { defaultArthropod, legSet, type ArthropodForm } from './arthropod';
import { paired } from './fish';
import { PATTERN, rgb } from './skin';

/** *Anomalocaris canadensis*: the first big hunter with sharp eyes, Cambrian, about 40 cm. */
export function anomalocaris(): ArthropodForm {
  const f = defaultArthropod();
  f.profile = [
    [0, 0.004, 0.01, 0.01, 0.018, 2.2],
    [0.03, 0.004, 0.032, 0.028, 0.044, 2.2],
    [0.09, 0.002, 0.045, 0.036, 0.058, 2.3],
    [0.17, 0, 0.044, 0.034, 0.05, 2.2],
    [0.3, 0, 0.05, 0.038, 0.066, 2.2],
    [0.5, 0, 0.046, 0.034, 0.058, 2.2],
    [0.75, 0, 0.032, 0.024, 0.036, 2.1],
    [0.92, 0, 0.018, 0.014, 0.018, 2],
    [1, 0.002, 0.006, 0.006, 0.006, 2],
  ];
  f.segments = [0.16, 0.95, 14];
  f.step = 0.0045;
  f.eyes = { s: 0.075, q: 0.34, radius: 0.026, stalk: 0.034, count: 1, flat: 0.8 };
  f.flaps = { from: 0.18, to: 0.88, count: 13, span: 0.225, overlap: 3.0, droop: 0.06, lag: 0.62 };
  f.frontal = { kind: 'comb', s: 0.025, q: 0.6, length: 0.25, radius: 0.024, spines: 2, spineLength: 0.05 };
  f.tail = { kind: 'fan', length: 0.14, width: 0.06 };
  f.cone = 0.034;
  Object.assign(f.skin, {
    back: rgb(0.2, 0.05, 0.03), flank: rgb(0.42, 0.14, 0.07), belly: rgb(0.6, 0.42, 0.3), accent: rgb(0.07, 0.015, 0.012), bands: [0.3, 0.68],
    pattern: PATTERN.bars, patternScale: 17.7, patternAmount: 0.5, rough: [0.24, 0.46], thin: 0.16, finRays: 16, finThin: 0.85, finColor: rgb(0.55, 0.2, 0.09), finEdge: rgb(0.12, 0.03, 0.03),
    limbColor: rgb(0.45, 0.15, 0.07), limbJoints: 13, limbThin: 0.25, iris: rgb(0.1, 0.04, 0.02), hard: rgb(0.5, 0.26, 0.14),
  });
  f.motion.flap = [0.62, 1.4, 0.05, 0.016];
  f.motion.wave = [0.5, 0.004, 0.01, 1.2];
  f.motion.grab = [0.5, 0.95];
  return f;
}

/** Olenoides-like trilobite. */
export function trilobite(): ArthropodForm {
  const f = defaultArthropod();
  f.profile = [
    [0, -0.02, 0.006, 0.004, 0.08, 2.2],
    [0.015, -0.02, 0.02, 0.006, 0.18, 2.2],
    [0.08, -0.02, 0.05, 0.008, 0.285, 2.2],
    [0.24, -0.02, 0.08, 0.01, 0.345, 2.2],
    [0.32, -0.02, 0.076, 0.01, 0.335, 2.2],
    [0.6, -0.02, 0.064, 0.01, 0.29, 2.2],
    [0.8, -0.02, 0.048, 0.008, 0.215, 2.2],
    [0.94, -0.02, 0.028, 0.006, 0.13, 2.2],
    [1, -0.02, 0.008, 0.004, 0.06, 2.2],
  ];
  f.segments = [0.3, 0.93, 11];
  f.step = 0.015;
  f.lobes = 0.92;
  f.pleural = 0.075;
  f.genal = 0.38;
  f.eyes = { s: 0.15, q: 0.17, radius: 0.026, stalk: 0, count: 1, flat: 1.1 };
  f.legs = legSet({ from: 0.22, to: 0.84, count: 12, length: 0.24, radius: 0.0105, joints: 6, tuck: 0.95, taper: [0.9, 0.5] });
  f.antennae = 0.5;
  Object.assign(f.skin, {
    back: rgb(0.16, 0.1, 0.055), flank: rgb(0.24, 0.16, 0.085), belly: rgb(0.4, 0.3, 0.2), accent: rgb(0.06, 0.035, 0.02), pattern: PATTERN.mottle, patternScale: 9, patternAmount: 0.5,
    tubercle: 0.013, rough: [0.26, 0.5], ringRelief: 2.2, limbColor: rgb(0.35, 0.24, 0.14), limbJoints: 6, limbThin: 0.4, iris: rgb(0.1, 0.09, 0.07), hard: rgb(0.24, 0.16, 0.09), thin: 0.06,
  });
  f.motion.wave = [0.4, 0, 0.004, 1];
  f.motion.leg = [0.34, 0.22, 0.4];
  return f;
}

/** *Marrella splendens*: 2 cm, the commonest animal of the Burgess Shale. */
export function marrella(): ArthropodForm {
  const f = defaultArthropod();
  f.profile = [
    [0, 0, 0.01, 0.008, 0.016, 2.2],
    [0.04, 0, 0.04, 0.026, 0.05, 2.3],
    [0.14, 0, 0.046, 0.034, 0.056, 2.3],
    [0.25, 0, 0.032, 0.03, 0.036, 2.2],
    [0.6, 0, 0.026, 0.024, 0.028, 2],
    [1, 0, 0.006, 0.006, 0.006, 2],
  ];
  f.segments = [0.24, 0.97, 24];
  f.step = 0.0035;
  f.horns = [
    { base: [0.06, 0.42], to: [-0.72, 0.06, 0.3], curve: [0.05, 0.02, 0.17], radius: 0.021 },
    { base: [0.1, 0.18], to: [-0.6, 0.2, 0.06], curve: [0.02, 0.14, 0.05], radius: 0.018 },
  ];
  f.eyes = { s: 0.03, q: 0.35, radius: 0.012, stalk: 0, count: 1, flat: 1 };
  f.legs = legSet({ from: 0.24, to: 0.88, count: 18, length: 0.27, radius: 0.008, joints: 6, tuck: 0.12, taper: [0.9, 0.35] });
  f.antennae = 0.5;
  Object.assign(f.skin, {
    back: rgb(0.1, 0.13, 0.16), flank: rgb(0.24, 0.3, 0.32), belly: rgb(0.5, 0.52, 0.46), rough: [0.16, 0.34], thin: 0.35, limbColor: rgb(0.4, 0.42, 0.36), limbThin: 0.7, limbJoints: 6,
    hard: rgb(0.28, 0.36, 0.42), iris: rgb(0.05, 0.05, 0.05), silver: 0.25,
  });
  f.motion.leg = [0.5, 0.2, 0.35];
  return f;
}

/** *Opabinia regalis*: five eyes and a flexible trunk, Cambrian, 5-7 cm. */
export function opabinia(): ArthropodForm {
  const f = defaultArthropod();
  f.profile = [
    [0, 0, 0.01, 0.01, 0.016, 2.2],
    [0.04, 0, 0.034, 0.03, 0.045, 2.2],
    [0.13, 0, 0.04, 0.034, 0.05, 2.2],
    [0.35, 0, 0.05, 0.034, 0.064, 2.2],
    [0.7, 0, 0.038, 0.026, 0.044, 2.2],
    [1, 0.004, 0.01, 0.008, 0.012, 2.2],
  ];
  f.segments = [0.13, 0.96, 15];
  f.eyes = { s: 0.03, q: 0.28, radius: 0.017, stalk: 0.02, count: 2, flat: 1 };
  f.flaps = { from: 0.17, to: 0.9, count: 15, span: 0.14, overlap: 2.7, droop: 0.16, lag: 0.6 };
  f.tail = { kind: 'fan', length: 0.15, width: 0.055 };
  f.proboscis = 0.34;
  Object.assign(f.skin, {
    back: rgb(0.08, 0.13, 0.1), flank: rgb(0.22, 0.3, 0.2), belly: rgb(0.5, 0.5, 0.36), accent: rgb(0.5, 0.26, 0.08), pattern: PATTERN.stripe, patternAmount: 0.6, rough: [0.24, 0.44], thin: 0.28,
    finColor: rgb(0.32, 0.4, 0.26), finEdge: rgb(0.45, 0.22, 0.08), finThin: 0.85, limbColor: rgb(0.32, 0.36, 0.24), limbThin: 0.35, iris: rgb(0.07, 0.05, 0.03), hard: rgb(0.5, 0.4, 0.24),
  });
  f.motion.flap = [0.55, 1.5, 0.08, 0.012];
  return f;
}

/** Early arthropod: head shield, stalked eyes, grasping limbs, paddling legs (*Kylinxia*-like). */
export function stemArthropod(): ArthropodForm {
  const f = defaultArthropod();
  f.profile = [
    [0, 0.0, 0.008, 0.008, 0.016, 2.2],
    [0.03, 0.0, 0.03, 0.022, 0.05, 2.3],
    [0.12, 0.0, 0.05, 0.034, 0.078, 2.4],
    [0.2, 0.0, 0.052, 0.034, 0.08, 2.4],
    [0.4, 0.0, 0.05, 0.034, 0.076, 2.3],
    [0.7, 0.0, 0.036, 0.026, 0.05, 2.2],
    [0.92, 0.0, 0.02, 0.016, 0.024, 2.2],
    [1, 0.0, 0.008, 0.008, 0.012, 2.2],
  ];
  f.segments = [0.2, 0.96, 16];
  f.step = 0.006;
  f.eyes = { s: 0.045, q: 0.34, radius: 0.021, stalk: 0.016, count: 1, flat: 0.95 };
  f.flaps = { from: 0.24, to: 0.9, count: 13, span: 0.13, overlap: 1.7, droop: 0.42, lag: 0.55 };
  f.legs = legSet({ from: 0.22, to: 0.72, count: 9, length: 0.17, radius: 0.0085, joints: 6, tuck: 0.6, taper: [0.9, 0.7] });
  f.frontal = { kind: 'comb', s: 0.03, q: 0.62, length: 0.17, radius: 0.017, spines: 2, spineLength: 0.028 };
  f.tail = { kind: 'fan', length: 0.1, width: 0.045 };
  Object.assign(f.skin, {
    back: rgb(0.05, 0.1, 0.11), flank: rgb(0.14, 0.24, 0.23), belly: rgb(0.46, 0.44, 0.34), accent: rgb(0.4, 0.2, 0.06), bands: [0.34, 0.66], pattern: PATTERN.spots, patternScale: 22, patternAmount: 0.4,
    rough: [0.2, 0.42], thin: 0.15, finColor: rgb(0.24, 0.34, 0.3), finEdge: rgb(0.42, 0.2, 0.07), finThin: 0.85, limbColor: rgb(0.24, 0.27, 0.2), limbJoints: 8, limbThin: 0.35, iris: rgb(0.12, 0.05, 0.02), hard: rgb(0.42, 0.28, 0.14),
  });
  return f;
}

/** Sea scorpion: grasping chelicerae, walking legs, swimming oars (as in Pterygotus and Eurypterus). */
export function eurypterid(): ArthropodForm {
  const f = defaultArthropod();
  f.profile = [
    [0, 0, 0.006, 0.006, 0.05, 2.6],
    [0.015, 0, 0.022, 0.014, 0.085, 2.7],
    [0.08, 0, 0.044, 0.026, 0.104, 2.8],
    [0.17, 0, 0.05, 0.032, 0.108, 2.7],
    [0.3, 0, 0.054, 0.036, 0.122, 2.5],
    [0.42, 0, 0.05, 0.034, 0.116, 2.4],
    [0.58, 0, 0.038, 0.028, 0.08, 2.3],
    [0.75, 0, 0.028, 0.022, 0.05, 2.2],
    [0.92, 0, 0.02, 0.017, 0.034, 2.2],
    [1, 0, 0.014, 0.012, 0.024, 2.2],
  ];
  f.segments = [0.17, 0.965, 12];
  f.step = 0.0075;
  f.pleural = 0.016;
  f.eyes = { s: 0.05, q: 0.27, radius: 0.017, stalk: 0, count: 1, flat: 0.85 };
  f.legs = legSet({ from: 0.055, to: 0.12, count: 4, length: 0.27, radius: 0.0115, joints: 7, tuck: 0.24, taper: [0.72, 1] });
  f.paddles = paired({ s: 0.145, q: 0.66, chord: 0.074, span: 0.34 });
  f.frontal = { kind: 'pincer', s: 0.03, q: 0.68, length: 0.24, radius: 0.0125, spines: 9, spineLength: 0.009 };
  f.tail = { kind: 'plate', length: 0.12, width: 0.046 };
  Object.assign(f.skin, {
    back: rgb(0.07, 0.05, 0.03), flank: rgb(0.2, 0.13, 0.065), belly: rgb(0.42, 0.3, 0.17), accent: rgb(0.03, 0.02, 0.014), bands: [0.36, 0.62], pattern: PATTERN.mottle, patternScale: 11, patternAmount: 0.55,
    scale: 0, tubercle: 0.009, rough: [0.2, 0.44], thin: 0.05, ringRelief: 1.6, finRays: 0, finThin: 0.3, finColor: rgb(0.22, 0.14, 0.07), limbColor: rgb(0.27, 0.17, 0.08), limbJoints: 7, limbThin: 0.12, iris: rgb(0.12, 0.09, 0.05), hard: rgb(0.32, 0.2, 0.1),
  });
  f.motion.wave = [0.55, 0.003, 0.02, 1.6];
  f.motion.leg = [0.5, 0.24, 0.5];
  f.motion.grab = [0.35, 0.55];
  return f;
}

/** Early land arachnid (trigonotarbid-like): walks on eight legs, breathes with book lungs. */
export function landArachnid(): ArthropodForm {
  const f = defaultArthropod();
  f.profile = [
    [0, 0, 0.012, 0.01, 0.03, 2.3],
    [0.03, 0, 0.05, 0.026, 0.09, 2.3],
    [0.16, 0, 0.1, 0.044, 0.15, 2.3],
    [0.36, 0, 0.1, 0.046, 0.15, 2.2],
    [0.42, 0, 0.08, 0.04, 0.115, 2.2],
    [0.55, 0, 0.11, 0.05, 0.175, 2.2],
    [0.78, 0, 0.1, 0.046, 0.17, 2.2],
    [0.95, 0, 0.045, 0.024, 0.08, 2.2],
    [1, 0, 0.01, 0.01, 0.02, 2.2],
  ];
  f.segments = [0.44, 0.97, 8];
  f.step = 0.009;
  f.eyes = { s: 0.05, q: 0.18, radius: 0.017, stalk: 0, count: 2, flat: 1 };
  f.legs = legSet({ from: 0.13, to: 0.36, count: 4, length: 0.72, radius: 0.026, joints: 6, tuck: 0.02, taper: [0.9, 1.1] });
  f.frontal = { kind: 'claw', s: 0.03, q: 0.6, length: 0.17, radius: 0.026, spines: 3, spineLength: 0.012 };
  Object.assign(f.skin, {
    back: rgb(0.07, 0.04, 0.022), flank: rgb(0.17, 0.09, 0.045), belly: rgb(0.32, 0.2, 0.11), accent: rgb(0.03, 0.018, 0.012), pattern: PATTERN.mottle, patternScale: 8, patternAmount: 0.5, compound: 0, pupil: 0.4,
    tubercle: 0.013, rough: [0.3, 0.56], ringRelief: 2, thin: 0.04, limbColor: rgb(0.24, 0.13, 0.06), limbJoints: 6, limbThin: 0.12, iris: rgb(0.02, 0.015, 0.01), hard: rgb(0.1, 0.05, 0.03),
  });
  f.motion.wave = [0.5, 0, 0.004, 1];
  f.motion.leg = [0.4, 0.34, 0.35];
  return f;
}

/** Millipede: among the first animals to breathe air, Silurian to Devonian. */
export function millipede(): ArthropodForm {
  const f = defaultArthropod();
  f.profile = [
    [0, 0, 0.01, 0.01, 0.014, 2.1],
    [0.02, 0, 0.028, 0.022, 0.03, 2.1],
    [0.08, 0, 0.034, 0.024, 0.036, 2.2],
    [0.5, 0, 0.036, 0.024, 0.038, 2.2],
    [0.92, 0, 0.03, 0.022, 0.03, 2.2],
    [1, 0, 0.012, 0.01, 0.012, 2.1],
  ];
  f.segments = [0.05, 0.98, 26];
  f.step = 0.005;
  f.eyes = { s: 0.018, q: 0.32, radius: 0.0065, stalk: 0, count: 1, flat: 0.8 };
  f.legs = legSet({ from: 0.08, to: 0.94, count: 40, length: 0.07, radius: 0.0036, joints: 5, tuck: 0.16, taper: [0.9, 0.8] });
  f.antennae = 0.09;
  Object.assign(f.skin, { back: rgb(0.05, 0.03, 0.02), flank: rgb(0.13, 0.075, 0.04), belly: rgb(0.28, 0.18, 0.1), rough: [0.18, 0.36], ringRelief: 1.8, limbColor: rgb(0.32, 0.2, 0.1), limbJoints: 5, thin: 0.04 });
  f.motion.wave = [1.2, 0.012, 0.012, 1];
  f.motion.vertical = 0;
  f.motion.leg = [0.4, 0.25, 0.3];
  return f;
}

/** Springtail (*Rhyniella*, 407 million years old): six legs, a soft body, and a fork under the tail to jump with. */
export function springtail(): ArthropodForm {
  const f = defaultArthropod();
  f.profile = [
    [0, 0, 0.02, 0.016, 0.024, 2.1],
    [0.04, 0.004, 0.06, 0.044, 0.062, 2.1],
    [0.14, 0.004, 0.078, 0.058, 0.078, 2.1],
    [0.21, 0, 0.056, 0.044, 0.056, 2.1],
    [0.3, 0, 0.082, 0.06, 0.08, 2.1],
    [0.55, 0.006, 0.108, 0.074, 0.1, 2.1],
    [0.8, 0.004, 0.088, 0.062, 0.084, 2.1],
    [0.95, 0, 0.042, 0.032, 0.042, 2.1],
    [1, 0, 0.012, 0.012, 0.012, 2.1],
  ];
  f.segments = [0.22, 0.97, 8];
  f.step = 0.006;
  f.eyes = { s: 0.08, q: 0.26, radius: 0.014, stalk: 0, count: 1, flat: 0.8 };
  f.legs = legSet({ from: 0.27, to: 0.47, count: 3, length: 0.27, radius: 0.0145, joints: 5, tuck: 0.1, taper: [0.9, 0.9] });
  f.antennae = 0.3;
  f.tail = { kind: 'spine', length: 0.17, width: 0.014 };
  Object.assign(f.skin, {
    back: rgb(0.2, 0.19, 0.24), flank: rgb(0.36, 0.33, 0.36), belly: rgb(0.55, 0.5, 0.48), accent: rgb(0.08, 0.07, 0.11), pattern: PATTERN.mottle, patternScale: 9, patternAmount: 0.5,
    rough: [0.4, 0.62], thin: 0.3, ringRelief: 1.4, limbColor: rgb(0.44, 0.38, 0.36), limbJoints: 5, limbThin: 0.4, iris: rgb(0.02, 0.015, 0.02), hard: rgb(0.4, 0.34, 0.32),
  });
  f.motion.wave = [0.6, 0.002, 0.008, 1];
  f.motion.leg = [0.42, 0.3, 0.3];
  return f;
}

export const ARTHROPODS: Record<string, () => ArthropodForm> = { anomalocaris, trilobite, marrella, opabinia, stemArthropod, eurypterid, landArachnid, millipede, springtail };
