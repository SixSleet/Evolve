/** Hot fluid builds up under the crust until it breaks out somewhere. The ground gives it away first, and leaves rich water behind. */
export interface Jet {
  id: number;
  x: number; z: number;
  /** Height of the ground there, and how wide it blows. */
  y: number; r: number;
  /** Seconds since the ground began to glow. */
  t: number;
}

/** Seconds of warning, of scalding fluid, and of rich water afterwards. */
export const WARN = 3.2, BLOW = 2.4, RICH = 10;
/** How high it shoots up, world units. */
export const TALL = 24;

const smooth = (a: number, b: number, x: number) => {
  const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

/** How hard it blows, 0..1. */
export const force = (j: Jet): number => (j.t < WARN - 0.1 || j.t > WARN + BLOW ? 0 : smooth(WARN - 0.1, WARN + 0.15, j.t) * smooth(WARN + BLOW, WARN + BLOW - 0.5, j.t));
/** How rich the water is that it leaves behind, 0..1. */
export const riches = (j: Jet): number => (j.t < WARN ? 0 : smooth(WARN + 0.5, WARN + BLOW, j.t) * smooth(WARN + BLOW + RICH, WARN + BLOW + RICH * 0.45, j.t));
/** How much the ground glows before it, 0..1. */
export const glow = (j: Jet): number => (j.t < 0 || j.t > WARN ? 0 : smooth(0, WARN, j.t));
