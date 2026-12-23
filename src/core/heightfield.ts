/** Periodic terrain heights, shared by the simulation (collision) and the renderer (texture). */
export class Heightfield {
  readonly data: Float32Array;
  constructor(
    /** World units covered by one period. */
    readonly size: number,
    readonly res: number,
    shape: (u: number, v: number) => number,
  ) {
    this.data = new Float32Array(res * res);
    for (let j = 0; j < res; j++) for (let i = 0; i < res; i++) this.data[j * res + i] = shape(i / res, j / res);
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
