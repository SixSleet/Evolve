import { say } from '../lang';

/** The phenotype: every number the simulation needs to know about the player's body. */
export interface Traits {
  /** World units: cell radius in the microscopic stages, body length later. */
  size: number;
  /** Cruising speed, units per second. */
  speed: number;
  /** Speed multiplier while sprinting. */
  burst: number;
  /** Radians per second. */
  turn: number;
  /** Can leave the seabed: 0 crawls, 1 swims freely. */
  swim: number;
  /** Energy released per unit of food or fuel. */
  yield: number;
  /** Fastest rate of fuel uptake. */
  uptake: number;
  /** Above 1: still works when fuel is thin (lower Km). */
  affinity: number;
  /** Energy per second just to stay alive. */
  upkeep: number;
  /** Largest energy reserve. */
  storage: number;
  /** Energy per second in full sun. */
  light: number;
  /** Growth per second when fed. */
  growth: number;
  /** Range of smell, vibration or electric sense. */
  sense: number;
  /** Range of sight. */
  vision: number;
  /** Largest prey that fits, as a fraction of own size. */
  gape: number;
  /** Damage per bite. */
  bite: number;
  /** Nutrients kept from each meal. */
  digest: number;
  /** Extra contact distance for feeding, in own sizes. */
  reach: number;
  /** Share of damage stopped, 0..0.85. */
  armour: number;
  /** Share of a predator's detection range removed, 0..0.85. */
  stealth: number;
  /** Damage dealt to whatever bites you. */
  sting: number;
  /** Chance to defeat an infection, 0..1. */
  immunity: number;
  /** Health per second. */
  repair: number;
  /** Highest safe temperature, degrees C. */
  heat: number;
  /** Oxygen level that starts to poison, 0..1.5. */
  oxygen: number;
  /** Oxygen taken from water: 1 meets the needs of a resting body in good water. */
  gills: number;
  /** Oxygen taken from air. */
  lungs: number;
  /** Protection from ultraviolet light, 0..1. */
  shade: number;
  /** Carrying one's own weight, 0..1. */
  support: number;
  /** Resistance to drying out, 0..1. */
  skin: number;
  /** Multiplies how many mutants the population holds. */
  mutation: number;
}

export type TraitKey = keyof Traits;
/** `'speed*': 1.3` multiplies, `'heat+': 8` adds. */
export type Fx = Partial<Record<`${TraitKey}${'*' | '+'}`, number>>;

const CAPS: Partial<Record<TraitKey, [number, number]>> = {
  armour: [0, 0.85],
  stealth: [0, 0.85],
  immunity: [0, 0.98],
  shade: [0, 0.95],
  support: [0, 1],
  skin: [0, 0.95],
  swim: [0, 1],
  gape: [0.05, 1.2],
};

export function applyFx(t: Traits, list: readonly (Fx | undefined)[]): Traits {
  const out = { ...t };
  // Multiply first, then add, so the order in which mutations were picked never matters.
  for (const op of ['*', '+'] as const)
    for (const fx of list)
      for (const [k, v] of Object.entries(fx ?? {}) as [string, number][]) {
        if (!k.endsWith(op)) continue;
        const key = k.slice(0, -1) as TraitKey;
        if (op === '*') out[key] *= v;
        else out[key] += v;
      }
  for (const [k, [lo, hi]] of Object.entries(CAPS) as [TraitKey, [number, number]][]) out[k] = Math.min(hi, Math.max(lo, out[k]));
  return out;
}

export const BASE: Traits = {
  size: 1, speed: 3, burst: 1.8, turn: 2.6, swim: 1,
  yield: 1, uptake: 1, affinity: 1, upkeep: 1, storage: 100, light: 0, growth: 0.02,
  sense: 14, vision: 0, gape: 0.3, bite: 0, digest: 1, reach: 0.25,
  armour: 0, stealth: 0, sting: 0, immunity: 0.1, repair: 1.2,
  heat: 60, oxygen: 0.2, gills: 1, lungs: 0, shade: 0, support: 0, skin: 0, mutation: 1,
};

/** Plain-language names for the evolution screen. */
const LABELS: Partial<Record<TraitKey, [string, 'more' | 'less']>> = {
  size: ['body size', 'more'], speed: ['speed', 'more'], burst: ['sprint', 'more'], turn: ['agility', 'more'], swim: ['swimming', 'more'],
  yield: ['energy per meal', 'more'], uptake: ['fuel uptake', 'more'], affinity: ['uptake when fuel is scarce', 'more'], upkeep: ['upkeep', 'less'], storage: ['energy reserve', 'more'],
  light: ['energy from light', 'more'], growth: ['growth', 'more'], sense: ['smell and touch range', 'more'], vision: ['sight', 'more'], gape: ['largest prey', 'more'], bite: ['bite', 'more'],
  digest: ['digestion', 'more'], reach: ['reach', 'more'], armour: ['armour', 'more'], stealth: ['stealth', 'more'], sting: ['sting', 'more'], immunity: ['virus defence', 'more'],
  repair: ['healing', 'more'], heat: ['heat limit', 'more'], oxygen: ['oxygen tolerance', 'more'], gills: ['oxygen from water', 'more'], lungs: ['oxygen from air', 'more'],
  shade: ['sunburn protection', 'more'], support: ['weight support', 'more'], skin: ['drying resistance', 'more'], mutation: ['mutation rate', 'more'],
};
export const TRAIT_LABEL = Object.fromEntries(Object.entries(LABELS).map(([k, [name, better]]) => [k, [say(name), better]])) as typeof LABELS;
