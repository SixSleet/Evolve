import * as THREE from 'three';
import { drawPass, passMaterial } from '../gfx/fullscreen';
import { ATLAS } from './mesh';

/**
 * Skins are painted once on the GPU into two mipmapped textures, then sampled like any scan:
 *   colour: sqrt(albedo) in RGB, translucency in A
 *   detail: normal.xy in RG, roughness in B, occlusion in A
 * The painter works in body coordinates (s along the body, q from back to belly), so scales,
 * plates and muscle blocks keep their true proportions on any body shape.
 */
export const PATTERN = { none: 0, bars: 1, spots: 2, mottle: 3, net: 4, stripe: 5 } as const;
export const SCALE = { cycloid: 0, ganoid: 1, denticle: 2 } as const;

export interface Skin {
  back: THREE.Color;
  flank: THREE.Color;
  belly: THREE.Color;
  accent: THREE.Color;
  /** q at which back turns to flank and flank to belly. */
  bands: [number, number];
  pattern: number;
  patternScale: number;
  patternAmount: number;
  /** Scale size in body lengths. 0 is naked skin. */
  scale: number;
  scaleKind: number;
  relief: number;
  tubercle: number;
  /** Plate sutures as segments (s0, q0, s1, q1). Plates stop at `plateEnd`. */
  sutures: THREE.Vector4[];
  plateEnd: number;
  /** Segment boundaries, for jointed or ringed bodies. */
  rings: number[];
  ringRelief: number;
  /** Number of chevron muscle blocks visible through the skin. */
  myomeres: number;
  /** s of the first slit, spacing, count, half-height in q. */
  gills: [number, number, number, number];
  /** Gill cover edge: s, q centre, q half-height, relief. */
  operculum: [number, number, number, number];
  lateralLine: number;
  rough: [number, number];
  thin: number;
  /** Mirror-like guanine crystals on the flank. */
  silver: number;
  finRays: number;
  finColor: THREE.Color;
  finEdge: THREE.Color;
  finThin: number;
  limbColor: THREE.Color;
  limbJoints: number;
  limbThin: number;
  iris: THREE.Color;
  pupil: number;
  compound: number;
  hard: THREE.Color;
  mouth: THREE.Color;
  softColor: THREE.Color;
  /** 1 for hard cuticle: smoother, pitted, with darker plate margins. */
  chitin: number;
  /** Quilted body (*Dickinsonia* and kin): number of ribs, how far they sweep back, relief. */
  quilt: [number, number, number];
  /** Holes (sponges, corals): size in body lengths and depth. */
  pores: [number, number];
  seed: number;
}

export const rgb = (r: number, g: number, b: number) => new THREE.Color(r, g, b);

export const defaultSkin = (): Skin => ({
  back: rgb(0.06, 0.09, 0.08),
  flank: rgb(0.3, 0.33, 0.28),
  belly: rgb(0.7, 0.68, 0.6),
  accent: rgb(0.03, 0.04, 0.04),
  bands: [0.32, 0.72],
  pattern: PATTERN.none,
  patternScale: 12,
  patternAmount: 0.6,
  scale: 0.018,
  scaleKind: SCALE.cycloid,
  relief: 1,
  tubercle: 0,
  sutures: [],
  plateEnd: 0,
  rings: [],
  ringRelief: 1,
  myomeres: 0,
  gills: [0, 0, 0, 0],
  operculum: [0, 0, 0, 0],
  lateralLine: 0,
  rough: [0.3, 0.55],
  thin: 0.08,
  silver: 0,
  finRays: 18,
  finColor: rgb(0.32, 0.3, 0.22),
  finEdge: rgb(0.1, 0.1, 0.08),
  finThin: 0.75,
  limbColor: rgb(0.3, 0.33, 0.28),
  limbJoints: 0,
  limbThin: 0.1,
  iris: rgb(0.55, 0.42, 0.16),
  pupil: 0.17,
  compound: 0,
  hard: rgb(0.8, 0.74, 0.6),
  mouth: rgb(0.5, 0.17, 0.14),
  softColor: rgb(0.5, 0.35, 0.28),
  chitin: 0,
  quilt: [0, 0, 0],
  pores: [0, 0],
  seed: 1,
});

const MAX_SUTURES = 40;
const MAX_RINGS = 40;
export const GIRTH_SAMPLES = 32;

const rect = (k: keyof typeof ATLAS) => {
  const r = ATLAS[k];
  return `vec4(${[r.u, r.v, r.w, r.h].map((x) => x.toFixed(4)).join(',')})`;
};

const PAINT = /* glsl */ `
varying vec2 vUv;
uniform sampler2D tRelief;
uniform vec2 uTexel;
uniform int uOutput;           // 0 relief, 1 colour, 2 detail
uniform float uGirth[${GIRTH_SAMPLES}];
uniform vec3 uBack, uFlank, uBelly, uAccent, uFinColor, uFinEdge, uLimbColor, uIris, uHard, uMouth, uSoftColor;
uniform vec4 uBands;           // back, belly, pattern kind, pattern scale
uniform vec4 uScale;           // size, kind, relief, tubercle
uniform vec4 uGills, uOper;
uniform vec4 uMix;             // pattern amount, plateEnd, ringRelief, myomeres
uniform vec4 uSurf;            // rough lo, rough hi, thin, silver
uniform vec4 uFin;             // rays, thin, limb joints, limb thin
uniform vec4 uEye;             // pupil, compound, chitin, lateral line
uniform float uSeed;
uniform vec3 uQuilt;
uniform vec2 uPores;
uniform vec4 uSutures[${MAX_SUTURES}];
uniform int uSutureCount;
uniform float uRings[${MAX_RINGS}];
uniform int uRingCount;

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21) + uSeed * 0.137); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y);
}
float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.7; a *= 0.5; }
  return s;
}
/** Nearest and second-nearest cell distance, and the cell id. */
vec3 cells(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  float d1 = 9.0, d2 = 9.0, id = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(x, y);
    vec2 o = vec2(hash(i + g), hash(i + g + 17.3));
    float d = length(g + 0.15 + 0.7 * o - f);
    if (d < d1) { d2 = d1; d1 = d; id = hash(i + g + 5.1); } else if (d < d2) d2 = d;
  }
  return vec3(d1, d2, id);
}
float girthAt(float s) {
  float x = clamp(s, 0.0, 1.0) * ${(GIRTH_SAMPLES - 1).toFixed(1)};
  int i = int(min(floor(x), ${(GIRTH_SAMPLES - 2).toFixed(1)}));
  return max(mix(uGirth[i], uGirth[i + 1], x - float(i)), 0.004);
}
float segDist(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a, ba = b - a;
  return length(pa - ba * clamp(dot(pa, ba) / max(dot(ba, ba), 1e-8), 0.0, 1.0));
}
/** Overlapping scales. x: height 0..1, y: rim darkness, z: id. The front scale lies over the one behind. */
vec3 scales(vec2 p, float a, float kind) {
  vec2 g = p / a;
  vec3 best = vec3(0.0, 1.0, 0.5);
  float front = 1e9;
  vec2 rad = kind > 0.5 ? vec2(0.74, 0.62) : vec2(0.92, 0.66);
  for (int j = -1; j <= 1; j++) for (int i = -2; i <= 1; i++) {
    float row = floor(g.y) + float(j);
    float off = 0.5 * mod(row, 2.0);
    vec2 c = vec2(floor(g.x - off) + float(i) + off + 0.5, row + 0.5);
    vec2 d = (g - c) / rad;
    float r = kind > 0.5 ? (abs(d.x) + abs(d.y)) * 0.92 : length(vec2(d.x, d.y));
    if (r < 1.0 && c.x < front) {
      front = c.x;
      float h = 0.45 + 0.55 * d.x;
      h *= smoothstep(1.0, 0.8, r);
      h += kind > 0.5 ? 0.0 : 0.035 * sin(r * 34.0) * smoothstep(0.2, 0.6, r);
      best = vec3(h, smoothstep(0.7, 1.0, r), hash(c + 3.3));
    }
  }
  return best;
}

struct Skin { vec3 col; float thin, h, rough, ao, silver; };

Skin body(float s, float q) {
  Skin k;
  float G = girthAt(s);
  vec2 p = vec2(s, (q - 0.5) * G);
  float n1 = fbm(p * 14.0 + uSeed), n2 = fbm(p * 60.0), n3 = vnoise(p * 420.0);
  float wob = (n1 - 0.5) * 0.34;
  float toFlank = smoothstep(uBands.x - 0.14, uBands.x + 0.14, q + wob);
  float toBelly = smoothstep(uBands.y - 0.12, uBands.y + 0.12, q + wob * 0.6);
  k.col = mix(mix(uBack, uFlank, toFlank), uBelly, toBelly);
  float f = uBands.w, pat = 0.0;
  if (uBands.z > 0.5) {
    if (uBands.z < 1.5) pat = smoothstep(-0.05, 0.6, sin(s * f * 6.2832 + (n1 - 0.5) * 6.0 + abs(q - 0.4) * 3.0) + (n2 - 0.5) * 1.2);
    else if (uBands.z < 2.5) { vec3 c = cells(p * f + (n2 - 0.5) * 0.35); pat = smoothstep(0.42, 0.26, c.x + (c.z - 0.5) * 0.22); }
    else if (uBands.z < 3.5) pat = smoothstep(0.46, 0.6, fbm(p * f + 7.0) + (n2 - 0.5) * 0.22);
    else if (uBands.z < 4.5) { vec3 c = cells(p * f + (n1 - 0.5) * 0.8); pat = smoothstep(0.16, 0.04, c.y - c.x); }
    else pat = smoothstep(0.075, 0.03, abs(q - 0.43 + wob * 0.12));
    pat *= (1.0 - toBelly * 0.85) * uMix.x;
  }
  k.col = mix(k.col, uAccent, pat);
  k.col *= 0.82 + 0.36 * n2;
  k.h = (n2 - 0.5) * 0.0016 + (n3 - 0.5) * 0.0003;
  k.rough = mix(uSurf.x, uSurf.y, n2);
  k.thin = uSurf.z;
  k.ao = 1.0;
  k.silver = uSurf.w * smoothstep(0.2, 0.45, q);

  bool plated = s < uMix.y;
  if (uScale.x > 0.0) {
    float a = uScale.x * mix(0.72, 1.0, smoothstep(0.0, 0.35, s)) * mix(1.0, 0.7, smoothstep(0.6, 1.0, s));
    float on = smoothstep(uMix.y, uMix.y + 0.02, s);
    if (uScale.y > 1.5) {
      // Placoid denticles: sandpaper, too small to see one by one.
      vec3 c = cells(p / uScale.x);
      k.h += on * uScale.z * uScale.x * 0.12 * (1.0 - c.x);
    } else {
      vec3 c = scales(p, uScale.x, uScale.y);
      k.h += on * uScale.z * uScale.x * 0.085 * c.x;
      k.col *= mix(1.0, (0.86 + 0.28 * c.z) * (1.0 - 0.34 * c.y), on);
      k.rough += on * (0.16 * c.y - 0.05);
      k.silver *= mix(1.0, 0.7 + 0.6 * c.z, on);
    }
  }
  if (uScale.w > 0.0) {
    vec3 c = cells(p / uScale.w);
    float on = plated ? 1.0 : uMix.y > 0.0 ? 0.0 : 1.0;
    float b = smoothstep(0.5, 0.12, c.x);
    k.h += on * b * uScale.w * 0.11 * uScale.z;
    k.col *= mix(1.0, 0.88 + 0.3 * b, on);
  }
  if (uSutureCount > 0) {
    float d = 1.0;
    for (int i = 0; i < ${MAX_SUTURES}; i++) {
      if (i >= uSutureCount) break;
      vec4 e = uSutures[i];
      d = min(d, segDist(p, vec2(e.x, (e.y - 0.5) * girthAt(e.x)), vec2(e.z, (e.w - 0.5) * girthAt(e.z))));
    }
    d += (n2 - 0.5) * 0.004 + (n1 - 0.5) * 0.012;
    float in_ = plated ? 1.0 : 0.0;
    k.h -= in_ * 0.0022 * uScale.z * smoothstep(0.0045, 0.0, d);
    k.h += in_ * 0.0011 * uScale.z * smoothstep(0.024, 0.005, d);
    k.col *= 1.0 - in_ * 0.5 * smoothstep(0.0042, 0.0006, d);
    k.col *= 1.0 + in_ * 0.12 * smoothstep(0.022, 0.006, d);
    k.thin *= 1.0 - 0.8 * in_;
  }
  if (uRingCount > 0) {
    for (int i = 0; i < ${MAX_RINGS}; i++) {
      if (i >= uRingCount) break;
      float d = (s - uRings[i]) + (n1 - 0.5) * 0.002;
      // Each plate overlaps the next: raised rear margin, then a sharp step down.
      k.h += uMix.z * 0.0016 * smoothstep(-0.012, -0.001, d) * smoothstep(0.0012, -0.0004, d);
      float g = smoothstep(0.0035, 0.0, abs(d - 0.0012));
      k.col *= 1.0 - 0.55 * g * min(uMix.z, 1.0);
      k.ao *= 1.0 - 0.5 * g;
      k.col *= 1.0 - 0.16 * smoothstep(0.012, 0.0, abs(d + 0.004)) * uEye.z;
    }
  }
  if (uMix.w > 0.0) {
    // Myomeres: W-shaped muscle blocks seen through thin skin.
    float y = abs(q - 0.46);
    float zig = 0.035 * abs(fract(y * 3.2 + 0.25) * 2.0 - 1.0) - 0.05 * y;
    float x = (s + zig) * uMix.w;
    float e = abs(fract(x) - 0.5) * 2.0;
    float l = smoothstep(0.8, 0.98, e) * smoothstep(0.08, 0.2, s);
    k.h -= l * 0.0011;
    k.col *= 1.0 - 0.3 * l;
    k.thin *= 1.0 + 0.5 * l;
  }
  if (uGills.z > 0.5) {
    for (int i = 0; i < 9; i++) {
      if (float(i) >= uGills.z) break;
      float y = (q - 0.56) / uGills.w;
      float x = s - (uGills.x + float(i) * uGills.y) + 0.011 * y * y - 0.006 * y;
      float on = smoothstep(1.0, 0.75, abs(y));
      float slit = smoothstep(0.0042, 0.0008, abs(x)) * on;
      k.h -= 0.0085 * slit;
      k.h += 0.0035 * on * smoothstep(-0.012, -0.004, x) * smoothstep(-0.001, -0.004, x);
      k.col = mix(k.col, uMouth * 0.12, slit * 0.95);
      k.ao *= 1.0 - 0.8 * slit;
    }
  }
  if (uOper.w > 0.0) {
    float y = (q - uOper.y) / uOper.z;
    float edge = uOper.x + 0.03 * (1.0 - y * y) * step(abs(y), 1.0) - 0.05 * smoothstep(0.5, 1.2, abs(y));
    float x = s - edge;
    float on = smoothstep(1.05, 0.8, abs(y));
    k.h += uOper.w * 0.006 * on * smoothstep(-0.05, -0.002, x) * smoothstep(0.0035, 0.0, x);
    float slit = smoothstep(0.0055, 0.001, abs(x - 0.003)) * on;
    k.col *= 1.0 - 0.75 * slit;
    k.ao *= 1.0 - 0.7 * slit;
    // Bony rays of the gill cover.
    float inside = on * smoothstep(-0.07, -0.05, x) * smoothstep(0.0, -0.006, x);
    k.h += inside * 0.0006 * sin(atan(q - uOper.y, (s - uOper.x + 0.06) * 3.0) * 34.0);
  }
  if (uEye.w > 0.0) {
    float d = abs(q - 0.47) * G;
    k.h -= uEye.w * 0.002 * smoothstep(0.004, 0.001, d) * smoothstep(0.2, 0.26, s);
    k.col *= 1.0 - 0.35 * uEye.w * smoothstep(0.005, 0.001, d) * smoothstep(0.2, 0.26, s);
  }
  if (uQuilt.x > 0.5) {
    float y = min(q, 1.0 - q) * 2.0; // 0 on the midline, 1 at the rim
    float x = (s + (s - 0.35) * uQuilt.y * y * y + uQuilt.y * 0.12 * y) * uQuilt.x;
    float e = abs(fract(x) - 0.5) * 2.0;
    float rib = sqrt(max(0.0, 1.0 - e * e));
    k.h += uQuilt.z * 0.0045 * rib * smoothstep(0.0, 0.12, y);
    k.h += uQuilt.z * 0.003 * smoothstep(0.09, 0.02, y);
    k.col *= 0.72 + 0.4 * rib;
    k.ao *= 0.55 + 0.45 * rib;
    k.thin *= 0.7 + 0.5 * rib;
  }
  if (uPores.x > 0.0 && uPores.y > 0.0) {
    vec3 c = cells(p / uPores.x);
    float hole = smoothstep(0.02, 0.2, c.y - c.x);
    k.h -= uPores.y * uPores.x * 0.35 * hole;
    k.col *= mix(1.12, 0.35, hole * uPores.y);
    k.ao *= mix(1.0, 0.35, hole * uPores.y);
  } else if (uPores.x > 0.0) {
    // Sponge: soft peaks held up by the skeleton, with inhalant pores scattered in the hollows between.
    vec2 g = p / uPores.x;
    g += 1.3 * vec2(vnoise(g * 0.33), vnoise(g * 0.33 + 17.0)) + 0.5 * vec2(vnoise(g * 0.9 + 4.0), vnoise(g * 0.9 + 29.0));
    vec3 a = cells(g), b = cells(g * 2.6 + 5.0);
    float peak = pow(smoothstep(0.86, 0.02, a.x), 1.6);
    float hole = smoothstep(0.24, 0.12, b.x) * step(0.4, b.z) * (1.0 - peak);
    k.h += uPores.x * (0.42 * peak - 0.2 * hole) + 0.004 * (n2 - 0.5);
    k.col *= mix(0.72, 1.22, peak) * (1.0 + uPores.y * 0.62 * hole) * (0.82 + 0.36 * n2);
    k.ao *= mix(0.66, 1.0, peak) * (1.0 - 0.6 * hole);
  }
  if (uEye.z > 0.5) {
    // Cuticle: pores, scratches, mottled pigment.
    vec3 c = cells(p * 130.0);
    k.h -= 0.0004 * smoothstep(0.22, 0.05, c.x);
    k.col *= 0.86 + 0.28 * fbm(p * 34.0 + 9.0);
    k.rough = mix(uSurf.x, uSurf.y, fbm(p * 25.0));
  }
  return k;
}

Skin fin(float u, float v) {
  Skin k;
  float n = fbm(vec2(u * 9.0, v * 6.0) + uSeed), n2 = fbm(vec2(u, v) * 60.0);
  float rays = uFin.x;
  k.ao = 1.0;
  k.silver = 0.0;
  if (rays > 0.5) {
    float x = u * rays;
    float r1 = 1.0 - abs(fract(x) * 2.0 - 1.0), r2 = 1.0 - abs(fract(x * 2.0 + 0.5) * 2.0 - 1.0);
    float split = smoothstep(0.35, 0.6, v);
    float ray = mix(smoothstep(0.45, 0.95, r1), smoothstep(0.35, 0.9, r2), split) * smoothstep(1.02, 0.75, v);
    k.h = 0.0011 * ray + 0.00025 * ray * sin(v * 130.0);
    k.thin = mix(uFin.y, uFin.y * 0.35, ray) * smoothstep(-0.05, 0.25, v);
    k.col = mix(uFlank, uFinColor, smoothstep(0.0, 0.25, v));
    k.col *= mix(1.12, 0.72, ray) * (0.75 + 0.5 * n);
    k.rough = 0.36 + 0.2 * n2;
  } else {
    k.h = 0.0006 * n2;
    k.thin = uFin.y * (smoothstep(0.55, 1.0, v) * 0.7 + smoothstep(0.7, 1.0, u) * 0.5);
    k.col = mix(uBack, uFinColor, 0.35 + 0.4 * v) * (0.75 + 0.5 * n);
    k.rough = mix(uSurf.x, uSurf.y, n2);
  }
  float edge = smoothstep(0.78, 1.0, max(v, u * u) + (n - 0.5) * 0.3);
  k.col = mix(k.col, uFinEdge, edge * 0.7);
  return k;
}

Skin limb(float u, float v) {
  Skin k;
  vec2 p = vec2(u * 0.6, v * 0.3);
  float n = fbm(p * 30.0 + uSeed), n2 = fbm(p * 140.0);
  k.col = uLimbColor * (0.72 + 0.56 * n);
  k.h = 0.0007 * n2;
  k.rough = mix(uSurf.x, uSurf.y, n2);
  k.thin = uFin.w;
  k.ao = 1.0;
  k.silver = 0.0;
  if (uFin.z > 0.5) {
    float x = u * uFin.z;
    float e = min(fract(x), 1.0 - fract(x));
    float j = smoothstep(0.12, 0.0, e);
    k.col *= 1.0 - 0.45 * j;
    k.thin += 0.25 * j;
    k.h -= 0.0014 * j;
  } else if (uScale.x > 0.0 && uScale.y < 1.5) {
    vec3 c = scales(p, uScale.x * 0.55, uScale.y);
    k.h += uScale.z * uScale.x * 0.05 * c.x;
    k.col *= (0.88 + 0.24 * c.z) * (1.0 - 0.3 * c.y);
  }
  k.col = mix(k.col, uBelly, smoothstep(0.3, 0.8, abs(v * 2.0 - 1.0)) * 0.25);
  return k;
}

Skin eye(vec2 e) {
  Skin k;
  vec2 d = e * 2.0 - 1.0;
  float r = length(d), a = atan(d.y, d.x);
  k.ao = 1.0; k.h = 0.0; k.thin = 0.0; k.silver = 0.0;
  if (uEye.y > 0.5) {
    // Compound eye: packed hexagonal lenses.
    vec2 g = d * 34.0;
    vec2 h1 = mod(g, vec2(1.0, 1.732)) - vec2(0.5, 0.866), h2 = mod(g + vec2(0.5, 0.866), vec2(1.0, 1.732)) - vec2(0.5, 0.866);
    float l = min(dot(h1, h1), dot(h2, h2));
    k.h = 0.00055 * (1.0 - smoothstep(0.0, 0.3, l));
    k.col = uIris * (0.5 + 0.7 * smoothstep(0.32, 0.05, l)) * (1.0 - 0.75 * smoothstep(0.3, 0.0, r));
    k.rough = 0.14;
    k.thin = 0.15;
    return k;
  }
  if (uEye.y < -0.5) {
    // Not an eye: a hot spring. Blue where the water is too hot for anything, then a ring for each kind of microbe.
    float w = r + 0.09 * (fbm(vec2(a * 2.0, 3.0) + uSeed) - 0.5) + 0.05 * (fbm(d * 7.0) - 0.5);
    k.col = mix(vec3(0.006, 0.09, 0.2), vec3(0.02, 0.34, 0.4), smoothstep(0.1, 0.52, w));
    k.col = mix(k.col, vec3(0.2, 0.42, 0.12), smoothstep(0.52, 0.64, w));
    k.col = mix(k.col, vec3(0.8, 0.5, 0.05), smoothstep(0.64, 0.74, w));
    k.col = mix(k.col, vec3(0.5, 0.13, 0.02) * (0.6 + 0.8 * fbm(d * 26.0)), smoothstep(0.76, 0.88, w));
    k.rough = mix(0.04, 0.3, smoothstep(0.8, 0.97, w));
    return k;
  }
  float pupil = uEye.x, iris = pupil * 1.75;
  float fib = fbm(vec2(a * 7.0, r * 9.0)), ring = fbm(vec2(a * 22.0, r * 30.0));
  vec3 ic = uIris * (0.45 + 1.0 * fib) * (0.75 + 0.5 * ring);
  ic *= 1.0 - 0.55 * smoothstep(iris * 0.72, iris, r);
  ic = mix(ic * 1.7, ic, smoothstep(pupil, pupil * 1.25, r));
  k.col = mix(vec3(0.002), ic, smoothstep(pupil * 0.94, pupil * 1.05, r));
  vec3 rim = mix(uBack, uFlank, 0.35) * 0.55;
  k.col = mix(k.col, rim, smoothstep(iris * 0.96, iris * 1.06, r));
  k.rough = mix(0.035, 0.4, smoothstep(iris * 1.0, iris * 1.15, r));
  k.h = -0.0016 * smoothstep(iris * 0.95, iris * 1.1, r) * smoothstep(iris * 1.35, iris * 1.1, r);
  return k;
}

Skin mouth(float u, float v) {
  Skin k;
  float n = fbm(vec2(u * 8.0, v * 26.0));
  k.col = uMouth * (0.6 + 0.8 * n) * mix(1.0, 0.05, smoothstep(0.2, 0.95, u));
  k.h = 0.0022 * n; k.rough = 0.38; k.thin = 0.25 * (1.0 - u); k.ao = mix(0.75, 0.05, smoothstep(0.1, 0.9, u)); k.silver = 0.0;
  return k;
}

Skin hard(float u, float v) {
  Skin k;
  float n = fbm(vec2(u * 5.0, v * 14.0));
  k.col = mix(uHard * vec3(0.55, 0.42, 0.3), uHard, smoothstep(0.02, 0.5, u)) * (0.8 + 0.4 * n);
  k.h = 0.0005 * n; k.rough = 0.24 + 0.2 * n; k.thin = 0.12 + 0.3 * u; k.ao = 1.0; k.silver = 0.0;
  return k;
}

Skin soft(float u, float v) {
  Skin k;
  float n = fbm(vec2(u * 14.0, v * 6.0) + uSeed);
  k.col = uSoftColor * (0.65 + 0.7 * n) * (1.0 - 0.25 * smoothstep(0.6, 1.0, sin(u * 90.0)));
  k.h = 0.0006 * n + 0.0004 * sin(u * 90.0); k.rough = 0.34; k.thin = 0.65; k.ao = 1.0; k.silver = 0.0;
  return k;
}

const vec4 R_BODY = ${rect('body')}, R_FIN = ${rect('fin')}, R_LIMB = ${rect('limb')}, R_MOUTH = ${rect('mouth')}, R_EYE = ${rect('eye')}, R_HARD = ${rect('hard')}, R_SOFT = ${rect('soft')};
bool inside(vec4 r) { return all(greaterThanEqual(vUv, r.xy)) && all(lessThan(vUv, r.xy + r.zw)); }
vec2 local(vec4 r) { return clamp((vUv - r.xy - 0.006) / (r.zw - 0.012), 0.0, 1.0); }
`;

const MAIN = /* glsl */ `
void main() {
  Skin k;
  vec2 l;
  vec2 metric; // body lengths per unit of atlas u and v
  if (inside(R_BODY)) { l = local(R_BODY); k = body(l.x, l.y); metric = vec2(1.0, girthAt(l.x)) / (R_BODY.zw - 0.012); }
  else if (inside(R_FIN)) { l = local(R_FIN); k = fin(l.x, l.y); metric = vec2(0.14) / (R_FIN.zw - 0.012); }
  else if (inside(R_LIMB)) { l = local(R_LIMB); k = limb(l.x, l.y); metric = vec2(0.2, 0.1) / (R_LIMB.zw - 0.012); }
  else if (inside(R_MOUTH)) { l = local(R_MOUTH); k = mouth(l.x, l.y); metric = vec2(0.15) / (R_MOUTH.zw - 0.012); }
  else if (inside(R_EYE)) { l = local(R_EYE); k = eye(l); metric = vec2(0.05) / (R_EYE.zw - 0.012); }
  else if (inside(R_HARD)) { l = local(R_HARD); k = hard(l.x, l.y); metric = vec2(0.05) / (R_HARD.zw - 0.012); }
  else { l = local(R_SOFT); k = soft(l.x, l.y); metric = vec2(0.12) / (R_SOFT.zw - 0.012); }

  if (uOutput == 0) { gl_FragColor = vec4(k.h, k.silver, 0.0, 1.0); return; }

  float h = texture2D(tRelief, vUv).r;
  float mean = 0.0;
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 0.7854;
    mean += texture2D(tRelief, vUv + vec2(cos(a), sin(a)) * uTexel * (i % 2 == 0 ? 3.0 : 7.0)).r;
  }
  float cavity = clamp(1.0 - max(mean * 0.125 - h, 0.0) * 330.0, 0.0, 1.0);
  if (uOutput == 1) {
    gl_FragColor = vec4(sqrt(clamp(k.col * mix(0.6, 1.0, cavity), 0.0, 1.0)), clamp(k.thin, 0.0, 1.0));
    return;
  }
  vec2 e = uTexel;
  float dx = texture2D(tRelief, vUv + vec2(e.x, 0.0)).r - texture2D(tRelief, vUv - vec2(e.x, 0.0)).r;
  float dy = texture2D(tRelief, vUv + vec2(0.0, e.y)).r - texture2D(tRelief, vUv - vec2(0.0, e.y)).r;
  vec2 g = -vec2(dx, dy) / (2.0 * e * metric);
  vec3 n = normalize(vec3(g, 1.0));
  gl_FragColor = vec4(n.xy * 0.5 + 0.5, clamp(k.rough - 0.35 * k.silver, 0.03, 1.0), clamp(k.ao * mix(0.45, 1.0, cavity), 0.0, 1.0));
}`;

export interface SkinMaps {
  color: THREE.Texture;
  detail: THREE.Texture;
  dispose(): void;
}

let painter: THREE.ShaderMaterial | null = null;

export function paintSkin(renderer: THREE.WebGLRenderer, k: Skin, girth: readonly number[], size: number): SkinMaps {
  painter ??= passMaterial(PAINT + MAIN, {
    tRelief: { value: null }, uTexel: { value: new THREE.Vector2() }, uOutput: { value: 0 },
    uGirth: { value: [] }, uBack: { value: null }, uFlank: { value: null }, uBelly: { value: null }, uAccent: { value: null },
    uFinColor: { value: null }, uFinEdge: { value: null }, uLimbColor: { value: null }, uIris: { value: null }, uHard: { value: null },
    uMouth: { value: null }, uSoftColor: { value: null }, uBands: { value: new THREE.Vector4() }, uScale: { value: new THREE.Vector4() },
    uGills: { value: new THREE.Vector4() }, uOper: { value: new THREE.Vector4() }, uMix: { value: new THREE.Vector4() }, uSurf: { value: new THREE.Vector4() },
    uFin: { value: new THREE.Vector4() }, uEye: { value: new THREE.Vector4() }, uSeed: { value: 0 }, uQuilt: { value: new THREE.Vector3() }, uPores: { value: new THREE.Vector2() },
    uSutures: { value: [] }, uSutureCount: { value: 0 }, uRings: { value: [] }, uRingCount: { value: 0 },
  });
  const u = painter.uniforms;
  const v4 = (name: string, a: number, b: number, c: number, d: number) => (u[name]!.value as THREE.Vector4).set(a, b, c, d);
  u.uGirth!.value = girth;
  u.uBack!.value = k.back; u.uFlank!.value = k.flank; u.uBelly!.value = k.belly; u.uAccent!.value = k.accent;
  u.uFinColor!.value = k.finColor; u.uFinEdge!.value = k.finEdge; u.uLimbColor!.value = k.limbColor; u.uIris!.value = k.iris;
  u.uHard!.value = k.hard; u.uMouth!.value = k.mouth; u.uSoftColor!.value = k.softColor;
  v4('uBands', k.bands[0], k.bands[1], k.pattern, k.patternScale);
  v4('uScale', k.scale, k.scaleKind, k.relief, k.tubercle);
  v4('uGills', ...k.gills);
  v4('uOper', ...k.operculum);
  v4('uMix', k.patternAmount, k.plateEnd, k.ringRelief, k.myomeres);
  v4('uSurf', k.rough[0], k.rough[1], k.thin, k.silver);
  v4('uFin', k.finRays, k.finThin, k.limbJoints, k.limbThin);
  v4('uEye', k.pupil, k.compound, k.chitin, k.lateralLine);
  u.uSeed!.value = k.seed;
  (u.uQuilt!.value as THREE.Vector3).set(...k.quilt);
  (u.uPores!.value as THREE.Vector2).set(...k.pores);
  u.uSutures!.value = Array.from({ length: MAX_SUTURES }, (_, i) => k.sutures[i] ?? new THREE.Vector4());
  u.uSutureCount!.value = Math.min(MAX_SUTURES, k.sutures.length);
  u.uRings!.value = Array.from({ length: MAX_RINGS }, (_, i) => k.rings[i] ?? 9);
  u.uRingCount!.value = Math.min(MAX_RINGS, k.rings.length);
  (u.uTexel!.value as THREE.Vector2).set(1 / size, 1 / size);

  const relief = new THREE.WebGLRenderTarget(size, size, {
    type: THREE.FloatType, format: THREE.RGBAFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false,
  });
  const make = () => {
    const t = new THREE.WebGLRenderTarget(size, size, {
      type: THREE.UnsignedByteType, format: THREE.RGBAFormat, depthBuffer: false,
      generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter,
    });
    t.texture.anisotropy = 4;
    return t;
  };
  const color = make(), detail = make();
  const viewport = new THREE.Vector4();
  renderer.getViewport(viewport);
  const old = renderer.getRenderTarget();
  u.tRelief!.value = null;
  u.uOutput!.value = 0;
  drawPass(renderer, painter, relief);
  u.tRelief!.value = relief.texture;
  u.uOutput!.value = 1;
  drawPass(renderer, painter, color);
  u.uOutput!.value = 2;
  drawPass(renderer, painter, detail);
  renderer.setRenderTarget(old);
  relief.dispose();
  return {
    color: color.texture,
    detail: detail.texture,
    dispose() {
      color.dispose();
      detail.dispose();
    },
  };
}
