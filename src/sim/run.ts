/** A line of descent: what persists while bodies come and go. */
import { later, say } from '../lang';
import { readTree, root, sprout, twig, twigAt, type Twig } from './branches';
import { isClosed, pathTo, reachable, type Mutation } from './genome';
import { classOf } from './classes';
import { included, inherited, treeOf, worth, type Line } from './heritage';
import { ENDINGS, LINEAGES, type EndingId, type Transition } from './lineages';
import { PLACES, placeOf } from './sites';
import { STAGE_LIST, STAGES } from './stages';
import type { Fx } from './traits';
import { TREES, type LineageId } from './trees';
import { canTake, isLetter, joined, route, smallOf, spotOf, WEB } from './web/rules';

/** Steps in the web that a body plan is paced for: the years run up to this point. */
export const PACE = 28;

export interface Chapter {
  lineage: LineageId;
  genome: string[];
  deaths: number;
  /** How many of these it was born with. */
  born?: number;
  letters?: string[];
}

export interface Run {
  v: 1;
  seed: number;
  lineage: LineageId;
  genome: string[];
  /** How many of these it was born with: the first ones. */
  born: number;
  /** Single letters changed on the way through the web. */
  letters: string[];
  /** Mutations that turned up and were not used yet. Each buys one step in the web. */
  points: number;
  /** Where in the web the player wants to get to. */
  aim: string | null;
  /** How often the line has died out in this habitat. */
  deaths: number;
  path: Chapter[];
  ending: EndingId | 'stayed' | null;
  /** Landmarks it has settled, in every habitat. */
  places: string[];
  /** What it has lived through so far of how evolution works (`realm/laws.ts`). */
  laws: string[];
  /** Every species that has grown out of the first cell, and which of them this is. */
  tree: Twig[];
  twig: number;
}

/** What a line gains by being the first of its kind at a landmark. */
export const FIND = 2;
/** Mutations that come with the DNA of a species that has died out. */
export const SPOILS = 2;

export function newRun(seed: number): Run {
  return { v: 1, seed, lineage: 'luca', genome: [], born: 0, letters: [], points: 0, aim: null, deaths: 0, path: [], ending: null, places: [], laws: [], tree: [root()], twig: 0 };
}

export const nodesOf = (id: LineageId): Mutation[] => TREES[id].nodes;
export const mutation = (id: LineageId, m: string): Mutation => nodesOf(id).find((n) => n.id === m)!;

/** What earlier stages left in the genome for good. */
export function legacyOf(run: Run): Fx[] {
  return [...run.path.flatMap((c) => c.genome.map((g) => mutation(c.lineage, g).legacy).filter((x): x is Fx => !!x)), ...worth(run)];
}
/** What the letters of this body plan add up to. */
export const lettersOf = (run: Line): Fx[] => smallOf(run);

type Lived = Pick<Chapter, 'lineage' | 'genome' | 'born' | 'letters'>;
export const ageOf = (run: Omit<Lived, 'lineage'>): number => Math.min(1, Math.max(0, run.genome.length - (run.born ?? 0) + (run.letters?.length ?? 0)) / PACE);

/** Million years ago. A line may reach a place long after life there began: time never runs backwards. */
export function yearOf(run: Pick<Run, 'path' | 'ending'> & Lived): number {
  const till = (c: Lived, before: number) => {
    const s = STAGES[LINEAGES[c.lineage].stage], from = Math.min(s.from, before);
    return from + (s.to - from) * ageOf(c) * 0.92;
  };
  const year = run.path.reduce((y, c) => till(c, y), Infinity);
  // A line that has ended closed its last chapter.
  return run.ending ? year : till(run, year);
}

/** Major transitions that this genome has not yet ruled out. */
export function openRoads(run: Line): Transition[] {
  const tree = treeOf(run);
  return LINEAGES[run.lineage].transitions.filter((t) => t.needs.every((n) => run.genome.includes(n) || !isClosed(tree, run.genome, tree.nodes.find((m) => m.id === n)!)));
}
export function readyRoads(run: Line): Transition[] {
  return LINEAGES[run.lineage].transitions.filter((t) => t.needs.every((n) => run.genome.includes(n)));
}

/** Which roads would close if this mutation were taken. */
export function roadsClosedBy(run: Line, id: string): Transition[] {
  const after = openRoads({ ...run, genome: [...run.genome, id] });
  return openRoads(run).filter((t) => !after.includes(t));
}

export interface Aim {
  /** The road of this line's class, or the only one left. Null while there is a choice. */
  road: Transition | null;
  /** What it takes, in the order it can be had. */
  needs: { id: string; done: boolean }[];
  ready: boolean;
  /** How many steps in the web that is. */
  left: number;
}
/** What the line is working towards. */
export function aimOf(run: Line): Aim {
  const open = openRoads(run), mine = classOf(run.lineage, run.genome)?.road;
  const road = open.find((t) => t.id === mine) ?? (open.length === 1 ? open[0]! : null);
  const needs = road ? pathTo(TREES[run.lineage], road.needs).map((id) => ({ id, done: run.genome.includes(id) })) : [];
  return { road, needs, ready: !!road && needs.every((n) => n.done), left: road ? (route(run, road.needs)?.length ?? 0) : 0 };
}
/** Puts a letter or a gene in its place. Returns the gene that came with it because it runs in the family. */
function put(run: Run, id: string): string | null {
  if (isLetter(id)) {
    run.letters.push(id);
    return null;
  }
  const more = included(run, id);
  run.genome.push(id, ...(more ? [more] : []));
  return more;
}
/** One step in the web, for one mutation. Returns the gene that came with it because it runs in the family. */
export function take(run: Run, id: string): string | null {
  if (run.points < 1) throw new Error('no mutation left');
  if (!canTake(run, id)) throw new Error(`${id} is not one step away`);
  run.points--;
  return put(run, id);
}
/** Takes these changes, in this order. Returns the genes that came with them for free. */
export function spread(run: Run, steps: readonly string[] = []): string[] {
  return steps.flatMap((id) => (run.genome.includes(id) ? [] : (take(run, id) ?? [])));
}

/** What a line starts a stage with. */
function beBorn(run: Run): void {
  run.genome = inherited(run).born.map((b) => b.id);
  run.born = run.genome.length;
  run.letters = [];
}

const closed = (run: Run): Chapter => ({ lineage: run.lineage, genome: run.genome.slice(), deaths: run.deaths, born: run.born, letters: run.letters.slice() });

export function cross(run: Run, t: Transition): void {
  run.path.push(closed(run));
  run.deaths = 0;
  if (t.ending) {
    run.ending = t.ending;
    return;
  }
  run.lineage = t.to!;
  beBorn(run);
}

/** When a chapter of a line began. */
export const startOf = (run: Pick<Run, 'path'>, chapter: number, lineage: LineageId): number => yearOf({ path: run.path.slice(0, chapter), ending: null, lineage, genome: [] });

/** Back to the start of an earlier chapter, to take another road. What has been stays in the tree, as a branch of its own. */
export function rewind(run: Run, chapter: number): void {
  const c = run.path[chapter];
  if (!c) throw new Error(`no chapter ${chapter}`);
  const since = startOf(run, chapter, c.lineage), trunk = twigAt(run.tree, run.twig, since);
  if (trunk && twig(run.tree, run.twig)?.till != null) run.twig = sprout(run.tree, { from: trunk.id, own: true, name: later('Another try'), at: chapter, lineage: c.lineage, gene: null, since }).id;
  run.path = run.path.slice(0, chapter);
  Object.assign(run, { lineage: c.lineage, deaths: 0, points: 0, ending: null });
  // What was found from here on is there to be found again.
  const from = STAGES[LINEAGES[c.lineage].stage].index, ahead = STAGE_LIST.filter((s) => s.index >= from).flatMap((s) => PLACES[s.id].map((p) => p.id));
  run.places = run.places.filter((id) => !ahead.includes(id));
  beBorn(run);
}

/** Another species of yours is led on, from where it was left. Whoever you led until now has to be in the tree already. */
export function leadOn(run: Run, id: number): boolean {
  const t = twig(run.tree, id), left = t?.left;
  if (!t || !left) return false;
  delete t.left;
  Object.assign(t, { till: null, kin: null });
  Object.assign(run, { lineage: left.lineage, genome: [...left.genome], born: left.born, letters: [...left.letters], points: left.points, path: left.path.map((c) => ({ ...c })), aim: null, deaths: 0, ending: null, twig: id });
  return true;
}

/** The line stops changing, and is still here today. */
export function stay(run: Run): void {
  run.path.push(closed(run));
  run.ending = 'stayed';
}

const STAYED: Record<LineageId, string> = {
  luca: 'the bacteria and archaea, still the most numerous living things there are',
  archaeon: 'the Asgard archaea, still living slowly in the mud of the deep sea',
  cyano: 'the cyanobacteria, which still make a large share of the oxygen you breathe',
  protist: 'the choanoflagellates and other single-celled hunters in every drop of pond water',
  alga: 'the green algae, from pond scum to sea lettuce',
  animal: 'the simple bottom-dwelling animals, such as sponges and flatworms',
  chordate: 'the lampreys and hagfish, which have done without jaws for half a billion years',
  arthropod: 'the arthropods of the sea floor',
  fish: 'the armoured fish of the Devonian, which left many bones and no descendants',
  scorpion: 'the sea scorpions, which held on until the greatest extinction of all, 252 million years ago',
  tetrapod: 'the lobe-finned fish, with coelacanths and lungfish as the last of them',
  arachnid: 'the horseshoe crabs, which still come ashore only to breed',
};

/** What a line became that stopped here: the group named by the choice that closed the last road. */
export function stayedAs(lineage: LineageId, genome: readonly string[]): string {
  for (const id of [...genome].reverse()) {
    const m = mutation(lineage, id);
    if (m.becomes) return m.becomes;
  }
  return say(STAYED[lineage]);
}

const KEY = 'evolve.run.v1';
export interface Store {
  getItem(k: string): string | null;
  setItem(k: string, v: string): void;
  removeItem(k: string): void;
}

export function save(run: Run, store: Store): void {
  try {
    store.setItem(KEY, JSON.stringify(run));
  } catch {
    /* Private mode or a full disk: play on without saving. */
  }
}

/** Returns null for anything that is not a run this version understands. */
export function load(store: Store): Run | null {
  let raw: string | null = null;
  try {
    raw = store.getItem(KEY);
  } catch {
    return null;
  }
  return raw ? parse(raw) : null;
}
export function parse(raw: string): Run | null {
  try {
    const r = JSON.parse(raw) as Run & { offered?: unknown; extra?: unknown };
    if (r?.v !== 1 || !(r.lineage in TREES) || !Array.isArray(r.genome) || !Array.isArray(r.path)) return null;
    const ok = (l: LineageId, g: string[]) => l in TREES && Array.isArray(g) && g.every((id) => nodesOf(l).some((n) => n.id === id));
    if (!ok(r.lineage, r.genome) || !r.path.every((c) => ok(c.lineage, c.genome))) return null;
    if (r.ending && r.ending !== 'stayed' && !(r.ending in ENDINGS)) return null;
    // The trees may have changed since this was saved: keep, in their order, the mutations that still fit together.
    const born = Math.min(r.genome.length, Math.max(0, Math.floor(Number(r.born) || 0)));
    const kept: string[] = r.genome.slice(0, born);
    for (let go = true; go;) {
      const next = r.genome.find((id) => !kept.includes(id) && reachable(TREES[r.lineage], kept).some((m) => m.id === id));
      go = next !== undefined;
      if (next) kept.push(next);
    }
    r.genome = kept;
    const { offered, extra } = r, count = (v: unknown) => Math.min(99, Math.max(0, Math.floor(Number(v) || 0)));
    // Letters whose place in the web is gone are given back as mutations.
    const known = (l: LineageId, list: unknown) => (Array.isArray(list) ? [...new Set(list.filter((id): id is string => !!spotOf(l, String(id))?.letter))] : []);
    const letters = joined({ lineage: r.lineage, genome: kept, letters: known(r.lineage, r.letters) }), had = Array.isArray(r.letters) ? r.letters.length : 0;
    // Before there was a web, a line could take one gene each time, and one more for every place it had found.
    const tree = readTree(r.tree), me = twig(tree, Number(r.twig)) ? Number(r.twig) : 0;
    const old = r.points === undefined, points = old ? count(extra) * 3 + (Array.isArray(offered) ? 4 : 0) : count(r.points);
    return {
      v: 1, seed: Number(r.seed) || 1, lineage: r.lineage, genome: kept, born, letters, points: points + had - letters.length, aim: typeof r.aim === 'string' && WEB.spots.has(r.aim) ? r.aim : null,
      deaths: count(r.deaths), path: r.path.map((c) => ({ ...c, letters: known(c.lineage, c.letters) })), ending: r.ending ?? null, places: Array.isArray(r.places) ? r.places.filter((id) => !!placeOf(id)) : [],
      laws: Array.isArray(r.laws) ? r.laws.filter((id) => typeof id === 'string') : [],
      tree, twig: me,
    };
  } catch {
    return null;
  }
}
export function forget(store: Store): void {
  try {
    store.removeItem(KEY);
  } catch {
    /* Nothing to forget. */
  }
}
