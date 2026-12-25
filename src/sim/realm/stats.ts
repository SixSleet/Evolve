/** What genes mean for a whole species: a handful of numbers that decide how fast it spreads, how it fights and what it can bear. */
import { pow } from '../../core/exact';
import { allTold, say } from '../../lang';
import { LINEAGES } from '../lineages';
import type { TraitKey, Traits } from '../traits';
import type { LineageId } from '../trees';

export interface Stats {
  /** How fast it multiplies, next to a species of the same body plan without mutations. */
  growth: number;
  /** How many of it the same place feeds. */
  room: number;
  attack: number;
  /** How much harm one of it takes before it dies. */
  defence: number;
  speed: number;
  /** How far it sees, and how early it knows what is coming. */
  sight: number;
  /** How often mutations worth keeping turn up. */
  variety: number;
  /** Chance not to fall ill, 0..1. */
  immunity: number;
}
export type StatKey = keyof Stats;

export const STAT: Record<StatKey, string> = {
  growth: say('Growth'), room: say('Numbers'), attack: say('Attack'), defence: say('Defence'), speed: say('Speed'), sight: say('Sight'), variety: say('Mutations'), immunity: say('Virus defence'),
};
export const STAT_KEYS = Object.keys(STAT) as StatKey[];

/** What a place can ask of a body. */
export type Need = 'heat' | 'oxygen' | 'shade' | 'gills' | 'gape' | 'lungs' | 'support' | 'skin' | 'current' | 'grip' | 'armour';
export type Asks = Partial<Record<Need, number>>;
/** The trait that answers it, how it is called, the unit it is shown in, and by how much a body can fall short before it dies there. */
export const NEED = allTold<Need, { trait: TraitKey; name: string; lacks: string; show: (v: number) => string; slack: number }>({
  heat: { trait: 'heat', name: 'Heat limit', lacks: 'Too hot', show: (v) => `${Math.round(v)} °C`, slack: 14 },
  oxygen: { trait: 'oxygen', name: 'Oxygen tolerance', lacks: 'Too much oxygen', show: pct, slack: 0.34 },
  shade: { trait: 'shade', name: 'Sunburn protection', lacks: 'Too much sun', show: pct, slack: 0.36 },
  gills: { trait: 'gills', name: 'Oxygen from water', lacks: 'Too little oxygen', show: pct, slack: 0.42 },
  gape: { trait: 'gape', name: 'Largest prey', lacks: 'Prey too large', show: pct, slack: 0.26 },
  lungs: { trait: 'lungs', name: 'Oxygen from air', lacks: 'Bad air for gills', show: pct, slack: 0.5 },
  support: { trait: 'support', name: 'Weight support', lacks: 'Too heavy for land', show: pct, slack: 0.34 },
  skin: { trait: 'skin', name: 'Drying resistance', lacks: 'Too dry', show: pct, slack: 0.34 },
  current: { trait: 'swim', name: 'Swimming', lacks: 'Current too strong', show: pct, slack: 0.55 },
  grip: { trait: 'support', name: 'Foothold', lacks: 'Too steep without legs', show: pct, slack: 0.12 },
  armour: { trait: 'armour', name: 'Protection', lacks: 'Too many hunters', show: pct, slack: 0.24 },
}, 'name', 'lacks');
/** What a body has to answer a need with. */
export const has = (t: Traits, need: Need): number => t[NEED[need].trait];
function pct(v: number): string {
  return `${Math.round(v * 100)}%`;
}

const cl = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
/** Strength of a bite that a species without teeth is given credit for: everyone can fight a little. */
const FISTS = 14;

export function statsOf(id: LineageId, t: Traits): Stats {
  const b = LINEAGES[id].base, r = (k: keyof Traits, p: number) => pow(t[k] / b[k], p), fists = Math.max(FISTS, b.bite);
  const armed = (fists + (t.bite - b.bite) + 0.7 * (t.sting - b.sting) + 12 * (t.gape - b.gape) + 7 * (t.reach - b.reach)) / fists;
  const shell = (1 - 0.72 * b.armour) / (1 - 0.72 * t.armour);
  const frugal = r('upkeep', -1.15) * r('yield', 0.5) * r('digest', 0.45) * r('storage', 0.3) * r('affinity', 0.18) * (b.light ? r('light', 0.4) : 1 + 0.08 * t.light) * r('size', -0.4);
  return {
    growth: r('growth', 1) * r('uptake', 0.55) * r('yield', 0.55) * r('digest', 0.5) * (b.light ? r('light', 0.5) : 1),
    // Twice as many win against twice as strong ones, and more than that: so numbers are harder to come by than teeth.
    room: Math.sqrt(frugal),
    // Whoever cannot move does not hit much.
    attack: pow(Math.max(0.5, armed), 0.52) * r('size', 0.5) * r('speed', 0.45),
    // Whoever is hard to find, or notices others early, is hard to hit.
    defence: shell * r('repair', 0.4) * r('size', 0.7) * r('sense', 0.3) * (1 + 0.9 * (t.stealth - b.stealth)),
    speed: (r('speed', 0.72) * r('burst', 0.5) * r('turn', 0.2)) * (1 + 0.3 * (t.swim - b.swim)),
    sight: r('sense', 0.8) * (b.vision ? r('vision', 0.35) : 1 + t.vision / 60),
    variety: r('mutation', 0.9),
    immunity: cl(t.immunity, 0, 0.98),
  };
}

/** How well a body copes with what a place asks of it: 1 in full, 0 not at all, below 0 it dies there, the faster the lower. */
export function fit(asks: Asks, t: Traits): number {
  let k = 1;
  for (const [need, want] of Object.entries(asks) as [Need, number][]) k = Math.min(k, 1 - (want - has(t, need)) / NEED[need].slack);
  return Math.min(1, k);
}
/** What it lacks most, if anything. */
export function lacks(asks: Asks, t: Traits): { need: Need; want: number; have: number } | null {
  let worst: { need: Need; want: number; have: number } | null = null, k = 1;
  for (const [need, want] of Object.entries(asks) as [Need, number][]) {
    const q = 1 - (want - has(t, need)) / NEED[need].slack;
    if (q < k) [k, worst] = [q, { need, want, have: has(t, need) }];
  }
  return worst;
}
