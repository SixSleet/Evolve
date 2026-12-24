/** The passes of a leap through time: haze that closes in, and one picture that grows out of another. */

/**
 * Haze that starts just behind the body. `tHaze` is the picture itself, blurred until only its colours
 * are left, so that the haze always belongs to the place.
 */
export const VEIL = /* glsl */ `
uniform sampler2D tScene, tHaze;
/** Where it starts, and how far you see into it. */
uniform vec2 uVeil;
varying vec2 vUv;
void main() {
  vec4 s = texture2D(tScene, vUv);
  float z = max(s.a - uVeil.x, 0.0) / uVeil.y;
  gl_FragColor = vec4(mix(texture2D(tHaze, vUv).rgb, s.rgb, exp(-z * z)), s.a);
}`;

/** The old picture gives way to the new one: the haze and the ground evenly, the body from head to tail with a ragged edge. */
export const TURN = /* glsl */ `
uniform sampler2D tOld, tNew;
uniform float uK, uAspect, uNear;
/** The body on the screen: its middle, and half its length towards the head in image heights. */
uniform vec4 uBody;
varying vec2 vUv;
float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
/** Several sizes on top of each other, each turned a little, so that no grid shows. */
float ragged(vec2 p) {
  const mat2 m = mat2(1.62, 1.22, -1.22, 1.62);
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++, p = m * p + 3.7, a *= 0.55) s += a * noise(p);
  return s / 1.05;
}
void main() {
  vec4 a = texture2D(tOld, vUv), b = texture2D(tNew, vUv);
  vec2 p = (vUv - uBody.xy) * vec2(uAspect, 1.0);
  float reach = max(length(uBody.zw), 0.05);
  float along = clamp(dot(p, uBody.zw) / (reach * reach), -1.0, 1.0);
  float turn = 0.5 - 0.3 * along + 0.7 * (ragged(p * 3.4 / reach + 7.0) - 0.5);
  float change = smoothstep(turn - 0.2, turn + 0.2, uK * 1.7 - 0.35);
  // The new body, and not the ground around it.
  float body = smoothstep(uNear * 1.5, uNear, b.a) * smoothstep(1.25, 0.9, length(p - uBody.zw * along * 0.6) / reach);
  gl_FragColor = mix(a, b, mix(smoothstep(0.0, 1.0, uK), change, body));
}`;
