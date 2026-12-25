/**
 * One line of DNA from the first cell to the end. Every mutation belongs to one of nine gene families, and what a
 * line has collected in each of them decides, in every later stage, what it is born with, which class comes easily,
 * which one is out of reach, and at the very end which living thing it turns into.
 */
import { pow } from '../core/exact';
import { CLASSES, classOf, type Class } from './classes';
import { blockedBy, pathTo, type Tree } from './genome';
import { KIN, type Kin } from './kin';
import { LINEAGES, type EndingId, type Transition } from './lineages';
import { FAMILY_IDS, familyOf, HEIRS, ROOTS, type Family } from './families';
import { STAGES } from './stages';
import { WEB } from './web/build';
import type { Fx } from './traits';
import { TREES, type LineageId } from './trees';

export * from './families';

const ORDER = Object.keys(STAGES);
/** 0 for the first cell, 6 for the delta. */
export const stageNo = (l: LineageId): number => ORDER.indexOf(LINEAGES[l].stage);

/** Anything that describes a line: a run, or a line somebody is only thinking about. */
export interface Line {
  lineage: LineageId;
  genome: readonly string[];
  /** How many of the genes were there from birth. */
  born?: number;
  /** Single letters it changed on the way. */
  letters?: readonly string[];
  path?: readonly { lineage: LineageId; genome: readonly string[]; born?: number; letters?: readonly string[] }[];
}
/** One stage of a line: what it was, and what it picked up there. */
export type Spell = NonNullable<Line['path']>[number];
/** A mutation that arose in this line. What it was born with is not counted again. */
export interface Gene { id: string; lineage: LineageId; family: Family; stage: number }

/** The stages behind this one. */
export const past = (line: Line): Spell[] => [...(line.path ?? [])];
/** The same, with the one it is in. */
export const whole = (line: Line): Spell[] => [...past(line), { lineage: line.lineage, genome: line.genome, born: line.born ?? 0, letters: line.letters ?? [] }];
const own = (s: Spell): string[] => s.genome.slice(s.born ?? 0);
export const genesOf = (spells: readonly Spell[]): Gene[] => spells.flatMap((s) => own(s).map((id) => ({ id, lineage: s.lineage, family: familyOf(s.lineage, id), stage: stageNo(s.lineage) })));

/** How many mutations of a family a stage has to offer. */
const SIZE = Object.fromEntries((Object.keys(TREES) as LineageId[]).map((l) => [l, Object.fromEntries(FAMILY_IDS.map((f) => [f, TREES[l].nodes.filter((n) => familyOf(l, n.id) === f).length]))])) as Record<LineageId, Record<Family, number>>;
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
    const path = pathTo(tree, t.needs).filter((id) => !born.includes(id)), rest = tree.nodes.filter((m) => !path.includes(m.id) && !born.includes(m.id) && (m.branch === 'every' || m.branch === t.id) && !blockedBy(tree, path, m));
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
      add(m.id, (1 - pow(1 - chance, same)) / same);
    });
  }
  tallies.set(key, out);
  return out;
}

/** A letter weighs far less than a gene, but there are many of them. */
const LETTER = 0.3;
const shares = new Map<string, Record<Family, number>>();
/** Which families the letters of a line on this road usually belong to: those on its arm first, then those around the body plan. */
function mixOf(l: LineageId, road: string | null): Record<Family, number> {
  const key = `${l} ${road}`, known = shares.get(key);
  if (known) return known;
  const out = Object.fromEntries(FAMILY_IDS.map((f) => [f, 0])) as Record<Family, number>;
  let sum = 0;
  for (const s of WEB.spots.values()) if (s.lineage === l && s.letter && (!road || !s.road || s.road === road)) {
    const w = s.road ? (road ? 1.5 : 0.5) : 1;
    out[s.letter.family] += w;
    sum += w;
  }
  for (const f of FAMILY_IDS) out[f] /= sum;
  shares.set(key, out);
  return out;
}

export interface Strand {
  family: Family;
  /** All its genes and letters, weighed. */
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
    let mean = 0, spread = 0, small = 0;
    for (const s of spells) {
      const t = usual(s.lineage, classOf(s.lineage, s.genome)?.road ?? null, s.genome.slice(0, s.born ?? 0), own(s).length)[family], k = age(stageNo(s.lineage), stage);
      mean += t.mean * k;
      spread += t.spread * k * k;
      const letters = s.letters ?? [];
      if (!letters.length) continue;
      const q = mixOf(s.lineage, classOf(s.lineage, s.genome)?.road ?? null)[family];
      small += letters.filter((id) => WEB.spots.get(`${s.lineage}/${id}`)?.letter?.family === family).length * LETTER * k;
      mean += letters.length * q * LETTER * k;
      spread += letters.length * q * (1 - q) * (LETTER * k * LETTER * k);
    }
    const strength = small + mine.reduce((sum, g) => sum + worthOf(g.lineage, g.family) * age(g.stage, stage), 0);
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

/** The genes as this line finds them: without the class its past has closed. */
export function treeOf(line: Line): Tree {
  const tree = TREES[line.lineage], { closed } = inherited(line);
  const shut = closed ? CLASSES[line.lineage]!.find((c) => c.road === closed)! : null;
  return shut && !line.genome.includes(shut.sign) ? { ...tree, nodes: tree.nodes.map((n) => (n.id === shut.sign ? { ...n, barred: true as const } : n)) } : tree;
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
export function rankKin(ending: EndingId, spells: readonly Spell[]): Kin[] {
  const list = strands(spells, ORDER.length), at = (f: Family) => list.find((s) => s.family === f)!.lead;
  return KIN[ending].map((kin) => ({ kin, s: at(kin.by[0]) + at(kin.by[1]) / 2 })).sort((a, b) => (Math.abs(a.s - b.s) < 1e-9 ? 0 : b.s - a.s)).map((x) => x.kin);
}
export const kinOf = (ending: EndingId, spells: readonly Spell[]): Kin => rankKin(ending, spells)[0]!;
/** If this line follows its strengths, and goes as far as it can: which classes, and what is alive today. */
export function forecast(line: Line): Forecast | null {
  const spells = whole(line);
  if (!genesOf(spells).length && !spells.some((s) => s.letters?.length)) return null;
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
/** This line with one more gene or letter. */
export const plus = (line: Line, id: string): Line => (id.includes('.') ? { ...line, letters: [...(line.letters ?? []), id] } : { ...line, genome: [...line.genome, id] });
/** What one more step, or a few, changes in every later stage: small now, large later. */
export function ripples(line: Line, step: string | Line): Ripple[] {
  const then = typeof step === 'string' ? plus(line, step) : step, before = whole(line), after = whole(then);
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
