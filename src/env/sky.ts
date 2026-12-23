/** GLSL for the air: sky, clouds, sun, and the hazy edge of a distant forest. The same function is seen directly, in reflections and through the haze. */
export const SKY = /* glsl */ `
uniform vec3 uSkyTop, uSkyLow, uSunAir, uSunAirDir, uWood;
uniform float uTime, uStars;
float skyHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float skyNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(skyHash(i), skyHash(i + vec2(1, 0)), f.x), mix(skyHash(i + vec2(0, 1)), skyHash(i + 1.0), f.x), f.y);
}
float skyFbm(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { s += a * skyNoise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.1; a *= 0.5; }
  return s;
}
/** Crowns of trees far away: how high they reach in this direction (tangent of the angle). */
float crowns(vec2 a, float scale, float seed) {
  vec2 p = a * scale + seed;
  float stands = skyFbm(p), tree = skyNoise(p * 13.0), other = skyNoise(p * 24.0 + 5.0), twig = skyNoise(p * 71.0);
  return 0.045 + 0.06 * stands + 0.032 * tree * tree + 0.02 * other + 0.008 * twig;
}
vec3 skyAt(vec3 d) {
  float h = max(d.y, 0.0), s = max(dot(d, uSunAirDir), 0.0);
  vec3 c = mix(uSkyLow, uSkyTop, pow(h, 0.52));
  c += uSunAir * (pow(s, 90.0) * 0.12 + pow(s, 6.0) * 0.05);
  if (uStars > 0.01) {
    vec2 g = d.xz / (h + 0.6) * 90.0;
    c += uStars * 0.5 * step(0.985, skyHash(floor(g))) * smoothstep(0.35, 0.0, length(fract(g) - 0.5)) * skyHash(floor(g) + 7.0);
  }
  c += uSunAir * smoothstep(0.99985, 0.99995, s) * 9.0;
  // Fair-weather cloud, lit from the side of the sun.
  vec2 q = d.xz / (h + 0.2) * 0.95 + uTime * 0.003;
  float n = skyFbm(q), m = skyFbm(q + uSunAirDir.xz * 0.22);
  float k = smoothstep(0.46, 0.72, n) * smoothstep(0.03, 0.22, h);
  vec3 cloud = mix(uSkyTop * 0.5 + uSkyLow * 0.42, uSkyLow * 1.12 + uSunAir * 0.055, clamp((n - m) * 3.0 + 0.55, 0.0, 1.0));
  c = mix(c, cloud, k * 0.88);
  // Two rows of forest, the nearer one darker, with mist lying at their feet.
  float e = d.y / max(length(d.xz), 1e-3);
  vec2 a = normalize(d.xz + 1e-5);
  float far = crowns(a, 7.0, 4.0) * 0.8 + 0.03, near = crowns(a, 5.0, 19.0);
  c = mix(c, mix(uWood, uSkyLow, 0.74), smoothstep(far + 0.004, far - 0.004, e));
  c = mix(c, mix(uWood, uSkyLow, 0.46), smoothstep(near + 0.003, near - 0.003, e));
  c = mix(c, uSkyLow * 0.86 + uSunAir * 0.01, smoothstep(0.075, -0.01, e) * 0.72);
  return c;
}`;

export const SKY_BACKGROUND = /* glsl */ `
varying vec2 vUv;
uniform mat4 uInvProj, uCamWorld;
${SKY}
void main() {
  vec4 v = uInvProj * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
  gl_FragColor = vec4(skyAt(normalize((uCamWorld * vec4(normalize(v.xyz / v.w), 0.0)).xyz)), FAR_DEPTH);
}`;

/** Haze: clear close by, and at the end of the world nothing is left but the sky behind it. */
export const AIR_MEDIUM = /* glsl */ `
varying vec2 vUv;
uniform sampler2D tScene;
uniform mat4 uInvProj, uCamWorld;
uniform float uReach;
${SKY}
void main() {
  vec4 s = texture2D(tScene, vUv);
  if (!(s.r + s.g + s.b < 1e4)) s = vec4(0.0, 0.0, 0.0, s.a);
  s.a = s.a < 1e4 ? max(s.a, 0.02) : FAR_DEPTH;
  vec3 c = s.rgb;
  if (s.a < FAR_DEPTH * 0.99) {
    vec4 v = uInvProj * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
    vec3 vd = normalize(v.xyz / v.w);
    float dist = s.a / max(-vd.z, 0.05);
    float f = 1.0 - exp(-pow(dist / uReach, 2.1));
    if (f > 0.004) c = mix(c, skyAt(normalize((uCamWorld * vec4(vd, 0.0)).xyz)), f);
  }
  gl_FragColor = vec4(c, s.a);
}`;
