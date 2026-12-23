/** 2D noise that repeats over the unit square, for seamless wrapped worlds. */
function hash(x: number, y: number, seed: number): number {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(seed, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
const mod = (a: number, n: number) => ((a % n) + n) % n;
const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

/** Gradient noise in about [-1, 1]; `period` cells span the unit square. */
export function perlin2(u: number, v: number, period: number, seed: number): number {
  const x = u * period, y = v * period;
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const g = (i: number, j: number) => {
    const a = hash(mod(xi + i, period), mod(yi + j, period), seed) * 6.283185307;
    return Math.cos(a) * (xf - i) + Math.sin(a) * (yf - j);
  };
  const a = fade(xf), b = fade(yf);
  const top = g(0, 0) * (1 - a) + g(1, 0) * a;
  const bot = g(0, 1) * (1 - a) + g(1, 1) * a;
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
  const xi = Math.floor(x), yi = Math.floor(y);
  let best = 9;
  for (let j = -1; j <= 1; j++)
    for (let i = -1; i <= 1; i++) {
      const cx = mod(xi + i, period), cy = mod(yi + j, period);
      const dx = xi + i + hash(cx, cy, seed) - x;
      const dy = yi + j + hash(cx, cy, seed + 1) - y;
      best = Math.min(best, dx * dx + dy * dy);
    }
  return Math.sqrt(best);
}

export const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
