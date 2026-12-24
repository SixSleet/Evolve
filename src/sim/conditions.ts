/** What the scenery goes by: the time of day, how strong a vent is, and what is happening to the ground right now. */
import type { Jet } from './jets';
import type { Plume } from './layout';

/** What an event does for a while. Strengths run from 0 to 1. */
export interface Turn {
  rain?: number;
  /** Hot fluid that breaks out of the ground. */
  jets?: readonly Jet[];
}

export interface Clock {
  /** Seconds. */
  t: number;
  /** 0 midnight, 0.5 noon. */
  day: number;
  /** Height of the sun, -1..1. */
  sun: number;
  /** How far through its time a place is, 0..1. */
  age: number;
  turn?: Turn;
}

/**
 * Water without oxygen wells up from the deep, never while the reef is young, then in pulses that grow worse with time.
 * Returns the height it reaches and its strength.
 */
export function deadWater(t: number, age: number): { line: number; pulse: number } {
  const pulse = Math.max(0, (Math.sin(t * 0.045 - 1.1) - 0.4) / 0.6) * smooth(0.25, 0.9, age);
  return { line: -6 + 40 * pulse, pulse };
}

/** Vents open and die back. How strong one is right now. */
export function strengthNow(p: Plume, { t, age }: Clock): number {
  const s = Math.sin((t / p.period) * Math.PI * 2 + p.phase + 1.2);
  return Math.min(1, Math.max(0.12, 0.72 + 0.55 * s)) * (1 - 0.3 * age);
}

const smooth = (a: number, b: number, x: number) => {
  const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return k * k * (3 - 2 * k);
};
