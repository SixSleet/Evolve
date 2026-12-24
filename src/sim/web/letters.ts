import type { Family } from '../families';
import type { Lineage } from '../lineages';
import { STAGES } from '../stages';
import type { Fx, TraitKey } from '../traits';

export type Base = 'A' | 'C' | 'G' | 'T';
/** One changed letter of DNA: the smallest step there is, and by far the most common. */
export interface Letter {
  family: Family;
  trait: TraitKey;
  fx: Fx;
  was: Base;
  is: Base;
}

type Change = [effect: `${TraitKey}${'*' | '+'}`, by: number, fits?: (l: Lineage) => boolean];
const micro = (l: Lineage) => STAGES[l.stage].micro;
const ashore = (l: Lineage) => l.stage === 'delta';
const sunlit = (l: Lineage) => l.stage === 'mat' || !!l.light;
/** Takes up what is dissolved in the water, instead of swallowing or making it. */
const soaks = (l: Lineage) => !l.light && (l.stage === 'vent' || l.stage === 'mat');

/** What a letter can change, family by family. Only what matters to a body is in its part of the web. */
const SMALL: Record<Family, Change[]> = {
  sense: [['sense*', 1.05], ['vision*', 1.06, (l) => l.base.vision > 0]],
  move: [['speed*', 1.025], ['turn*', 1.05], ['burst*', 1.03], ['support+', 0.02, ashore]],
  cover: [['armour+', 0.015], ['skin+', 0.025, ashore], ['shade+', 0.03, sunlit]],
  power: [['yield*', 1.04, (l) => !l.light], ['uptake*', 1.05, soaks], ['light*', 1.04, (l) => !!l.light], ['gills*', 1.04, (l) => !micro(l)], ['lungs*', 1.05, (l) => l.base.lungs > 0]],
  guard: [['repair*', 1.07], ['immunity+', 0.015, micro], ['heat+', 2, (l) => l.stage === 'vent'], ['oxygen+', 0.02, (l) => l.id === 'archaeon']],
  bond: [['growth*', 1.025], ['stealth+', 0.015]],
  hunt: [['reach+', 0.02], ['bite*', 1.05, (l) => l.base.bite > 0], ['gape*', 1.03, (l) => !l.light]],
  store: [['storage*', 1.06], ['upkeep*', 0.975], ['digest*', 1.04]],
  copy: [['growth*', 1.025], ['size*', 1.02], ['mutation*', 1.04]],
};
const BASES: Base[] = ['A', 'C', 'G', 'T'];

/** The nth letter of a family in a body's part of the web. The letters themselves are made up, their effect is not a coincidence. */
export function letter(lineage: Lineage, family: Family, n: number, salt: number): Letter {
  const list = SMALL[family].filter(([, , fits]) => !fits || fits(lineage)), [effect, by] = list[n % list.length]!;
  const was = salt % 4;
  return { family, trait: effect.slice(0, -1) as TraitKey, fx: { [effect]: by } as Fx, was: BASES[was]!, is: BASES[(was + 1 + (Math.floor(salt / 4) % 3)) % 4]! };
}
