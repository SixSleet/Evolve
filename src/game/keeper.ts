/** Saved games. Only the version for the PC has them, and only that one ever loads this part of the game. */
import { say } from '../lang';
import { ALL_KIN, remember } from '../sim/kin';
import { keepLaw, LAWS } from '../sim/realm/laws';
import { dropRealm } from '../sim/realm/save';
import { forget, load, parse } from '../sim/run';
import { backTo, lastCopy, savesPage } from '../ui/saves';
import { store, type Game } from './game';
import { current, fromFile, keepMatch, lineIn, matchText, putLine, readMatch, Shelf, stamp, toFile, type Entry, type MatchGame } from './shelf';

/** A match as it is at one moment, with everything that it takes to go on with it another day. */
export type Moment = Omit<MatchGame, 'kind' | 'at'>;

export class Keeper {
  private readonly shelf = new Shelf(store);
  /** The match that the program was closed in, or that broke off. */
  private torn: Entry | null = null;

  constructor(private readonly game: Game) {}

  /** When the program starts: a match that nobody has left is put with the others. */
  async start(): Promise<void> {
    void navigator.storage?.persist?.().catch(() => {});
    const { shelf } = this;
    let late = false;
    const found = shelf.mend(() => !late).then(() => shelf.tidy()).catch((e: unknown) => {
      // Then the list says so as well.
      console.error(e);
      return null;
    });
    // It takes a moment. If it ever takes longer, the game begins without it.
    this.torn = await Promise.race([found, new Promise<null>((go) => setTimeout(() => {
      late = true;
      go(null);
    }, 3000))]);
  }

  // ── What is being played ───────────────────────────────────────────────

  /** The line has been saved just now. */
  line(): void {
    const at = Date.now(), g = lineIn(store);
    stamp(store, at);
    void this.shelf.note('line', g && JSON.stringify(g), at).catch(() => {});
  }
  /** The match on the map is written down, if it is worth it. True: it is safe. */
  async match(m: Moment): Promise<boolean> {
    const text = matchText(m);
    return this.shelf.note('match', text).then(() => !!text, () => false);
  }
  /** The same when it is being left. There may be no time to wait for anything. */
  leave(m: Moment): boolean {
    try {
      const text = matchText(m);
      keepMatch(store, text);
      return !!text;
    } catch {
      return false;
    }
  }
  /** The match does not change any more, whatever happens on the map. */
  still(m: Moment): MatchGame | null {
    return readMatch(matchText(m, true));
  }
  /** Keeps this moment until the player deletes it. */
  async now(): Promise<boolean> {
    const { game } = this;
    game.keep();
    const g = game.match ? game.club!.moment() : lineIn(store);
    return !!g && !!(await this.shelf.put(g, true).catch(() => null));
  }

  // ── On the shelf and back ──────────────────────────────────────────────

  /** The line that is here makes room for another one. False: it is still the only copy. */
  async putAway(): Promise<boolean> {
    try {
      await this.shelf.putAway();
      return true;
    } catch (e) {
      console.error(e);
      return false;
    }
  }
  /** Another line is to take the place of one that could not be put away. That is for the player to decide. */
  lastCopy(go: () => void): void {
    const { game } = this, back = () => void game.showTitle();
    game.resume = back;
    game.show(lastCopy({ go, back, saves: () => this.open(game.titlePage) }));
  }
  /** The match that is here has been left. Gives back where it lies now. */
  async tidy(): Promise<string | null> {
    return (await this.shelf.tidy().catch(() => null))?.id ?? null;
  }
  /** Something goes on that was put here by the game. */
  async drop(id: string | null): Promise<void> {
    if (id) await this.shelf.drop(id).catch(() => {});
  }
  /** Nobody needs to go on with a match that is over. */
  async over(code: string, seed: number): Promise<void> {
    await this.shelf.over(code, seed).catch(() => {});
  }

  /** On the title: straight back to the match that the program was closed in. */
  get back(): { text: string; go: () => void } | null {
    const { torn } = this;
    return torn && { text: backTo(torn.label), go: () => void this.goOn(torn).then((wrong) => wrong && this.open(this.game.titlePage)) };
  }
  /** The list, from the title, from the menu, or on the way to the others. `matches`: only those. */
  open(back: () => void, matches = false): void {
    const { game, shelf } = this, playing = game.mode !== 'title' && !!game.run;
    game.resume = back;
    game.show(savesPage({
      back, matches, playing,
      list: async () => {
        const all = await shelf.list().catch(() => null), line = current(store);
        return { entries: [...(line ? [line] : []), ...(all ?? [])].sort((a, b) => (b.at || Infinity) - (a.at || Infinity)), broken: !all };
      },
      go: async (e) => {
        if (e.id) return this.goOn(e);
        if (playing) game.toMap();
        else void game.begin(load(store)!);
        return null;
      },
      drop: async (e) => {
        if (e.id) await shelf.drop(e.id);
        else {
          forget(store);
          dropRealm(store);
          await shelf.note('line', null);
        }
        if (e.id === this.torn?.id) this.torn = null;
        return null;
      },
      file: async (e) => {
        const g = e.id ? await shelf.get(e.id) : lineIn(store);
        return g && toFile(g, store);
      },
      bring: async (text) => {
        const got = fromFile(text);
        if (!got) return say('This file holds no game of Evolve.');
        if (got.game.kind === 'match' && !(await import('./party')).revive(got.game.save)) return say('The match in this file was saved by another version of the game, and cannot go on.');
        for (const { kin } of ALL_KIN) if (got.found.includes(kin.id)) remember(store, kin.id);
        for (const { id } of LAWS) if (got.laws.includes(id)) keepLaw(store, id);
        return (await shelf.put(got.game, true)) ?? say('This file holds no game of Evolve.');
      },
    }));
  }
  /** Gives back what is in the way, if anything is. */
  private async goOn(e: Entry): Promise<string | null> {
    const { game, shelf } = this, g = await shelf.get(e.id), run = g?.kind === 'line' ? parse(g.run) : null;
    if (g?.kind === 'match') {
      void game.gather((club) => {
        if (e.id === this.torn?.id) this.torn = null;
        const go = () => club.goOn(g, e.hand ? null : e.id);
        if (game.mode === 'title') go();
        else void game.showTitle(go);
      });
      return null;
    }
    if (!g || !run) return say('This saved game cannot be read any more.');
    if (!(await this.putAway())) return say('The line you are on could not be saved, so nothing was loaded. Is the disk full?');
    // Whatever is on the map has been saved, and must not be written over the other one.
    game.giveWay();
    putLine(store, g);
    this.line();
    // What the game had put there by itself is the one that is being played now.
    if (!e.hand) await this.drop(e.id);
    void game.begin(run);
    return null;
  }
}
