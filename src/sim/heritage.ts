/**
 * One line of DNA from the first cell to the end. Every mutation belongs to one of nine gene families, and what a
 * line has collected in each of them decides, in every later stage, what it is born with, which class comes easily,
 * which one is out of reach, and at the very end which living thing it turns into.
 */
import { CLASSES, classOf, type Class } from './classes';
import { blockedBy, pathTo, type Tree } from './genome';
import { KIN, type Kin } from './kin';
import { LINEAGES, type EndingId, type Transition } from './lineages';
import { STAGES } from './stages';
import type { Fx } from './traits';
import { TREES, type LineageId } from './trees';

export const FAMILY_IDS = ['sense', 'move', 'cover', 'power', 'guard', 'bond', 'hunt', 'store', 'copy'] as const;
export type Family = (typeof FAMILY_IDS)[number];

export const FAMILIES: Record<Family, { name: string; what: string }> = {
  sense: { name: 'Senses', what: 'taste, touch, sight and nerves' },
  move: { name: 'Movement', what: 'whips, muscles, fins and legs' },
  cover: { name: 'Cover', what: 'membranes, walls, shells and skin' },
  power: { name: 'Energy', what: 'more out of light, food and air' },
  guard: { name: 'Defence', what: 'repair, and resistance to germs and poison' },
  bond: { name: 'Togetherness', what: 'holding on to others and sharing with them' },
  hunt: { name: 'Weapons', what: 'gripping, biting and poisoning' },
  store: { name: 'Thrift', what: 'stores, and a life on little' },
  copy: { name: 'Genome', what: 'copying, shuffling and switching genes' },
};

/** Which family each mutation belongs to. */
const TAGS: Record<LineageId, Partial<Record<Family, string>>> = {
  luca: {
    sense: 'chemo lamp', move: 'skeleton archaellum flagellum', cover: 'etherLipids esterLipids sLayer murein', power: 'hyd2 carbon photosystem hydFast sulfur',
    guard: 'crispr repair clasps tetraether', bond: 'sticky', hunt: 'pili', store: 'granules hydScarce', copy: 'mutator ribosomes gyrase',
  },
  archaeon: {
    sense: 'aerophobe purple', move: 'actin tubulin', cover: 'coat glycans', power: 'peptides breathe', guard: 'sod catalase antiviral saltIn',
    bond: 'syntrophy bridges', hunt: 'arms hooks', store: 'sugars slow dormant', copy: 'escrt histones hoard',
  },
  cyano: {
    sense: 'clock lens', move: 'vesicles glide', cover: 'slime chalk', power: 'antenna carboxysome nitrogen blueLight', guard: 'sunscreen carotenoids survive',
    bond: 'leaky filament heterocyst parcels', hunt: 'toxin microcins', store: 'thrifty grains', copy: 'copies handOver tiny',
  },
  protist: {
    sense: 'signals loops', move: 'whip pseudopods cilia', cover: 'sterols shell glass', power: 'lysosome mitochondria stolen', guard: 'alarm',
    bond: 'glue matrix rosette', hunt: 'collar mouth harpoons punch', store: 'cyst oil', copy: 'sex kinase twoNuclei',
  },
  alga: {
    sense: 'eyespot', move: 'twin rolling inversion', cover: 'cellulose zygote cutin', power: 'chlB pyrenoid', guard: 'screen dryOut valve',
    bond: 'joined clump lichen fungus vitamins', hunt: 'bitter', store: 'starch scavenge ribitol', copy: 'eggs apical soma',
  },
  animal: {
    sense: 'nerves eyespots nerveCord balance', move: 'muscle burrow notochord blocks legs medusa', cover: 'cuticle slime', power: 'gut blood gillSlits', guard: 'young',
    bond: 'radial guests crowd', hunt: 'rasp stingers', store: 'flat', copy: 'bilateral segments hox microrna',
  },
  chordate: {
    sense: 'lensEye ear brain', move: 'tailfin keel pairedFins', cover: 'countershade tunic bone', power: 'heart arches filter', guard: 'mucus memory',
    bond: 'shoal', hunt: 'jaws sucker toothTongue throatTeeth', store: 'settle pouch', copy: 'crest doubling',
  },
  arthropod: {
    sense: 'compound antennae stoneEyes', move: 'flaps wave', cover: 'headshield calcite spines', power: 'biramous blueBlood bookGills gillLobes', guard: 'moult enroll',
    bond: 'queue', hunt: 'graspers legbases mandibles spring', store: 'plough giant', copy: 'larva splicing',
  },
  fish: {
    sense: 'myelin electro', move: 'lobeFins armBones crescent rayFins redMuscle', cover: 'plates denticles thinScales', power: 'airSac bigGills lungs splitHeart', guard: 'antibodies',
    bond: 'team', hunt: 'suction toothRows shootJaws', store: 'innerBone cartilage liver swimBladder fat', copy: 'again',
  },
  scorpion: {
    sense: 'slits sharpEyes combs', move: 'walkers toeClaws paddles rudder', cover: 'mottled chamber waxy thick', power: 'gillTracts bookLungs', guard: 'river clots',
    bond: 'company', hunt: 'telson venom pincers clawTeeth spinyArms', store: 'compact colossus hunger', copy: 'doubled',
  },
  tetrapod: {
    sense: 'neck stapes topEyes thirdEye', move: 'wrist digits hips eel finTail', cover: 'ribs keratin amnion', power: 'throatPump spiracles moistSkin', guard: 'regrow',
    bond: 'voice', hunt: 'tongue snout toothPlates tusks', store: 'noGills urea cocoon bladder', copy: 'metamorph jumping',
  },
  arachnid: {
    sense: 'hairs web glow', move: 'stance hydraulic claws', cover: 'wax tough oneBody', power: 'sealedLungs tubes', guard: 'dropLeg stink defensins',
    bond: 'silk brood tolerance', hunt: 'soup fangs stinger pedipalps', store: 'dryWaste big', copy: 'packets',
  },
};
const FAMILY_OF = Object.fromEntries((Object.entries(TAGS) as [LineageId, Partial<Record<Family, string>>][]).map(([l, t]) =>
  [l, Object.fromEntries((Object.entries(t) as [Family, string][]).flatMap(([f, ids]) => ids.split(' ').map((id) => [id, f])))])) as Record<LineageId, Record<string, Family>>;
export const familyOf = (lineage: LineageId, id: string): Family => FAMILY_OF[lineage][id]!;

/** The gene each family hands on to a new stage. */
const H = (sense: string, move: string, cover: string, power: string, guard: string, bond: string, hunt: string, store: string, copy: string): Record<Family, string> => ({ sense, move, cover, power, guard, bond, hunt, store, copy });
export const HEIRS: Record<Exclude<LineageId, 'luca'>, Record<Family, string>> = {
  archaeon: H('aerophobe', 'actin', 'glycans', 'peptides', 'sod', 'bridges', 'hooks', 'sugars', 'histones'),
  cyano: H('lens', 'vesicles', 'chalk', 'antenna', 'sunscreen', 'parcels', 'microcins', 'grains', 'copies'),
  protist: H('loops', 'whip', 'sterols', 'mitochondria', 'alarm', 'rosette', 'punch', 'cyst', 'sex'),
  alga: H('eyespot', 'twin', 'cellulose', 'chlB', 'valve', 'vitamins', 'bitter', 'starch', 'eggs'),
  animal: H('nerves', 'muscle', 'slime', 'blood', 'young', 'crowd', 'rasp', 'flat', 'microrna'),
  chordate: H('ear', 'tailfin', 'countershade', 'heart', 'memory', 'shoal', 'throatTeeth', 'pouch', 'doubling'),
  arthropod: H('compound', 'wave', 'headshield', 'blueBlood', 'moult', 'queue', 'spring', 'plough', 'splicing'),
  fish: H('myelin', 'redMuscle', 'plates', 'airSac', 'antibodies', 'team', 'suction', 'fat', 'again'),
  scorpion: H('slits', 'rudder', 'mottled', 'gillTracts', 'clots', 'company', 'telson', 'hunger', 'doubled'),
  tetrapod: H('thirdEye', 'wrist', 'ribs', 'throatPump', 'regrow', 'voice', 'tusks', 'bladder', 'jumping'),
  arachnid: H('hairs', 'stance', 'wax', 'tubes', 'defensins', 'tolerance', 'soup', 'dryWaste', 'packets'),
};

/** Every class grows out of two families. */
export const ROOTS: Record<LineageId, Record<string, [Family, Family]>> = {
  luca: { toArchaeon: ['move', 'copy'], toCyano: ['power', 'sense'], toVents: ['guard', 'store'] },
  archaeon: { toProtist: ['move', 'hunt'], toMud: ['store', 'cover'], toSalt: ['power', 'guard'] },
  cyano: { toAlga: ['bond', 'guard'], toDrifters: ['store', 'power'], toMats: ['cover', 'move'] },
  protist: { toAnimal: ['bond', 'copy'], toCiliates: ['move', 'hunt'], toDiatoms: ['power', 'cover'] },
  alga: { toPlants: ['cover', 'copy'], toVolvox: ['move', 'bond'], toLichens: ['store', 'guard'] },
  animal: { toChordate: ['move', 'sense'], toArthropod: ['cover', 'copy'], toJellies: ['hunt', 'bond'] },
  chordate: { toFish: ['hunt', 'power'], toSquirts: ['store', 'cover'], toLampreys: ['guard', 'sense'] },
  arthropod: { toScorpion: ['hunt', 'power'], toInsects: ['sense', 'copy'], toTrilobites: ['cover', 'guard'] },
  fish: { toTetrapod: ['move', 'power'], toSharks: ['hunt', 'sense'], toRayfins: ['store', 'copy'] },
  scorpion: { toArachnid: ['cover', 'power'], toGiants: ['hunt', 'sense'], toSweepers: ['store', 'move'] },
  tetrapod: { toLand: ['cover', 'sense'], toAmphibians: ['power', 'copy'], toRivers: ['store', 'hunt'] },
  arachnid: { toLandArthropods: ['bond', 'sense'], toScorpions: ['hunt', 'cover'], toHarvestmen: ['guard', 'move'] },
};

const ORDER = Object.keys(STAGES);
/** 0 for the first cell, 6 for the delta. */
export const stageNo = (l: LineageId): number => ORDER.indexOf(LINEAGES[l].stage);

/** Anything that describes a line: a run, or a line somebody is only thinking about. */
export interface Line {
  lineage: LineageId;
  genome: readonly string[];
  /** How many of the genes were there from birth. */
  born?: number;
  path?: readonly { lineage: LineageId; genome: readonly string[]; born?: number }[];
}
/** One stage of a line: what it was, and what it picked up there. */
export type Spell = NonNullable<Line['path']>[number];
/** A mutation that arose in this line. What it was born with is not counted again. */
export interface Gene { id: string; lineage: LineageId; family: Family; stage: number }

/** The stages behind this one. */
export const past = (line: Line): Spell[] => [...(line.path ?? [])];
/** The same, with the one it is in. */
export const whole = (line: Line): Spell[] => [...past(line), { lineage: line.lineage, genome: line.genome, born: line.born ?? 0 }];
const own = (s: Spell): string[] => s.genome.slice(s.born ?? 0);
export const genesOf = (spells: readonly Spell[]): Gene[] => spells.flatMap((s) => own(s).map((id) => ({ id, lineage: s.lineage, family: familyOf(s.lineage, id), stage: stageNo(s.lineage) })));

/** How many mutations of a family a stage has to offer. */
const SIZE = Object.fromEntries((Object.keys(TREES) as LineageId[]).map((l) => [l, Object.fromEntries(FAMILY_IDS.map((f) => [f, TREES[l].nodes.filter((n) => !n.heir && familyOf(l, n.id) === f).length]))])) as Record<LineageId, Record<Family, number>>;
/** What one gene is worth to its family. Where a family has few to offer, each of them counts for more. */
const worthOf = (l: LineageId, f: Family) => 2 / Math.sqrt(Math.max(1, SIZE[l][f]));
/** An old gene has had more time to be copied, changed and put to other uses. */
const age = (from: number, to: number) => 1 + 0.25 * Math.max(0, to - from);

type Tally = Record<Family, { mean: number; spread: number }>;
const tallies = new Map<string, Tally>();
/** What a line on this road would usually have after so many mutations: the ones the road needs, and a random share of the rest. */
function usual(l: LineageId, road: string | null, born: readonly string[], n: number): Tally {
  const key = `${l} ${road} ${born.join()} ${n}`, known = tallies.get(key);
  if (known) return known;
  const out = Object.fromEntries(FAMILY_IDS.map((f) => [f, { mean: 0, spread: 0 }])) as Tally;
  const roads = LINEAGES[l].transitions.filter((t) => !road || t.id === road), tree = TREES[l];
  for (const t of roads) {
    const path = pathTo(tree, t.needs).filter((id) => !born.includes(id)), rest = tree.nodes.filter((m) => !m.heir && !path.includes(m.id) && !born.includes(m.id) && (m.branch === 'every' || m.branch === t.id) && !blockedBy(tree, path, m));
    const sure = Math.min(1, n / Math.max(1, path.length)), chance = Math.min(1, Math.max(0, n - path.length) / Math.max(1, rest.length));
    const add = (id: string, q: number) => {
      const f = familyOf(l, id), w = worthOf(l, f);
      out[f].mean += (q * w) / roads.length;
      out[f].spread += (q * (1 - q) * w * w) / roads.length;
    };
    path.forEach((id) => add(id, sure));
    // Of two that rule each other out only one can be taken.
    rest.forEach((m) => {
      const same = 1 + rest.filter((x) => m.excludes?.includes(x.id) || x.excludes?.includes(m.id)).length;
      add(m.id, (1 - (1 - chance) ** same) / same);
    });
  }
  tallies.set(key, out);
  return out;
}

export interface Strand {
  family: Family;
  /** All its genes, weighed. */
  strength: number;
  /** What lines that came the same way usually have. */
  usual: number;
  /** How far this line stands out from them. */
  lead: number;
  genes: Gene[];
}
/** All nine families, the one that stands out most first. Of two equals the older one leads. */
export function strands(spells: readonly Spell[], stage: number): Strand[] {
  const genes = genesOf(spells);
  const all = FAMILY_IDS.map((family) => {
    const mine = genes.filter((g) => g.family === family);
    let mean = 0, spread = 0;
    for (const s of spells) {
      const t = usual(s.lineage, classOf(s.lineage, s.genome)?.road ?? null, s.genome.slice(0, s.born ?? 0), own(s).length)[family], k = age(stageNo(s.lineage), stage);
      mean += t.mean * k;
      spread += t.spread * k * k;
    }
    const strength = mine.reduce((sum, g) => sum + worthOf(g.lineage, g.family) * age(g.stage, stage), 0);
    return { strand: { family, strength, usual: mean, lead: (strength - mean) / Math.sqrt(spread + 0.15), genes: mine }, since: mine.length ? genes.indexOf(mine[0]!) : 1e9 };
  });
  return all.sort((a, b) => (Math.abs(a.strand.lead - b.strand.lead) < 1e-9 ? a.since - b.since : b.strand.lead - a.strand.lead)).map((x) => x.strand);
}

export interface Outlook {
  lineage: LineageId;
  strands: Strand[];
  /** What a line is born with, and from which family. */
  born: { id: string; family: Family }[];
  /** How well each class fits this line. */
  support: Record<string, number>;
  /** The class that comes easily: its next step is included. */
  favoured: string | null;
  /** The class this line can no longer become. */
  closed: string | null;
}
/** How many genes a line is born with. */
const GIFTS = 2;

/** What these stages would make of a later one. */
export function outlook(spells: readonly Spell[], lineage: LineageId): Outlook {
  const list = strands(spells, stageNo(lineage)), at = (f: Family) => list.find((s) => s.family === f)!.lead;
  const support = Object.fromEntries(Object.entries(ROOTS[lineage]).map(([road, [a, b]]) => [road, at(a) + at(b)]));
  if (lineage === 'luca' || !list.some((s) => s.strength > 0)) return { lineage, strands: list, born: [], support, favoured: null, closed: null };
  const born = list.filter((s) => s.strength > 0).slice(0, GIFTS).map((s) => ({ id: HEIRS[lineage][s.family], family: s.family }));
  const roads = Object.keys(support).sort((a, b) => support[b]! - support[a]!);
  // The only way on is never lost.
  const onward = LINEAGES[lineage].transitions.filter((t) => t.to);
  const least = roads.filter((r) => r !== roads[0] && !(onward.length === 1 && onward[0]!.id === r));
  return { lineage, strands: list, born, support, favoured: roads[0]!, closed: least[least.length - 1] ?? null };
}
/** What a line's own past made of the stage it is in. */
export const inherited = (line: Line): Outlook => outlook(past(line), line.lineage);

/** The mutation tree as this line finds it: with the genes it was born with, and without the class its past has closed. */
export function treeOf(line: Line): Tree {
  const tree = TREES[line.lineage], { closed } = inherited(line);
  const shut = closed ? CLASSES[line.lineage]!.find((c) => c.road === closed)! : null;
  const nodes = tree.nodes.filter((n) => !n.heir || line.genome.includes(n.id));
  return { ...tree, nodes: shut && !line.genome.includes(shut.sign) ? nodes.map((n) => (n.id === shut.sign ? { ...n, barred: true as const } : n)) : nodes };
}

/** The step that comes with a class when it runs in the family. */
export function included(line: Line, id: string): string | null {
  const c = classOf(line.lineage, [id]);
  if (!c || inherited(line).favoured !== c.road) return null;
  const tree = treeOf(line), after = [...line.genome, id];
  const next = tree.nodes.filter((n) => c.steps.includes(n.id) && !after.includes(n.id) && (n.needs ?? []).every((x) => after.includes(x)) && !blockedBy(tree, after, n));
  return next.sort((a, b) => c.steps.indexOf(a.id) - c.steps.indexOf(b.id))[0]?.id ?? null;
}

// --- where it leads --------------------------------------------------------------------------------

export interface Leg { lineage: LineageId; road: string }
export interface Forecast {
  /** Class by class, from here to the end. */
  legs: Leg[];
  ending: EndingId;
  kin: Kin;
}
/** The living thing that fits a line best: its first family counts in full, its second by half. */
export function kinOf(ending: EndingId, spells: readonly Spell[]): Kin {
  const list = strands(spells, ORDER.length), at = (f: Family) => list.find((s) => s.family === f)!.lead;
  return KIN[ending].map((kin) => ({ kin, s: at(kin.by[0]) + at(kin.by[1]) / 2 })).reduce((a, b) => (b.s > a.s + 1e-9 ? b : a)).kin;
}
/** If this line follows its strengths, and goes as far as it can: which classes, and what is alive today. */
export function forecast(line: Line): Forecast | null {
  const spells = whole(line);
  if (!genesOf(spells).length) return null;
  const legs: Leg[] = [];
  let at = line.lineage;
  for (;;) {
    const here = at === line.lineage, o = here ? inherited(line) : outlook(spells, at);
    const mine = here ? classOf(at, line.genome) : null, live = outlook(spells, at).support;
    const roads = LINEAGES[at].transitions.filter((t) => t.id !== o.closed || mine?.road === t.id);
    const best = (list: Transition[]) => list.reduce<Transition | null>((a, b) => (!a || live[b.id]! > live[a.id]! ? b : a), null);
    const t = roads.find((x) => x.id === mine?.road) ?? best(roads.filter((x) => x.to)) ?? best(roads)!;
    legs.push({ lineage: at, road: t.id });
    if (t.ending) return { legs, ending: t.ending, kin: kinOf(t.ending, spells) };
    at = t.to!;
  }
}

/** Later stages that can still be reached from here, in order. */
export function ahead(line: Pick<Line, 'lineage'>): LineageId[] {
  const out: LineageId[] = [], visit = (l: LineageId) => LINEAGES[l].transitions.forEach((t) => t.to && !out.includes(t.to) && (out.push(t.to), visit(t.to)));
  visit(line.lineage);
  return out.sort((a, b) => stageNo(a) - stageNo(b));
}

/** Those still within reach, if this line keeps the class it has. */
export function within(line: Line): LineageId[] {
  const mine = classOf(line.lineage, line.genome), t = mine && LINEAGES[line.lineage].transitions.find((q) => q.id === mine.road);
  return !t ? ahead(line) : t.to ? [t.to, ...ahead({ lineage: t.to })] : [];
}
/** This line as it would begin a later stage, if it got there with the genes it has now. */
export function arrival(line: Line, lineage: LineageId): Line {
  const path = whole(line), born = outlook(path, lineage).born.map((b) => b.id);
  return { lineage, genome: born, born: born.length, path };
}
/** This line as it was when it left an earlier stage. */
export const chapter = (line: Line, i: number): Line => ({ ...past(line)[i]!, path: past(line).slice(0, i) });

export interface Ripple {
  lineage: LineageId;
  /** Heir genes that take the place of others. */
  gains: { id: string; family: Family }[];
  loses: { id: string; family: Family }[];
  /** Classes that open, close, or come easily, compared with before. */
  opens: Class | null;
  closes: Class | null;
  favours: Class | null;
}
/** What one more gene changes in every later stage: small now, large later. */
export function ripples(line: Line, id: string): Ripple[] {
  const then = { ...line, genome: [...line.genome, id] }, before = whole(line), after = whole(then);
  return within(then).map((l) => {
    const a = outlook(before, l), b = outlook(after, l), cls = (r: string | null) => CLASSES[l]!.find((c) => c.road === r) ?? null;
    return {
      lineage: l, gains: b.born.filter((x) => !a.born.some((y) => y.id === x.id)), loses: a.born.filter((x) => !b.born.some((y) => y.id === x.id)),
      opens: a.closed !== b.closed ? cls(a.closed) : null, closes: a.closed !== b.closed ? cls(b.closed) : null, favours: a.favoured !== b.favoured ? cls(b.favoured) : null,
    };
  }).filter((r) => r.gains.length || r.loses.length || r.opens || r.closes || r.favours);
}

// --- what a family is worth in the body --------------------------------------------------------------

const WORTH: Record<Family, (s: number) => Fx> = {
  sense: (s) => ({ 'sense*': 1 + 0.02 * s, 'vision*': 1 + 0.02 * s }),
  move: (s) => ({ 'speed*': 1 + 0.01 * s, 'turn*': 1 + 0.01 * s }),
  cover: (s) => ({ 'armour+': 0.008 * s }),
  power: (s) => ({ 'yield*': 1 + 0.015 * s }),
  guard: (s) => ({ 'repair*': 1 + 0.02 * s }),
  bond: (s) => ({ 'stealth+': 0.008 * s }),
  hunt: (s) => ({ 'bite*': 1 + 0.015 * s, 'gape*': 1 + 0.01 * s }),
  store: (s) => ({ 'storage*': 1 + 0.02 * s }),
  copy: (s) => ({ 'mutation*': 1 + 0.02 * s }),
};
/** The standing effect of everything a line has been through. */
export const worth = (line: Line): Fx[] => strands(past(line), stageNo(line.lineage)).filter((s) => s.strength > 0).map((s) => WORTH[s.family](Math.min(12, s.strength)));
