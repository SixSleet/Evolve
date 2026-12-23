/** What a genome looks like: every visible mutation changes the body it is drawn with. */
import { defaultArthropod, legSet, type ArthropodForm } from '../bio/arthropod';
import type { CreatureModel } from '../bio/creature';
import { limbForm, median, paired, Trunk, type FishForm, type Knot } from '../bio/fish';
import { arthropodAt, fishAt, glassFishAt, softAt, type Maker } from '../bio/flock';
import { spline } from '../bio/mesh';
import { PATTERN, rgb, SCALE, type Skin } from '../bio/skin';
import { buildWorm, ikariaForm, jellyfish, polyp, type WormForm } from '../bio/soft';
import { eurypterid, landArachnid, stemArthropod, trilobite } from '../bio/species-arthropod';
import { cladoselache, dunkleosteus, eusthenopteron, haikouichthys, lancelet, rayfin, tiktaalik } from '../bio/species-fish';
import type { LineageId } from '../sim/trees';

/** How a body is carried and driven. */
export type Gait = 'swim' | 'creep' | 'walk' | 'pulse' | 'stand';

export interface MacroBody {
  make: Maker;
  gait: Gait;
  /** Body origin above its lowest point, in body lengths. */
  ride: number;
  /** Camera distance, in body lengths. */
  distance: number;
}

type Genes = ReadonlySet<string>;

const S = [0, 0.02, 0.05, 0.1, 0.16, 0.22, 0.32, 0.45, 0.6, 0.75, 0.88, 0.95, 1];
/** Halfway between two body shapes. */
export function blend(a: readonly Knot[], b: readonly Knot[], k: number): Knot[] {
  const fa = spline(a), fb = spline(b);
  return S.map((s) => {
    const x = fa(s), y = fb(s);
    return [s, ...x.map((v, i) => v + (y[i]! - v) * k)] as unknown as Knot;
  });
}
/** Changes a stretch of the body: factors for top, bottom and width that fade out over its ends. */
function swell(p: readonly Knot[], from: number, to: number, top: number, bottom: number, width: number): Knot[] {
  const f = spline(p), mid = (from + to) / 2, half = (to - from) / 2;
  const all = [...new Set([...p.map((k) => k[0]), mid, from, to].map((s) => Math.min(1, Math.max(0, s))))].sort((a, b) => a - b);
  return all.map((s) => {
    const [a, t, b, w, q] = f(s) as [number, number, number, number, number];
    const e = Math.max(0, 1 - Math.abs(s - mid) / half);
    const k = e * e * (3 - 2 * e);
    return [s, a, t * (1 + (top - 1) * k), b * (1 + (bottom - 1) * k), w * (1 + (width - 1) * k), q];
  });
}
const scaled = (p: readonly Knot[], top: number, bottom: number, width: number, square = 0): Knot[] => p.map(([s, a, t, b, w, q]) => [s, a, t * top, b * bottom, w * width, q + square]);

/** Lowest point of the trunk below the body axis. */
const keel = (p: readonly Knot[]) => {
  const t = new Trunk(p);
  let low = 0;
  for (let i = 0; i <= 40; i++) { const k = t.at((i / 40) * t.end); low = Math.max(low, k.bottom - k.axis); }
  return low;
};
/** Lowest point of the whole model, limbs and all. */
export const feet = (make: Maker) => {
  const g = make(2).geometry;
  g.computeBoundingBox();
  const y = -g.boundingBox!.min.y;
  g.dispose();
  return y;
};

// --- first animals ------------------------------------------------------------------------

const OVAL: Knot[] = [
  [0, 0, 0.05, 0.04, 0.06, 2.1], [0.05, 0, 0.115, 0.1, 0.14, 2.1], [0.2, 0, 0.18, 0.155, 0.215, 2.1], [0.5, 0, 0.21, 0.18, 0.25, 2.1],
  [0.8, 0, 0.18, 0.155, 0.215, 2.1], [0.95, 0, 0.115, 0.1, 0.14, 2.1], [1, 0, 0.05, 0.04, 0.06, 2.1],
];

function flesh(k: Skin, g: Genes): void {
  if (g.has('gut')) {
    // The gut shows through, green with swallowed mat.
    k.pattern = PATTERN.stripe;
    k.patternAmount = 0.8;
    k.accent = rgb(0.09, 0.12, 0.035);
  }
  if (g.has('blood')) {
    k.flank.lerp(rgb(0.72, 0.2, 0.15), 0.42);
    k.belly.lerp(rgb(0.78, 0.3, 0.24), 0.4);
  }
  if (g.has('cuticle')) {
    k.back.lerp(rgb(0.42, 0.24, 0.08), 0.6);
    k.flank.lerp(rgb(0.55, 0.36, 0.14), 0.5);
    k.rough = [0.1, 0.26];
    k.thin = 0.28;
  }
}

function animal(g: Genes): MacroBody {
  if (g.has('radial')) {
    const tint: [number, number, number] = g.has('blood') ? [0.68, 0.26, 0.2] : g.has('stingers') ? [0.62, 0.34, 0.3] : [0.6, 0.42, 0.28];
    const n = g.has('stingers') ? 30 : 16;
    if (g.has('medusa')) {
      const make = softAt(() => jellyfish({ tentacles: n + 6, length: g.has('stingers') ? 0.62 : 0.32, flat: g.has('flat') ? 0.42 : 0.66, tint: [tint[0] + 0.12, tint[1] + 0.2, tint[2] + 0.26] }));
      return { make, gait: 'pulse', ride: 0.62, distance: 4.2 };
    }
    const make = softAt(() => polyp({ tentacles: n, stinging: g.has('stingers'), length: g.has('stingers') ? 0.46 : 0.36, column: g.has('flat') ? 0.26 : g.has('muscle') ? 0.6 : 0.46, tint }));
    return { make, gait: 'stand', ride: 0, distance: 3.9 };
  }
  if (g.has('legs')) {
    const f = lobopod(g);
    const make = arthropodAt(() => f());
    return { make, gait: 'walk', ride: feet(make), distance: 3 };
  }
  if (g.has('notochord')) {
    const f = () => rodSwimmer(g);
    return { make: glassFishAt(f, g.has('cuticle') ? 0 : 0.94, g.has('blood')), gait: 'swim', ride: keel(f().profile), distance: 3 };
  }
  const make = softAt(() => worm(g));
  return { make, gait: 'creep', ride: feet(make), distance: 3.3 };
}

function worm(g: Genes): CreatureModel {
  const f: WormForm = ikariaForm();
  if (!g.has('bilateral')) f.profile = OVAL;
  const k = f.skin;
  k.patternAmount = 0.12;
  if (g.has('nerves') && g.has('bilateral')) f.profile = swell(f.profile, -0.08, 0.26, 1.16, 1.1, 1.22);
  if (g.has('rasp')) {
    f.profile = swell(f.profile, -0.06, 0.09, 1.25, 1.3, 1.3);
    f.tentacles = [2, 0.075];
    k.mouth = rgb(0.5, 0.09, 0.06);
  }
  if (g.has('burrow')) {
    f.profile = scaled(f.profile, 0.92, 0.95, 0.84);
    f.rings = 30;
    f.ringDepth = 0.075;
  }
  if (g.has('segments')) {
    f.rings = 15;
    f.ringDepth = g.has('cuticle') ? 0.12 : 0.17;
  }
  if (g.has('flat')) {
    f.profile = scaled(f.profile, 0.36, 0.3, 1.75, 0.2);
    f.frill = [0.075, 7, 0.16];
    k.finColor = k.flank.clone();
    k.finEdge = rgb(0.4, 0.16, 0.12);
    k.finThin = 0.85;
    f.motion.wave = [0.9, 0.02, 0.04, 1.1];
    f.motion.vertical = 1;
  }
  if (g.has('eyespots')) f.eyespot = 0.021;
  flesh(k, g);
  f.clear = g.has('cuticle') ? 0 : g.has('flat') ? 0.5 : 0.34;
  if (g.has('muscle')) f.motion.wave[2]! *= 1.5;
  return buildWorm(f);
}

/** A soft walker on stubby legs, like *Aysheaia*. */
const lobopod = (g: Genes) => (): ArthropodForm => {
  const f = defaultArthropod();
  f.profile = [
    [0, -0.004, 0.022, 0.022, 0.026, 2.1], [0.03, -0.002, 0.052, 0.046, 0.056, 2.1], [0.1, 0, 0.066, 0.056, 0.07, 2.1], [0.5, 0, 0.072, 0.06, 0.076, 2.1],
    [0.88, 0, 0.056, 0.048, 0.058, 2.1], [0.97, 0, 0.03, 0.026, 0.03, 2.1], [1, 0, 0.012, 0.012, 0.012, 2.1],
  ];
  if (g.has('nerves')) f.profile = swell(f.profile, -0.05, 0.16, 1.22, 1.1, 1.25);
  f.segments = [0.1, 0.96, 20];
  f.step = 0.0045;
  f.eyes = g.has('eyespots') ? { s: 0.03, q: 0.28, radius: 0.0135, stalk: 0, count: 1, flat: 0.9 } : { s: 0.03, q: 0.3, radius: 0, stalk: 0, count: 0, flat: 1 };
  f.legs = legSet({ from: 0.15, to: 0.9, count: 10, length: g.has('muscle') ? 0.19 : 0.165, radius: 0.023, joints: 7, tuck: 0.42, taper: [0.92, 0.82] });
  if (g.has('rasp')) f.frontal = { kind: 'claw', s: 0.015, q: 0.62, length: 0.05, radius: 0.011, spines: 2, spineLength: 0.006 };
  const k = f.skin;
  Object.assign(k, {
    back: rgb(0.36, 0.2, 0.11), flank: rgb(0.52, 0.32, 0.18), belly: rgb(0.66, 0.5, 0.36), accent: rgb(0.2, 0.08, 0.05), pattern: PATTERN.bars, patternScale: 20, patternAmount: 0.28, compound: 0, chitin: 0.25,
    limbColor: rgb(0.46, 0.27, 0.15), limbJoints: 7, limbThin: 0.45, rough: [0.16, 0.36], thin: 0.35, ringRelief: 1.4, tubercle: 0.012, iris: rgb(0.03, 0.02, 0.02), pupil: 0.45, hard: rgb(0.2, 0.1, 0.05),
  });
  flesh(k, g);
  f.motion.wave = [0.8, 0.004, 0.014, 1.2];
  f.motion.vertical = 0;
  f.motion.leg = [0.46, 0.3, 0.25];
  return f;
};

/** A stiff rod down the back turns the wriggle of a worm into a push. */
function rodSwimmer(g: Genes): FishForm {
  const f = lancelet();
  f.profile = blend(ikariaForm().profile.map(([s, a, t, b, w, q]) => [s, a, t * 0.42, b * 0.45, w * 0.3, q] as Knot), f.profile, g.has('blocks') ? 1 : 0.45);
  if (g.has('nerves')) f.profile = swell(f.profile, -0.06, 0.16, 1.2, 1.1, 1.3);
  f.eye = g.has('eyespots') ? [0.022, 0.32, 0.0065, 0.5] : [0.02, 0.4, 0, 0];
  f.barbels = g.has('rasp') ? [0.035, 2] : [0.03, 1];
  const k = f.skin;
  Object.assign(k, { back: rgb(0.46, 0.26, 0.17), flank: rgb(0.64, 0.42, 0.31), belly: rgb(0.72, 0.55, 0.44), myomeres: g.has('blocks') ? 44 : 0, pattern: PATTERN.stripe, patternAmount: 0.35, accent: rgb(0.8, 0.7, 0.56), thin: 0.95, softColor: rgb(0.17, 0.2, 0.06), hard: rgb(0.8, 0.68, 0.52), mouth: rgb(0.7, 0.03, 0.03) });
  flesh(k, g);
  if (g.has('flat')) f.profile = scaled(f.profile, 0.95, 0.95, 0.72);
  f.motion.wave = g.has('blocks') ? [1.3, 0.03, 0.11, 1.1] : [1.1, 0.035, 0.075, 1];
  return f;
}

// --- chordates ----------------------------------------------------------------------------

function chordate(g: Genes): FishForm {
  const head = (g.has('crest') ? 0.3 : 0) + (g.has('brain') ? 0.25 : 0) + (g.has('arches') ? 0.25 : 0) + (g.has('jaws') ? 0.3 : 0) + (g.has('lensEye') ? 0.1 : 0);
  const far = haikouichthys();
  const f = lancelet();
  f.profile = blend(f.profile, far.profile, Math.min(1, 0.25 + head));
  if (g.has('brain')) f.profile = swell(f.profile, -0.06, 0.15, 1.24, 1.05, 1.3);
  if (g.has('heart')) f.profile = swell(f.profile, 0.1, 0.36, 1, 1.12, 1.08);
  f.eye = g.has('lensEye') ? [0.036, 0.35, 0.0155, 0.62] : [0.024, 0.36, 0.0055, 0.5];
  f.barbels = g.has('filter') ? [0.075, 4] : g.has('jaws') ? [0, 0] : [0.04, 1];
  f.median = [
    g.has('keel') ? median({ from: 0.17, to: 0.8, height: 0.074, sweep: 0.45, tip: 0.72, round: 0.8 }) : median({ from: 0.3, to: 0.95, height: 0.024, sweep: 1.6, tip: 0.8, round: 1 }),
    median({ from: 0.56, to: 0.92, ventral: true, height: g.has('keel') ? 0.034 : 0.019, sweep: 0.4, tip: 0.85, round: 0.8 }),
  ];
  f.tail = g.has('tailfin') ? { root: 0.82, upper: [0.045, 0.1], fork: [0.05, 0], lower: [0.045, -0.095], round: 0.45 } : { root: 0.9, upper: [0, 0.034], fork: [0.035, 0], lower: [0, -0.034], round: 0.8 };
  const k = f.skin;
  Object.assign(k, { back: rgb(0.3, 0.15, 0.09), flank: rgb(0.52, 0.29, 0.2), belly: rgb(0.62, 0.4, 0.3), accent: rgb(0.13, 0.06, 0.035), myomeres: 40, thin: 0.95, rough: [0.12, 0.28], pattern: PATTERN.stripe, patternAmount: 0.25, finColor: rgb(0.62, 0.48, 0.36), finEdge: rgb(0.42, 0.29, 0.2) });
  Object.assign(k, { softColor: rgb(0.24, 0.17, 0.06), hard: rgb(0.8, 0.68, 0.52), mouth: rgb(0.7, 0.03, 0.03) });
  k.gills = g.has('filter') ? [0.075, 0.0125, 14, 0.3] : g.has('arches') ? [0.1, 0.026, 6, 0.22] : g.has('crest') ? [0.1, 0.021, 4, 0.14] : [0, 0, 0, 0];
  if (g.has('crest')) Object.assign(k, { pattern: PATTERN.spots, patternScale: 18, patternAmount: 0.55 });
  f.jawless = !g.has('jaws');
  if (g.has('jaws')) {
    f.profile = swell(f.profile, -0.02, 0.16, 1.05, 1.24, 1.1);
    f.mouth = [0.088, 0, 0.7, 0.0022];
    f.teeth = 9;
    f.toothSize = 0.0058;
    k.hard = rgb(0.85, 0.8, 0.68);
  }
  if (g.has('shoal')) {
    k.silver = 0.65;
    k.flank.lerp(rgb(0.62, 0.66, 0.64), 0.6);
    Object.assign(k, { pattern: PATTERN.stripe, patternAmount: 0.75, thin: 0.35, rough: [0.16, 0.34] });
  }
  if (g.has('countershade')) {
    k.back = rgb(0.035, 0.065, 0.075);
    k.flank.lerp(rgb(0.4, 0.42, 0.38), 0.55);
    k.belly = rgb(0.8, 0.78, 0.72);
    k.bands = [0.36, 0.66];
    k.thin = 0.3;
  }
  if (g.has('bone')) {
    k.plateEnd = 0.31;
    k.sutures = dunkleosteus().skin.sutures.map((s) => { const q = s.clone(); q.x *= 0.88; q.z *= 0.88; return q; });
    k.tubercle = 0.0085;
    k.back.lerp(rgb(0.26, 0.2, 0.12), 0.65);
    k.flank.lerp(rgb(0.46, 0.38, 0.25), 0.55);
    Object.assign(k, { rough: [0.32, 0.58], thin: 0.08, myomeres: 0, scale: 0.012, scaleKind: SCALE.ganoid });
    f.profile = swell(f.profile, -0.05, 0.38, 1.16, 1.12, 1.3);
  }
  if (g.has('mucus')) k.rough = [0.05, 0.16];
  f.motion.wave = [1.2, 0.02, g.has('tailfin') ? 0.115 : 0.1, 1.3];
  return f;
}

// --- arthropods ---------------------------------------------------------------------------

function arthropod(g: Genes): ArthropodForm {
  const f = stemArthropod();
  const hard = g.has('calcite');
  if (hard) {
    const t = trilobite();
    f.profile = blend(f.profile, t.profile, 0.82);
    Object.assign(f, { lobes: 0.88, step: 0.013, segments: [0.27, 0.93, g.has('enroll') ? 14 : 11] });
    Object.assign(f.skin, { back: rgb(0.15, 0.085, 0.04), flank: rgb(0.25, 0.15, 0.075), belly: rgb(0.42, 0.32, 0.2), accent: rgb(0.05, 0.03, 0.016), pattern: PATTERN.mottle, patternScale: 9, patternAmount: 0.55, tubercle: 0.012, ringRelief: 2.2, rough: [0.3, 0.55], thin: 0.04 });
    f.motion.wave = [0.4, 0, 0.004, 1];
  }
  if (g.has('headshield')) {
    f.segments = [Math.max(f.segments[0], 0.29), f.segments[1], f.segments[2] - 2];
    f.profile = swell(f.profile, -0.1, 0.34, 1.12, 1, 1.26);
    f.genal = 0.14;
  }
  if (g.has('plough')) f.profile = swell(f.profile, -0.14, 0.2, 0.8, 0.8, 1.3);
  if (g.has('spines')) {
    f.pleural = hard ? 0.13 : 0.1;
    f.genal = Math.max(f.genal, 0.4);
    f.horns = [{ base: [0.12, 0.1], to: [-0.3, 0.2, 0.05], curve: [0.03, 0.07, 0.01], radius: 0.013 }, { base: [0.42, 0.06], to: [-0.24, 0.17, 0.03], curve: [0.02, 0.05, 0], radius: 0.011 }];
  }
  f.eyes = g.has('compound')
    ? { s: hard ? 0.15 : 0.05, q: hard ? 0.17 : 0.33, radius: 0.028, stalk: hard ? 0 : 0.026, count: 1, flat: hard ? 1.1 : 0.95 }
    : { s: hard ? 0.13 : 0.045, q: hard ? 0.16 : 0.3, radius: 0.0115, stalk: 0, count: 1, flat: 0.9 };
  f.frontal = g.has('graspers') ? { kind: 'comb', s: 0.03, q: 0.62, length: 0.22, radius: 0.02, spines: 2, spineLength: 0.036 } : g.has('mandibles') ? { kind: 'claw', s: 0.035, q: 0.66, length: 0.075, radius: 0.017, spines: 3, spineLength: 0.009 } : null;
  f.antennae = g.has('antennae') ? 0.52 : 0.12;
  const wide = f.profile[Math.floor(f.profile.length / 2)]![4];
  f.legs = legSet({ from: 0.2, to: 0.84, count: 11, length: hard ? 0.24 : 0.13 + wide * 0.62, radius: g.has('legbases') ? 0.0135 : 0.0095, joints: 6, tuck: hard ? 0.95 : 0.5, taper: [0.9, 0.55] });
  if (g.has('flaps')) f.flaps = { from: 0.24, to: 0.9, count: 13, span: 0.17, overlap: 2, droop: 0.22, lag: 0.55 };
  else if (g.has('biramous') || g.has('bookGills')) f.flaps = { from: 0.24, to: 0.88, count: 13, span: g.has('bookGills') ? 0.115 : 0.085, overlap: g.has('bookGills') ? 2.4 : 1.3, droop: hard ? 0.5 : 0.7, lag: 0.55 };
  else f.flaps = { ...f.flaps, count: 0 };
  f.tail = g.has('flaps') ? { kind: 'fan', length: 0.12, width: 0.052 } : hard ? { kind: 'none', length: 0, width: 0 } : { kind: 'plate', length: 0.05, width: 0.04 };
  const k = f.skin;
  if (g.has('blueBlood')) {
    k.finColor = rgb(0.16, 0.34, 0.46);
    k.limbColor.lerp(rgb(0.16, 0.3, 0.42), 0.55);
    k.belly.lerp(rgb(0.24, 0.4, 0.5), 0.4);
  }
  if (g.has('moult')) {
    // Freshly shed: pale, soft and shiny.
    for (const c of [k.back, k.flank, k.limbColor]) c.lerp(rgb(0.62, 0.5, 0.36), 0.32);
    k.rough = [0.12, 0.3];
  }
  if (g.has('enroll')) k.ringRelief = 2.8;
  return f;
}

// --- fish ---------------------------------------------------------------------------------

/** An early jawed fish before any of the great choices: small plates, stout fins, a shark-like tail. */
function gnathostome(): FishForm {
  const f = rayfin();
  f.profile = [
    [0, -0.006, 0.014, 0.01, 0.018, 2.2], [0.02, -0.006, 0.034, 0.024, 0.034, 2.2], [0.09, -0.006, 0.06, 0.046, 0.054, 2.3], [0.2, -0.003, 0.074, 0.062, 0.06, 2.2],
    [0.4, 0, 0.068, 0.06, 0.05, 2], [0.62, 0.003, 0.046, 0.042, 0.031, 2], [0.82, 0.012, 0.025, 0.024, 0.014, 2], [1, 0.07, 0.007, 0.007, 0.004, 2],
  ];
  f.mouth = [0.115, 0, 0.72, 0.0026];
  f.eye = [0.052, 0.31, 0.0145, 0.55];
  f.teeth = 9;
  f.toothSize = 0.0062;
  f.median = [median({ from: 0.5, to: 0.64, height: 0.085, sweep: 0.6, tip: 0.4, round: 0.5 }), median({ from: 0.64, to: 0.75, ventral: true, height: 0.065, sweep: 0.65, tip: 0.4, round: 0.5 })];
  f.paired = [paired({ s: 0.25, q: 0.74, chord: 0.085, span: 0.13, sweep: 0.55, tip: 0.5, round: 0.6, droop: 0.32, twist: 0.16 }), paired({ s: 0.52, q: 0.9, chord: 0.07, span: 0.07, sweep: 0.6, tip: 0.45, round: 0.6, droop: 0.5 })];
  Object.assign(f.skin, {
    back: rgb(0.06, 0.075, 0.06), flank: rgb(0.27, 0.27, 0.2), belly: rgb(0.62, 0.59, 0.48), accent: rgb(0.03, 0.04, 0.03), pattern: PATTERN.mottle, patternScale: 14, patternAmount: 0.5, scale: 0.0135, scaleKind: SCALE.ganoid, silver: 0.18,
    operculum: [0.16, 0.52, 0.38, 0.7], finRays: 10, finColor: rgb(0.24, 0.22, 0.14), finEdge: rgb(0.07, 0.07, 0.05), finThin: 0.55, iris: rgb(0.6, 0.45, 0.16),
  });
  return f;
}

function fish(g: Genes): FishForm {
  const f = g.has('cartilage') ? cladoselache() : g.has('rayFins') ? rayfin() : g.has('lobeFins') ? eusthenopteron() : gnathostome();
  const k = f.skin;
  if (g.has('cartilage')) {
    if (g.has('rayFins')) {
      const r = rayfin();
      f.median = r.median;
      f.paired = r.paired;
      Object.assign(k, { finRays: 22, finThin: 0.75, finColor: rgb(0.2, 0.22, 0.2) });
    }
  } else if (g.has('innerBone')) f.profile = swell(f.profile, 0.12, 0.7, 1.08, 1.06, 1.06);
  if (g.has('denticles')) {
    Object.assign(k, { scale: 0.0036, scaleKind: SCALE.denticle, relief: 1.1, rough: [0.42, 0.62], silver: k.silver * 0.3 });
    k.flank.lerp(rgb(0.16, 0.19, 0.2), 0.45);
    k.back.lerp(rgb(0.035, 0.05, 0.06), 0.5);
  }
  if (g.has('plates')) {
    const d = dunkleosteus();
    f.profile = swell(f.profile, -0.05, 0.42, 1.24, 1.26, 1.4);
    Object.assign(k, { plateEnd: 0.345, sutures: d.skin.sutures, tubercle: 0.0062, silver: 0, operculum: [0, 0, 0, 0], gills: [0, 0, 0, 0] });
    k.back.lerp(d.skin.back, 0.5);
    k.flank.lerp(rgb(0.24, 0.2, 0.13), 0.5);
    if (!g.has('toothRows')) {
      f.blades = 0.03;
      f.teeth = 0;
    }
  }
  if (g.has('toothRows')) {
    f.teeth = 17;
    f.toothSize = 0.0115;
    k.hard = rgb(0.9, 0.87, 0.78);
  }
  if (g.has('bigGills')) {
    f.profile = swell(f.profile, 0.06, 0.28, 1.04, 1.2, 1.24);
    if (k.gills[2]) k.gills = [0.15, 0.0135, 7, 0.28];
    else if (k.operculum[0]) k.operculum = [0.175, 0.52, 0.46, 1.3];
  }
  if (g.has('airSac')) f.profile = swell(f.profile, 0.18, 0.56, 1.05, 1.1, 1.05);
  if (g.has('swimBladder')) f.profile = scaled(f.profile, 1.12, 1.16, 0.92);
  if (g.has('lungs')) f.profile = swell(f.profile, 0.16, 0.5, 1.02, 1.1, 1.12);
  if (g.has('suction')) {
    f.mouth = [f.mouth[0] * 0.74, f.mouth[1], 1, f.mouth[3] * 1.4];
    f.profile = swell(f.profile, -0.04, 0.1, 0.92, 0.95, 0.88);
  }
  if (g.has('crescent')) {
    f.tail = { root: 0.9, upper: [0.075, 0.17], fork: [-0.045, -0.01], lower: [0.075, -0.18], round: 0.14 };
    f.profile = f.profile.map(([s, a, t, b, w, q]) => { const e = Math.max(0, (s - 0.7) / 0.3); return [s, a * (1 - 0.85 * e), t * (1 - 0.25 * e), b * (1 - 0.25 * e), w * (1 - 0.1 * e), q] as Knot; });
    f.motion.wave = [0.8, 0.008, 0.085, 2.6];
  }
  if (g.has('electro')) Object.assign(k, { lateralLine: 1 });
  return f;
}

// --- sea scorpions ------------------------------------------------------------------------

function scorpion(g: Genes): ArthropodForm {
  const f = eurypterid();
  const k = f.skin;
  const reach = g.has('pincers');
  f.legs = legSet({ from: 0.055, to: g.has('paddles') ? 0.12 : 0.145, count: g.has('paddles') ? 4 : 5, length: g.has('walkers') ? 0.34 : 0.26, radius: g.has('walkers') ? 0.0165 : 0.0112, joints: 7, tuck: g.has('walkers') ? 0.34 : 0.24, taper: [0.74, 1] });
  if (!g.has('paddles')) f.paddles = null;
  f.frontal = g.has('spinyArms') && !reach
    ? { kind: 'comb', s: 0.03, q: 0.66, length: 0.23, radius: 0.0155, spines: 2, spineLength: 0.066 }
    : { kind: 'pincer', s: 0.03, q: 0.68, length: reach ? 0.31 : 0.12, radius: reach ? 0.0145 : 0.0105, spines: reach ? 11 : 5, spineLength: g.has('spinyArms') ? 0.019 : reach ? 0.0115 : 0.006 };
  f.tail = g.has('telson') ? { kind: 'spine', length: g.has('venom') ? 0.27 : 0.31, width: g.has('venom') ? 0.028 : 0.019 } : g.has('paddles') ? { kind: 'plate', length: 0.12, width: 0.048 } : { kind: 'plate', length: 0.085, width: 0.028 };
  f.eyes = { ...f.eyes, radius: g.has('sharpEyes') ? 0.0245 : 0.0145, q: g.has('sharpEyes') ? 0.24 : 0.27 };
  k.patternAmount = g.has('mottled') ? 1 : 0.35;
  if (g.has('mottled')) {
    k.patternScale = 8;
    k.flank.lerp(rgb(0.34, 0.27, 0.15), 0.6);
    k.back.lerp(rgb(0.2, 0.16, 0.08), 0.5);
  }
  if (g.has('waxy')) {
    k.rough = [0.08, 0.22];
    k.flank.lerp(rgb(0.36, 0.17, 0.05), 0.35);
  }
  if (g.has('compact')) f.profile = scaled(f.profile, 1.1, 1.05, 1.15);
  if (g.has('colossus')) f.profile = scaled(f.profile, 0.96, 1, 0.94);
  if (g.has('thick')) {
    f.step = 0.0125;
    f.pleural = 0.034;
    k.tubercle = 0.014;
    k.ringRelief = 2.4;
    k.back.multiplyScalar(0.7);
  }
  if (g.has('chamber')) f.profile = swell(f.profile, 0.2, 0.5, 1, 1.18, 1.05);
  if (g.has('venom')) k.hard = rgb(0.42, 0.13, 0.05);
  return f;
}

// --- the first legs on land -----------------------------------------------------------------

function tetrapod(g: Genes): FishForm {
  const f = eusthenopteron();
  const near = tiktaalik();
  const hand = g.has('digits'), eel = g.has('eel');
  const flat = 0.3 + (g.has('topEyes') ? 0.2 : 0) + (g.has('snout') ? 0.25 : 0) + (g.has('neck') ? 0.15 : 0) + (hand ? 0.1 : 0);
  f.profile = blend(f.profile, near.profile, Math.min(1, flat));
  if (eel) f.profile = scaled(f.profile, 0.82, 0.82, 0.8);
  if (g.has('ribs')) f.profile = swell(f.profile, 0.18, 0.62, 1.12, 1.16, 1.24);
  if (g.has('throatPump')) f.profile = swell(f.profile, 0.02, 0.24, 1, 1.42, 1.08);
  if (g.has('neck')) f.profile = swell(f.profile, 0.15, 0.25, 0.9, 0.86, 0.8);
  f.eye = g.has('topEyes') ? [0.098, 0.12, 0.0125, 0.92] : [0.068, 0.27, 0.0115, 0.55];
  f.mouth = [g.has('snout') ? 0.165 : 0.138, 0, 0.66, 0.003];
  f.teeth = g.has('snout') ? 21 : 15;
  f.toothSize = g.has('snout') ? 0.0112 : 0.0095;
  const k = f.skin;
  if (g.has('wrist') || hand) {
    f.paired = [];
    const strong = g.has('hips') ? 1.3 : 0.92;
    f.limbs = [
      limbForm({ s: 0.25, q: 0.72, upper: 0.058, lower: 0.052, hand: hand ? 0.05 : 0.047, radius: 0.0195, digits: hand ? 8 : 0, rays: hand ? 0 : 1, droop: 0.42, sweep: 0.3 }),
      limbForm({ s: 0.585, q: 0.78, upper: 0.05 * strong, lower: 0.046 * strong, hand: 0.042 * strong, radius: 0.0165 * strong, digits: hand ? 8 : 0, rays: hand ? 0 : 1, droop: 0.42, sweep: 0.5 }),
    ];
    f.median = hand ? [] : [median({ from: 0.7, to: 0.785, height: 0.05, sweep: 0.65, tip: 0.9, round: 0.8 })];
  } else if (g.has('hips')) f.paired = f.paired.map((p, i) => (i ? { ...p, span: p.span * 1.3, lobeRadius: p.lobeRadius * 1.3 } : p));
  if (eel) {
    f.paired = f.paired.map((p) => ({ ...p, span: p.span * 0.55, chord: p.chord * 0.7 }));
    f.median = [median({ from: 0.36, to: 0.97, height: 0.046, sweep: 0.25, tip: 0.96, round: 0.7 }), median({ from: 0.6, to: 0.97, ventral: true, height: 0.036, sweep: 0.25, tip: 0.96, round: 0.7 })];
    f.motion.wave = [1.35, 0.02, 0.105, 1.3];
  }
  f.tail = g.has('finTail') ? { root: 0.66, upper: [-0.03, 0.095], fork: [0.05, 0.005], lower: [-0.03, -0.08], round: 0.85 } : hand ? { root: 0.72, upper: [-0.04, 0.028], fork: [0.02, 0], lower: [-0.04, -0.022], round: 0.9 } : { root: 0.74, upper: [-0.02, 0.066], fork: [0.045, 0], lower: [-0.02, -0.06], round: 0.75 };
  Object.assign(k, { back: rgb(0.055, 0.06, 0.032), flank: rgb(0.21, 0.185, 0.095), belly: rgb(0.52, 0.44, 0.28), limbColor: rgb(0.18, 0.16, 0.085) });
  if (g.has('noGills')) Object.assign(k, { operculum: [0, 0, 0, 0] });
  else if (g.has('neck')) Object.assign(k, { operculum: [0, 0, 0, 0], gills: [0.185, 0.011, 3, 0.16] });
  if (g.has('keratin')) {
    Object.assign(k, { scale: 0.0115, scaleKind: SCALE.ganoid, relief: 1.5, rough: [0.5, 0.78] });
    k.back.lerp(rgb(0.13, 0.095, 0.05), 0.7);
    k.flank.lerp(rgb(0.3, 0.22, 0.12), 0.7);
  }
  if (g.has('moistSkin')) {
    Object.assign(k, { scale: g.has('keratin') ? 0.0115 : 0, rough: [0.06, 0.2], pattern: PATTERN.spots, patternScale: 15, patternAmount: 0.8, thin: 0.1 });
    k.flank.lerp(rgb(0.19, 0.16, 0.06), 0.5);
    k.accent = rgb(0.03, 0.026, 0.014);
  }
  return f;
}

function arachnid(g: Genes): ArthropodForm {
  const f = landArachnid();
  const k = f.skin;
  const tall = g.has('stance');
  f.legs = legSet({ from: 0.13, to: 0.36, count: 4, length: (tall ? 0.74 : 0.52) * (g.has('hydraulic') ? 1.14 : 1), radius: 0.026 * (g.has('hydraulic') ? 0.88 : 1) * (g.has('claws') ? 1.1 : 1), joints: 7, tuck: tall ? 0.02 : 0.24, taper: [0.9, 1.1] });
  f.frontal = g.has('fangs') ? { kind: 'claw', s: 0.03, q: 0.6, length: 0.21, radius: 0.034, spines: 3, spineLength: 0.014 } : { kind: 'pincer', s: 0.03, q: 0.62, length: 0.19, radius: 0.02, spines: 4, spineLength: 0.008 };
  if (g.has('stinger')) {
    // A tail of narrow rings, carried in an arch.
    f.profile = [
      [0, 0, 0.012, 0.01, 0.03, 2.3], [0.03, 0, 0.044, 0.024, 0.08, 2.3], [0.14, 0, 0.078, 0.038, 0.12, 2.3], [0.3, 0, 0.082, 0.04, 0.125, 2.2], [0.46, 0, 0.07, 0.036, 0.1, 2.2],
      [0.58, 0.02, 0.04, 0.03, 0.045, 2.1], [0.72, 0.09, 0.032, 0.028, 0.034, 2.1], [0.88, 0.2, 0.03, 0.026, 0.032, 2.1], [0.96, 0.27, 0.032, 0.03, 0.034, 2.1], [1, 0.3, 0.02, 0.02, 0.022, 2.1],
    ];
    f.segments = [0.36, 0.97, 12];
    f.tail = { kind: 'spine', length: 0.15, width: 0.024 };
  } else if (g.has('silk')) {
    f.profile = swell(f.profile, 0.46, 1.06, 1.25, 1.35, 1.12);
    f.tail = { kind: 'spine', length: 0.045, width: 0.02 };
  }
  if (g.has('hairs')) k.tubercle = 0.02;
  if (g.has('wax')) k.rough = [0.07, 0.2];
  if (g.has('dryWaste')) k.belly.lerp(rgb(0.5, 0.46, 0.36), 0.4);
  if (g.has('tough')) {
    f.step = 0.015;
    k.back.multiplyScalar(0.65);
    k.ringRelief = 2.8;
  }
  if (g.has('brood')) Object.assign(k, { pattern: PATTERN.spots, patternScale: 13, patternAmount: 0.7, accent: rgb(0.5, 0.42, 0.3) });
  return f;
}

/** A small scorpion that has left the water: no swimming legs, pincers and a sting. */
export const earlyScorpion = (): ArthropodForm => arachnid(new Set(['stinger', 'tough']));

/** The player's body in the stages where bodies are visible to the naked eye. */
export function macroBody(lineage: LineageId, genome: readonly string[]): MacroBody {
  const g: Genes = new Set(genome);
  const swims = (f: () => FishForm, distance: number): MacroBody => ({ make: fishAt(f), gait: 'swim', ride: keel(f().profile) + 0.02, distance });
  const walks = (f: () => ArthropodForm, distance: number): MacroBody => {
    const make = arthropodAt(f);
    return { make, gait: 'walk', ride: feet(make), distance };
  };
  switch (lineage) {
    case 'animal': return animal(g);
    case 'chordate': {
      const b = swims(() => chordate(g), 3);
      if (!g.has('bone') && !g.has('shoal') && !g.has('countershade')) b.make = glassFishAt(() => chordate(g), 0.96, g.has('heart') || g.has('arches'));
      return b;
    }
    case 'arthropod': return walks(() => arthropod(g), 3);
    case 'fish': return swims(() => fish(g), 2.9);
    case 'scorpion': return walks(() => scorpion(g), 3.1);
    case 'tetrapod': {
      const f = () => tetrapod(g);
      const b = swims(f, 2.9);
      if (g.has('wrist') || g.has('digits')) b.ride = feet(b.make);
      return b;
    }
    case 'arachnid': return walks(() => arachnid(g), 3.6);
    default: throw new Error(`${lineage} lives in a microscopic stage`);
  }
}
