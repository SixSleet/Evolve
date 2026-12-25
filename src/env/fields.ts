/** Terrain shapes for every stage. Pure functions so the headless simulation can use them. */
import { pow, sin } from '../core/exact';
import type { Ground } from '../core/heightfield';
import { fbm2, perlin2, ridged2, smoothstep, worley2 } from '../core/tilenoise';

/** Mineral pore in a vent chimney. Units: micrometres. */
export function ventField(): Ground {
  return { size: 240, res: 512, shape: (u, v) => {
    const wu = u + fbm2(u, v, 4, 2, 5) * 0.03;
    const wv = v + fbm2(u, v, 4, 2, 6) * 0.03;
    const base = fbm2(wu, wv, 3, 3, 1) * 13;
    // Chimneys and buttresses: a few steep mounds.
    const d = worley2(wu, wv, 4, 9);
    const mound = pow(Math.max(0, 1 - d * 1.75), 2.1) * 46;
    // Botryoidal crust: overlapping rounded mineral domes.
    const dome = (p: number, s: number) => Math.sqrt(Math.max(0, 1 - Math.min(1, pow(worley2(wu, wv, p, s), 2) * 1.3)));
    const crust = dome(17, 21) * 3.4 + dome(41, 31) * 1.25;
    const crack = pow(1 - Math.abs(perlin2(wu, wv, 7, 41)), 9) * -4.5;
    return base + mound + crust * (0.6 + 0.4 * smoothstep(-6, 14, base)) + crack + ridged2(u, v, 30, 2, 51) * 0.7;
  } };
}

/** Shallow reef: rippled sand channels between low mounds. Unit-free; the caller picks the tile size. */
export function reefField(size = 260): Ground {
  return { size, res: 512, shape: (u, v) => {
    const k = size / 260;
    const wu = u + fbm2(u, v, 3, 2, 61) * 0.05;
    const wv = v + fbm2(u, v, 3, 2, 62) * 0.05;
    const base = fbm2(wu, wv, 2, 3, 63) * 9;
    const d = worley2(wu, wv, 3, 64);
    const mound = smoothstep(0.62, 0.12, d) * (9 + 5 * fbm2(u, v, 5, 3, 65));
    const lump = Math.max(0, fbm2(u, v, 14, 3, 66)) * 3.4 * smoothstep(1, 6, mound);
    // Wave ripples: crests run across the swell and fork where the noise bends them.
    const phase = (wv * 34 + fbm2(u, v, 5, 2, 67) * 1.3) * Math.PI * 2;
    const ripple = pow(1 - Math.abs(sin(phase)), 1.4) * 0.42 * smoothstep(3.5, 0.5, mound);
    return (base + mound + lump + ripple) * k;
  } };
}

/** Microbial mat: a felt of filaments with cones and torn, rolled edges. Units: micrometres. */
export function matField(): Ground {
  return { size: 240, res: 512, shape: (u, v) => {
    const wu = u + fbm2(u, v, 4, 2, 105) * 0.04;
    const wv = v + fbm2(u, v, 4, 2, 106) * 0.04;
    const base = fbm2(wu, wv, 3, 3, 101) * 11;
    // Cones: threads that climb towards the light pull the mat up into peaks.
    const d = worley2(wu, wv, 5, 109);
    const cone = pow(Math.max(0, 1 - d * 1.5), 1.7) * 26;
    // Hollows where the mat has torn: dark, still and free of oxygen.
    const t = worley2(wu, wv, 3, 110);
    const pit = smoothstep(0.42, 0.12, t) * -13;
    const felt = Math.abs(perlin2(wu, wv, 31, 107)) * 1.7 + Math.abs(perlin2(wu, wv, 67, 108)) * 0.8;
    return base + cone + pit + felt;
  } };
}

/** Floor of the pore space under a layer of sand grains. One unit is ten micrometres. */
export function grainField(): Ground {
  return { size: 250, res: 512, shape: (u, v) => {
    const base = fbm2(u, v, 3, 3, 121) * 7;
    const d = worley2(u, v, 9, 122);
    // Half-buried grains.
    const bed = Math.sqrt(Math.max(0, 1 - Math.min(1, d * d * 1.15))) * 9;
    return base + bed + fbm2(u, v, 24, 3, 123) * 1.2;
  } };
}

/** Ediacaran mat ground: "elephant skin" wrinkles over gentle ripples. One unit is two millimetres. */
export function matgroundField(): Ground {
  return { size: 260, res: 512, shape: (u, v) => {
    const wu = u + fbm2(u, v, 3, 2, 141) * 0.05;
    const wv = v + fbm2(u, v, 3, 2, 142) * 0.05;
    const base = fbm2(wu, wv, 2, 3, 143) * 5;
    const ripple = sin((wv * 9 + fbm2(u, v, 4, 2, 144) * 0.9) * Math.PI * 2) * 1.5;
    const wrinkle = pow(1 - Math.abs(perlin2(wu, wv, 46, 145)), 5) * 0.55 + pow(1 - Math.abs(perlin2(wu, wv, 23, 146)), 6) * 0.7;
    return base + ripple + wrinkle;
  } };
}

/** Cambrian shelf: soft mud, low hummocks, a few channels. One unit is one centimetre. */
export function shelfField(): Ground {
  return { size: 260, res: 512, shape: (u, v) => {
    const wu = u + fbm2(u, v, 3, 2, 161) * 0.05;
    const wv = v + fbm2(u, v, 3, 2, 162) * 0.05;
    const base = fbm2(wu, wv, 2, 3, 163) * 9;
    const channel = pow(1 - Math.abs(perlin2(wu, wv, 3, 164)), 6) * -8;
    const bumps = fbm2(u, v, 17, 3, 165) * 1.1;
    const pits = smoothstep(0.35, 0.1, worley2(u, v, 21, 166)) * -0.5;
    return base + channel + bumps + pits;
  } };
}

/**
 * River delta. Water level is y = 0. A deep channel runs along z near x = 0; the bank rises
 * through mudflats with pools to the first forest around x = size / 2.
 */
export function deltaField(size = 300): Ground {
  return { size, res: 512, shape: (u, v) => {
    const bend = sin(v * Math.PI * 2) * 0.05 + fbm2(u, v, 3, 2, 181) * 0.05;
    const d = Math.abs(((u + bend + 0.5) % 1 + 1) % 1 - 0.5) * 2; // 0 mid-channel, 1 mid-forest
    const channel = -13 * smoothstep(0.42, 0.08, d);
    const flat = 2.6 * smoothstep(0.3, 0.62, d) + 6.5 * smoothstep(0.6, 0.95, d);
    // Tidal creeks and pools cut into the mud.
    const creek = pow(1 - Math.abs(perlin2(u + bend, v, 5, 183)), 7) * -3.4 * smoothstep(0.2, 0.45, d) * smoothstep(0.86, 0.66, d);
    const pool = smoothstep(0.34, 0.12, worley2(u, v, 7, 184)) * -2.2 * smoothstep(0.3, 0.45, d) * smoothstep(0.8, 0.62, d);
    const lump = fbm2(u, v, 12, 3, 185) * (0.5 + 0.9 * smoothstep(0.5, 0.9, d));
    return -1.6 + channel + flat + creek + pool + lump;
  } };
}
