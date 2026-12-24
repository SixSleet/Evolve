import * as THREE from 'three';
import type { WaterSpec } from '../gfx/water';
import type { Clock } from '../sim/conditions';

const smooth = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const DUSK = new THREE.Color(1, 0.52, 0.26), MOON = new THREE.Color(0.5, 0.68, 1), WHITE = new THREE.Color(1, 1, 1);
const warm = new THREE.Color();

/**
 * Moves the sun from east to west and colours everything it lights. After it has set, the moon takes over from the other side.
 * Returns how much light comes from all around, and how far the sky has woken up.
 */
export function daytime(c: Clock, spec: WaterSpec, base: Omit<WaterSpec, 'sun' | 'surfaceY'>, noon: number): { amb: number; glow: number } {
  const day = smooth(-0.04, 0.34, c.sun), glow = smooth(-0.14, 0.5, c.sun);
  const night = c.sun < -0.03;
  const a = (c.day - 0.25) * Math.PI * 2;
  const h = night ? 0.62 : Math.max(0.05, c.sun) * noon;
  const side = Math.sqrt(1 - h * h);
  spec.sun = night ? [-0.6 * side, h, 0.8 * side] : [Math.cos(a) * side * 0.85, h, (-0.35 - 0.4 * (1 - Math.abs(Math.cos(a)))) * side];
  warm.setRGB(1, 1, 1).lerp(DUSK, (1 - smooth(0.08, 0.62, c.sun)) * 0.8);
  if (night) spec.sunColor.copy(base.sunColor).multiply(MOON).multiplyScalar(0.15 * smooth(-0.03, -0.3, c.sun));
  else spec.sunColor.copy(base.sunColor).multiply(warm).multiplyScalar(day);
  // Brighter than a real night: you have to see who is coming.
  const amb = 0.16 + 0.84 * glow;
  spec.deep.copy(base.deep).multiplyScalar(amb);
  spec.up.copy(base.up).multiplyScalar(amb);
  if (!night) spec.up.multiply(warm.lerp(WHITE, 0.45));
  spec.skyTop.copy(base.skyTop).multiplyScalar(0.07 + 0.93 * glow);
  spec.skyLow.copy(base.skyLow).multiplyScalar(0.07 + 0.93 * glow);
  if (!night) spec.skyLow.multiply(warm);
  return { amb, glow };
}
