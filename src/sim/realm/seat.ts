/**
 * Whoever leads species on a map has a seat there: you, and up to three others you play with. Everybody has a colony,
 * genes and powers of their own, and knows only what their own have seen. The map belongs to all of them.
 */
import type { Transition } from '../lineages';
import type { Run } from '../run';
import type { Clade } from './clade';
import { chances, type Spot } from './places';

/** So many can play on one map. */
export const SEATS = 4;

export interface Eye { x: number; z: number; r: number }
export interface Seat {
  readonly i: number;
  /** They have been here. */
  readonly known: boolean[];
  /** They see what goes on here. */
  readonly seen: boolean[];
  /** Who held it when they last saw it. */
  readonly told: number[];
  /** How many of all their species together live in each place. */
  readonly our: number[];
  /** From where they see, and how far. */
  eyes: Eye[];
  /** They see the whole map until then. */
  open360: number;
  /** The great step that they have taken here, with which species, and when. */
  done: { c: number; road: Transition; at: number } | null;
  /** Nobody of theirs is left. A few come back out of hiding then. 0: they are still there. */
  back: number;
  /** How often that has happened here. */
  lost: number;
}
export function seat(i: number, places: number): Seat {
  const all = <T>(v: T) => Array.from({ length: places }, () => v);
  return { i, known: all(false), seen: all(false), told: all(-1), our: all(0), eyes: [], open360: 0, done: null, back: 0, lost: 0 };
}

/** Colours of a player's species, the first one first: see `view/realm/sides.ts`. Alone you are always the first. */
export const COLOURS: readonly (readonly [number, number, number])[] = [[0, 8, 9], [2, 10, 11], [4, 12, 13], [3, 14, 15]];
/** Alone. */
export const ALONE: readonly number[] = [0, 5, 6];

/** So far apart two colonies have enough ground of their own to begin with. */
const FAR = 88;
/** Where several colonies begin on this ground so that nobody is better off, and how good that is: from 1 on it could not be fairer. */
export function fair(places: readonly Spot[], born: readonly Pick<Clade, 'traits' | 'green'>[], size: number, apart: (a: Spot, b: Spot) => number): { homes: number[]; good: number } {
  const fit = born.map((c) => places.map((p) => chances(p, places, c.traits, c.green, size)));
  let good = -1, homes: number[] = [];
  const pick = (taken: number[], least: number, near: number): void => {
    const s = taken.length;
    if (s === born.length) {
      const q = least + Math.min(1, near / FAR) - 1;
      if (q > good) [good, homes] = [q, taken];
      return;
    }
    for (const p of places) {
      if (taken.includes(p.i)) continue;
      const l = Math.min(least, fit[s]![p.i]!), d = taken.reduce((m, q) => Math.min(m, apart(p, places[q]!)), near);
      // No better than what there is already, wherever the others go.
      if (l + Math.min(1, d / FAR) - 1 > good) pick([...taken, p.i], l, d);
    }
  };
  pick([], 1, 1e9);
  return { homes, good };
}
/** The genes and letters that a line was born with here, and nothing else: what computer clans begin with. */
export const asBorn = (run: Run): Pick<Run, 'genome' | 'letters' | 'points' | 'places'> => ({ genome: run.genome.slice(0, run.born), letters: [], points: 0, places: [] });
