import * as THREE from 'three';

/**
 * Tileable 3D noise volume shared by every micro-scale shader.
 *   R: gradient fBm (cytoplasm density)
 *   G: large soft cells (inverted Worley)
 *   B: small sharp cells (granules, ribosomes)
 *   A: ridged filaments (nucleoid, cytoskeleton)
 */
const SIZE = 64;

function hash3(x: number, y: number, z: number, seed: number): number {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647) ^ Math.imul(seed, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967295;
}

const GRAD: ReadonlyArray<readonly [number, number, number]> = [
  [1, 1, 0], [-1, 1, 0], [1, -1, 0], [-1, -1, 0], [1, 0, 1], [-1, 0, 1],
  [1, 0, -1], [-1, 0, -1], [0, 1, 1], [0, -1, 1], [0, 1, -1], [0, -1, -1],
];

const mod = (a: number, n: number) => ((a % n) + n) % n;

function perlin(x: number, y: number, z: number, period: number, seed: number): number {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = x - xi, yf = y - yi, zf = z - zi;
  const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
  const u = fade(xf), v = fade(yf), w = fade(zf);
  let acc = 0;
  for (let c = 0; c < 8; c++) {
    const i = c & 1, j = (c >> 1) & 1, k = (c >> 2) & 1;
    const g = GRAD[Math.floor(hash3(mod(xi + i, period), mod(yi + j, period), mod(zi + k, period), seed) * 11.999)]!;
    const d = g[0] * (xf - i) + g[1] * (yf - j) + g[2] * (zf - k);
    acc += d * (i ? u : 1 - u) * (j ? v : 1 - v) * (k ? w : 1 - w);
  }
  return acc;
}

function worley(x: number, y: number, z: number, period: number, seed: number): number {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  let best = 9;
  for (let k = -1; k <= 1; k++)
    for (let j = -1; j <= 1; j++)
      for (let i = -1; i <= 1; i++) {
        const cx = xi + i, cy = yi + j, cz = zi + k;
        const mx = mod(cx, period), my = mod(cy, period), mz = mod(cz, period);
        const dx = cx + hash3(mx, my, mz, seed) - x;
        const dy = cy + hash3(mx, my, mz, seed + 1) - y;
        const dz = cz + hash3(mx, my, mz, seed + 2) - z;
        const d = dx * dx + dy * dy + dz * dz;
        if (d < best) best = d;
      }
  return Math.sqrt(best);
}

let volume: THREE.Data3DTexture | null = null;

export function noiseVolume(): THREE.Data3DTexture {
  if (volume) return volume;
  const data = new Uint8Array(SIZE ** 3 * 4);
  const to8 = (v: number) => Math.max(0, Math.min(255, Math.round(v * 255)));
  let o = 0;
  for (let z = 0; z < SIZE; z++)
    for (let y = 0; y < SIZE; y++)
      for (let x = 0; x < SIZE; x++) {
        const u = x / SIZE, v = y / SIZE, w = z / SIZE;
        const fbm =
          perlin(u * 4, v * 4, w * 4, 4, 11) * 0.55 +
          perlin(u * 8, v * 8, w * 8, 8, 12) * 0.3 +
          perlin(u * 16, v * 16, w * 16, 16, 13) * 0.15;
        const ridge =
          (1 - Math.abs(perlin(u * 6, v * 6, w * 6, 6, 21)) * 2.2) * 0.65 +
          (1 - Math.abs(perlin(u * 12, v * 12, w * 12, 12, 22)) * 2.2) * 0.35;
        data[o++] = to8(fbm * 0.9 + 0.5);
        data[o++] = to8(1 - worley(u * 5, v * 5, w * 5, 5, 31));
        data[o++] = to8(1 - worley(u * 11, v * 11, w * 11, 11, 41) * 1.15);
        data[o++] = to8(ridge);
      }
  volume = new THREE.Data3DTexture(data, SIZE, SIZE, SIZE);
  volume.format = THREE.RGBAFormat;
  volume.type = THREE.UnsignedByteType;
  volume.minFilter = THREE.LinearMipmapLinearFilter;
  volume.magFilter = THREE.LinearFilter;
  volume.wrapS = volume.wrapT = volume.wrapR = THREE.RepeatWrapping;
  volume.generateMipmaps = true;
  volume.needsUpdate = true;
  return volume;
}
