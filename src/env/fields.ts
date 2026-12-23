/** Terrain shapes for every stage. Pure functions so the headless simulation can use them. */
import { Heightfield } from '../core/heightfield';
import { fbm2, perlin2, ridged2, smoothstep, worley2 } from '../core/tilenoise';

/** Mineral pore in a vent chimney. Units: micrometres. */
export function ventField(): Heightfield {
  return new Heightfield(240, 512, (u, v) => {
    const wu = u + fbm2(u, v, 4, 2, 5) * 0.03;
    const wv = v + fbm2(u, v, 4, 2, 6) * 0.03;
    const base = fbm2(wu, wv, 3, 3, 1) * 13;
    // Chimneys and buttresses: a few steep mounds.
    const d = worley2(wu, wv, 4, 9);
    const mound = Math.pow(Math.max(0, 1 - d * 1.75), 2.1) * 46;
    // Botryoidal crust: overlapping rounded mineral domes.
    const dome = (p: number, s: number) => Math.sqrt(Math.max(0, 1 - Math.min(1, worley2(wu, wv, p, s) ** 2 * 1.3)));
    const crust = dome(17, 21) * 3.4 + dome(41, 31) * 1.25;
    const crack = Math.pow(1 - Math.abs(perlin2(wu, wv, 7, 41)), 9) * -4.5;
    return base + mound + crust * (0.6 + 0.4 * smoothstep(-6, 14, base)) + crack + ridged2(u, v, 30, 2, 51) * 0.7;
  });
}
