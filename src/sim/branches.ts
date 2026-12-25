/** The tree of life that grows while you play: your own line, the species that split off from it, and those who lived beside it. */
import { later, say } from '../lang';
import { CLASSES, classOf } from './classes';
import { outlook, rankKin, whole, type Line } from './heritage';
import { ALL_KIN, KIN, type Kin } from './kin';
import { LINEAGES, type EndingId } from './lineages';
import { TREES, type LineageId } from './trees';

/** A line as it was when it was left, so that it can be led on from there. */
export interface Left {
  lineage: LineageId;
  genome: string[];
  born: number;
  letters: string[];
  points: number;
  path: { lineage: LineageId; genome: string[]; deaths: number; born?: number; letters?: string[] }[];
}
export interface Twig {
  id: number;
  /** The one it grew out of. -1: there was nothing before it. */
  from: number;
  /** One of yours, or one of those who lived beside you. */
  own: boolean;
  /** What it was called on the map: see `named`. */
  name: string;
  /** How many great steps lay behind it when it began. */
  at: number;
  /** The body plan in which it split off, and the gene that set it apart. */
  lineage: LineageId;
  gene: string | null;
  /** Million years ago: when it began, and when it ended. Null: it is still being played. 0: it is alive today. */
  since: number;
  till: number | null;
  /** The living species that came of it. */
  kin: string | null;
  /** Only for yours. */
  left?: Left;
}

export const FIRST = later('First line');
/** When the tree begins, million years ago: a little before the first habitat. */
export const DAWN = 4280;
export const root = (): Twig => ({ id: 0, from: -1, own: true, name: FIRST, at: 0, lineage: 'luca', gene: null, since: DAWN, till: null, kin: null });

/**
 * What a species is called: by its class, or by the gene that set it apart. The tree, and so the save, holds what stands
 * for that ("=fish.toothRows 2"), so that it reads right in any language.
 */
export function named(key: string): string {
  const m = /^=(\w+)\.(\w+)( \d+)?$/.exec(key), l = m?.[1] as LineageId | undefined;
  const it = l && l in TREES ? (CLASSES[l]!.find((c) => c.sign === m![2]) ?? TREES[l].nodes.find((n) => n.id === m![2])) : null;
  return it ? `${say('{name} line', { name: it.name })}${m![3] ?? ''}` : say(key);
}

/** A new twig on the tree. */
export function sprout(tree: Twig[], t: Pick<Twig, 'from' | 'own' | 'name' | 'at' | 'lineage' | 'gene' | 'since'>): Twig {
  const twig: Twig = { ...t, id: tree.reduce((m, x) => Math.max(m, x.id), -1) + 1, till: null, kin: null };
  tree.push(twig);
  return twig;
}
export const twig = (tree: readonly Twig[], id: number): Twig | undefined => tree.find((t) => t.id === id);
/** The twig that `id` was part of in that year: itself, or whatever it grew out of. */
export function twigAt(tree: readonly Twig[], id: number, year: number): Twig | undefined {
  let t = tree.find((x) => x.id === id);
  while (t && t.from >= 0 && t.since < year) t = tree.find((x) => x.id === t!.from);
  return t;
}
/**
 * A habitat starts over: whatever grew there from your line has not happened. Only species of your own that died out
 * stay in the tree. `me`: the one you go on with, `at`: how many great steps lie behind it.
 */
export function prune(tree: Twig[], me: number, at: number): void {
  const line = new Set<number>(), here = new Set([me]);
  for (let t = twig(tree, me); t; t = twig(tree, t.from)) line.add(t.id);
  // Whoever it split off from in this habitat, and everything that grew out of any of them.
  for (let t = twig(tree, me); t && t.at === at && t.gene; t = twig(tree, t.from)) here.add(t.from);
  for (const t of tree) if (t.at === at && here.has(t.from)) here.add(t.id);
  for (let i = tree.length - 1; i >= 0; i--) {
    const t = tree[i]!, young = tree.filter((x) => x.from === t.id);
    if (line.has(t.id) || !here.has(t.id) || t.at !== at || (t.own && t.till !== null)) continue;
    if (young.length) t.till ??= Math.min(...young.map((x) => x.since));
    else tree.splice(i, 1);
  }
}
export const leave = (r: Left): Left => ({ lineage: r.lineage, genome: [...r.genome], born: r.born, letters: [...r.letters], points: r.points, path: r.path.map((c) => ({ ...c })) });

/**
 * What is alive today of a line that did not take your road. It became something else at the same fork, or a little
 * later: those who stay behind end close by, as their real relatives did. `taken`: species that are in the tree already.
 */
export function relative(line: Line, yours: string | null, taken: ReadonlySet<string>): Kin {
  const spells = whole(line), full = (e: EndingId) => KIN[e].filter((k) => taken.has(k.id)).length / KIN[e].length;
  const near = (l: LineageId, not: string | null): EndingId[] => {
    const { support } = outlook(spells, l), mine = l === line.lineage ? classOf(l, line.genome)?.road : undefined;
    const roads = LINEAGES[l].transitions.filter((t) => t.id !== not), ends = roads.flatMap((t) => (t.ending ? [{ e: t.ending, own: t.id === mine, s: support[t.id] ?? 0 }] : []));
    ends.sort((a, b) => Number(b.own) - Number(a.own) || full(a.e) - full(b.e) || b.s - a.s);
    const on = roads.flatMap((t) => (t.to ? [{ list: near(t.to, null), own: t.id === mine }] : [])), first = on.filter((o) => o.own).flatMap((o) => o.list), later = on.filter((o) => !o.own).flatMap((o) => o.list);
    return [...first, ...ends.map((x) => x.e), ...later];
  };
  const all = near(line.lineage, yours).flatMap((e) => rankKin(e, spells));
  return all.find((k) => !taken.has(k.id)) ?? all[0]!;
}
export const kinById = (id: string | null): { ending: EndingId; kin: Kin } | null => ALL_KIN.find((x) => x.kin.id === id) ?? null;
/** Species that are in the tree. */
export const kinIn = (tree: readonly Twig[]): Set<string> => new Set(tree.flatMap((t) => (t.kin ? [t.kin] : [])));

/** Reads a saved tree. Anything that does not hold together is left out, and with it whatever grew from there. */
export function readTree(raw: unknown): Twig[] {
  const out: Twig[] = [], genes = (l: LineageId) => TREES[l].nodes, num = (v: unknown, most: number) => Math.min(most, Math.max(0, Number(v) || 0));
  const word = (v: unknown) => String(v ?? '').slice(0, 60);
  const known = (l: unknown, g: unknown): boolean => typeof l === 'string' && l in TREES && Array.isArray(g) && g.every((id) => genes(l as LineageId).some((n) => n.id === id));
  const list = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);
  for (const t of Array.isArray(raw) ? (raw as Partial<Twig>[]) : []) {
    if (!t || typeof t.id !== 'number' || typeof t.from !== 'number' || !(String(t.lineage) in TREES) || out.some((x) => x.id === t.id) || (out.length ? !out.some((x) => x.id === t.from) : t.from !== -1)) continue;
    const l = t.lineage as LineageId, { left } = t;
    out.push({
      id: t.id, from: t.from, own: !!t.own, name: word(t.name), at: num(t.at, 99), lineage: l, gene: t.gene && genes(l).some((n) => n.id === t.gene) ? t.gene : null,
      since: num(t.since, 4400), till: t.till === null || t.till === undefined ? null : num(t.till, 4400), kin: kinById(t.kin ?? null) ? t.kin! : null,
      ...(left && known(left.lineage, left.genome) && Array.isArray(left.path) && left.path.every((c) => known(c?.lineage, c?.genome)) && {
        left: { lineage: left.lineage, genome: left.genome, born: num(left.born, left.genome.length), letters: list(left.letters), points: num(left.points, 99), path: left.path.map((c) => ({ ...c, letters: list(c.letters) })) },
      }),
    });
  }
  return out.length ? out : [root()];
}
