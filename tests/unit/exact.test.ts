import { describe, expect, it } from 'vitest';
import { atan2, cos, hypot, pow, sin } from '../../src/core/exact';
import { Rng } from '../../src/core/rng';

const rng = new Rng(4), many = (n: number, f: () => void) => { for (let i = 0; i < n; i++) f(); };

describe('math that is the same everywhere', () => {
  it('agrees with the usual one to twelve digits', () => {
    many(20000, () => {
      const x = rng.range(-4000, 4000), y = rng.range(-90, 90), z = rng.range(-90, 90), b = rng.range(0.02, 30), e = rng.range(-3, 3);
      expect(Math.abs(sin(x) - Math.sin(x))).toBeLessThan(1e-12);
      expect(Math.abs(cos(x) - Math.cos(x))).toBeLessThan(1e-12);
      expect(Math.abs(atan2(y, z) - Math.atan2(y, z))).toBeLessThan(1e-14);
      expect(Math.abs(hypot(y, z) - Math.hypot(y, z))).toBeLessThan(1e-13);
      expect(Math.abs(pow(b, e) / b ** e - 1)).toBeLessThan(1e-13);
    });
  });
  it('knows the corners', () => {
    expect([sin(0), cos(0), atan2(0, 0), atan2(0, -1), atan2(1, 0), atan2(-1, 0), pow(0, 0.5), pow(0, 0), pow(7, 1), pow(3, 2)]).toEqual([0, 1, 0, Math.PI, Math.PI / 2, -Math.PI / 2, 0, 1, 7, 9]);
  });
  /** What a change here would break: two versions of the game that no longer agree. */
  it('gives exactly these numbers', () => {
    let h = 0;
    const r = new Rng(9), bits = new DataView(new ArrayBuffer(8));
    many(5000, () => {
      for (const v of [sin(r.range(-99, 99)), cos(r.range(-99, 99)), atan2(r.range(-9, 9), r.range(-9, 9)), pow(r.range(0.1, 9), r.range(-2, 2))]) {
        bits.setFloat64(0, v);
        h = Math.imul(h ^ bits.getUint32(0), 16777619) ^ bits.getUint32(4);
      }
    });
    expect(h >>> 0).toMatchInlineSnapshot(`1682270196`);
  });
});
