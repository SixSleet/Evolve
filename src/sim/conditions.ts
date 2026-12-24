/** Physics and chemistry of each place, as pure functions of position and time. */
import type { Heightfield } from '../core/heightfield';
import { wrap, type Layout, type Plume } from './layout';
import type { Stage } from './stages';

export interface Conditions {
  /** Degrees Celsius. */
  temperature: number;
  /** Hydrogen or another chemical fuel, 0..1. */
  fuel: number;
  /** Sunlight, 0..1. */
  light: number;
  /** Ultraviolet, 0..1. */
  uv: number;
  /** Dissolved oxygen, 0..1.5. */
  oxygen: number;
  flowX: number;
  flowY: number;
  flowZ: number;
  /** 1 under water, 0 in air. */
  water: number;
}

/** What an event does to the water for a while. Strengths run from 0 to 1. */
export interface Turn {
  /** One vent gives off more. */
  pulse?: { plume: Plume; k: number };
  /** Mud lies on the mat: no light, and soon no oxygen either. */
  lid?: { x: number; z: number; r: number; k: number };
  rain?: number;
}

export interface Clock {
  /** Seconds since this generation began. */
  t: number;
  /** 0 midnight, 0.5 noon. */
  day: number;
  /** Height of the sun, -1..1. */
  sun: number;
  /** How far through the stage the line is, 0..1. */
  age: number;
  turn?: Turn;
}

export const blank = (): Conditions => ({ temperature: 20, fuel: 0, light: 1, uv: 0, oxygen: 1, flowX: 0, flowY: 0, flowZ: 0, water: 1 });

export function clockAt(stage: Stage, t: number, age: number, start = 0.3): Clock {
  const day = stage.day ? (t / stage.day + start) % 1 : 0.5;
  return { t, day, sun: stage.day ? -Math.cos(day * Math.PI * 2) : 1, age };
}

/**
 * Water without oxygen wells up from the deep, never while the reef is young, then in pulses that grow worse with time.
 * Returns the height it reaches and its strength.
 */
export function deadWater(t: number, age: number): { line: number; pulse: number } {
  const pulse = Math.max(0, (Math.sin(t * 0.045 - 1.1) - 0.4) / 0.6) * smooth(0.25, 0.9, age);
  return { line: -6 + 40 * pulse, pulse };
}

/** Vents open and die back. Late in the stage the whole field is cooling. */
export function plumeStrength(p: Plume, t: number, age: number): number {
  const s = Math.sin((t / p.period) * Math.PI * 2 + p.phase + 1.2);
  return Math.min(1, Math.max(0.12, 0.72 + 0.55 * s)) * (1 - 0.3 * age);
}

/** How strong a vent is right now, events included. */
export const strengthNow = (p: Plume, c: Clock): number => plumeStrength(p, c.t, c.age) * (c.turn?.pulse?.plume === p ? 1 + 0.9 * c.turn.pulse.k : 1);

/** The column leans and wanders more the higher it rises. */
export function plumeAxis(p: Plume, h: number, t: number): [number, number] {
  const a = Math.max(0, h) * 0.16;
  return [p.x + a * Math.sin(t * 0.11 + p.phase + h * 0.045), p.z + a * Math.cos(t * 0.09 + p.phase * 1.7 + h * 0.038)];
}

const smooth = (a: number, b: number, x: number) => {
  const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

export function sample(stage: Stage, layout: Layout, c: Clock, x: number, y: number, z: number, out: Conditions): Conditions {
  const field: Heightfield = layout.field;
  const floor = field.height(x, z);
  const h = y - floor;
  const daylight = Math.max(0, c.sun);
  out.water = 1;
  out.flowX = out.flowY = out.flowZ = 0;
  out.fuel = 0;
  out.uv = 0;
  switch (stage.id) {
    case 'vent': {
      let fuel = 0.012, heat = 0, lift = 0;
      for (const p of layout.plumes) {
        const base = field.height(p.x, p.z);
        const up = Math.max(0, y - base);
        const [ax, az] = plumeAxis(p, up, c.t);
        const dx = wrap(x - ax, field.size), dz = wrap(z - az, field.size);
        const w = p.width * (1 + 0.022 * up);
        const r2 = (dx * dx + dz * dz) / (w * w);
        if (r2 > 14) continue;
        const s = strengthNow(p, c);
        const fade = 1 / (1 + up * 0.012);
        fuel += s * fade * Math.exp(-r2 * 0.62);
        // Heat stays in the core and fades with height faster than hydrogen does.
        heat += s * Math.exp(-r2 * 2.6) / (1 + up * 0.03);
        lift += s * Math.exp(-r2);
      }
      out.fuel = Math.min(1, fuel);
      out.temperature = 34 + 92 * Math.min(1.15, heat) + 12 * out.fuel;
      out.flowY = lift * 1.7;
      out.light = 0.05 + 0.13 * Math.min(1, heat);
      out.oxygen = 0;
      // Above the pore the open ocean begins.
      out.fuel *= 1 - smooth(46, 66, y);
      break;
    }
    case 'mat': {
      const top = smooth(-12, 30, y);
      const depth = Math.exp(-(stage.ceiling - y) * 0.021);
      out.light = daylight * (0.12 + 0.88 * depth) * smooth(-14, 3, y);
      out.uv = Math.max(0, c.sun) * smooth(24, 58, y);
      // The mat makes oxygen by day; it lingers near the surface and never reaches the hollows.
      const made = Math.max(0, Math.sin((c.day - 0.3) * Math.PI * 2)) * 0.75 + daylight * 0.5;
      const near = Math.exp(-Math.max(0, h) * 0.035);
      out.oxygen = (0.1 + (0.5 + 0.75 * c.age) * made * near) * (0.12 + 0.88 * smooth(-12, 4, y)) + 0.16 * c.age * top;
      out.fuel = 0.5 * smooth(2, -9, y) + 0.1 * Math.exp(-h * 0.2);
      out.temperature = 24;
      out.flowX = 0.5 * Math.sin(c.t * 0.5) * top;
      const lid = c.turn?.lid;
      if (lid) {
        const k = lid.k * smooth(lid.r, lid.r * 0.72, Math.hypot(wrap(x - lid.x, field.size), wrap(z - lid.z, field.size))) * smooth(17, 9, h);
        out.oxygen *= 1 - k;
        out.light *= 1 - 0.85 * k;
      }
      break;
    }
    case 'sand': {
      const depth = Math.exp(-(stage.ceiling - y) * 0.019);
      out.light = daylight * (0.1 + 0.9 * depth);
      out.uv = daylight * smooth(48, 72, y) * 0.6;
      out.oxygen = 0.8;
      out.temperature = 18;
      // Waves overhead push water back and forth through the grains.
      const surge = Math.sin(c.t * 0.75) * (0.25 + 0.75 * smooth(4, 50, y));
      out.flowX = 1.5 * surge;
      out.flowY = 0.25 * Math.cos(c.t * 0.75) * smooth(4, 50, y);
      if (y > stage.ceiling - 1.6) out.water = 0;
      break;
    }
    case 'seafloor': {
      out.light = daylight * 0.8;
      out.oxygen = 0.46 - 0.05 * c.age + 0.06 * smooth(4, 40, h);
      out.temperature = 12;
      out.flowX = 0.5 * Math.sin(c.t * 0.4);
      break;
    }
    case 'cambrian': {
      out.light = 0.12 + 0.88 * daylight;
      out.oxygen = 0.82 + 0.1 * smooth(0, 30, h);
      out.temperature = 20;
      out.flowX = 0.35 * Math.sin(c.t * 0.35);
      break;
    }
    case 'reef': {
      out.light = 0.1 + 0.9 * daylight;
      const { line, pulse } = deadWater(c.t, c.age);
      // Waves stir air into the topmost layer, so there is always something left to breathe up there.
      out.oxygen = 1 - 0.8 * smooth(line + 6, line - 8, y) * smooth(0, 0.12, pulse) * (1 - 0.75 * smooth(stage.ceiling - 9, stage.ceiling - 4, y));
      out.temperature = 25;
      out.flowX = 0.5 * Math.sin(c.t * 0.45);
      break;
    }
    case 'delta': {
      out.water = y < 0.05 ? 1 : 0;
      out.light = 0.08 + 0.92 * daylight;
      out.oxygen = 0.66 - 0.2 * daylight + 0.16 * smooth(-2, -10, floor);
      out.temperature = 24 + 11 * daylight;
      out.flowZ = out.water ? 0.8 * smooth(-3, -11, floor) : 0;
      const rain = c.turn?.rain ?? 0;
      out.light *= 1 - 0.42 * rain;
      out.temperature -= 6 * rain;
      break;
    }
  }
  return out;
}
