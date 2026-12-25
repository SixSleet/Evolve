import { cos, sin } from './exact';

/** 2D noise that repeats over the unit square, for seamless wrapped worlds. */
function hash(x: number, y: number, seed: number): number {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(seed, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
const mod = (a: number, n: number) => ((a % n) + n) % n;
const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

/** Two numbers for every cell of a grid, worked out once: a whole field of ground asks for them half a million times. */
type Table = (period: number, seed: number) => Float64Array;
const table = (fill: (x: number, y: number, seed: number) => readonly [number, number]): Table => {
  const known = new Map<number, Float64Array>();
  return (period, seed) => {
    const key = seed * 4096 + period;
    let t = known.get(key);
    if (!t) {
      t = new Float64Array(period * period * 2);
      for (let y = 0; y < period; y++) for (let x = 0; x < period; x++) t.set(fill(x, y, seed), (y * period + x) * 2);
      known.set(key, t);
    }
    return t;
  };
};
const slopes = table((x, y, seed) => {
  const a = hash(x, y, seed) * 6.283185307;
  return [cos(a), sin(a)];
});
const points = table((x, y, seed) => [hash(x, y, seed), hash(x, y, seed + 1)]);

/** Gradient noise in about [-1, 1]; `period` cells span the unit square. */
export function perlin2(u: number, v: number, period: number, seed: number): number {
  const x = u * period, y = v * period;
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const g = slopes(period, seed), x0 = mod(xi, period), x1 = mod(xi + 1, period), y0 = mod(yi, period) * period, y1 = mod(yi + 1, period) * period;
  const p = (y0 + x0) * 2, q = (y0 + x1) * 2, r = (y1 + x0) * 2, s = (y1 + x1) * 2;
  const a = fade(xf), b = fade(yf);
  const top = (g[p]! * xf + g[p + 1]! * yf) * (1 - a) + (g[q]! * (xf - 1) + g[q + 1]! * yf) * a;
  const bot = (g[r]! * xf + g[r + 1]! * (yf - 1)) * (1 - a) + (g[s]! * (xf - 1) + g[s + 1]! * (yf - 1)) * a;
  return (top * (1 - b) + bot * b) * 1.5;
}

export function fbm2(u: number, v: number, period: number, octaves: number, seed: number, gain = 0.5): number {
  let sum = 0, amp = 1, norm = 0, p = period;
  for (let o = 0; o < octaves; o++) {
    sum += perlin2(u, v, p, seed + o * 17) * amp;
    norm += amp;
    amp *= gain;
    p *= 2;
  }
  return sum / norm;
}

export function ridged2(u: number, v: number, period: number, octaves: number, seed: number, gain = 0.5): number {
  let sum = 0, amp = 1, norm = 0, p = period;
  for (let o = 0; o < octaves; o++) {
    const n = 1 - Math.abs(perlin2(u, v, p, seed + o * 29));
    sum += n * n * amp;
    norm += amp;
    amp *= gain;
    p *= 2;
  }
  return sum / norm;
}

/** Distance to the nearest feature point, in cells. */
export function worley2(u: number, v: number, period: number, seed: number): number {
  const x = u * period, y = v * period;
  const xi = Math.floor(x), yi = Math.floor(y), t = points(period, seed);
  let best = 9;
  for (let j = -1; j <= 1; j++) {
    const row = mod(yi + j, period) * period;
    for (let i = -1; i <= 1; i++) {
      const c = (row + mod(xi + i, period)) * 2, dx = xi + i + t[c]! - x, dy = yi + j + t[c + 1]! - y, d = dx * dx + dy * dy;
      if (d < best) best = d;
    }
  }
  return Math.sqrt(best);
}

export const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
