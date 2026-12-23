/** Which parts of a stage a line has seen. One cell of the chart is about eight world units wide. */
export const CHART = 32;

export const blankChart = (): Uint8Array => new Uint8Array(CHART * CHART);

/** Marks everything within `r` of a point as seen. Returns whether any of it is new. */
export function see(chart: Uint8Array, tile: number, x: number, z: number, r: number): boolean {
  const s = tile / CHART, n = Math.ceil(r / s), ci = Math.floor(x / s), cj = Math.floor(z / s);
  let fresh = false;
  for (let j = cj - n; j <= cj + n; j++)
    for (let i = ci - n; i <= ci + n; i++) {
      if (Math.hypot((i + 0.5) * s - x, (j + 0.5) * s - z) > r) continue;
      const k = cellOf(i, j);
      if (!chart[k]) {
        chart[k] = 1;
        fresh = true;
      }
    }
  return fresh;
}
const cellOf = (i: number, j: number): number => (((j % CHART) + CHART) % CHART) * CHART + (((i % CHART) + CHART) % CHART);
export const seenAt = (chart: Uint8Array, tile: number, x: number, z: number): boolean => !!chart[cellOf(Math.floor((x / tile) * CHART), Math.floor((z / tile) * CHART))];
/** 0..1 */
export const seenShare = (chart: Uint8Array): number => chart.reduce((a, b) => a + b, 0) / chart.length;

/** Four cells to a letter, for the save. */
export function pack(chart: Uint8Array): string {
  let out = '';
  for (let i = 0; i < chart.length; i += 4) out += (chart[i]! | (chart[i + 1]! << 1) | (chart[i + 2]! << 2) | (chart[i + 3]! << 3)).toString(16);
  return out;
}
export function unpack(text: unknown): Uint8Array {
  const out = blankChart();
  if (typeof text !== 'string' || text.length !== out.length / 4 || /[^0-9a-f]/.test(text)) return out;
  for (let i = 0; i < out.length; i++) out[i] = (parseInt(text[i >> 2]!, 16) >> (i & 3)) & 1;
  return out;
}
