/** A species on the map: a player's, a rival, or those who live here anyway. Everyone of a species shares its genes. */
import { later } from '../../lang';
import type { Rng } from '../../core/rng';
import { named } from '../branches';
import { classOf } from '../classes';
import { LINEAGES } from '../lineages';
import { offers, type Offer } from '../offers';
import { legacyOf, lettersOf, newRun, nodesOf, take, type Run } from '../run';
import { applyFx, type Fx, type Traits } from '../traits';
import type { LineageId } from '../trees';
import { route } from '../web/rules';
import { powersOf, type Power } from './powers';
import { statsOf, STAT_KEYS, type StatKey, type Stats } from './stats';

/** Led by a player, by the computer, or by nobody. */
export type Side = 'player' | 'rival' | 'wild';
/** How a rival goes about things. */
export type Temper = 'spreader' | 'raider' | 'hoarder';

export interface Clade {
  i: number;
  side: Side;
  /** Which player leads it. Several species can be led by the same one. -1: none. */
  seat: number;
  /** What it is called, and what stands for that in the save, whatever language is spoken. */
  name: string;
  key: string;
  /** Which colour it has on the map. */
  look: number;
  /** Which twig of the tree of life it is. -1: none yet. */
  twig: number;
  lineage: LineageId;
  /** Genes and mutations, in the same shape as the saved line. */
  run: Run;
  traits: Traits;
  stats: Stats;
  /** Lives on light. */
  green: boolean;
  temper: Temper;
  /** Share of the way to the next mutation. */
  due: number;
  /** How often the cards were dealt anew. */
  turn: number;
  /** None of them is left. */
  gone: boolean;
  /** Counted since the beginning. */
  births: number;
  fallen: number;
  felled: number;
  /** The last species to fell one of them. -1: none yet. */
  bane: number;
  /** In a hurry, and close together, until then. */
  rush: number;
  tight: number;
  powers: Power[];
  /** When each power can be used again, by gene. */
  ready: Map<string, number>;
}

export function bodyOf(run: Run, genome: readonly string[] = run.genome, small: readonly Fx[] = lettersOf(run)): Traits {
  const nodes = nodesOf(run.lineage);
  return applyFx(LINEAGES[run.lineage].base, [...legacyOf(run), ...small, ...genome.map((g) => nodes.find((n) => n.id === g)?.fx)]);
}
export function clade(i: number, side: Side, key: string, run: Run, temper: Temper = 'spreader', seat = side === 'player' ? 0 : -1): Clade {
  const c: Clade = { i, side, seat, name: named(key), key, look: i, twig: side === 'player' ? run.twig : -1, lineage: run.lineage, run, traits: bodyOf(run), stats: { ...PLAIN }, green: LINEAGES[run.lineage].base.light > 0, temper, due: 0, turn: 0, gone: false, births: 0, fallen: 0, felled: 0, bane: -1, rush: 0, tight: 0, powers: [], ready: new Map() };
  express(c);
  return c;
}
const PLAIN: Stats = { growth: 1, room: 1, attack: 1, defence: 1, speed: 1, sight: 1, variety: 1, immunity: 0.1 };
/** Those who were here before: many, but nobody leads them. */
export const wild = (i: number, lineage: LineageId): Clade => {
  const c = clade(i, 'wild', later('Others'), { ...newRun(1), lineage });
  Object.assign(c.stats, { attack: 0.62, defence: 0.78, immunity: 0.6 });
  return c;
};

/** Works out anew what the genes make of the body. */
export function express(c: Clade): void {
  c.traits = bodyOf(c.run);
  c.powers = powersOf(c.lineage, c.run.genome);
  if (c.side !== 'wild') Object.assign(c.stats, statsOf(c.lineage, c.traits));
}

/** Buys a gene and everything on the way to it. Returns what was taken, or null if there are too few mutations. */
export function buy(c: Clade, id: string): string[] | null {
  const steps = route(c.run, id);
  if (!steps?.length || steps.length > c.run.points) return null;
  const got = steps.flatMap((s) => (c.run.genome.includes(s) ? [] : [s, ...one(take(c.run, s))]));
  express(c);
  return got;
}
const one = (id: string | null) => (id ? [id] : []);

export interface Change { key: StatKey; by: number }
/** What a gene would change, in stats: the largest first. */
export function changes(c: Clade, id: string): { stats: Change[]; traits: Traits } {
  const steps = route(c.run, id) ?? [];
  return compare(c, { ...c.run, genome: [...c.run.genome, ...steps.filter((s) => !s.includes('.'))], letters: [...c.run.letters, ...steps.filter((s) => s.includes('.'))] });
}
/** How a species would differ with the genes of another line. */
export function compare(c: Clade, run: Run): { stats: Change[]; traits: Traits } {
  const traits = bodyOf(run), next = statsOf(c.lineage, traits);
  const stats = STAT_KEYS.map((key): Change => ({ key, by: key === 'immunity' ? next[key] - c.stats[key] : next[key] / c.stats[key] - 1 })).filter((d) => Math.abs(d.by) >= 0.03).sort((a, b) => Math.abs(b.by) - Math.abs(a.by));
  return { stats, traits };
}

const LIKES: Record<Temper, Partial<Record<StatKey | 'ground', number>>> = {
  spreader: { growth: 1.6, speed: 0.4, room: 1.2, attack: 0.7, defence: 0.6, ground: 0.7 },
  raider: { attack: 1.7, speed: 0.5, defence: 0.8, growth: 0.8, room: 0.6, ground: 0.2 },
  hoarder: { room: 1.6, defence: 1.5, growth: 1, attack: 0.7, speed: 0.1, ground: 1.3 },
};
/** What a rival takes next. It saves up for something it likes. `ground`: how much more of the map a body could live on. */
export function wish(c: Clade, rng: Rng, ground: (t: Traits) => number): Offer | null {
  const list = offers(c.run, c.turn);
  if (!list.length) return null;
  const likes = LIKES[c.temper], score = (o: Offer) => {
    const { stats, traits } = changes(c, o.id);
    return stats.reduce((s, d) => s + d.by * (likes[d.key] ?? 0.2), 0) + ground(traits) * likes.ground! + rng.range(0, 0.25) + (o.to && classOf(c.lineage, c.run.genome) ? 0.05 : 0);
  };
  return list.map((o) => ({ o, s: score(o) / (2 + o.steps) })).sort((a, b) => b.s - a.s)[0]!.o;
}
