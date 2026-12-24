/**
 * Places to live. A habitat is a map of them: each feeds so many, asks something of a body, and some give
 * something to whoever holds them. Where they lie follows from the ground: deep hollows have little oxygen,
 * high ground has sun, vents are hot.
 */
import { Rng } from '../../core/rng';
import { onClear, wrap, type Layout, type Plume } from '../layout';
import { describe } from '../sites';
import type { StageId } from '../stages';
import type { LineageId } from '../trees';
import type { Traits } from '../traits';
import { fit, type Asks } from './stats';

/** What a place gives to whoever holds it. */
export type Perk = 'cover' | 'food' | 'dna' | 'nursery' | 'lookout';
export const PERK: Record<Perk, { name: string; text: string }> = {
  cover: { name: 'Good cover', text: 'Whoever lives here takes a third less harm.' },
  food: { name: 'Food in plenty', text: 'Feeds far more than other places.' },
  dna: { name: 'Loose DNA', text: 'Gives you a mutation every 25 seconds.' },
  nursery: { name: 'Nursery', text: 'Young are born twice as fast here.' },
  lookout: { name: 'Lookout', text: 'You see far more of the map from here.' },
};

export interface Spot {
  i: number;
  id: string;
  name: string;
  x: number;
  z: number;
  /** Height of the ground in the middle. */
  y: number;
  r: number;
  /** How many of a body without mutations it feeds. */
  food: number;
  /** The same for those that live on light. */
  light: number;
  asks: Asks;
  perk: Perk | null;
  /** The story of a landmark. Null for any other place. */
  site: string | null;
  plume: Plume | null;
  /** How many live here before you come. */
  guard: number;
}

interface Type {
  names: string[];
  food: number;
  light: number;
  asks: Asks;
  /** Which part of the ground it belongs to, by height: 0 the lowest, 1 the highest. */
  at: number;
  /** Allowed floor heights, where they matter. */
  floor?: [number, number];
}
const t = (names: string, at: number, food: number, light: number, asks: Asks = {}, floor?: [number, number]): Type => ({ names: names.split('; '), at, food, light, asks, ...(floor && { floor }) });

/** What there is besides landmarks and vents. The first is where a species feels at home. */
const TYPES: Record<StageId, Type[]> = {
  vent: [
    t('Mineral ledge; Quiet crust; Pale terrace', 0.45, 15, 15),
    t('Cool hollow; Silent hollow', 0.15, 13, 13),
    t('Chimney shoulder', 0.8, 17, 17),
  ],
  mat: [
    t('Dark hollow; Torn mat; Black hollow', 0.08, 22, 9, { oxygen: 0.1 }),
    t('Green slope; Soft felt; Tangled threads; Slimy terrace', 0.5, 27, 24, { oxygen: 0.44 }),
    t('Bubbling cone; Bright crest; Gassy mound', 0.85, 36, 32, { oxygen: 0.72 }),
    t('Sunburnt peak; Bleached ridge', 0.98, 40, 46, { oxygen: 0.9, shade: 0.5 }),
  ],
  sand: [
    t('Dark pore; Narrow gap; Lower pore; Deep gap', 0.2, 20, 13),
    t('Sunlit gap; Bright pore; Shallow pore', 0.75, 22, 30),
    t('Thick algae; Green pocket', 0.6, 36, 20, { gape: 0.6 }),
    // Single cells get eaten here. Colonies are too large to swallow, and glass is too hard.
    t('Hunters’ pocket; Stalkers’ gap; Feeding ground', 0.35, 42, 36, { armour: 0.2 }),
    t('Sunburnt ripple', 0.98, 26, 46, { shade: 0.62 }),
  ],
  seafloor: [
    t('Rippled mat; Wrinkled mat; Elephant skin', 0.55, 22, 20, { gills: 0.7 }),
    // Plenty drifts by, for those who can hold their own against the water.
    t('Current-swept rise; Bare ridge; Swept channel', 0.95, 38, 32, { gills: 0.55, current: 0.6 }),
    t('Thick mat; Green hollow', 0.35, 32, 26, { gills: 0.92 }),
    t('Steep slope; Loose rubble', 0.75, 38, 24, { gills: 0.6, grip: 0.12 }),
    t('Still hollow; Black hollow', 0.05, 44, 14, { gills: 1.14 }),
  ],
  cambrian: [
    t('Mud flat; Soft bottom; Low hummock', 0.6, 22, 20),
    t('Current-swept rise', 0.95, 18, 22),
    t('Worm beds; Sponge patch; Burrowed ground', 0.4, 30, 20, { gape: 0.46 }),
    t('Shelly ground; Lampshell bank', 0.7, 42, 18, { gape: 0.62 }),
    t('Hunting ground', 0.5, 44, 30, { armour: 0.5 }),
    t('Deep channel; Dark channel', 0.05, 42, 10, { gills: 1.36 }),
  ],
  reef: [
    t('Sand flat; Rippled sand; Rubble field', 0.35, 22, 20),
    t('Coral bank; Sponge bank', 0.75, 30, 24, { gape: 0.52 }),
    t('Shell reef', 0.65, 42, 20, { gape: 0.7 }),
    t('Dim channel', 0.05, 38, 12, { gills: 1.36 }),
    t('Stale lagoon; Warm lagoon; Green lagoon', 0.2, 42, 22, { lungs: 0.5 }),
    t('Tidal crest; Tide pools', 0.98, 38, 30, { support: 0.32 }),
  ],
  delta: [
    t('Deep channel; River bend', 0.05, 24, 14, { gills: 0.85 }, [-40, -7]),
    t('Tidal creek; Muddy shallows', 0.3, 24, 20, { lungs: 0.6 }, [-4, -0.4]),
    t('Flooded forest', 0.35, 44, 26, { gills: 1.1, support: 0.45 }, [-4, -0.4]),
    t('Drying pond', 0.4, 44, 26, { lungs: 0.65, skin: 0.4 }, [-2.5, 1]),
    t('Wide mudflat; Wet bank', 0.5, 30, 26, { lungs: 0.75, support: 0.36, skin: 0.18 }, [0.2, 1.8]),
    t('River bank; Mossy ground', 0.7, 38, 34, { lungs: 0.9, support: 0.52, skin: 0.38 }, [1.8, 4]),
    t('Early forest; Fern floor', 0.95, 50, 44, { lungs: 1.05, support: 0.66, skin: 0.52 }, [4, 30]),
  ],
};
/** Names for vents, from the mildest to the hottest, and how hot they are. */
const VENTS: [name: string, heat: number, food: number][] = [
  ['Warm seep', 66, 24], ['Mild vent', 72, 26], ['Hot vent', 80, 32], ['Scalding vent', 90, 38], ['Boiling vent', 101, 46], ['White furnace', 112, 56],
];
/** What each landmark is good for. */
const PERKS: Record<string, Perk> = {
  needles: 'cover', raspberries: 'dna', magnetite: 'nursery', roses: 'lookout', bubbles: 'food',
  bubble: 'lookout', rust: 'cover', gypsum: 'dna', purple: 'food', tuft: 'nursery',
  vases: 'cover', mica: 'lookout', heavy: 'dna', snow: 'food', cysts: 'nursery',
  fronds: 'cover', ropes: 'nursery', stromatolites: 'lookout', dropstones: 'dna', prints: 'food',
  cups: 'nursery', moults: 'cover', carcass: 'food', spires: 'lookout', slide: 'dna',
  head: 'cover', shells: 'dna', lilies: 'nursery', skull: 'food', wreck: 'lookout',
  pool: 'food', jam: 'cover', bar: 'nursery', grove: 'lookout', spring: 'dna',
};

/** Where a great step happens, if it is not just anywhere: at the mouth of the river, or on dry ground. */
export const STEP_AT: Partial<Record<string, readonly string[]>> = {
  toTetrapod: ['wreck'], toSweepers: ['wreck'], toLand: ['grove', 'spring'], toAmphibians: ['pool', 'spring'], toRivers: ['pool', 'bar', 'jam'],
  toLandArthropods: ['grove', 'spring'], toScorpions: ['grove', 'spring'], toHarvestmen: ['grove', 'spring'],
};
/** The name of a place as it stands inside a sentence. */
export const inText = (name: string): string => `the ${name.replace(/^The /, '').replace(/^(?!Prototaxites)./, (c) => c.toLowerCase())}`;

/** So many places in a habitat. */
export const SPOTS = 17;
/** Room between two of them, and how far the next one usually is: a short way, so that both are in the picture. */
const APART = 33, NEXT = 39;

/** How good a place is to begin in, 0 to 1: a body can live there, it feeds so many, and two more places like it are next door. */
export function chances(p: Spot, all: readonly Spot[], body: Traits, green: boolean, size: number): number {
  const can = (q: Spot) => Math.max(0, fit(q.asks, body)), feeds = (q: Spot) => can(q) * (green ? q.light : q.food), f = feeds(p);
  const next = all.filter((q) => q !== p && can(q) > 0.8 && feeds(q) >= 10 && Math.hypot(wrap(q.x - p.x, size), wrap(q.z - p.z, size)) < NEXT * 1.4).length;
  return (Math.floor(can(p)) + Number(f >= 15 && f <= 32) + Math.min(2, next) / 2) / 3;
}

/** Things that would hide those who live between them from above, and how much of their height is left on the map. */
const TALL: Partial<Record<string, number>> = { trunk: 0.3, crinoid: 0.5, grove: 0.5, rope: 0.6, spire: 0.6 };
/** What the scenery goes by: nothing stands in the way where somebody lives, except for what a landmark is made of. */
export function cleared(layout: Layout, places: readonly Spot[]): Layout {
  const clear = places.filter((p) => !p.site).map(({ x, z, r }) => ({ x, z, r: r + 0.5 })), out: Layout = { ...layout, clear };
  const own = (r: { x: number; z: number }) => layout.sites.some((s) => Math.hypot(wrap(s.x - r.x, layout.field.size), wrap(s.z - r.z, layout.field.size)) < s.r);
  const low = (r: Layout['rocks'][number]) => { const k = TALL[r.kind]; return k ? { ...r, size: r.size * k, r: r.r * k } : r; };
  return { ...out, rocks: layout.rocks.filter((r) => own(r) || !onClear(out, r.x, r.z, r.r * 0.5)).map(low) };
}

export function placesOf(id: StageId, layout: Layout, seed: number, lineage: LineageId): Spot[] {
  const { field } = layout, half = field.size / 2, rng = new Rng(seed * 7 + 41), out: Spot[] = [];
  const far = (x: number, z: number) => Math.min(1e3, ...out.map((s) => Math.hypot(wrap(s.x - x, field.size), wrap(s.z - z, field.size))));
  const put = (s: Omit<Spot, 'i' | 'y' | 'guard'>) => out.push({ ...s, i: out.length, y: field.height(s.x, s.z), guard: Math.round(Math.max(s.food, 14) * rng.range(0.24, 0.4)) });

  // Vents, the further from the beginning the hotter.
  const home = layout.plumes[0];
  const vents = layout.plumes.map((p) => ({ p, d: home ? Math.hypot(wrap(p.x - home.x, field.size), wrap(p.z - home.z, field.size)) : 0 })).sort((a, b) => a.d - b.d);
  vents.forEach(({ p }, k) => {
    const [name, heat, food] = VENTS[k]!;
    put({ id: `vent${k}`, name, x: p.x, z: p.z, r: 9 + k * 0.4, food, light: food, asks: { heat }, perk: null, site: null, plume: p });
  });
  // Landmarks. On the delta what they ask depends on how far from the water they are.
  for (const s of layout.sites) {
    const perk = PERKS[s.id] ?? 'cover', like = id === 'delta' ? TYPES.delta.find((q) => s.y >= q.floor![0] && s.y <= q.floor![1]) : undefined;
    const food = perk === 'food' ? 40 : 19, { name, text } = describe(s.place, lineage);
    put({ id: s.id, name, x: s.x, z: s.z, r: Math.min(12.5, Math.max(9.5, s.r * 0.72)), food, light: Math.round(food * 0.9), asks: { ...like?.asks }, perk, site: text, plume: null });
  }

  // The ground by height, so that a hollow is a hollow.
  const heights = Float32Array.from({ length: 900 }, (_, k) => field.height(((k % 30) / 30 - 0.5) * field.size, (Math.floor(k / 30) / 30 - 0.5) * field.size)).sort();
  const rank = (y: number) => {
    let a = 0, b = heights.length;
    while (a < b) [a, b] = heights[(a + b) >> 1]! < y ? [((a + b) >> 1) + 1, b] : [a, (a + b) >> 1];
    return a / heights.length;
  };
  const bag = TYPES[id].flatMap((q) => q.names.map((name, k) => ({ q, name, k }))).sort((a, b) => a.k - b.k || a.q.at - b.q.at);
  for (const { q, name } of bag.slice(0, SPOTS - out.length)) {
    let best = { x: 0, z: 0 }, score = -1e9;
    for (let k = 0; k < 260; k++) {
      const x = rng.range(-half, half), z = rng.range(-half, half), y = field.height(x, z), d = far(x, z);
      let s = -Math.abs(Math.min(d, 74) - NEXT) - Math.max(0, APART - d) * 4 - Math.abs(rank(y) - q.at) * 34;
      if (q.floor && (y < q.floor[0] || y > q.floor[1])) s -= 40;
      // Level enough for everybody to be seen.
      for (let i = 0; i < 6; i++) s -= Math.abs(field.height(x + Math.cos(i * 1.047) * 7, z + Math.sin(i * 1.047) * 7) - y) * 0.6;
      for (const r of layout.rocks) if (r.r > 3 && Math.hypot(wrap(r.x - x, field.size), wrap(r.z - z, field.size)) < r.r + 5) s -= 5;
      if (s > score) [score, best] = [s, { x, z }];
    }
    put({ id: name.toLowerCase().replace(/[^a-z]+/g, '-'), name, ...best, r: 9.5, food: q.food, light: q.light, asks: q.asks, perk: null, site: null, plume: null });
  }
  return out;
}
