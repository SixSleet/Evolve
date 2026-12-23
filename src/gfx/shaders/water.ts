/** Shared GLSL for everything under water. Distances are world units. */

export const WATER_LIGHT = /* glsl */ `
uniform vec3 uSunDir;       // towards the sun, already refracted into the water
uniform vec3 uSunColor;     // just below the surface
uniform vec3 uWaterDeep;    // scattered light looking sideways and down
uniform vec3 uWaterUp;      // scattered light looking up
uniform vec3 uExtinction;   // beam attenuation per unit
uniform vec3 uScatter;      // how much sunlight each unit of water scatters towards us
uniform vec3 uKd;           // loss of daylight per unit of depth
uniform float uSurfaceY;
uniform float uCausticScale;// world units per caustic tile
uniform float uCausticGain;
uniform sampler2D tCaustics;

vec3 daylight(float y) { return exp(-uKd * max(uSurfaceY - y, 0.0)); }

/** Focused sunlight at a point: follow the sun ray back to the surface and look up the wave pattern. */
vec3 causticAt(vec3 p, float lod) {
  float depth = max(uSurfaceY - p.y, 0.0);
  vec2 uv = (p.xz + uSunDir.xz / max(uSunDir.y, 0.2) * depth) / uCausticScale;
  float e = 0.0035;
  vec3 c = vec3(textureLod(tCaustics, uv + e, lod).r, textureLod(tCaustics, uv, lod).r, textureLod(tCaustics, uv - e, lod).r);
  return mix(vec3(1.0), c, uCausticGain);
}

/** Radiance of open water in a direction, seen from height y. */
vec3 waterRadiance(vec3 d, float y) {
  float up = d.y * 0.5 + 0.5;
  vec3 c = mix(uWaterDeep, uWaterUp, smoothstep(0.25, 1.0, up) * up);
  float cosS = max(dot(d, uSunDir), 0.0);
  // Forward peak of underwater scattering.
  c += uSunColor * (0.018 * pow(cosS, 4.0) + 0.05 * pow(cosS, 24.0));
  return c * daylight(y);
}`;

export const WATER_BACKGROUND = /* glsl */ `
varying vec2 vUv;
void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, FAR_DEPTH); }`;

/** Light shafts: single scattering of the caustic pattern along the view ray, at low resolution. */
export const WATER_SHAFTS = /* glsl */ `
varying vec2 vUv;
uniform sampler2D tScene;
uniform mat4 uInvProj;
uniform mat4 uCamWorld;
uniform float uShaftRange;
uniform float uFrame;
${WATER_LIGHT}
void main() {
  vec4 v = uInvProj * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
  vec3 vd = normalize(v.xyz / v.w);
  vec3 d = normalize((uCamWorld * vec4(vd, 0.0)).xyz);
  float z = texture2D(tScene, vUv).a;
  float dist = min(z / max(-vd.z, 0.05), uShaftRange);
  if (d.y > 0.0) dist = min(dist, max((uSurfaceY - cameraPosition.y) / d.y, 0.0));
  float dt = dist / float(STEPS);
  float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float cosS = dot(d, uSunDir);
  const float g = 0.72;
  float phase = (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * cosS, 1.5) * 0.0796 + 0.02;
  vec3 acc = vec3(0.0);
  for (int i = 0; i < STEPS; i++) {
    float t = (float(i) + j) * dt;
    vec3 p = cameraPosition + d * t;
    vec3 c = causticAt(p, 1.0 + 1.6 * t / uShaftRange);
    // Sharpen: shafts are where waves focus light.
    acc += max(c - 0.55, 0.0) * 1.6 * daylight(p.y) * exp(-uExtinction * t) * dt;
  }
  gl_FragColor = vec4(acc * uSunColor * phase * uScatter, z);
}`;

export const WATER_MEDIUM = /* glsl */ `
varying vec2 vUv;
uniform sampler2D tScene;
uniform sampler2D tShafts;
uniform mat4 uInvProj;
uniform mat4 uCamWorld;
uniform float uShaftGain;
uniform vec4 uMurk;       // top of the murky layer, softness, attenuation, strength
uniform vec3 uMurkColor;
${WATER_LIGHT}
/** How much of a layer lying below uMurk.x a view ray crosses. The logistic edge integrates exactly. */
float murkAlong(float y0, float dy, float dist) {
  float w = uMurk.y;
  float a = (y0 - uMurk.x) / w, b = a + dy * dist / w;
  if (abs(b - a) < 0.02) return dist / (1.0 + exp(clamp(a, -30.0, 30.0)));
  float sa = a > 30.0 ? a : log(1.0 + exp(max(a, -30.0)));
  float sb = b > 30.0 ? b : log(1.0 + exp(max(b, -30.0)));
  return max(0.0, dist - (sb - sa) * dist / (b - a));
}
void main() {
  vec4 s = texture2D(tScene, vUv);
  if (!(s.r + s.g + s.b < 1e4)) s = vec4(0.0, 0.0, 0.0, s.a); // one bad pixel must not spread through the blurs
  s.a = s.a < 1e4 ? max(s.a, 0.02) : 400.0;
  vec4 v = uInvProj * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
  vec3 vd = normalize(v.xyz / v.w);
  vec3 d = normalize((uCamWorld * vec4(vd, 0.0)).xyz);
  float dist = s.a / max(-vd.z, 0.05);
  vec3 T = exp(-uExtinction * dist);
  vec3 L = waterRadiance(d, cameraPosition.y + d.y * min(dist, 12.0) * 0.4);
  vec3 c = s.rgb * T + L * (1.0 - T) + texture2D(tShafts, vUv).rgb * uShaftGain;
  if (uMurk.w > 0.001) {
    float thick = murkAlong(cameraPosition.y, d.y, min(dist, 160.0));
    float k = 1.0 - exp(-thick * uMurk.z * uMurk.w);
    c = mix(c, uMurkColor * (0.5 + 0.5 * daylight(cameraPosition.y)), k);
  }
  gl_FragColor = vec4(c, s.a);
}`;

/** Waves are a sum of sines with whole numbers of crests per tile, so the pattern repeats exactly. */
export const WAVES = /* glsl */ `
uniform vec4 uWaves[WAVE_COUNT]; // kx, kz (cycles per tile), amplitude, phase speed
vec3 waveSlope(vec2 uv, float t) {
  vec3 s = vec3(0.0);
  for (int i = 0; i < WAVE_COUNT; i++) {
    vec4 w = uWaves[i];
    float ph = 6.2831853 * dot(w.xy, uv) + w.w * t;
    s.xy += w.xy * cos(ph) * w.z;
    s.z += sin(ph) * w.z;
  }
  return s;
}`;

export const CAUSTIC_VERT = /* glsl */ `
uniform float uTime;
uniform float uFocal;
${WAVES}
varying vec2 vOld, vNew;
void main() {
  vec2 uv = position.xy * 1.5 - 0.25; // overlap the edges so the result tiles
  vec2 s = waveSlope(uv, uTime).xy;
  vOld = uv;
  vNew = uv - s * uFocal;
  gl_Position = vec4(vNew * 2.0 - 1.0, 0.0, 1.0);
}`;

export const CAUSTIC_FRAG = /* glsl */ `
varying vec2 vOld, vNew;
void main() {
  float a = length(dFdx(vOld)) * length(dFdy(vOld));
  float b = length(dFdx(vNew)) * length(dFdy(vNew));
  gl_FragColor = vec4(vec3(min(a / max(b, 1e-9), 14.0)), 1.0);
}`;

/** The surface from below (Snell's window, total internal reflection) or from above. */
export const SURFACE_FRAG = /* glsl */ `
varying vec3 vW;
varying float vZ;
uniform float uTime;
uniform float uWaveTile;
uniform float uSteep;
uniform vec3 uSkyTop, uSkyLow, uSunAir, uSunAirDir;
${WATER_LIGHT}
${WAVES}
vec3 skyRadiance(vec3 d) {
  float h = max(d.y, 0.0);
  vec3 c = mix(uSkyLow, uSkyTop, pow(h, 0.45));
  // Thin cloud, so the window overhead is not a flat disc.
  vec2 q = d.xz / (h + 0.25) * 2.2;
  float cl = sin(q.x * 1.7 + sin(q.y * 2.3)) * sin(q.y * 1.3 + 1.7 * sin(q.x * 0.9)) + 0.5 * sin(q.x * 4.1 + q.y * 3.7 + sin(q.x * 3.0));
  c = mix(c, uSkyLow * 1.25, smoothstep(0.1, 1.1, cl) * 0.7);
  float s = max(dot(d, uSunAirDir), 0.0);
  return c + uSunAir * (pow(s, 900.0) * 14.0 + pow(s, 60.0) * 0.35 + pow(s, 6.0) * 0.06);
}
void main() {
  vec3 v = normalize(vW - cameraPosition);
  vec2 uv = vW.xz / uWaveTile;
  float far = smoothstep(20.0, 160.0, vZ);
  vec2 sl = waveSlope(uv, uTime).xy + waveSlope(uv.yx * 3.0 + 0.31, uTime * 1.7).yx * 0.6 * (1.0 - far);
  sl += waveSlope(mat2(0.8, 0.6, -0.6, 0.8) * uv * 8.0, uTime * 2.6).xy * 0.35 * (1.0 - smoothstep(15.0, 70.0, vZ));
  sl *= uSteep * (1.0 - 0.6 * far);
  vec3 n = normalize(vec3(-sl.x, 1.0, -sl.y));
  vec3 c;
  if (cameraPosition.y < uSurfaceY) {
    vec3 nd = -n;
    float cosI = clamp(dot(-v, nd), 0.0, 1.0);
    vec3 t = refract(v, nd, 1.333);
    float F = 1.0;
    if (dot(t, t) > 0.0) {
      float cosT = clamp(dot(t, n), 0.0, 1.0);
      float rs = (1.333 * cosI - cosT) / (1.333 * cosI + cosT);
      float rp = (cosI - 1.333 * cosT) / (cosI + 1.333 * cosT);
      F = clamp(0.5 * (rs * rs + rp * rp), 0.0, 1.0);
    }
    vec3 r = reflect(v, nd);
    vec3 inside = waterRadiance(r, uSurfaceY) * 0.9;
    c = mix(dot(t, t) > 0.0 ? skyRadiance(t) : vec3(0.0), inside, F);
  } else {
    float cosI = clamp(dot(-v, n), 0.0, 1.0);
    float F = 0.02 + 0.98 * pow(1.0 - cosI, 5.0);
    vec3 r = reflect(v, n);
    r.y = abs(r.y);
    c = mix(waterRadiance(refract(v, n, 0.75), uSurfaceY) * 1.2, skyRadiance(r), F);
  }
  gl_FragColor = vec4(c, vZ);
}`;
