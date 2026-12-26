/**
 * Playing with others, as far as this screen goes: into a room and out of it, onto the maps of a match, and what came of
 * each of them. What happens in the world is up to the match (sim/match.ts), and who gets to say when is up to the
 * party (party.ts).
 */
import { setHaste } from '../core/breath';
import { DESKTOP, PLAY_PAGE } from '../desktop';
import { say, the } from '../lang';
import { Door, knock, Refused } from '../net/meet';
import { newCode, readCode } from '../net/room';
import { classOf } from '../sim/classes';
import { familyOf } from '../sim/heritage';
import { remember } from '../sim/kin';
import { survey } from '../sim/layout';
import { LINEAGES } from '../sim/lineages';
import type { Match, Order, Told } from '../sim/match';
import { keepLaw, lawOf } from '../sim/realm/laws';
import type { Realm } from '../sim/realm/realm';
import { glyph } from '../ui/glyphs';
import { icon } from '../ui/icons';
import { HUE } from '../ui/line';
import * as pages from '../ui/match';
import { Roster } from '../ui/realm/roster';
import { builtIn } from '../ui/settings';
import type { RealmScene } from '../view/realm/scene';
import { SEAT, siteOf, store, type Game } from './game';
import { scenery, unpack } from './next';
import { Host, revive, tidyName, tidySettings, Visitor, type End, type Party, type Settings, type Table } from './party';
import type { Moment } from './keeper';
import type { MatchGame } from './shelf';

/** One number for the rules of this build: see vite.config.ts. Only with equal rules do two computers get equal worlds. */
declare const __RULES__: string;
const NAME = 'evolve.name.v1', ROOM = 'evolve.room.v1', ROOMS = 'evolve.rooms.v1';
/** Milliseconds between two steps when nothing is drawn, and for which a lost connection is looked for again. */
const PULSE = 40, SEARCH = 60000;
/** Seconds between two saves, and rooms that this computer remembers. */
const KEEP = 10, PAST = 20;
/** So long it waits for another page to let go of the number that a player is known by. */
const HOLD = 1000;

/** A map, and its scenery while it is being made. */
interface Made { realm: Realm; built: string; view: Promise<RealmScene> }
/** A room that this computer has been in, and what it was known by there. `by`: they have saved the match, and will open it again. */
interface Past { code: string; id: string; by?: string }
function past(): Past[] {
  try {
    const list: unknown = JSON.parse(store.getItem(ROOMS) ?? '[]');
    return Array.isArray(list) ? list.filter((r): r is Past => typeof r?.code === 'string' && typeof r.id === 'string') : [];
  } catch {
    return [];
  }
}
function note(r: Past): void {
  try {
    store.setItem(ROOMS, JSON.stringify([r, ...past().filter((o) => o.code !== r.code || o.id !== r.id)].slice(0, PAST)));
  } catch {
    /* Then whoever comes back goes by their name. */
  }
}

export class Together implements Table {
  private party: Party | null = null;
  private door: Door | null = null;
  private code = '';
  /** How many relays know of the room. */
  private relays = 0;
  /** Ends whatever still waits for an answer from somewhere. */
  private stop = new AbortController();
  private inRoom: pages.Live<pages.InRoom> | null = null;
  private inRest: pages.Live<pages.InRest> | null = null;
  private onEnd: { closed: () => void } | null = null;
  private readonly roster: Roster;
  /** The room that the match began in. It is still the same match when somebody goes on alone. */
  private of = '';
  /** What this computer is known by in a room that somebody else has opened. */
  private id = '';
  /** What the match goes on from, on the shelf. It is not needed there any more once it does. */
  private entry: Promise<string | null> | null = null;
  private saved = KEEP;
  /** The map after this one, made while everybody looks at what came of the last. */
  private ahead: Made | null = null;
  /** The map that is on its way to the screen, and the last habitat that can be shown. */
  private coming: Realm | null = null;
  private far = -1;
  /** The habitat and the phase that this screen has caught up with. */
  private told_ = '';
  private wait = 0;
  private last = performance.now();
  private readonly news: { at: number; seat: number; back: boolean }[] = [];
  private pulse: Worker | null = null;

  constructor(private readonly game: Game) {
    this.roster = new Roster({ fly: (seat) => this.fly(seat), go: () => this.party?.pause(false) });
  }

  // ── In and out ─────────────────────────────────────────────────────────

  /** What anybody has to say about what is on the map. */
  ask(o: Order): void {
    this.party?.ask(o);
  }
  private get match(): Match | null {
    return this.party?.match ?? null;
  }
  /** The way in. `code`: that of a room whose link was opened. */
  enter(code: string | null): void {
    const { game } = this, back = () => game.titlePage();
    this.clear(!!code);
    game.resume = back;
    const { keeper } = game, again = keeper ? undefined : past().find((r) => r.by);
    game.show(pages.lobby({
      name: this.called, code: readCode(code ?? '') ?? '', open: (n) => this.open(n), join: (n, c) => void this.join(n, c), back,
      saved: keeper && (() => keeper.open(() => this.enter(null), true)), last: again ? { code: again.code, by: again.by! } : null,
    }));
  }
  private get called(): string {
    return store.getItem(NAME) ?? '';
  }
  /** Leaves the room and whatever was waiting. `keep`: perhaps only to come back to it. */
  private clear(keep = false): Promise<string | null> | null {
    if (!keep) try {
      sessionStorage.removeItem(SEAT);
    } catch {
      /* There was nothing. */
    }
    this.stop.abort();
    this.stop = new AbortController();
    const kept = this.put();
    this.party?.leave(kept);
    this.door?.close();
    this.drop();
    [this.party, this.door, this.inRoom, this.code, this.of, this.id, this.entry, this.relays] = [null, null, null, '', '', '', null, 0];
    return kept ? this.game.keeper!.tidy() : null;
  }

  // ── Another day ────────────────────────────────────────────────────────

  /** The match as it is right now. */
  private now(m: Match): Moment {
    const party = this.party!, host = party instanceof Host;
    return { code: this.of, host: host && !!this.door, by: host ? '' : (m.players[party.status.lead]?.name ?? ''), me: m.me, known: host ? party.known : [], save: m.save() };
  }
  /** Writes it down, if this version of the game can go on with it later. True: it is safe. */
  async keep(): Promise<boolean> {
    const { match: m } = this, { keeper } = this.game;
    this.saved = KEEP;
    return !!m && !!keeper && keeper.match(this.now(m));
  }
  /** The same on the way out, at once. */
  private put(): boolean {
    const { match: m } = this, { keeper } = this.game;
    return !!m && !!keeper?.leave(this.now(m));
  }
  /** This moment, because the player wants to come back to it. */
  moment(): MatchGame | null {
    const { match: m } = this, { keeper } = this.game;
    return m && keeper ? keeper.still(this.now(m)) : null;
  }
  /** On with a match that was saved. `entry`: where it lies, unless it is to stay there. */
  goOn(g: MatchGame, entry: string | null): void {
    // Whoever opened the room may be there right now, and then it goes on with them.
    if (!g.by || !readCode(g.code)) this.openAgain(g, entry);
    else void this.join(this.called || tidyName(g.save.players[g.me]?.name), g.code, { by: g.by, open: () => this.openAgain(g, entry) });
  }
  /** Opens the room for it. Only whoever had opened it before gets the same link again, or there could be two rooms with the same one. */
  private openAgain(g: MatchGame, entry: string | null): void {
    // If it is still on this screen it has just gone on the shelf.
    const save = revive(g.save), put = this.clear();
    if (!save) return this.game.show(pages.stale(() => this.game.titlePage()));
    this.entry = put ?? Promise.resolve(entry);
    this.openRoom(this.called || tidyName(g.save.players[g.me]?.name), save.rules, (g.host && readCode(g.code)) || newCode(), (p) => p.reopen(save, g.me, g.host ? g.known : []));
  }
  /** Nothing of a match is left on this screen. */
  private drop(): void {
    this.ahead?.view.then((v) => v.dispose(), () => {});
    [this.ahead, this.coming, this.far, this.told_, this.inRest, this.onEnd] = [null, null, -1, '', null, null];
    this.news.length = 0;
    this.roster.el.remove();
    this.roster.sign.remove();
    delete document.getElementById('app')!.dataset.live;
  }
  /** For good. `soon`: only the page is gone, and whoever loads it anew wants to go on. */
  close(soon = false): void {
    if (soon) return this.party?.leave(this.put());
    this.clear();
    this.pulse?.terminate();
    this.pulse = null;
    removeEventListener('beforeunload', this.sure);
  }
  private name(text: string): string {
    const name = tidyName(text);
    store.setItem(NAME, name);
    return name;
  }
  /** Known only to this player and the host. It outlives a reload, so that whoever comes back gets their own colony. */
  private async seat(code: string): Promise<string> {
    // What this tab was known by comes first, and then what this computer was known by, perhaps on another day.
    const ids = past().filter((r) => r.code === code).map((r) => r.id);
    try {
      const was = JSON.parse(sessionStorage.getItem(SEAT) ?? 'null') as { code?: string; id?: string } | null;
      if (was?.code === code && was.id) ids.unshift(was.id);
    } catch {
      /* Nothing there. */
    }
    let id = '';
    for (const was of new Set(ids)) if (!id && (await this.hold(was))) id = was;
    if (!id) void this.hold((id = crypto.randomUUID()));
    try {
      sessionStorage.setItem(SEAT, JSON.stringify({ code, id }));
    } catch {
      /* Then only as long as this page is open. */
    }
    note({ code, id });
    return id;
  }
  /** A tab that was duplicated remembers the same number. Only the first one keeps it, or they would take turns in throwing each other out. */
  private hold(id: string): Promise<boolean> {
    const { signal } = this.stop;
    if (!navigator.locks) return Promise.resolve(true);
    return new Promise((done) => {
      // A page that is just being loaded anew lets go of it in no time.
      const late = new AbortController(), timer = setTimeout(() => late.abort(), HOLD);
      navigator.locks.request(`evolve ${id}`, { signal: late.signal }, () => {
        clearTimeout(timer);
        done(true);
        return new Promise<void>((free) => (signal.aborted ? free() : signal.addEventListener('abort', () => free())));
      }).catch(() => done(false));
    });
  }
  private begins(party: Party): void {
    this.party = party;
    if (this.pulse) return;
    this.pulse = new Worker(new URL('./pulse.worker.ts', import.meta.url), { type: 'module' });
    // Nothing is drawn in a tab behind another one or in a window that is put away, and not every program says so.
    this.pulse.onmessage = () => performance.now() - this.last > PULSE - 5 && this.step();
    this.pulse.postMessage(PULSE);
    // The program for the PC would simply stay open.
    if (!DESKTOP) addEventListener('beforeunload', this.sure);
  }
  /** Closing the page of whoever opened the room ends the match for everybody. */
  private readonly sure = (e: BeforeUnloadEvent): void => {
    if (this.party?.host && this.match && this.match.phase !== 'over' && this.door) e.preventDefault();
  };

  private open(name: string): void {
    this.clear();
    let was: Partial<Settings> = {};
    try {
      was = JSON.parse(store.getItem(ROOM) ?? '{}') as Partial<Settings>;
    } catch {
      /* Then as usual. */
    }
    this.openRoom(name, { length: 3, rivals: 1, mode: 'normal', ...was }, newCode());
  }
  private openRoom(name: string, settings: Partial<Settings>, code: string, then?: (p: Host) => void): void {
    this.game.sound.wake();
    const party = new Host(this, this.name(name), tidySettings(settings));
    this.code = this.of = code;
    this.begins(party);
    then?.(party);
    this.door = new Door(code, (h) => (h.rules === __RULES__ ? party.admit(h) : 'version'), (w, h) => party.welcome(w, h), (n) => {
      this.relays = n;
      this.room();
    });
    this.room();
  }
  /** `own`: the match was saved here as well, so the room can also be opened from here. */
  private async join(name: string, code: string, own?: { by: string; open: () => void }): Promise<void> {
    this.clear(true);
    this.code = this.of = code;
    const { game, stop } = this, called = this.name(name), page = pages.joining(code, () => this.enter(code), () => void this.join(name, code, own), own);
    game.resume = () => this.enter(code);
    game.show(page.el);
    game.sound.wake();
    try {
      const hello = { id: (this.id = await this.seat(code)), rules: __RULES__ }, wire = await knock(code, hello, (s) => page.tell(s), stop.signal);
      if (stop.signal.aborted) return wire.close();
      this.begins(new Visitor(this, called, wire, () => {
        // Not for ever: whoever opened the room may be gone.
        const search = new AbortController(), end = () => search.abort(), late = setTimeout(end, SEARCH);
        stop.signal.addEventListener('abort', end);
        return knock(code, hello, () => {}, search.signal).finally(() => clearTimeout(late));
      }));
    } catch (e) {
      if (!stop.signal.aborted) page.fail(e instanceof Refused ? e.why : 'blocked');
    }
  }

  // ── What the party tells ───────────────────────────────────────────────

  room(): void {
    const { party, game, code } = this;
    if (!party || party.match) return;
    if (!this.inRoom) {
      const host = party instanceof Host ? party : null, link = `${DESKTOP ? PLAY_PAGE : `${location.origin}${location.pathname}`}#join=${code}`;
      this.inRoom = pages.room({
        host: !!host, code, link, saved: !!party.room.saved, leave: () => this.enter(null), start: () => host?.start(Math.floor(Math.random() * 1e6) + 1), sit: (seat) => party.sit(seat),
        arrange: (s) => {
          host?.arrange(s);
          store.setItem(ROOM, JSON.stringify(tidySettings(party.room)));
        },
      });
      game.resume = null;
      game.show(this.inRoom.el);
    }
    this.inRoom.update({ room: party.room, me: party.me, relays: this.relays });
  }
  begin(m: Match, again: boolean): void {
    const { game } = this, r = m.realm;
    this.inRoom = null;
    this.told_ = '';
    // From here on it is written down as something that is being played.
    const { entry } = this;
    this.entry = null;
    void this.keep().then(async (safe) => safe && this.game.keeper!.drop((await entry) ?? null));
    // The same world as the others have, on the ground that is on screen already.
    if (again && game.match && game.shows(r)) return this.land(m, game.view!, builtIn(game.settings), true);
    void this.arrive(m);
  }
  back(): void {
    this.drop();
    void this.game.showTitle(() => this.room());
  }
  went(seat: number, back: boolean): void {
    // Their name comes with the next beats.
    this.news.push({ at: performance.now() + 700, seat, back });
  }
  end(why: End): void {
    const { game, match: m, party, code, id } = this, on = m && m.phase !== 'over' ? m : null;
    const name = (m ? m.players[party!.status.lead]?.name : party?.room.players[party.room.lead]) ?? '';
    // They will open it again. Until then this computer keeps the way there in mind.
    if (why === 'kept') note({ code, id, by: name });
    if (m?.phase === 'over' && this.onEnd) return this.onEnd.closed();
    const here = on && this.moment();
    this.keep();
    game.halt();
    game.show(pages.ended({
      name, why, alone: on && (() => this.alone(on)), own: here && (() => this.openAgain(here, null)),
      again: why === 'left' ? null : () => void this.join(this.called, code), leave: () => void game.showTitle(),
    }));
  }
  /** On without the others. The computer plays for them. */
  private alone(m: Match): void {
    const { party, game } = this, host = new Host(this, m.players[m.me]!.name, party!.room);
    host.adopt(m, party!.k);
    host.set(this.far);
    this.party = host;
    this.code = this.told_ = '';
    if (game.match === m && game.realm === m.realm) game.toMap();
    else void this.arrive(m);
  }

  // ── Maps ───────────────────────────────────────────────────────────────

  private make(realm: Realm): Made {
    const { game } = this, built = builtIn(game.settings), view = (async () => {
      // In small pieces: the others must not think that this computer is gone.
      setHaste('quick');
      try {
        const v = await scenery(game.pipeline, game.camera, realm);
        await unpack(game.pipeline, v);
        return v;
      } finally {
        setHaste('gentle');
      }
    })();
    // Whoever waits for it hears about it.
    view.catch(() => {});
    return { realm, built, view };
  }
  /** Onto the map that the match is on now. */
  private async arrive(m: Match): Promise<void> {
    const { game, ahead } = this, r = m.realm, page = pages.loading(r.stage.place), fits = ahead && siteOf(ahead.realm) === siteOf(r) && ahead.built === builtIn(game.settings);
    this.coming = r;
    this.ahead = null;
    if (ahead && !fits) ahead.view.then((v) => v.dispose(), () => {});
    const made = fits ? ahead : this.make(r);
    if (!fits) {
      game.halt();
      game.show(page.el);
      game.fadeTo = 1;
    }
    try {
      const view = await made.view;
      if (this.coming !== r || this.match !== m) return view.dispose();
      this.land(m, view, made.built, false);
    } catch (e) {
      console.error(e);
      if (this.coming === r) page.fail(() => void this.arrive(m));
    }
  }
  private land(m: Match, view: RealmScene, built: string, stay: boolean): void {
    const { game } = this;
    this.coming = null;
    game.hud.aside.replaceChildren(this.roster.el);
    document.getElementById('app')!.append(this.roster.sign);
    document.getElementById('app')!.dataset.live = '';
    game.meet(m, view, built, stay);
    this.call(m);
    this.show(m.leg);
    this.wait = 0;
  }
  /** This habitat can be shown here. */
  private show(leg: number): void {
    this.far = Math.max(this.far, leg);
    this.party?.set(this.far);
  }
  /** On this screen the others go by the names of whoever leads them. */
  private call(m: Match): void {
    const names = pages.namesOf(m), r = m.realm;
    for (const c of r.clades) if (c.side === 'player' && !r.mine(c.i)) c.name = names[c.seat]!;
  }

  // ── While it goes on ───────────────────────────────────────────────────

  /** As often as possible, whether anything is drawn or not. */
  step(): void {
    const { game } = this, now = performance.now(), real = Math.min(1, (now - this.last) / 1000);
    this.last = now;
    if (!this.party) return;
    this.party.step();
    const { party, match: m } = this;
    if (!party || !m) return;
    const r = m.realm;
    if (game.match !== m || game.realm !== r) {
      // Not on screen yet. What happens there meanwhile is over when it is.
      r.news.length = 0;
      if (this.coming !== r && game.match) void this.arrive(m);
      return;
    }
    const { status } = party;
    r.ahead = party.since;
    game.rate = status.paused ? 0 : status.rate;
    this.call(m);
    game.tidings(real);
    const at = `${m.leg} ${m.phase}`;
    if (m.phase !== 'play' && this.told_ !== at) {
      this.told_ = at;
      void this.judge(m);
    }
    while (this.news[0] && this.news[0].at < now) this.met(m, this.news.shift()!);
    if ((this.saved -= real) < 0) this.keep();
    if ((this.wait -= real) > 0) return;
    this.wait = 0.12;
    this.roster.update({ m, status, quiet: party instanceof Visitor && party.quiet, map: game.mode === 'play' });
    this.inRest?.update({ m, status });
  }
  private met(m: Match, { seat, back }: { seat: number; back: boolean }): void {
    if (seat === m.me) return;
    const name = pages.namesOf(m)[seat]!, { hud, sound } = this.game;
    sound.news();
    hud.note(say(back ? '{name} is here.' : '{name} is gone. The computer plays on for them.', { name }), pages.inkOf(seat), 7);
  }
  /** Stops the time for everybody, lets it go on, or changes how fast it goes. */
  speed(r: number): void {
    const { party, game } = this, { paused, rate } = party!.status;
    if (!r || paused) return party!.pause(!paused);
    if (party instanceof Host) party.rate(r);
    else if (r !== rate) game.hud.note(say('{name} opened the room, so only {name} can change the speed.', { name: this.match!.players[party!.status.lead]!.name }), 'var(--gold)', 4);
  }
  /** To the nearest place of theirs that you know. */
  private fly(seat: number): void {
    const { game } = this, r = game.realm, { at } = game.cam, led = (c: number) => c >= 0 && r.clades[c]!.seat === seat;
    const [p] = r.places.filter((q) => (seat === r.me ? led(r.owner[q.i]!) : r.known[q.i] && led(r.told[q.i]!))).sort((a, b) => r.apart(a, at) - r.apart(b, at));
    if (p) return game.cam.fly(p.x, p.z);
    if (seat !== r.me) game.hud.note(say('You have not found {name} yet.', { name: pages.namesOf(this.match!)[seat]! }), pages.inkOf(seat), 4);
  }

  /** What only a match has to tell. True: nothing else has to be done about it. */
  told(n: Told): boolean {
    const { game } = this, m = this.match!, r = m.realm, { hud, sound } = game, names = pages.namesOf(m);
    switch (n.t) {
      case 'law':
        if (n.seat !== r.me) return true;
        keepLaw(store, n.id);
        sound.discover();
        hud.note(say('{law}: one mutation for you.', { law: lawOf(n.id).name }), 'var(--gold)', 6);
        return true;
      case 'leap': {
        const { seat, lineage, run } = r.clades[n.c]!, first = r.seats.filter((s) => s.done).length === 1, sign = classOf(lineage, run.genome)?.sign;
        if (seat !== r.me) {
          sound.news();
          if (!first) hud.note(say('{name} has taken the great step as well.', { name: names[seat]! }), pages.inkOf(seat), 6);
          return true;
        }
        sound.cross();
        hud.celebrate({ sign: sign ? glyph(lineage, sign) : icon('fork'), name: n.road.name, text: say(first ? 'You are the first. The others can still make it before this habitat closes.' : 'You have made it in time.'), ink: sign ? HUE[familyOf(lineage, sign)] : pages.inkOf(seat) }, 8);
        return true;
      }
      case 'closing':
        if (n.first === null) hud.note(say('Nobody has taken the great step yet, and time is running out. This habitat closes soon.'), 'var(--gold)', 12);
        else if (n.first !== r.me) {
          sound.warn();
          hud.celebrate({ sign: icon('fork'), name: say('{name} has taken the great step', { name: names[n.first]! }), text: say('You have {n} seconds left to take yours.', { n: Math.round(m.ends - r.time) }), ink: pages.inkOf(n.first) }, 7);
        }
        return true;
      case 'out': {
        const own = n.seat === r.me, s = r.seats[n.seat]!;
        if (own) {
          sound.death();
          hud.celebrate({ sign: icon('bite'), name: say('Your colony has died out'), text: `${say('A few of you were hiding, and come back in {n} seconds.', { n: Math.ceil(s.back - r.time) })}${s.done ? '' : ` ${say('It costs you a point.')}`}`, ink: 'var(--bad)' }, 8);
        } else {
          sound.felled();
          hud.note(say('The colony of {name} has died out. A few of them are hiding somewhere.', { name: names[n.seat]! }), pages.inkOf(n.seat), 7);
        }
        return true;
      }
      case 'back':
        if (n.seat !== r.me) return true;
        sound.news();
        hud.note(say('Yours are back: {place}.', { place: the(r.places[n.place]!.name) }), 'var(--good)', 8, game.showing(n.place, 60));
        if (game.mode === 'play') game.cam.fly(r.places[n.place]!.x, r.places[n.place]!.z);
        return true;
      case 'closed': return true;
      // More to spend, or something else to spend it on.
      case 'point': case 'mutated':
        if (n.c === r.lead && game.box) queueMicrotask(() => game.renew());
        return false;
      default: return false;
    }
  }

  /** A habitat is over, or the whole match. */
  private async judge(m: Match): Promise<void> {
    const { game } = this, run = m.next[m.me]!;
    delete document.getElementById('app')!.dataset.live;
    game.halt();
    this.keep();
    if (m.phase === 'over') {
      void game.keeper?.over(this.of, m.rules.seed);
      if (this.id) note({ code: this.of, id: this.id });
      const k = m.log[m.leg]![m.me]!.kin, first = !!k && remember(store, k);
      game.sound.cross();
      const page = pages.finish(m, { host: this.party instanceof Host && !!this.door, alone: !this.code, lead: this.party!.status.lead, first, again: () => (this.party as Host).again(), tree: () => game.showTree(run, () => this.reopen(page.el)), leave: () => void game.showTitle() });
      this.onEnd = page;
      return game.show(page.el);
    }
    game.sound.discover();
    const page = pages.results(m, { next: () => this.party!.ask({ do: 'ready' }), tree: () => game.showTree(run, () => this.reopen(page.el)) });
    this.inRest = page;
    page.update({ m, status: this.party!.status });
    game.show(page.el);
    // There is time now to make the next map.
    await survey(LINEAGES[run.lineage].stage);
    if (m.phase !== 'rest' || this.match !== m || this.ahead) return;
    const made = (this.ahead = this.make(m.prepare()));
    try {
      await made.view;
      if (this.ahead === made) this.show(m.leg + 1);
    } catch (e) {
      // Once more when it is needed.
      console.error(e);
      if (this.ahead === made) this.ahead = null;
    }
  }
  private reopen(el: HTMLElement): void {
    this.game.resume = null;
    this.game.show(el);
  }

  menu(o: { settings: () => void; resume: () => void; genome: () => void; tree: () => void }): HTMLElement {
    const host = this.party instanceof Host, { game } = this, m = this.match!;
    return pages.menu({ ...o, code: this.code, host, alone: host && m.players.every((p, i) => p.bot || i === m.me), save: game.keeper && (() => game.keeper!.now()), leave: () => void game.showTitle() });
  }
}
