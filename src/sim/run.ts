/** A line of descent: what persists while bodies come and go. */
import { Rng } from '../core/rng';
import { isClosed, pathTo, reachable, type Mutation } from './genome';
import { CLASSES, classOf } from './classes';
import { included, inherited, treeOf, worth, type Line } from './heritage';
import { MAPS } from './layout';
import { ENDINGS, LINEAGES, type EndingId, type Transition } from './lineages';
import { PLACES, placeOf } from './sites';
import { STAGE_LIST, STAGES } from './stages';
import type { Fx } from './traits';
import { TREES, type LineageId } from './trees';
import { canTake, isLetter, joined, journey, nextSteps, route, smallOf, spotOf, WEB } from './web/rules';
import type { Heir } from './world';

/** Steps in the web a body plan is paced for. The world keeps getting harder up to this point. */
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
  /** Births since the last mutation worth keeping. */
  births: number;
  /** Sisters that are with you. */
  kin: number;
  /** Where in the web the player wants to get to. */
  aim: string | null;
  /** 0..100: relatives that live elsewhere. As long as there are some, the line goes on when nobody here is left. */
  population: number;
  /** How often the genes have changed in this body plan. */
  generation: number;
  deaths: number;
  extinctions: number;
  path: Chapter[];
  /** Gene pools of the other species in this stage. */
  genes: Record<string, { speed: number; wary: number }>;
  ending: EndingId | 'stayed' | null;
  met: string[];
  seconds: number;
  /** Landmarks found so far, in every stage. */
  places: string[];
  /** What the line has seen of the present stage, packed. */
  chart: string;
}

/** What a line gains by being the first of its kind at a landmark. */
export const FIND = 2;
/** Mutations that come with the DNA of a family that has been wiped out. */
export const SPOILS = 2;

export function newRun(seed: number): Run {
  return { v: 1, seed, lineage: 'luca', genome: [], born: 0, letters: [], points: 0, births: 0, kin: 0, aim: null, population: 60, generation: 0, deaths: 0, extinctions: 0, path: [], genes: {}, ending: null, met: [], seconds: 0, places: [], chart: '' };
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

/** Mutations that lead towards a transition that is still possible. */
export function keyMutations(run: Line): string[] {
  const tree = treeOf(run);
  return [...new Set(openRoads(run).flatMap((t) => pathTo(tree, t.needs)))];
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
/** Nothing is left to take here. */
export const spent = (run: Line): boolean => !nextSteps(run).length;

/** Births it takes until the next mutation worth keeping turns up. The better a body fits already, the rarer those are. */
export function births(run: Run): number {
  const n = run.genome.length - run.born + run.letters.length + run.points, { brood } = LINEAGES[run.lineage];
  return Math.round(Math.min(1.6 * brood, 1 + (brood - 1) * n * 0.1));
}
/** One more is born. `variety`: how many copying errors there are, next to the usual. Returns true when one of them is worth keeping. */
export function bear(run: Run, variety = 1): boolean {
  run.births += variety;
  const need = births(run);
  if (run.births < need) return false;
  run.births = Math.min(run.births - need, need);
  run.points++;
  return true;
}
/** The next step in the web towards where the player wants to get to. Null if that is reached, or out of reach. */
export const onward = (run: Run): string | null => (run.aim ? (journey(run, run.aim)?.laps[0]?.steps[0] ?? null) : null);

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
/** Genes from outside cost nothing. Returns the ones that fitted. */
export function absorb(run: Run, genes: readonly string[]): string[] {
  const got = genes.filter((id) => {
    if (!reachable(treeOf(run), run.genome).some((m) => m.id === id)) return false;
    put(run, id);
    return true;
  });
  return got;
}
/** The first of a line at a landmark: there is room for more of its kind, and among them are some that are different. */
export function settle(run: Run, place: string): void {
  if (run.places.includes(place)) return;
  run.places.push(place);
  run.population = Math.min(100, run.population + 8);
  run.points += FIND;
}

/**
 * Mutations that turned up in other lines and can be picked up out there. Never one that decides
 * the class, closes a road or rules something else out: those are for the player to choose.
 * `there` lie about already, and stay in the list as long as they are of use.
 */
export function strays(run: Run, most = 2, there: readonly string[] = []): string[] {
  const rng = new Rng(run.seed * 613 + run.path.length * 7757 + run.generation * 90001 + run.extinctions * 131071);
  const signs = CLASSES[run.lineage]!.map((c) => c.sign), tree = treeOf(run), keys = keyMutations(run);
  // Each of them has to work without the others: nobody knows which will be found.
  const all = reachable(tree, run.genome).filter((m) => !signs.includes(m.id) && !m.excludes?.length && !tree.nodes.some((x) => x.excludes?.includes(m.id)) && !roadsClosedBy(run, m.id).length);
  const out = there.filter((id, i) => there.indexOf(id) === i && all.some((m) => m.id === id));
  while (out.length < Math.min(most, all.length)) {
    // The first leads towards the way on, if one does.
    const rest = all.filter((m) => !out.includes(m.id)), onward = out.length ? [] : rest.filter((m) => keys.includes(m.id));
    out.push(rng.pick(onward.length ? onward : rest).id);
  }
  return out;
}
/** What the genes make of a body now. `there`: genes that lie about in its world already. `away`: it lives somewhere else. */
export function heir(run: Run, there: readonly string[] = [], away = false): Heir {
  const all = strays(run, 3, away ? [] : there), lies = (g: string, i: number) => i < 2 || (!away && there.includes(g));
  // Two lie about, a third turns up with an event.
  return { genome: run.genome.slice(), small: lettersOf(run), age: ageOf(run), strays: all.filter(lies), spare: all.filter((g, i) => !lies(g, i)) };
}
/** Which way of laying out the landmarks this line lives with. */
export const mapOf = (run: Run): number => Math.abs(Math.floor(run.seed)) % MAPS;

/** These changes, in this order, spread through the family. Returns the genes that came with them for free. */
export function spread(run: Run, steps: readonly string[] = []): string[] {
  const free = steps.flatMap((id) => (run.genome.includes(id) ? [] : (take(run, id) ?? [])));
  run.generation++;
  return free;
}
/** Someone has left to live elsewhere. */
export function part(run: Run, n = 1): void {
  run.population = Math.min(100, run.population + 1.6 * n);
}

export interface Loss {
  extinct: boolean;
  /** Genes lost because a cousin that branched off earlier takes over, and how many letters. */
  lost: string[];
  letters: number;
}

/** Nobody is left here. Relatives from elsewhere take over, as long as there are any. */
export function die(run: Run): Loss {
  run.deaths++;
  run.generation++;
  run.kin = 0;
  run.population -= 22;
  if (run.population > 0) return { extinct: false, lost: [], letters: 0 };
  run.extinctions++;
  const keep = Math.max(run.born, Math.floor(run.genome.length / 2));
  const lost = run.genome.splice(keep), had = run.letters.length;
  run.letters.splice(Math.floor(had / 2));
  run.letters = joined(run);
  run.population = 48;
  return { extinct: true, lost, letters: had - run.letters.length };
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
  run.deaths = run.births = 0;
  // Many cells that are one body now, or one inside the other: that is a new beginning. Otherwise a few of them arrive together.
  run.kin = ['cells', 'engulf', 'swallowed'].includes(t.deed.kind) ? 0 : 2;
  run.genes = {};
  run.chart = '';
  if (t.ending) {
    run.ending = t.ending;
    return;
  }
  run.lineage = t.to!;
  beBorn(run);
  run.generation = 0;
  run.population = 72;
}

/** Back to the start of an earlier chapter, to take another road. */
export function rewind(run: Run, chapter: number): void {
  const c = run.path[chapter];
  if (!c) throw new Error(`no chapter ${chapter}`);
  run.path = run.path.slice(0, chapter);
  Object.assign(run, { lineage: c.lineage, population: 72, generation: 0, deaths: 0, points: 0, births: 0, kin: 0, genes: {}, ending: null, chart: '' });
  // What was found from here on is there to be found again.
  const from = STAGES[LINEAGES[c.lineage].stage].index, later = STAGE_LIST.filter((s) => s.index >= from).flatMap((s) => PLACES[s.id].map((p) => p.id));
  run.places = run.places.filter((id) => !later.includes(id));
  beBorn(run);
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
  return STAYED[lineage];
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
    const r = JSON.parse(raw) as Run & { offered?: unknown; extra?: unknown; ripe?: unknown };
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
    const base = newRun(Number(r.seed) || 1), { offered, extra, ripe: _, ...rest } = r, count = (v: unknown) => Math.min(99, Math.max(0, Math.floor(Number(v) || 0)));
    // Letters whose place in the web is gone are given back as mutations.
    const known = (l: LineageId, list: unknown) => (Array.isArray(list) ? [...new Set(list.filter((id): id is string => !!spotOf(l, String(id))?.letter))] : []);
    const letters = joined({ lineage: r.lineage, genome: kept, letters: known(r.lineage, r.letters) }), had = Array.isArray(r.letters) ? r.letters.length : 0;
    // Before there was a web, a line could take one gene each time, and one more for every place it had found.
    const old = r.points === undefined, points = old ? count(extra) * 3 + (Array.isArray(offered) ? 4 : 0) : count(r.points);
    return {
      ...base, ...rest, born, letters, points: points + had - letters.length, births: count(r.births), kin: Math.min(40, count(r.kin)), aim: typeof r.aim === 'string' && WEB.spots.has(r.aim) ? r.aim : null,
      path: r.path.map((c) => ({ ...c, letters: known(c.lineage, c.letters) })), population: Math.min(100, Math.max(1, Number(r.population) || 60)), met: Array.isArray(r.met) ? r.met : [], genes: r.genes ?? {},
      places: Array.isArray(r.places) ? r.places.filter((id) => !!placeOf(id)) : [], chart: typeof r.chart === 'string' ? r.chart : '',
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
