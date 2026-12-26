/**
 * Saved games of the PC version. Whatever is being played is written down in local storage every few seconds, and that
 * works up to the last moment, also while the window closes: one place is for a line, another one for a match. All the
 * rest lies on a shelf in a database: games that were left for another one, and what the player has saved by hand.
 */
import { LINEAGES } from '../sim/lineages';
import { pointsOf, type Save } from '../sim/match';
import type { StageId } from '../sim/stages';
import { SEATS } from '../sim/realm/seat';
import { classOf } from '../sim/classes';
import { twig } from '../sim/branches';
import { parse, yearOf, type Store } from '../sim/run';
import type { LineageId } from '../sim/trees';
import { changesOf } from '../ui/line';
import { opened } from './carry';

const RUN = 'evolve.run.v1', REALM = 'evolve.realm.v1', WHEN = 'evolve.when.v1', MATCH = 'evolve.match.v1', FOUND = 'evolve.found.v1', LAWS = 'evolve.laws.v1';
/** So many of those stay that the game has put there by itself. What was saved by hand stays until somebody deletes it. */
export const MOST = 20;
/** Seconds in a habitat after which it would be a pity to lose them. */
const WORTH = 20;
/** Milliseconds that the database may take for one thing. */
const PATIENCE = 10000;

/** The line, and the habitat that it lives in, as local storage has them. */
export interface LineGame { kind: 'line'; run: string; realm: string | null }
/** A match, with everything that it takes to open its room again. */
export interface MatchGame {
  kind: 'match';
  at: number;
  /** Code of the room, and whether it was opened here: then the same link leads there again. `by`: whoever else has opened it, and may still be there. */
  code: string;
  host: boolean;
  by: string;
  /** Which player this computer belongs to, and which ones the others are, by what they are known by. */
  me: number;
  known: [string, number][];
  save: Save;
}
export type Kept = LineGame | MatchGame;

/** What the list says about it, without having to read all of it. */
export type Label =
  /** `sign`: the gene that made it what it is. `kin`: what is alive of it today. `over`: it has come to its end. */
  | { kind: 'line'; lineage: LineageId; sign: string | null; kin: string | null; over: boolean; year: number; changes: number; points: number }
  /** `by`: whoever has opened the room, if that was somebody else. `of`: the same for every save of one match. `far`: how far it had come. */
  | { kind: 'match'; stage: StageId; leg: number; length: number; me: number; names: string[]; points: number[]; by: string; of: string; far: number };
export interface Entry {
  id: string;
  /** Milliseconds, or 0 if nobody knows. */
  at: number;
  /** Saved by the player, and not by the game. */
  hand: boolean;
  label: Label;
}

/** Nothing if it cannot be read. */
export function labelOf(g: Kept): Label | null {
  if (g.kind === 'line') {
    const run = parse(g.run);
    if (!run) return null;
    const { lineage, genome } = run.ending ? run.path[run.path.length - 1]! : run;
    return { kind: 'line', lineage, sign: classOf(lineage, genome)?.sign ?? null, kin: run.ending ? (twig(run.tree, run.twig)?.kin ?? null) : null, over: !!run.ending, year: yearOf(run), changes: changesOf(run), points: run.points };
  }
  try {
    const { save: s, me, code, by } = g;
    return {
      kind: 'match', stage: LINEAGES[s.runs[me]!.lineage].stage, leg: s.leg, length: s.rules.length, me, names: s.players.map((p) => p.name), points: s.players.map((_, i) => pointsOf(s.log, i)),
      by, of: `${code}:${s.rules.seed}`, far: s.leg * 1e5 + s.realm.time,
    };
  } catch {
    return null;
  }
}

// ── What is being played ─────────────────────────────────────────────────

export function lineIn(store: Store): LineGame | null {
  const run = store.getItem(RUN);
  return run ? { kind: 'line', run, realm: store.getItem(REALM) } : null;
}
export function putLine(store: Store, g: LineGame): void {
  store.setItem(RUN, g.run);
  if (g.realm) store.setItem(REALM, g.realm);
  else store.removeItem(REALM);
}
/** Seconds that it has lived in the habitat it is in. */
function spent(g: LineGame): number {
  try {
    return Number((JSON.parse(g.realm ?? 'null') as { f?: { time?: unknown } } | null)?.f?.time) || 0;
  } catch {
    return 0;
  }
}
/** The line in the list, although it is not on the shelf. */
export function current(store: Store): Entry | null {
  const line = lineIn(store), label = line && labelOf(line);
  return label && { id: '', at: Number(store.getItem(WHEN)) || 0, hand: false, label };
}
/** The line was saved at this moment. */
export const stamp = (store: Store, at: number): void => store.setItem(WHEN, String(at));

/** Text, because a match goes on while it is being put on the shelf. Nothing when it is over, or if it has only just begun and nobody has asked for it. */
export function matchText(g: Omit<MatchGame, 'kind' | 'at'>, asked = false): string | null {
  const { phase, leg, realm } = g.save;
  return phase === 'over' || (!asked && phase === 'play' && !leg && realm.time < WORTH) ? null : JSON.stringify({ kind: 'match', at: Date.now(), ...g } satisfies MatchGame);
}
/** Whether it can go on is another question: see `revive` in party.ts. */
export function readMatch(text: string | null): MatchGame | null {
  try {
    const g = JSON.parse(text ?? 'null') as MatchGame | null;
    if (g?.kind !== 'match' || !Number.isInteger(g.me) || !(g.me >= 0 && g.me < SEATS) || typeof g.code !== 'string' || !g.save) return null;
    const known = (Array.isArray(g.known) ? g.known : []).filter((k): k is [string, number] => Array.isArray(k) && typeof k[0] === 'string' && Number.isInteger(k[1])), out: MatchGame = { ...g, at: Number(g.at) || 0, host: g.host === true, by: typeof g.by === 'string' ? g.by.slice(0, 16) : '', known };
    return labelOf(out) ? out : null;
  } catch {
    return null;
  }
}
export const keepMatch = (store: Store, text: string | null): void => (text ? store.setItem(MATCH, text) : store.removeItem(MATCH));

// ── Files ────────────────────────────────────────────────────────────────

/** The text of a file with this game. A line can be opened by the browser version as well. */
export function toFile(g: Kept, store: Store): string {
  if (g.kind === 'match') return JSON.stringify({ evolve: 1, match: g });
  const saved = { [RUN]: g.run, [REALM]: g.realm, [FOUND]: store.getItem(FOUND), [LAWS]: store.getItem(LAWS) };
  return JSON.stringify({ evolve: 1, saved: Object.fromEntries(Object.entries(saved).filter(([, v]) => v)) });
}
/** The game in a file, and what else it knows: species that were found, and laws that were seen. */
export function fromFile(text: string): { game: Kept; found: string[]; laws: string[] } | null {
  const p = opened(text), names = (v: string | undefined) => {
    const list: unknown = JSON.parse(v ?? '[]');
    return Array.isArray(list) ? list.filter((x): x is string => typeof x === 'string') : [];
  };
  if (p?.run) return { game: { kind: 'line', run: p.saved[RUN]!, realm: p.saved[REALM] ?? null }, found: names(p.saved[FOUND]), laws: names(p.saved[LAWS]) };
  try {
    const { evolve, match } = JSON.parse(text) as { evolve?: unknown; match?: unknown }, game = evolve === 1 ? readMatch(JSON.stringify(match ?? null)) : null;
    return game && { game, found: [], laws: [] };
  } catch {
    return null;
  }
}

// ── The shelf ────────────────────────────────────────────────────────────

/** What is being played, as text, at one moment. */
export interface Noted { at: number; text: string }
/** Where all of it lies. The labels are apart, so that the list is there at once. */
export interface Depot {
  labels(): Promise<Entry[]>;
  game(id: string): Promise<Kept | undefined>;
  /** All of this happens, or nothing. */
  change(add: readonly { entry: Entry; game: Kept }[], drop: readonly string[]): Promise<void>;
  /** The line and the match that are being played have a place apart from the others. */
  noted(kind: Kept['kind']): Promise<Noted | undefined>;
  note(kind: Kept['kind'], what: Noted | null): Promise<void>;
}

// Done means that it is on the disk: the window may close right after it, and the power may go.
const SAFE = { durability: 'strict' } as const;
const answer = <T>(r: IDBRequest<T>) => new Promise<T>((done, fail) => {
  r.onsuccess = () => done(r.result);
  r.onerror = () => fail(r.error ?? new Error('no answer'));
});
export function database(name = 'evolve'): Depot {
  let db: Promise<IDBDatabase> | null = null;
  const open = () => (db ??= (() => {
    const r = indexedDB.open(name, 1);
    r.onupgradeneeded = () => ['labels', 'games', 'now'].forEach((s) => r.result.createObjectStore(s));
    // Next time it may work.
    return answer(r).catch((e: unknown) => {
      db = null;
      throw e;
    });
  })());
  const read = async (from: string) => (await open()).transaction(from).objectStore(from);
  const over = (t: IDBTransaction) => new Promise<void>((done, fail) => {
    t.oncomplete = () => done();
    t.onabort = () => fail(t.error ?? new Error('not written'));
  });
  return {
    labels: async () => answer((await read('labels')).getAll() as IDBRequest<Entry[]>),
    game: async (id) => answer((await read('games')).get(id) as IDBRequest<Kept | undefined>),
    async change(add, drop) {
      const t = (await open()).transaction(['labels', 'games'], 'readwrite', SAFE), labels = t.objectStore('labels'), games = t.objectStore('games'), done = over(t);
      for (const { entry, game } of add) {
        labels.put(entry, entry.id);
        games.put(game, entry.id);
      }
      for (const id of drop) {
        labels.delete(id);
        games.delete(id);
      }
      return done;
    },
    noted: async (kind) => answer((await read('now')).get(kind) as IDBRequest<Noted | undefined>),
    async note(kind, what) {
      const t = (await open()).transaction('now', 'readwrite', SAFE), now = t.objectStore('now');
      if (what) now.put(what, kind);
      else now.delete(kind);
      return over(t);
    },
  };
}

export class Shelf {
  private last: Promise<unknown> = Promise.resolve();
  constructor(private readonly store: Store, private readonly depot: Depot = database(), private readonly now: () => number = Date.now) {}

  /** One thing after the other. Whatever gets no answer has failed: nobody should have to wait for it, or for what comes next. */
  private turn<T>(f: () => Promise<T>): Promise<T> {
    const p = this.last.then(() => new Promise<T>((done, fail) => {
      const late = setTimeout(() => fail(new Error('no answer')), PATIENCE);
      f().then(done, fail).finally(() => clearTimeout(late));
    }));
    this.last = p.catch(() => {});
    return p;
  }
  /** The newest first. */
  list(): Promise<Entry[]> {
    return this.turn(async () => (await this.depot.labels()).sort((a, b) => b.at - a.at));
  }
  get(id: string): Promise<Kept | null> {
    return this.turn(async () => (await this.depot.game(id)) ?? null);
  }
  drop(id: string): Promise<void> {
    return this.turn(() => this.depot.change([], [id]));
  }
  /** Puts a game on the shelf. Returns nothing if it cannot be read. */
  put(game: Kept, hand: boolean, at = this.now()): Promise<Entry | null> {
    return this.turn(() => this.add(game, hand, at));
  }
  private async add(game: Kept, hand: boolean, at: number): Promise<Entry | null> {
    const label = labelOf(game);
    if (!label) return null;
    const entry: Entry = { id: crypto.randomUUID(), at, hand, label };
    await this.depot.change([{ entry, game }], hand ? [] : this.old(await this.depot.labels(), label));
    return entry;
  }
  /** What makes room for one more that the game puts here by itself: the same match when it was not as far yet, and then the oldest ones. */
  private old(all: Entry[], now: Label): string[] {
    const own = all.filter((e) => !e.hand).sort((a, b) => b.at - a.at), same = own.filter(({ label: l }) => l.kind === 'match' && now.kind === 'match' && l.of === now.of && l.far <= now.far);
    return [...same, ...own.filter((e) => !same.includes(e)).slice(MOST - 1)].map((e) => e.id);
  }

  /** The line that was being played is put away, because another one takes its place. One that has only just begun is not worth it. */
  putAway(): Promise<void> {
    return this.turn(async () => {
      const line = lineIn(this.store), run = line && parse(line.run);
      if (line && run && (run.path.length || run.deaths || changesOf(run) || spent(line) >= WORTH)) await this.add(line, false, Number(this.store.getItem(WHEN)) || this.now());
    });
  }
  /**
   * Writes down what is being played, again and again. What is in local storage reaches the disk minutes later, which is
   * fine as long as the program is closed like any other. If it dies, or the power goes, this is what is left.
   */
  note(kind: Kept['kind'], text: string | null, at = this.now()): Promise<void> {
    return this.turn(() => this.depot.note(kind, text === null ? null : { at, text }));
  }
  /** The program starts. If it has died, the line is newer here than in local storage. `early`: nobody plays yet. */
  mend(early = () => true): Promise<void> {
    return this.turn(async () => {
      const last = await this.depot.noted('line');
      if (!last || !early() || last.at <= (Number(this.store.getItem(WHEN)) || 0)) return;
      putLine(this.store, JSON.parse(last.text) as LineGame);
      stamp(this.store, last.at);
    });
  }
  /**
   * The match that was being played is put away: as it was when it was left, or, if the program has died, as it was
   * written down last. If that does not work it stays where it is, for the next time.
   */
  tidy(): Promise<Entry | null> {
    return this.turn(async () => {
      const text = this.store.getItem(MATCH), last = await this.depot.noted('match');
      let entry: Entry | null = null;
      for (const g of [readMatch(last?.text ?? null), readMatch(text)].filter((g) => !!g).sort((a, b) => a.at - b.at)) entry = (await this.add(g, false, g.at)) ?? entry;
      // By now there may be another one.
      if (text !== null && this.store.getItem(MATCH) === text) this.store.removeItem(MATCH);
      if (last) await this.depot.note('match', null);
      return entry;
    });
  }
  /** A match has been played to its end: nobody needs to go on with it. */
  over(code: string, seed: number): Promise<void> {
    return this.turn(async () => {
      const done = (await this.depot.labels()).filter(({ hand, label: l }) => !hand && l.kind === 'match' && l.of === `${code}:${seed}`);
      if (done.length) await this.depot.change([], done.map((e) => e.id));
      await this.depot.note('match', null);
    });
  }
}
