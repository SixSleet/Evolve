import { breathe } from './breath';

/** The shape of a stretch of ground that repeats: world units covered by one period, how finely it is measured, and the height at a point of the unit square. */
export interface Ground {
  size: number;
  res: number;
  shape: (u: number, v: number) => number;
}

/** Periodic terrain heights, shared by the simulation (collision) and the renderer (texture). */
export class Heightfield {
  readonly size: number;
  readonly res: number;
  readonly data: Float32Array;

  constructor(private readonly ground: Ground, whole = true) {
    const { size, res } = ground;
    [this.size, this.res, this.data] = [size, res, new Float32Array(res * res)];
    if (whole) for (let j = 0; j < res; j++) this.row(j);
  }
  /** The same, in pieces that leave room for other work. */
  static async measure(ground: Ground): Promise<Heightfield> {
    const f = new Heightfield(ground, false);
    for (let j = 0; j < f.res; j++) {
      f.row(j);
      await breathe();
    }
    return f;
  }
  private row(j: number): void {
    const { res, shape } = this.ground;
    for (let i = 0; i < res; i++) this.data[j * res + i] = shape(i / res, j / res);
  }

  private at(i: number, j: number): number {
    const n = this.res;
    return this.data[(((j % n) + n) % n) * n + (((i % n) + n) % n)]!;
  }

  height(x: number, z: number): number {
    const u = (x / this.size) * this.res, v = (z / this.size) * this.res;
    const i = Math.floor(u), j = Math.floor(v);
    const a = u - i, b = v - j;
    return (this.at(i, j) * (1 - a) + this.at(i + 1, j) * a) * (1 - b) + (this.at(i, j + 1) * (1 - a) + this.at(i + 1, j + 1) * a) * b;
  }

  /** Upward surface normal. */
  normal(x: number, z: number, out: { x: number; y: number; z: number }): void {
    const e = this.size / this.res;
    const dx = (this.height(x + e, z) - this.height(x - e, z)) / (2 * e);
    const dz = (this.height(x, z + e) - this.height(x, z - e)) / (2 * e);
    const l = 1 / Math.hypot(dx, 1, dz);
    out.x = -dx * l;
    out.y = l;
    out.z = -dz * l;
  }
}
