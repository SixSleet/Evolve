/** Post-processing shaders. Scene textures carry linear HDR in rgb and view depth in alpha. */

export const COPY = /* glsl */ `
uniform sampler2D tMap;
varying vec2 vUv;
void main() { gl_FragColor = texture2D(tMap, vUv); }`;

export const SHAFT_BLUR = /* glsl */ `
uniform sampler2D tMap;
uniform vec2 uDir;
varying vec2 vUv;
void main() {
  vec4 c = texture2D(tMap, vUv);
  vec4 acc = c * 0.2;
  float w = 0.2;
  for (int i = 1; i <= 4; i++) {
    float fi = float(i);
    float g = exp(-fi * fi * 0.09) * 0.2;
    for (int s = -1; s <= 1; s += 2) {
      vec4 t = texture2D(tMap, vUv + uDir * fi * float(s) * 1.35);
      // Bilateral on the depth stored in alpha keeps shafts from leaking over silhouettes.
      float k = g * exp(-abs(t.a - c.a) / (0.08 * c.a + 0.2));
      acc += t * k;
      w += k;
    }
  }
  gl_FragColor = vec4(acc.rgb / w, c.a);
}`;

const COC = /* glsl */ `
uniform vec4 uDof; // focus distance, aperture, max blur (all blur in image heights), aspect
float cocAt(float z) {
  return clamp(uDof.y * (1.0 - uDof.x / max(z, 1e-3)), -uDof.z, uDof.z);
}`;

export const DOF_PREFILTER = /* glsl */ `
uniform sampler2D tScene;
uniform vec2 uTexel;
varying vec2 vUv;
${COC}
void main() {
  vec3 acc = vec3(0.0);
  float wsum = 0.0;
  float nearest = 1.0;
  float farthest = -1.0;
  for (int i = 0; i < 4; i++) {
    vec2 o = vec2(i == 0 || i == 2 ? -0.5 : 0.5, i < 2 ? -0.5 : 0.5);
    vec4 s = texture2D(tScene, vUv + o * uTexel);
    float c = cocAt(s.a);
    // Karis weight: stops single hot pixels from becoming flickering discs.
    float w = 1.0 / (1.0 + max(max(s.r, s.g), s.b));
    acc += s.rgb * w;
    wsum += w;
    nearest = min(nearest, c);
    farthest = max(farthest, c);
  }
  float coc = abs(nearest) > abs(farthest) ? nearest : farthest;
  gl_FragColor = vec4(acc / wsum, coc / uDof.z);
}`;

export const DOF_GATHER = /* glsl */ `
uniform sampler2D tHalf;
uniform vec2 uTexel;
uniform float uRadius;
varying vec2 vUv;
void main() {
  vec4 c = texture2D(tHalf, vUv);
  float centre = c.a;
  vec3 acc = c.rgb;
  float total = 1.0;
  float nearCover = 0.0;
  for (int i = 0; i < TAPS; i++) {
    float r = sqrt((float(i) + 0.5) / float(TAPS));
    float a = float(i) * 2.39996323;
    vec4 s = texture2D(tHalf, vUv + vec2(cos(a), sin(a)) * r * uRadius * uTexel);
    float sc = abs(s.a);
    // Background may not bleed over something sharper in front of it.
    if (s.a > centre) sc = min(sc, abs(centre) * 1.6);
    float m = smoothstep(r - 0.12, r + 0.02, sc);
    acc += mix(acc / total, s.rgb, m);
    total += 1.0;
    if (s.a < -0.03) nearCover += m;
  }
  gl_FragColor = vec4(acc / total, clamp(nearCover / float(TAPS) * 2.6, 0.0, 1.0));
}`;

/** Fills the gaps between gather samples: a small disc whose size follows the local blur. */
export const DOF_FILL = /* glsl */ `
uniform sampler2D tHalf;
uniform sampler2D tCoc;
uniform vec2 uTexel;
uniform float uRadius;
varying vec2 vUv;
void main() {
  vec4 acc = texture2D(tHalf, vUv);
  float blur = max(abs(texture2D(tCoc, vUv).a), acc.a);
  float r = blur * uRadius / sqrt(float(TAPS)) * 1.5;
  float w = 1.0;
  if (r > 0.4) {
    for (int i = 0; i < 8; i++) {
      float a = float(i) * 0.7853982 + 0.39;
      float d = i % 2 == 0 ? 1.0 : 0.55;
      acc += texture2D(tHalf, vUv + vec2(cos(a), sin(a)) * r * d * uTexel);
      w += 1.0;
    }
  }
  gl_FragColor = acc / w;
}`;

export const DOF_COMPOSITE = /* glsl */ `
uniform sampler2D tScene;
uniform sampler2D tBlur;
uniform float uHeight;
varying vec2 vUv;
${COC}
void main() {
  vec4 s = texture2D(tScene, vUv);
  vec4 b = texture2D(tBlur, vUv);
  float px = abs(cocAt(s.a)) * uHeight;
  float k = max(smoothstep(1.0, 3.2, px), b.a);
  gl_FragColor = vec4(mix(s.rgb, b.rgb, k), s.a);
}`;

/** 13-tap downsample and tent upsample (Jimenez 2014). */
export const BLOOM_DOWN = /* glsl */ `
uniform sampler2D tMap;
uniform vec2 uTexel;
uniform float uFirst;
uniform float uKnee;
varying vec2 vUv;
vec3 fetch(vec2 o) { return min(texture2D(tMap, vUv + o * uTexel).rgb, vec3(64.0)); }
float karis(vec3 c) { return 1.0 / (1.0 + dot(c, vec3(0.2126, 0.7152, 0.0722))); }
void main() {
  vec3 a = fetch(vec2(-2, 2)), b = fetch(vec2(0, 2)), c = fetch(vec2(2, 2));
  vec3 d = fetch(vec2(-2, 0)), e = fetch(vec2(0, 0)), f = fetch(vec2(2, 0));
  vec3 g = fetch(vec2(-2, -2)), h = fetch(vec2(0, -2)), i = fetch(vec2(2, -2));
  vec3 j = fetch(vec2(-1, 1)), k = fetch(vec2(1, 1)), l = fetch(vec2(-1, -1)), m = fetch(vec2(1, -1));
  vec3 g0 = (j + k + l + m) * 0.25;
  vec3 g1 = (a + b + d + e) * 0.25;
  vec3 g2 = (b + c + e + f) * 0.25;
  vec3 g3 = (d + e + g + h) * 0.25;
  vec3 g4 = (e + f + h + i) * 0.25;
  vec3 col;
  if (uFirst > 0.5) {
    float w0 = 0.5 * karis(g0), w1 = 0.125 * karis(g1), w2 = 0.125 * karis(g2), w3 = 0.125 * karis(g3), w4 = 0.125 * karis(g4);
    col = (g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3 + g4 * w4) / (w0 + w1 + w2 + w3 + w4);
    float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col *= uKnee > 0.0 ? smoothstep(uKnee * 0.5, uKnee * 1.5, l) : 1.0;
  } else {
    col = g0 * 0.5 + (g1 + g2 + g3 + g4) * 0.125;
  }
  gl_FragColor = vec4(max(col, 0.0), 1.0);
}`;

export const BLOOM_UP = /* glsl */ `
uniform sampler2D tMap;
uniform sampler2D tBase;
uniform vec2 uTexel;
uniform float uMix;
varying vec2 vUv;
void main() {
  vec3 s = vec3(0.0);
  for (int y = -1; y <= 1; y++)
    for (int x = -1; x <= 1; x++) {
      float w = (x == 0 ? 2.0 : 1.0) * (y == 0 ? 2.0 : 1.0);
      s += texture2D(tMap, vUv + vec2(float(x), float(y)) * uTexel).rgb * w;
    }
  gl_FragColor = vec4(mix(texture2D(tBase, vUv).rgb, s / 16.0, uMix), 1.0);
}`;

/** AgX base transform (Troy Sobotka; polynomial fit by Benjamin Wrensch) with an ASC CDL look. */
export const GRADE = /* glsl */ `
uniform sampler2D tMap;
uniform sampler2D tBloom;
uniform float uExposure, uBloom, uSaturation, uVignette, uAberration, uAspect, uFade;
uniform vec3 uSlope, uOffset, uPower;
varying vec2 vUv;

vec3 agxCurve(vec3 x) {
  vec3 x2 = x * x;
  vec3 x4 = x2 * x2;
  return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
}
vec3 agx(vec3 v) {
  const mat3 m = mat3(
    0.842479062253094, 0.0423282422610123, 0.0423756549057051,
    0.0784335999999992, 0.878468636469772, 0.0784336,
    0.0792237451477643, 0.0791661274605434, 0.879142973793104);
  const float lo = -12.47393, hi = 4.026069;
  v = m * v;
  v = clamp(log2(max(v, 1e-10)), lo, hi);
  return agxCurve((v - lo) / (hi - lo));
}
vec3 agxInverse(vec3 v) {
  const mat3 m = mat3(
    1.19687900512017, -0.0528968517574562, -0.0529716355144438,
    -0.0980208811401368, 1.15190312990417, -0.0980434501171241,
    -0.0990297440797205, -0.0989611768448433, 1.15107367264116);
  return m * v;
}
void main() {
  vec2 d = vUv - 0.5;
  float r2 = dot(d * vec2(uAspect, 1.0), d * vec2(uAspect, 1.0));
  vec2 shift = d * r2 * uAberration * 8.0;
  vec3 c;
  c.r = texture2D(tMap, vUv + shift).r;
  c.g = texture2D(tMap, vUv).g;
  c.b = texture2D(tMap, vUv - shift).b;
  c = mix(c, texture2D(tBloom, vUv).rgb, uBloom);
  c *= uExposure;
  // Natural cos^4 falloff rather than a painted-on dark ring.
  float cosT = 1.0 / sqrt(1.0 + r2 * uVignette * 3.0);
  c *= cosT * cosT * cosT * cosT;
  c = agx(max(c, 0.0));
  c = pow(max(c * uSlope + uOffset, 0.0), uPower);
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = l + (c - l) * uSaturation;
  c = agxInverse(c);
  gl_FragColor = vec4(clamp(c, 0.0, 1.0) * (1.0 - uFade), 1.0);
}`;

/** FXAA (console variant), at the size the picture is drawn in. */
export const SMOOTH = /* glsl */ `
uniform sampler2D tMap;
uniform vec2 uTexel;
varying vec2 vUv;
float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
void main() {
  vec3 m = texture2D(tMap, vUv).rgb;
  float lM = luma(m);
  float lNW = luma(texture2D(tMap, vUv + vec2(-1, -1) * uTexel).rgb);
  float lNE = luma(texture2D(tMap, vUv + vec2(1, -1) * uTexel).rgb);
  float lSW = luma(texture2D(tMap, vUv + vec2(-1, 1) * uTexel).rgb);
  float lSE = luma(texture2D(tMap, vUv + vec2(1, 1) * uTexel).rgb);
  float lo = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
  float hi = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
  vec3 c = m;
  // Fine texture stays as it is: only real edges are smoothed.
  if (hi - lo > max(0.06, hi * 0.14)) {
    vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), (lNW + lSW) - (lNE + lSE));
    float reduce = max((lNW + lNE + lSW + lSE) * 0.03125, 0.0078125);
    float inv = 1.0 / (min(abs(dir.x), abs(dir.y)) + reduce);
    dir = clamp(dir * inv, -8.0, 8.0) * uTexel;
    vec3 a = 0.5 * (texture2D(tMap, vUv + dir * (1.0 / 3.0 - 0.5)).rgb + texture2D(tMap, vUv + dir * (2.0 / 3.0 - 0.5)).rgb);
    vec3 b = a * 0.5 + 0.25 * (texture2D(tMap, vUv - dir * 0.5).rgb + texture2D(tMap, vUv + dir * 0.5).rgb);
    float lB = luma(b);
    c = (lB < lo || lB > hi) ? a : b;
  }
  gl_FragColor = vec4(c, 1.0);
}`;

/**
 * Drawn at the full size of the screen: Catmull-Rom enlargement where the picture is smaller,
 * contrast-adaptive sharpening (after AMD's CAS), and film grain of one real pixel.
 */
export const FINISH = /* glsl */ `
uniform sampler2D tMap;
uniform vec2 uTexel;
uniform float uGrain, uTime, uSharp, uEnlarge;
varying vec2 vUv;
float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(443.897, 441.423, 437.195));
  q += dot(q, q.yzx + 19.19);
  return fract((q.x + q.y) * q.z);
}
/** Catmull-Rom in five bilinear fetches (Jimenez 2016). */
vec3 enlarge(vec2 uv) {
  vec2 p = uv / uTexel, c = floor(p - 0.5) + 0.5, f = p - c;
  vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f)), w1 = 1.0 + f * f * (-2.5 + 1.5 * f), w2 = f * (0.5 + f * (2.0 - 1.5 * f)), w3 = f * f * (-0.5 + 0.5 * f);
  vec2 w12 = w1 + w2, a = (c - 1.0) * uTexel, b = (c + w2 / w12) * uTexel, d = (c + 2.0) * uTexel;
  vec4 s = vec4(texture2D(tMap, vec2(b.x, a.y)).rgb, 1.0) * (w12.x * w0.y) + vec4(texture2D(tMap, vec2(a.x, b.y)).rgb, 1.0) * (w0.x * w12.y)
    + vec4(texture2D(tMap, b).rgb, 1.0) * (w12.x * w12.y) + vec4(texture2D(tMap, vec2(d.x, b.y)).rgb, 1.0) * (w3.x * w12.y) + vec4(texture2D(tMap, vec2(b.x, d.y)).rgb, 1.0) * (w12.x * w3.y);
  return max(s.rgb / s.a, 0.0);
}
void main() {
  vec3 c = uEnlarge > 0.5 ? enlarge(vUv) : texture2D(tMap, vUv).rgb;
  vec3 n = texture2D(tMap, vUv - vec2(0.0, uTexel.y)).rgb, s = texture2D(tMap, vUv + vec2(0.0, uTexel.y)).rgb;
  vec3 e = texture2D(tMap, vUv + vec2(uTexel.x, 0.0)).rgb, w = texture2D(tMap, vUv - vec2(uTexel.x, 0.0)).rgb;
  float lC = luma(c), lN = luma(n), lS = luma(s), lE = luma(e), lW = luma(w);
  float lo = min(lC, min(min(lN, lS), min(lE, lW))), hi = max(lC, max(max(lN, lS), max(lE, lW)));
  float k = -sqrt(clamp(min(lo, 1.0 - hi) / max(hi, 1e-3), 0.0, 1.0)) * uSharp;
  c = clamp((c + (n + s + e + w) * k) / (1.0 + 4.0 * k), 0.0, 1.0);
  float l = luma(c);
  float g = hash(gl_FragCoord.xy + fract(uTime * 7.13) * 311.7) + hash(gl_FragCoord.xy * 1.37 + fract(uTime * 3.71) * 173.3) - 1.0;
  c += g * uGrain * (0.35 + 0.65 * (1.0 - l)) * sqrt(max(l, 0.004));
  gl_FragColor = vec4(c, 1.0);
}`;
