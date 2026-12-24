/** The ground as whoever looks down on it needs it: how high everything on it reaches, and how it lies on the whole. */
import type { Vector3 } from 'three';
import { wrap, type Layout } from '../../sim/layout';

const FINE = 200, COARSE = 24;
const cl = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);

/** Values on a square grid that repeats, read with smooth steps between them. */
class Grid {
  readonly v: Float32Array;
  constructor(private readonly n: number, private readonly size: number) {
    this.v = new Float32Array(n * n);
  }
  at(x: number, z: number): number {
    const { n, v, size } = this, u = (x / size + 0.5) * n - 0.5, w = (z / size + 0.5) * n - 0.5, i = Math.floor(u), j = Math.floor(w), a = u - i, b = w - j;
    const m = (k: number) => ((k % n) + n) % n, r0 = m(j) * n, r1 = m(j + 1) * n, c0 = m(i), c1 = m(i + 1);
    return (v[r0 + c0]! * (1 - a) + v[r0 + c1]! * a) * (1 - b) + (v[r1 + c0]! * (1 - a) + v[r1 + c1]! * a) * b;
  }
  /** Each value becomes the mean of those around it. */
  soften(times: number): this {
    const { n, v } = this, m = (k: number) => ((k % n) + n) % n;
    for (let t = 0; t < times; t++) {
      const was = v.slice();
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
        let s = was[j * n + i]! * 2;
        for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) s += was[m(j + b) * n + m(i + a)]!;
        v[j * n + i] = s / 6;
      }
    }
    return this;
  }
}

export class Ground {
  private readonly tops: Grid;
  private readonly country: Grid;

  constructor(readonly layout: Layout) {
    const { field, rocks } = layout, { size } = field, e = size / FINE;
    this.tops = new Grid(FINE, size);
    this.country = new Grid(COARSE, size);
    const { v } = this.tops;
    for (let j = 0; j < FINE; j++) for (let i = 0; i < FINE; i++) v[j * FINE + i] = field.height((i + 0.5) * e - size / 2, (j + 0.5) * e - size / 2);
    for (let j = 0; j < COARSE; j++) for (let i = 0; i < COARSE; i++) {
      let s = 0;
      for (let k = 0; k < 9; k++) s += field.height(((i + (k % 3) / 3 + 0.17) / COARSE - 0.5) * size, ((j + Math.floor(k / 3) / 3 + 0.17) / COARSE - 0.5) * size) / 9;
      this.country.v[j * COARSE + i] = s;
    }
    this.country.soften(2);
    // Nobody disappears under a rock: whoever comes to one goes over it.
    for (const r of rocks) {
      if (r.r < 1) continue;
      const n = Math.ceil(r.r / e) + 1, ci = Math.round((r.x / size + 0.5) * FINE), cj = Math.round((r.z / size + 0.5) * FINE);
      for (let b = -n; b <= n; b++) for (let a = -n; a <= n; a++) {
        const i = (((ci + a) % FINE) + FINE) % FINE, j = (((cj + b) % FINE) + FINE) % FINE;
        const dx = wrap((i + 0.5) * e - size / 2 - r.x, size), dz = wrap((j + 0.5) * e - size / 2 - r.z, size), d2 = dx * dx + dz * dz;
        if (d2 < r.r * r.r) v[j * FINE + i] = Math.max(v[j * FINE + i]!, r.y + r.r * 0.5 + Math.sqrt(r.r * r.r - d2));
      }
    }
    this.tops.soften(1);
  }

  /** The bare ground. */
  floor(x: number, z: number): number {
    return this.layout.field.height(x, z);
  }
  /** The ground, or whatever stands on it. */
  top(x: number, z: number): number {
    return this.tops.at(x, z);
  }
  /** Where somebody walks: on the ground, or over the rock that lies there. */
  stand(x: number, z: number): number {
    const f = this.floor(x, z), t = this.top(x, z);
    return t - f > 0.9 ? t : f;
  }
  /** How a body lies: its height, the slope along it, and how far it bends over a rise. `flex` is 0 for a stiff one, `n` becomes the direction of its back. */
  lie(x: number, z: number, fx: number, fz: number, size: number, n: Vector3, flex = 0): { y: number; climb: number; arch: number } {
    const l = size * 0.36, m = this.stand(x, z), a = this.stand(x + fx * l, z + fz * l), b = this.stand(x - fx * l, z - fz * l);
    const c = this.stand(x - fz * l * 0.5, z + fx * l * 0.5), d = this.stand(x + fz * l * 0.5, z - fx * l * 0.5);
    const climb = cl((a - b) / (2 * l), -1.1, 1.1), roll = cl((c - d) / l, -1.1, 1.1);
    n.set(-fx * climb + fz * roll, 1, -fz * climb - fx * roll).normalize();
    const arch = cl((flex * (a + b - 2 * m)) / (size * 0.1296), -1.6, 1.6), ends = (a + b) / 2 - arch * size * 0.0648;
    return { y: Math.max(m, ends) * 0.6 + ((m + ends) * 0.5 + (c + d) * 0.5) * 0.2, climb, arch };
  }
  /** How high the country lies around here, without its bumps. */
  level(x: number, z: number): number {
    return this.country.at(x, z);
  }
}
