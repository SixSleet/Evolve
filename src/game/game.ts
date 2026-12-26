import * as THREE from 'three';
import { Sound } from '../audio/sound';
import { DESKTOP } from '../desktop';
import { setHaste } from '../core/breath';
import { groundSize } from '../gfx/assets';
import { globals } from '../gfx/globals';
import { Pipeline, type FrameInput } from '../gfx/pipeline';
import { many, say, small, speak, the } from '../lang';
import { familyOf } from '../sim/heritage';
import { found, remember } from '../sim/kin';
import type { Match, Told } from '../sim/match';
import { welcome } from '../sim/onward';
import { prune } from '../sim/branches';
import { classTo } from '../sim/classes';
import { LINEAGES, type Transition } from '../sim/lineages';
import { goalAhead, type Offer } from '../sim/offers';
import { act, type Act } from '../sim/realm/acts';
import { bot, play, type Bot } from '../sim/realm/bot';
import { bodyOf } from '../sim/realm/clade';
import { keepLaw, lawOf, seenLaws, Watch, type LawId } from '../sim/realm/laws';
import { part, settle, type Fate } from '../sim/realm/legacy';
import { powerOf, works, type Power } from '../sim/realm/powers';
import { Realm, type News } from '../sim/realm/realm';
import { dropRealm, keepRealm, restoreRealm } from '../sim/realm/save';
import { whose, whyNot, type Sprout } from '../sim/realm/split';
import type { Turn } from '../sim/realm/turns';
import { aimOf, cross, forget, leadOn, load, mutation, newRun, rewind, save, stay, yearOf, type Run, type Store } from '../sim/run';
import { glyph, keepGlyphs } from '../ui/glyphs';
import { icon } from '../ui/icons';
import { HUE } from '../ui/line';
import { RealmHud } from '../ui/realm/hud';
import { Overlay } from '../ui/realm/overlay';
import * as screens from '../ui/screens';
import { TreePage } from '../ui/tree';
import { builtIn, PRESETS, qualityOf, restore, settingsPage, type Settings } from '../ui/settings';
import { WebScreen } from '../ui/web/screen';
import { createRealmView } from '../view/realm';
import { FAR, MapCamera } from '../view/realm/map-camera';
import type { RealmScene } from '../view/realm/scene';
import { sideOf } from '../view/realm/sides';
import { Coach, NOTHING_DONE, type Deeds } from './coach';
import { Controls, type Hands, type Key, type Mods } from './input';
import { Leap } from './leap';
import { Meter } from './meter';
import { Next } from './next';
import { bandsOf, NOTHING, Orders, type Share, type Spotted } from './orders';
import type { Keeper } from './keeper';
import type { Together } from './together';

type Mode = 'title' | 'play' | 'leap' | 'screen';
const SETTINGS = 'evolve.settings.v1';
/** The match that this window takes part in: it outlives loading the page anew. */
export const SEAT = 'evolve.seat.v1';
/** Set when the graphics card gave up and the settings were lowered. */
const EASED = 'evolve.eased.v1';
/** Longest step of the world, seconds between two saves, and how far you see when there is no haze to speak of. */
const STEP = 1 / 30, KEEP = 10, CLEAR = 1500;
/** Mutations that come with a second try. */
const GIFT = 3;
/** Distance of the lens when a habitat opens, and that at which it is played. */
const OPENING = 21, PLAYING = 98;
const RATES = [1, 2, 4];
/** Splitting off works like a power: it asks for one of your places. */
const SPLIT: Power = { id: 'split', kind: 'sense', label: say('Split off'), icon: 'sense', text: '', wait: 0, on: 'place' };
/** Storage can be missing or forbidden, for example inside a sandboxed frame. The game then runs without saving. */
export const store: Store = (() => {
  try {
    localStorage.getItem(SETTINGS);
    return localStorage;
  } catch {
    const m = new Map<string, string>();
    return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => void m.set(k, v), removeItem: (k) => void m.delete(k) };
  }
})();

export class Game implements Hands {
  readonly pipeline: Pipeline;
  readonly camera = new THREE.PerspectiveCamera(42, 1, 0.5, 700);
  readonly controls: Controls;
  readonly sound = new Sound();
  readonly settings: Settings;
  readonly hud: RealmHud;
  readonly marks = new Overlay();
  cam!: MapCamera;
  realm!: Realm;
  orders!: Orders;
  view: RealmScene | null = null;
  mode: Mode = 'title';
  run: Run | null = null;
  /** Speed of time while playing: 0 stands still. */
  rate = 1;
  private lastRate = 1;
  private readonly web: WebScreen;
  private readonly overlay = document.createElement('div');
  private readonly coach = new Coach(store);
  private deeds: Deeds = NOTHING_DONE();
  /** Where the pointer is, and whether it is over the map. */
  private mouse = { x: 0, y: 0, over: false };
  /** Places that the gene under the pointer would open. */
  private lit: readonly number[] = [];
  /** Groups of others that have been announced. */
  private readonly warned = new Set<number>();
  private look = 0;
  private lastBirth = 0;
  private lastFall = 0;
  private bot: Bot = bot(2.5);
  /** For tests: your side plays by itself. */
  auto = false;
  resume: (() => void) | null = null;
  private last = 0;
  private time = 0;
  private fade = 1;
  fadeTo = 0;
  private saved = KEEP;
  private readonly meter = new Meter();
  /** Pictures per second, for those who want to see it. */
  private readonly speed = document.createElement('output');
  private busy = false;
  /** While the web is open the world is only a window in its panel: where that is, in pixels. */
  box: { x: number; y: number; w: number; h: number } | null = null;
  /** The view of the player, kept while the camera is needed elsewhere. */
  private own: { x: number; z: number; dist: number } | null = null;
  /** The great step that is being taken. */
  private leap: { way: Leap; t: Transition; words: ReturnType<typeof screens.passage>; next: { realm: Realm; view: RealmScene } | null } | null = null;
  /** The habitat after this one, made ready while you play. */
  private next: Next | null = null;
  /** With others: the room, everybody in it, and what they do together. */
  club: Together | null = null;
  /** The match on the map that is on screen. Alone there is none. */
  match: Match | null = null;
  /** Saved games. Only the version for the PC has them. */
  keeper: Keeper | null = null;

  constructor(private readonly root: HTMLElement, private readonly canvas: HTMLCanvasElement) {
    this.settings = restore(store.getItem(SETTINGS));
    this.pipeline = new Pipeline(canvas, qualityOf(this.settings));
    this.controls = new Controls(canvas, this);
    this.hud = new RealmHud({
      rate: (r) => this.setRate(r), menu: () => this.pause(), web: () => this.pause('web'), card: (o) => this.take(o), light: (l) => (this.lit = l),
      power: (i) => this.power(i), share: (s) => this.setShare(s), step: (t) => this.begins(t), end: () => this.stayHere(),
      fly: (x, z, near) => this.cam.fly(x, z, near ? Math.min(this.cam.dist, 46) : this.cam.dist),
      follow: (c) => this.follow(c, true), part: () => this.part(), branch: (place, s) => this.branch(place, s), tree: () => this.pause('tree'),
    });
    // The menu closes the way it opened.
    addEventListener('keydown', (e) => {
      if (e.target instanceof HTMLInputElement && e.target.type === 'search') return;
      const k = e.key.toLowerCase();
      if ((k === 'escape' || (k === 'g' && this.box)) && this.resume && !this.controls.active && !e.repeat) {
        e.stopImmediatePropagation();
        this.resume();
      }
    }, true);
    this.web = new WebScreen({
      preview: (g) => this.view?.wear(this.realm, g), live: (steps) => this.live(steps), leave: () => this.toGate(),
      aim: (key) => {
        this.aim(key);
        this.hud.deal();
        this.jot();
      },
      sound: (what) => (what === 'take' ? this.sound.take() : what === 'back' ? this.sound.giveBack() : this.sound.tick()),
    });
    this.speed.className = 'speed';
    this.overlay.className = 'overlay';
    root.append(keepGlyphs(), this.marks.el, this.hud.column.el, this.hud.el, this.overlay, this.speed);
    addEventListener('resize', () => {
      this.resize();
      this.web.fit();
      if (this.box) this.intoPanel();
    });
    // The window is being closed.
    addEventListener('pagehide', () => {
      if (this.mode === 'play') this.keep();
      this.club?.close(true);
    });
    addEventListener('hashchange', () => void this.invited());
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (this.mode === 'play' && !this.match) this.pause();
        this.sound.sleep();
      } else if (this.run) this.sound.wake();
    });
    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      this.keep();
      // Right after a change or a start, the picture most likely asked for more than the graphics card has.
      // Reloading with the same settings would only end the same way.
      if (performance.now() - this.since < 60000) {
        store.setItem(SETTINGS, JSON.stringify({ ...this.settings, ...(this.settings.resolution > 1 ? { resolution: 1 } : PRESETS.low) }));
        store.setItem(EASED, '1');
      }
      location.reload();
    });
    this.applySettings();
    this.resize();
  }

  // ── Settings ───────────────────────────────────────────────────────────

  /** When the settings last changed. */
  private since = 0;
  private applySettings = (): void => {
    this.since = performance.now();
    const s = this.settings, { pipeline } = this, q = qualityOf(s);
    this.sound.setVolume(s.volume);
    if (this.run && !this.match) this.realm.setMode(s.rivals);
    if ((Object.keys(q) as (keyof typeof q)[]).some((k) => q[k] !== pipeline.quality[k])) pipeline.setQuality(q);
    Object.assign(pipeline.taste, { bright: s.bright, sharp: s.sharp, grain: s.grain });
    if (this.view) this.view.lens = s.blur;
    groundSize(s.ground);
    this.root.style.setProperty('--ui', String(s.size));
    this.root.classList.toggle('middle', s.middle);
    this.speed.hidden = !s.showRate;
    this.resize();
    if (this.next && !this.leap && this.next.built !== builtIn(s)) {
      this.next.drop();
      this.next = null;
    }
    void this.refresh();
    try {
      store.setItem(SETTINGS, JSON.stringify(s));
    } catch {
      /* Not saved, still applied. */
    }
  };
  /** Shadows, rays and cells are built into the scenery. When they change it is built anew, while the old one stays on screen. */
  private async refresh(): Promise<void> {
    if (this.refreshing) return;
    this.refreshing = true;
    while (this.view && this.built !== builtIn(this.settings)) {
      const r = this.realm, want = builtIn(this.settings), next = await createRealmView(this.pipeline, r);
      if (r !== this.realm || !this.view) {
        next.dispose();
        continue;
      }
      this.view.dispose();
      this.put(next, r, want);
    }
    this.refreshing = false;
  }
  private refreshing = false;
  /** The settings the scenery was built with, and the ground it shows. */
  private built = '';
  private site = '';

  /** What is being drawn right now, in words. */
  private drawing = (): string => {
    const { width: w, height: h, unaided } = this.pipeline, { rate } = this.meter;
    return `${say(!rate ? 'Drawing {w} × {h} pixels.' : Math.round(rate) === 1 ? 'Drawing {w} × {h} pixels at one frame per second.' : 'Drawing {w} × {h} pixels at {rate} frames per second.', { w, h, rate: Math.round(rate) })}${unaided ? ` ${say('Your browser is not using your graphics card. Turn on hardware acceleration in the browser settings, then reload.')}` : ''}`;
  };
  openSettings(back: () => void): void {
    store.removeItem(EASED);
    const done = () => {
      this.page = null;
      back();
    };
    this.resume = done;
    this.page = settingsPage({ settings: this.settings, changed: this.applySettings, drawing: this.drawing, back: done, together: !!this.club, speak: (l) => { this.keep(); speak(l); } });
    this.show(this.page, false);
  }
  private page: ReturnType<typeof settingsPage> | null = null;

  resize(): void {
    const w = innerWidth, s = this.settings, out = devicePixelRatio || 1, c = this.canvas.style, { box } = this;
    for (const [k, v] of Object.entries({ left: box?.x, top: box?.y, width: box?.w, height: box?.h })) c.setProperty(k, v === undefined ? '' : `${v}px`);
    // The web is light work, so it is always as sharp as the screen. Below half there is no setting: that is for tests.
    this.web.ratio = Math.min(out, 2) * (s.resolution < 0.5 ? s.resolution : 1);
    this.camera.aspect = box ? box.w / box.h : w / innerHeight;
    this.camera.updateProjectionMatrix();
    // What is left of a very wide screen, see --side in style.css.
    const wide = (s.middle ? Math.min(w, innerHeight * 2.15) : w) / s.size;
    this.root.classList.toggle('compact', wide < 1420);
    this.root.classList.toggle('tiny', wide < 1080);
    this.root.classList.toggle('short', innerHeight / s.size < 700);
    this.root.classList.toggle('flat', innerHeight / s.size < 600);
    this.pipeline.resize(box?.w ?? w, box?.h ?? innerHeight, out, out * s.resolution);
    this.marks.resize(w, innerHeight, out, s.size);
  }
  /** Once a second: how fast it runs, and one hint if that is far too slow. Changing something is up to the player. */
  private measure(ms: number): void {
    if (!this.meter.frame(ms)) return;
    this.speed.textContent = `${Math.round(this.meter.rate)} fps`;
    this.page?.tick();
    if (this.meter.slow && !this.hinted && this.mode === 'play') {
      this.hinted = true;
      this.hud.note(say('This runs slowly here. A lower resolution or simpler shadows help most.'), 'var(--bad)', 14, { label: say('Settings'), run: () => this.pause('settings') });
    }
  }
  /** Looks out for how evolution works, and what it has seen and not told yet. */
  private laws!: Watch;
  private readonly untold: LawId[] = [];
  /** The line on the map makes room for another one. Whatever becomes of it has been settled by now. */
  giveWay(): void {
    this.run = null;
    this.untold.length = 0;
  }
  private hinted = false;

  // ── Habitats ───────────────────────────────────────────────────────────

  private makeRealm(run: Run): Realm {
    return new Realm({ run, seed: run.seed + run.path.length * 1009 + run.deaths * 31, mode: this.settings.rivals });
  }
  private put(view: RealmScene, r: Realm, built: string): void {
    this.staged++;
    this.view = view;
    this.realm = r;
    this.built = built;
    this.site = siteOf(r);
    this.laws = new Watch(r);
    view.lens = this.settings.blur;
    view.adopt(r);
    this.meter.settle();
    if (this.cam) this.cam.move(view.ground);
    else this.cam = new MapCamera(this.camera, view.ground);
    if (this.orders) this.orders.reset(r);
    else this.orders = new Orders(r, { sent: (n, _to, share) => this.sent(n, share), picked: (place) => this.picked(place), used: (p, place) => (p === SPLIT ? this.partAt(place) : this.useOn(p.id, place)), within: (...b) => this.within(...b), ask: (a) => this.ask(a) });
    this.warned.clear();
    this.lit = [];
  }
  /** How often something has been put on screen. Whoever comes too late sees that something else is there by now. */
  private staged = 0;
  /** Puts a habitat on screen. The scenery is kept when the ground is the same. */
  private async stage(r: Realm): Promise<void> {
    if (this.view && this.site === siteOf(r) && this.built === builtIn(this.settings)) this.put(this.view, r, this.built);
    else {
      // Everyone waits for this, so it is not done in small pieces.
      setHaste('once');
      const want = builtIn(this.settings), at = ++this.staged, view = await createRealmView(this.pipeline, r);
      setHaste('gentle');
      if (at !== this.staged) return view.dispose();
      this.view?.dispose();
      this.put(view, r, want);
    }
    this.sound.ambience(r.stage.id);
  }

  /** Another page comes over the map, wherever the player is. */
  halt(): void {
    if (this.box) this.outOfPanel();
    this.mode = 'screen';
    this.rest();
    this.hud.stay();
  }
  /** The world no longer listens to the mouse. */
  rest(): void {
    this.controls.active = false;
    this.controls.release();
    this.controls.cursor('');
    this.orders?.clear();
    this.mouse.over = false;
    this.resume = null;
  }

  async start(): Promise<void> {
    requestAnimationFrame(this.loop);
    // Written like this, none of it gets into the version for the browser.
    if (import.meta.env.MODE === 'pc' && DESKTOP) {
      this.keeper = new (await import('./keeper')).Keeper(this);
      await this.keeper.start();
    }
    const there = this.showTitle();
    void this.invited();
    await there;
  }

  show(el: HTMLElement | null, dim = true): void {
    this.overlay.replaceChildren(...(el ? [el] : []));
    this.overlay.classList.toggle('veil', !!el && dim);
    this.root.dataset.mode = this.mode;
    el?.querySelector<HTMLElement>('.go:not([disabled])')?.focus({ preventScroll: true });
  }

  /** The title, or another page, in front of a world that goes about its business. */
  async showTitle(page: () => void = () => this.titlePage()): Promise<void> {
    if (this.box) this.outOfPanel();
    this.mode = 'title';
    this.rest();
    this.leap = null;
    this.next?.drop();
    this.next = null;
    this.run = this.match = null;
    this.hud.column.set(4200);
    page();
    await this.behind();
  }
  /** To play with others: the way in, or straight to the room whose link was opened. */
  together(code: string | null = null): Promise<void> {
    return this.gather((club) => club.enter(code));
  }
  /** Playing with others is a part of the game that is not there until somebody wants it. */
  async gather(then: (club: Together) => void): Promise<void> {
    if (this.busy) return;
    this.busy = true;
    try {
      const { Together } = await import('./together');
      this.club ??= new Together(this);
    } catch {
      return this.front(say('This part of the game could not be loaded. Check your connection, then try again.'));
    } finally {
      this.busy = false;
    }
    then(this.club);
  }

  /** A link to a room was opened: this page with the code behind it. */
  private async invited(): Promise<void> {
    const code = /^#join=(.+)$/.exec(location.hash)?.[1] ?? this.left();
    if (!code || this.mode !== 'title') return;
    // Used once. Otherwise loading the page anew would lead there again.
    history.replaceState(null, '', location.pathname + location.search);
    await this.together(code);
  }
  /** The code of the room this window was in when the page was loaded anew. */
  private left(): string | null {
    if (this.club) return null;
    try {
      return (JSON.parse(sessionStorage.getItem(SEAT) ?? 'null') as { code?: string } | null)?.code ?? null;
    } catch {
      return null;
    }
  }
  /** Behind the title a world goes about its business, and when that is over, another one. */
  private turning = false;
  private async behind(): Promise<void> {
    const run = newRun(4);
    run.points = 4;
    const r = new Realm({ run, seed: 21, mode: 'normal' });
    this.bot = bot(2.2);
    for (let t = 0; t < 40; t += STEP) {
      play(r, this.bot, STEP);
      r.step(STEP);
    }
    r.news.length = 0;
    this.fade = 1;
    await this.stage(r);
    if (this.realm !== r) return;
    const home = r.places[most(r)]!;
    this.cam.yaw = -1.9;
    this.cam.jump(home.x, home.z, 27);
    this.fadeTo = 0;
  }

  private warning(): string | null {
    if (this.pipeline.unaided) return say(DESKTOP ? 'Evolve is not using your graphics card, so it will be slow. A newer driver for the card usually helps.' : 'Your browser draws this without your graphics card, so it will be slow. Turn on hardware acceleration in the browser settings, then reload.');
    return store.getItem(EASED) ? say('The graphics card gave up at the last settings, so the picture is simpler now. You can change it in the settings.') : null;
  }
  titlePage = (): void => this.front();
  /** `trouble`: something that has just gone wrong. */
  private front(trouble = ''): void {
    const saved = load(store);
    this.resume = null;
    this.club?.close();
    this.club = null;
    this.show(screens.title({
      saves: this.keeper && (() => this.keeper!.open(this.titlePage)), match: this.keeper?.back ?? null,
      saved, found: found(store), laws: seenLaws(store), warning: trouble || this.warning(), rivals: this.settings.rivals, rival: (m) => { this.settings.rivals = m; this.applySettings(); }, settings: () => this.openSettings(this.titlePage), play: () => void this.begin(saved!), fresh: () => void this.fresh(), tree: () => this.showTree(saved!, this.titlePage), together: () => void this.together(),
    }), false);
  }
  /** `sure`: even if the line that is here is lost. */
  private async fresh(sure = false): Promise<void> {
    if (this.busy) return;
    this.busy = true;
    const safe = sure || !this.keeper || (await this.keeper.putAway());
    this.busy = false;
    if (!safe) return this.keeper!.lastCopy(() => void this.fresh(true));
    this.giveWay();
    forget(store);
    dropRealm(store);
    void this.begin(newRun(Math.floor(Math.random() * 1e6) + 1));
  }

  /** Into the habitat of a line, where it was left if that is known. */
  async begin(run: Run): Promise<void> {
    if (this.busy) return;
    this.busy = true;
    this.sound.wake();
    this.leap = null;
    this.run = run;
    if (run.ending) {
      this.busy = false;
      return this.finish();
    }
    this.fadeTo = 1;
    const r = this.makeRealm(run), back = restoreRealm(r, store);
    if (!back) {
      prune(run.tree, run.twig, run.path.length);
      welcome(run);
    }
    r.plant();
    await this.stage(r);
    this.busy = false;
    this.home(back ? PLAYING : OPENING);
    if (!back) this.unfold(0.9);
    this.play();
  }
  /** Rises until the first place to go to is in the picture as well, and neither of the two lies under a panel. */
  private unfold(rate: number): void {
    const r = this.realm, w = this.whither(), a = r.places[most(r)]!, b = w ? r.places[w.to]! : a, half = r.size / 2, by = (d: number) => ((d + half * 3) % r.size) - half;
    const dx = by(b.x - a.x), dz = by(b.z - a.z), s = Math.sin(this.cam.yaw), c = Math.cos(this.cam.yaw), wide = Math.abs(dz * c - dx * s), high = Math.abs(dx * c + dz * s);
    // The picture is 0.77 times as high as the lens is far away. About half its width and two thirds of its height are free.
    const dist = Math.max(PLAYING, (wide / 2 + 11) / (0.19 * this.camera.aspect), (high + 22) / 0.6);
    this.cam.fly(a.x + dx / 2, a.z + dz / 2, dist, rate);
  }
  /** Looks at the largest of your places. */
  private home(dist: number): void {
    const r = this.realm, p = r.places[most(r)]!;
    this.cam.yaw = -Math.PI / 2;
    this.cam.lean = 0;
    this.cam.jump(p.x, p.z, dist);
  }

  /** The map of a match, in its scenery. `stay`: it is the same as before, only the world in it comes from somebody else. */
  meet(m: Match, view: RealmScene, built: string, stay: boolean): void {
    const r = m.realm;
    if (this.box) this.outOfPanel();
    if (view !== this.view) this.view?.dispose();
    this.match = m;
    this.run = r.you.run;
    this.put(view, r, built);
    this.clock = r.time;
    this.sound.ambience(r.stage.id);
    if (!stay) {
      this.home(OPENING);
      this.unfold(0.9);
    }
    this.play();
    // The settings may have changed while it was being made.
    void this.refresh();
  }
  /** Whether the scenery that is on screen shows this ground as well. */
  shows(r: Realm): boolean {
    return !!this.view && this.site === siteOf(r) && this.built === builtIn(this.settings);
  }

  play(): void {
    const run = this.run!;
    this.mode = 'play';
    this.show(null);
    this.fadeTo = 0;
    this.rate = 1;
    this.deeds = NOTHING_DONE();
    this.orders.clear();
    this.hud.begin(this.realm);
    this.keep();
    this.takeOver();
    this.lookAhead();
    if (run.lineage !== 'luca' || run.path.length) this.hud.note(`${this.realm.stage.place}. ${this.realm.stage.crisis}`, 'var(--era)', 11);
    // Nobody should have to wait for the drawings of the web.
    const early = () => this.web.prepare();
    if ('requestIdleCallback' in window) requestIdleCallback(early, { timeout: 8000 });
    else setTimeout(early, 3000);
  }
  /** The mouse is back on the map. */
  private takeOver(): void {
    this.resume = null;
    this.controls.active = true;
  }
  keep(): void {
    // Your own line waits where you left it. The match has a place of its own, if this version can go on with it later.
    if (this.match) return void this.club?.keep();
    if (!this.run || this.mode === 'title') return;
    save(this.run, store);
    if (!this.run.ending && !this.realm.over) keepRealm(this.realm, store);
    this.keeper?.line();
  }
  /** Only the line, and not the map. */
  private jot(): void {
    if (!this.match) save(this.run!, store);
  }

  /** Whatever is to happen on the map goes this way: at once when you are alone, and a moment later for everybody when you are not. */
  private ask(a: Act): boolean {
    const { match, realm: r } = this;
    if (!match) return act(r, r.me, a);
    if (r.seat.done && a.do !== 'gene' && a.do !== 'steps' && a.do !== 'aim') {
      this.hud.note(say('You have taken your great step. The others still have to take theirs.'), 'var(--gold)', 4);
      return false;
    }
    this.club!.ask(a);
    return true;
  }
  /** Shown at once, whatever the others are doing: nobody else goes by it. */
  private aim(key: string | null): void {
    this.run!.aim = key;
    if (this.match) this.ask({ do: 'aim', c: this.realm.lead, key });
  }

  // ── Genes ──────────────────────────────────────────────────────────────

  private take(o: Offer): void {
    if (this.mode !== 'play') return;
    const r = this.realm, { run } = r.you;
    if (run.points < o.steps) {
      this.sound.giveBack();
      return this.hud.note(say('{gene} takes {mutations}. You need {n} more.', { gene: mutation(run.lineage, o.id).name, mutations: many(o.steps, 'mutation'), n: o.steps - run.points }), 'var(--dna)', 3.5);
    }
    if (this.ask({ do: 'gene', c: r.lead, id: o.id })) this.deeds.cards++;
  }
  /** New genes run through the species, and everything follows from them. */
  private changed(genes: readonly string[], c: number): void {
    // It is another one of yours that has changed.
    if (c !== this.realm.lead) return this.sound.mutate();
    const r = this.realm, run = this.run!, l = run.lineage, id = [...genes].reverse().find((g) => !g.includes('.'));
    if (run.aim && !goalAhead(run)) this.aim(null);
    this.sound.mutate();
    this.hud.redeal();
    this.hud.aged();
    if (id) {
      const m = mutation(l, id), ink = HUE[familyOf(l, id)];
      this.hud.celebrate({ sign: glyph(l, id), name: m.name, text: m.gain, ink }, 3.6);
      this.hud.chronicle.mark(r, c, ink);
    }
    this.keep();
    this.lookAhead();
  }
  /** From the web back to the map, with what was taken there. */
  private live(steps: readonly string[]): void {
    this.surface();
    if (steps.length && this.ask({ do: 'steps', c: this.realm.lead, steps: [...steps] })) this.deeds.cards++;
  }

  // ── Several species ────────────────────────────────────────────────────

  /** A place was touched: the genes on the right are those of whoever lives there. */
  private picked(place: number): void {
    this.sound.tick();
    const c = place >= 0 ? whose(this.realm, place) : null;
    if (c) this.follow(c.i);
  }
  /** Another species of yours is the one to look at. */
  private follow(c: number, fly = false): void {
    const r = this.realm;
    if (r.follow(c)) this.led();
    if (!fly) return;
    this.sound.tick();
    const p = r.places[most(r)]!;
    this.cam.fly(p.x, p.z);
  }
  private led(): void {
    this.run = this.realm.you.run;
    this.hud.deal();
    this.lookAhead();
    this.jot();
  }
  /** Some of yours are to go their own way: those in the place that is picked, or one that is asked for. */
  private part(): void {
    if (this.mode !== 'play') return;
    const { orders, realm: r } = this;
    if (this.hud.parting) return this.hud.stay();
    if (orders.places.size === 1) return this.partAt([...orders.places][0]!);
    orders.aiming = orders.aiming === SPLIT ? null : SPLIT;
    this.sound.tick();
    if (orders.aiming) this.hud.note(r.places.some((p) => !whyNot(r, p.i)) ? say('Click one of your places. Whoever lives there becomes a species of their own.') : whyNot(r, most(r))!, 'var(--dna)', 5);
  }
  private partAt(place: number): void {
    const r = this.realm, no = whyNot(r, place);
    if (no) {
      this.sound.giveBack();
      return this.hud.note(no, 'var(--gold)', 5);
    }
    this.follow(whose(r, place)!.i);
    this.orders.places.clear();
    this.orders.places.add(place);
    this.hud.part(place);
    this.sound.tick();
  }
  private branch(place: number, s: Sprout): void {
    const r = this.realm, c = whose(r, place), short = c ? s.steps.length - c.run.points : 0;
    if (this.mode !== 'play' || !c) return;
    if (short > 0) {
      this.sound.giveBack();
      return this.hud.note(say('{gene} takes {mutations}. You need {n} more.', { gene: mutation(c.lineage, s.id).name, mutations: many(s.steps.length, 'mutation'), n: short }), 'var(--dna)', 3.5);
    }
    if (whyNot(r, place) || !this.ask({ do: 'branch', place, id: s.id })) {
      this.hud.note(whyNot(r, place) ?? say('That is not possible right now.'), 'var(--gold)', 5);
      return this.hud.stay();
    }
    this.deeds.parted++;
  }
  /** From the web straight to the next great step. */
  private toGate(): void {
    this.surface();
    const g = this.realm.gate, { road, ready } = aimOf(this.run!);
    if (g) this.cam.fly(this.realm.places[g.place]!.x, this.realm.places[g.place]!.z);
    else if (ready && road) this.begins(road);
  }

  // ── The web of DNA ─────────────────────────────────────────────────────

  private showWeb(): void {
    const run = this.run!, { at, dist } = this.cam;
    this.own ??= { x: at.x, z: at.z, dist };
    this.show(this.web.el, false);
    this.web.rests = !!this.realm.seat.done;
    this.web.open(run, (g, small) => bodyOf(run, g, small));
    this.intoPanel();
  }
  /** The world goes into the window of the web's panel, and the lens close to one of yours. */
  private intoPanel(): void {
    const { x, y, w, h } = this.web.stage(), r = this.realm, home = r.places[most(r)]!;
    this.box = { x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h) };
    const u = r.units.filter((o) => o.c === r.lead && !o.dead).sort((a, b) => r.apart(a, home) - r.apart(b, home))[0] ?? home;
    this.resize();
    this.cam.jump(u.x, u.z, 13);
  }
  /** And back to the whole screen. */
  private outOfPanel(): void {
    this.web.close();
    this.view?.wear(this.realm, null);
    if (this.box) {
      this.box = null;
      this.resize();
    }
    if (this.own) this.cam.jump(this.own.x, this.own.z, this.own.dist);
    this.own = null;
  }
  private surface(): void {
    this.outOfPanel();
    this.mode = 'play';
    this.show(null);
    this.takeOver();
  }

  // ── Great steps ────────────────────────────────────────────────────────

  /** A great step begins: a place has to be held for it. */
  private begins(t: Transition): void {
    this.ask({ do: 'gate', c: this.realm.lead, road: t.id });
  }
  /** Where the line can go next is made ready while you play. Without a graphics card that would slow down the game. */
  private lookAhead(): void {
    if (this.match) return;
    const t = this.realm.gate?.road;
    if (t?.to && !this.pipeline.unaided) this.makeReady(t);
  }
  private makeReady(t: Transition): Next {
    const want = builtIn(this.settings);
    if (!this.next?.fits(this.run!, t, want)) {
      this.next?.drop();
      this.next = new Next(this.pipeline, this.camera, this.run!, t, want);
    }
    return this.next!;
  }
  /** The gate is held: millions of years go by. */
  private crossOver(t: Transition): void {
    const r = this.realm, from = r.year;
    this.run = r.you.run;
    const run = this.run, ahead = t.to ? this.makeReady(t) : null, fates = this.sealed(part(r, t));
    cross(run, t);
    if (!goalAhead(run)) run.aim = null;
    dropRealm(store);
    if (!run.ending) welcome(run);
    save(run, store);
    this.sound.cross();
    if (run.ending) return this.finish();
    this.mode = 'leap';
    this.rest();
    this.leap = { way: new Leap(from, yearOf(run)), t, words: screens.passage(t.story, fates), next: null };
    this.leap.words.set(from);
    this.show(this.leap.words.el, false);
    this.cam.fly(this.cam.at.x, this.cam.at.z, FAR, 0.9);
    void this.reach(ahead!);
  }
  /** Waits for the habitat ahead, which is ready already if there was time to prepare it. */
  private async reach(ahead: Next): Promise<void> {
    const leap = this.leap!, run = this.run!;
    setHaste('quick');
    try {
      const view = await ahead.open();
      leap.next = { realm: this.makeRealm(run), view };
      leap.next.realm.plant();
    } catch (e) {
      console.error(e);
      this.next = null;
      leap.words.fail(() => void this.reach(new Next(this.pipeline, this.camera, run, null, builtIn(this.settings))));
    }
    setHaste('gentle');
  }
  private leaping(real: number): void {
    const leap = this.leap!, { way, words } = leap, due = way.step(real, !!leap.next);
    if (way.part !== 'open' && way.part !== 'over') {
      this.hud.column.set(way.year);
      words.set(way.year, Math.min(1, (1 - way.turn) * 7));
    }
    if (due === 'arrive') {
      const { realm, view } = leap.next!;
      this.view?.dispose();
      this.next = null;
      this.put(view, realm, builtIn(this.settings));
      this.home(FAR);
      this.unfold(0.7);
      this.sound.ambience(realm.stage.id);
    } else if (due === 'land') {
      this.play();
      const run = this.run!, { lineage: was } = run.path[run.path.length - 1]!, sign = classTo(was, leap.t.id)!.sign;
      this.hud.celebrate({ sign: glyph(was, sign), name: LINEAGES[run.lineage].name, text: leap.t.story, ink: HUE[familyOf(was, sign)] }, 8);
    } else if (due === 'over') this.leap = null;
  }
  /** The haze that hides one habitat from the next. */
  private cover(f: FrameInput): void {
    const { way } = this.leap!, { dist } = this.cam;
    if (way.haze > 0) f.veil = { from: dist * 0.12, reach: CLEAR * ((dist * 0.1) / CLEAR) ** way.haze };
  }

  /** Those of yours who stay behind are species you have made as well. */
  private sealed(fates: Fate[]): Fate[] {
    for (const f of fates) if (f.twig.own) remember(store, f.kin.id);
    return fates;
  }
  private finish(): void {
    this.mode = 'screen';
    this.rest();
    this.fadeTo = 0;
    dropRealm(store);
    const run = this.run!, kin = settle(run), first = !!kin && remember(store, kin.id);
    save(run, store);
    const page = (): void => {
      this.resume = null;
      this.show(screens.ending(run, { kin, first, found: found(store), rewind: (c) => void this.back(c), fresh: () => void this.fresh(), tree: () => this.showTree(run, page) }));
    };
    page();
  }
  /** The tree of life, and back to where it was opened. */
  showTree(run: Run, back: () => void): void {
    this.resume = back;
    this.show(new TreePage(run, { back, back_: say(run.ending ? 'Back to the end of your line' : this.realm?.you.run === run ? 'Back to the map' : 'Back'), lead: this.club ? null : (id) => this.leadOn(run, id) }).el, false);
  }
  /** Goes on with another species of yours, from where it was left. */
  private leadOn(run: Run, id: number): void {
    // Whoever is left now finds a place in the tree as well.
    if (!run.ending && this.realm?.you.run === run) this.sealed(part(this.realm, null, true));
    else if (!run.ending) {
      const r = this.makeRealm(run);
      restoreRealm(r, store);
      this.sealed(part(r, null, true));
    }
    if (!leadOn(run, id)) return;
    dropRealm(store);
    save(run, store);
    void this.begin(run);
  }
  private async back(chapter: number): Promise<void> {
    if (this.busy) return;
    this.busy = true;
    // The end that it has come to can still be looked at among the saved games.
    await this.keeper?.putAway();
    this.busy = false;
    rewind(this.run!, chapter);
    dropRealm(store);
    save(this.run!, store);
    void this.begin(this.run!);
  }
  private stayHere(): void {
    this.sealed(part(this.realm, null));
    stay(this.run!);
    this.finish();
  }
  /** Nobody of yours is left. It goes on with those who had drifted off. */
  private lose(): void {
    const run = this.run!, r = this.realm, top = r.clades.filter((c) => c.side === 'rival').sort((a, b) => r.held(b.i) - r.held(a.i))[0];
    this.sound.death();
    this.mode = 'screen';
    this.rest();
    run.deaths++;
    run.points += GIFT;
    dropRealm(store);
    save(run, store);
    const again = () => void this.begin(run);
    this.show(screens.lost({
      run, gift: GIFT, times: run.deaths, by: top && r.held(top.i) ? say('The {name} lives in {places} now.', { name: top.name, places: many(r.held(top.i), 'place') }) : say('None of you were left to multiply.'), again,
      easier: run.deaths > 1 && this.settings.rivals !== 'calm' ? () => {
        this.settings.rivals = 'calm';
        this.applySettings();
        again();
      } : null,
      web: () => void this.begin(run).then(() => this.pause('web')),
    }));
  }
  /** Stops the world, unless others are in it. With `web`, goes straight to the web of DNA and back to the map from there. */
  pause(to: 'menu' | 'web' | 'settings' | 'tree' = 'menu'): void {
    if (this.mode !== 'play') return;
    this.keep();
    this.mode = 'screen';
    this.rest();
    const run = this.run!;
    const resume = () => {
      this.mode = 'play';
      this.show(null);
      this.takeOver();
    };
    const look = () => {
      // Whatever key closes it, what was taken is taken.
      this.resume = () => this.web.done();
      this.showWeb();
    };
    const menu = () => {
      this.mode = 'screen';
      this.resume = resume;
      if (this.match) this.show(this.club!.menu({ settings: () => this.openSettings(menu), tree: () => this.showTree(run, menu), resume, genome: look }));
      else this.show(screens.paused({
        run, settings: () => this.openSettings(menu), tree: () => this.showTree(run, menu), resume, quit: () => void this.showTitle(), genome: look, save: this.keeper && (() => this.keeper!.now()), saves: this.keeper && (() => this.keeper!.open(menu)),
        again: () => {
          dropRealm(store);
          void this.begin(run);
        },
        stay: () => this.stayHere(),
      }));
    };
    if (to === 'web') look();
    else if (to === 'settings') this.openSettings(resume);
    else if (to === 'tree') this.showTree(run, resume);
    else menu();
  }

  // ── What the hands do ──────────────────────────────────────────────────

  /** What lies under a point of the screen. */
  private spot(x: number, y: number): Spotted {
    const { realm: r, cam, marks, orders } = this, ground = cam.under((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2), k = this.settings.size;
    let place = -1, best = 1, band = -1, near = 26 * k;
    for (const p of r.places) {
      if (!r.known[p.i]) continue;
      const d = marks.spot(cam, p);
      if (!d.ok) continue;
      const flag = Math.abs(x - d.x) < 44 * k && Math.abs(y - (d.y - d.ry - 15 * k)) < 17 * k, v = flag ? 0.3 : Math.hypot((x - d.x) / (d.rx + 9), (y - d.y) / (d.ry + 9));
      if (v < best) [best, place] = [v, p.i];
    }
    if (!orders.drag && !orders.aiming) for (const b of bandsOf(r, (c) => r.mine(c))) {
      const d = marks.at(cam, b.x, this.view!.ground.top(b.x, b.z) + 2, b.z), q = Math.min(Math.hypot(x - d.x, y - d.y), Math.hypot(x - d.x, y - d.y + 24 * k));
      if (d.ok && q < near) [near, band] = [q, b.id];
    }
    return { place: band >= 0 && !orders.mine(place) ? -1 : place, band: orders.mine(place) ? -1 : band, ground };
  }
  private within(x0: number, y0: number, x1: number, y1: number): { places: number[]; bands: number[] } {
    const { realm: r, cam, marks } = this, on = (d: { x: number; y: number; ok: boolean }) => d.ok && d.x > x0 && d.x < x1 && d.y > y0 && d.y < y1;
    return {
      places: r.places.filter((p) => this.orders.mine(p.i) && on(marks.spot(cam, p))).map((p) => p.i),
      bands: bandsOf(r, (c) => r.mine(c)).filter((b) => on(marks.at(cam, b.x, this.view!.ground.top(b.x, b.z) + 2, b.z))).map((b) => b.id),
    };
  }
  hover(x: number, y: number): void {
    this.mouse = { x, y, over: true };
  }
  leave(): void {
    this.mouse.over = false;
  }
  press(x: number, y: number, m: Mods): void {
    this.mouse = { x, y, over: true };
    this.marks.shared = this.orders.shareOf(m);
    this.orders.press(this.spot(x, y), x, y);
  }
  draw(x: number, y: number, m: Mods): void {
    this.mouse = { x, y, over: true };
    this.marks.shared = this.orders.shareOf(m);
    this.orders.draw(this.spot(x, y), x, y);
  }
  release(x: number, y: number, m: Mods, drawn: boolean): void {
    if (m.shift && this.orders.drag) this.deeds.all++;
    this.orders.release(this.spot(x, y), m, drawn);
  }
  cancel(): void {
    this.orders?.cancel();
  }
  order(x: number, y: number, m: Mods): void {
    this.orders.order(this.spot(x, y), m);
  }
  pan(dx: number, dy: number, x: number, y: number): void {
    const at = (px: number, py: number) => this.cam.under((px / innerWidth) * 2 - 1, 1 - (py / innerHeight) * 2), a = at(x - dx, y - dy), b = at(x, y);
    // The ground stays under the pointer.
    if (a && b) this.cam.pan(a.x - b.x, a.z - b.z);
    else this.cam.slide(-dx / innerHeight, dy / innerHeight);
    this.deeds.panned++;
  }
  turn(dx: number, dy: number): void {
    const k = this.settings.sensitivity;
    this.cam.turn(dx * 0.005 * k, dy * 0.0035 * k);
  }
  zoom(steps: number, x: number, y: number): void {
    this.cam.zoom(steps, this.cam.under((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2));
    this.deeds.zoomed++;
  }
  key(k: Key): void {
    if (this.mode !== 'play') return;
    const { orders, hud } = this;
    switch (k) {
      case 'pause': return this.setRate(0);
      case 'faster': return this.setRate(this.rate ? (RATES[RATES.indexOf(this.rate) + 1] ?? 4) : 1);
      case 'slower': return this.setRate(this.rate > 1 ? RATES[RATES.indexOf(this.rate) - 1]! : 0);
      case 'card1': case 'card2': case 'card3': {
        const q = hud.parting?.list[+k.slice(-1) - 1];
        if (hud.parting) return q ? this.branch(hud.parting.place, q.s) : undefined;
        const c = hud.cards[+k.slice(-1) - 1];
        return c ? this.take(c.o) : undefined;
      }
      case 'power1': case 'power2': case 'power3': case 'power4': return this.power(+k.slice(-1) - 1);
      case 'few': return this.setShare(0.25);
      case 'half': return this.setShare(0.5);
      case 'all': return this.setShare(1);
      case 'everyone': return orders.everyone();
      case 'next': {
        const p = this.realm.places[orders.next()];
        return p ? this.cam.fly(p.x, p.z) : undefined;
      }
      case 'home': {
        const p = this.realm.places[most(this.realm)]!;
        return this.cam.fly(p.x, p.z, PLAYING);
      }
      case 'web': return this.pause('web');
      case 'tree': return this.pause('tree');
      case 'split': return this.part();
      case 'settings': return this.pause('settings');
      case 'save': return void this.keeper?.now().then((ok) => {
        this.sound.tick();
        hud.note(ok ? say('Saved. You find it on the title, under Saved games.') : say('Not saved. Is the disk full?'), ok ? 'var(--good)' : 'var(--bad)', 4);
      });
      case 'closer': case 'away': return this.cam.zoom(k === 'closer' ? -1 : 1, null);
      case 'menu':
        if (hud.parting) return hud.stay();
        if (orders.aiming || orders.any) return orders.clear();
        return this.pause();
    }
  }
  private setRate(r: number): void {
    if (this.match) {
      if (!r) this.deeds.paused++;
      this.sound.tick();
      return this.club!.speed(r);
    }
    if (r === 0 && this.rate === 0) r = this.lastRate;
    else if (r === 0) {
      this.lastRate = this.rate;
      this.deeds.paused++;
    }
    this.rate = r;
    this.sound.tick();
  }
  private setShare(s: Share): void {
    this.orders.share = s;
    this.sound.tick();
  }
  private sent(n: number, share: number): void {
    this.deeds.sent++;
    this.sound.send(n);
    if (share === 1) this.deeds.all++;
  }
  private power(i: number): void {
    const r = this.realm, p = r.you.powers[i], { orders } = this;
    if (!p || this.mode !== 'play') return;
    const left = (r.you.ready.get(p.id) ?? 0) - r.time;
    if (left > 0) {
      this.sound.giveBack();
      return this.hud.note(say('{power}: ready again in {n} seconds.', { power: p.label, n: Math.ceil(left) }), 'var(--gold)', 2.5);
    }
    if (p.on === 'all') return this.useOn(p.id, -1);
    // With one place picked there is nothing to ask.
    if (orders.places.size === 1) return this.useOn(p.id, [...orders.places][0]!);
    orders.aiming = orders.aiming?.id === p.id ? null : p;
    this.sound.tick();
    if (orders.aiming) this.hud.note(say('{power}: click one of your places.', { power: p.label }), 'var(--gold)', 4);
  }
  private useOn(id: string, place: number): void {
    const r = this.realm, p = r.you.powers.find((q) => q.id === id);
    if (!p) return;
    if (works(r, r.you, p, place)) this.deeds.powers += Number(this.ask({ do: 'power', c: r.lead, id, place }));
    else {
      this.sound.giveBack();
      this.hud.note(say({ rush: 'Nobody is on the way right now.', poison: 'It only works where some of you live next to enemies.', strike: 'It only works where some of you live next to enemies.', hold: 'None of you live there.', feed: 'None of you live there.', sense: '', shoal: '' }[p.kind]), 'var(--gold)', 3.5);
    }
  }

  // ── What happens ───────────────────────────────────────────────────────

  private on(n: News): void {
    const r = this.realm, { hud, sound } = this, name = (c: number) => r.clades[c]!.name, near = (p: number) => this.showing(p, 46);
    switch (n.t) {
      case 'born':
        if (r.mine(n.u.c) && this.time - this.lastBirth > 0.9 && this.near(n.u)) {
          this.lastBirth = this.time;
          sound.born(n.u.id);
        }
        return;
      case 'fell': case 'starved':
        if (r.mine(n.u.c) && this.time - this.lastFall > 0.7 && this.near(n.u)) {
          this.lastFall = this.time;
          sound.fell(false);
        }
        return;
      case 'took':
        if (r.mine(n.by)) sound.claim(r.ours);
        else if (r.mine(n.from)) {
          sound.hurt(0.6);
          hud.note(this.of(n.by, 'The {name} took {place} from you.', '{name} took {place} from you.', { place: the(r.places[n.place]!.name) }), sideOf(r, n.by).css, 6, near(n.place));
        }
        return;
      case 'found': return;
      case 'mutated':
        return r.mine(n.c) ? this.changed(n.ids, n.c) : this.rival(n.c, n.ids);
      case 'point':
        if (n.c !== r.lead) return;
        hud.bump();
        if (n.why === 'births' || n.why === 'dna') return sound.ready();
        if (n.why === 'landmark' || n.why === 'law') sound.discover();
        return;
      case 'gone': {
        hud.chronicle.mark(r, n.c, sideOf(r, n.c).css, true);
        if (r.mine(n.c)) {
          sound.death();
          if (n.lead !== undefined) this.led();
          return hud.celebrate({ sign: icon('bite'), name: say('The {name} has died out', { name: name(n.c) }), text: n.lead !== undefined ? say('You go on with the {name}. That is what a second species is for.', { name: name(n.lead) }) : say('Its branch in your tree of life ends here.'), ink: sideOf(r, n.c).css }, 7);
        }
        // One of several species that somebody you play with leads.
        if (r.clades[n.c]!.side === 'player') return;
        sound.felled();
        const all = r.alone && !r.clades.some((c) => c.side === 'rival' && !c.gone), yours = r.alone || r.mine(r.clades[n.c]!.bane);
        return hud.celebrate({ sign: icon('bite'), name: say('The {name} has died out', { name: name(n.c) }), text: `${yours ? say('You take up the DNA they leave behind: 3 mutations.') : ''}${all ? ` ${say('Nobody is left to stop you.')}` : ''}`, ink: sideOf(r, n.c).css }, 6);
      }
      case 'branched': {
        const c = r.clades[n.into]!, l = c.lineage;
        if (!r.mine(n.into)) return;
        sound.discover();
        hud.deal();
        this.keep();
        return hud.celebrate({ sign: glyph(l, n.gene), name: say('A new species: the {name}', { name: c.name }), text: say('{gene} sets it apart. You lead both: touch one of its places to see its genes.', { gene: mutation(l, n.gene).name }), ink: sideOf(r, n.into).css }, 7);
      }
      case 'split':
        sound.news();
        return hud.note(say('The {name} lives too far apart to stay one species: the {other} goes its own way now.', { name: name(n.c), other: name(n.into) }), sideOf(r, n.into).css, 9);
      case 'gate': {
        const p = r.places[n.place]!;
        if (!r.mine(n.c)) return hud.note(say('{name} needs {place} for the great step.', { name: name(n.c), place: the(p.name) }), sideOf(r, n.c).css, 9, near(n.place));
        if (this.mode === 'play') this.cam.fly(p.x, p.z, 58);
        sound.discover();
        this.keep();
        return this.lookAhead();
      }
      case 'turn': return this.turned(n.turn, n.state);
      case 'hunter': {
        const { hunter: h } = n;
        if (n.what === 'comes') {
          sound.warn();
          return hud.note(say('{hunter} is coming to {place}.', { hunter: cap(h.kind.name), place: the(r.places[h.at]!.name) }), 'var(--bad)', 8, near(h.at));
        }
        sound.felled();
        if (n.by !== undefined && r.mine(n.by)) hud.celebrate({ sign: icon('bite'), name: say('You brought down {hunter}', { hunter: h.kind.name }), text: say('There is enough of it for everyone.'), ink: 'var(--gold)' }, 4.5);
        return;
      }
      case 'power': {
        if (r.mine(n.c)) sound.use(({ rush: 'dash', poison: 'cloud', strike: 'stun', hold: 'pull', feed: 'reel', sense: 'reel', shoal: 'dash' } as const)[n.power.kind]);
        else if (n.place >= 0 && r.our[n.place]) hud.note(this.of(n.c, 'The {name} used {power} in {place}.', '{name} used {power} in {place}.', { power: small(n.power.label), place: the(r.places[n.place]!.name) }), sideOf(r, n.c).css, 5, near(n.place));
        return;
      }
      case 'leap': return this.crossOver(n.road);
      case 'over': return this.lose();
    }
  }
  /** What biologists have a name for pays a mutation the first time that it happens to a line. */
  private learn(ids: readonly LawId[]): void {
    const { you } = this.realm;
    for (const id of ids) {
      if (you.run.laws.includes(id)) continue;
      you.run.laws.push(id);
      keepLaw(store, id);
      this.realm.earn(you, 1, 'law');
      this.untold.push(id);
    }
  }
  /** Close enough to the middle of the picture to be heard. */
  private near(p: { x: number; z: number }): boolean {
    return this.realm.apart(p, { x: this.cam.at.x, z: this.cam.at.z }) < this.cam.dist;
  }
  /** A gene that a rival can do something with, if you can see any of them. The others are only written on the map. */
  private rival(c: number, ids: readonly string[]): void {
    const r = this.realm, k = r.clades[c]!, p = ids.map((id) => powerOf(k.lineage, id)).find(Boolean);
    if (!p || !r.places.some((q) => r.seen[q.i] && r.n[c]![q.i])) return;
    this.hud.note(this.of(c, 'The {name} has a new power: {power} ({gene}).', '{name} has a new power: {power} ({gene}).', { power: small(p.label), gene: small(mutation(k.lineage, p.id).name) }), sideOf(r, c).css, 5.5);
  }
  /** A sentence about a clan, or the same one about somebody you play with, who goes by a name of their own. */
  private of(c: number, clan: string, player: string, more: Record<string, string | number>): string {
    const { side, name } = this.realm.clades[c]!;
    return say(side === 'player' ? player : clan, { name, ...more });
  }
  /** A button that leads there, also from another page. */
  showing(place: number, dist: number): { label: string; run: () => void } {
    const p = this.realm.places[place]!;
    return { label: say('Show'), run: () => {
      if (this.mode === 'screen') this.toMap();
      this.cam.fly(p.x, p.z, Math.min(this.cam.dist, dist));
    } };
  }
  /** Closes whatever lies over the map. */
  toMap(): void {
    if (this.mode === 'screen') this.surface();
  }
  private turned(t: Turn, state: Turn['state']): void {
    const r = this.realm, k = t.kind;
    if (state === 'warn') {
      if (k.omen === 'good') this.sound.news();
      else this.sound.warn();
      this.hud.alarm(t);
    } else if (state === 'on' && k.id === 'eruption') this.sound.jet(true, Math.max(0, 1 - r.apart(t, { x: this.cam.at.x, z: this.cam.at.z }) / 90));
    else if (state === 'over' && t.felt.includes(r.me) && k.omen === 'bad' && t.places.some((p) => r.our[p]! > 0)) this.hud.note(say('You have come through: {what}.', { what: small(k.name) }), 'var(--good)', 4);
  }
  /** Others on their way to one of your places. */
  private watch(): void {
    const r = this.realm;
    for (const b of bandsOf(r, (c) => r.other(c))) {
      if (this.warned.has(b.id) || b.n < 4 || b.to < 0 || !r.sees(b.x, b.z) || !(r.mine(r.owner[b.to]!) || r.our[b.to]! > 0)) continue;
      this.warned.add(b.id);
      this.sound.warn();
      const p = r.places[b.to]!, n = r.our[b.to]!;
      this.hud.note(this.of(b.c, n > 1 ? '{n} of the {name} are heading for {place}, where {own} of you live.' : n ? '{n} of the {name} are heading for {place}, where one of you lives.' : '{n} of the {name} are heading for {place}, where nobody of yours is left.',
        n > 1 ? '{name} is sending {n} to {place}, where {own} of you live.' : n ? '{name} is sending {n} to {place}, where one of you lives.' : '{name} is sending {n} to {place}, where nobody of yours is left.', { n: b.n, place: the(p.name), own: n }), sideOf(r, b.c).css, 7, this.showing(p.i, 52));
    }
  }

  // ── The frame ──────────────────────────────────────────────────────────

  /** With a limit on the frame rate, when the next picture is due. */
  private due = 0;
  private loop = (now: number): void => {
    requestAnimationFrame(this.loop);
    const { limit } = this.settings;
    if (limit) {
      if (now < this.due - 1) return;
      this.due = Math.max(this.due + 1000 / limit, now);
    }
    const ms = this.last ? now - this.last : 16;
    this.last = now;
    if (document.hidden) return;
    this.measure(ms);
    this.frame(Math.min(0.1, ms / 1000));
  };

  frame(real: number): void {
    this.fade += Math.sign(this.fadeTo - this.fade) * Math.min(Math.abs(this.fadeTo - this.fade), real * 2.2);
    if (this.leap) this.leaping(real);
    // With others the world goes on, whatever is on this screen.
    this.club?.step();
    if (!this.view) return;
    const { mode, cam, orders, controls } = this, dt = this.match ? this.passed() : real * (mode === 'play' ? this.rate : mode === 'title' ? 1 : mode === 'leap' ? 0.7 : 0);
    this.time += dt;
    // While time stands still there is news as well: of a gene that was taken, or a species that split off.
    if (!this.match && (dt > 0 || (this.mode === 'play' && this.realm.news.length))) this.advance(dt);
    // Something that has just happened may have changed all of it.
    const { view, realm: r } = this;
    if (mode === 'title') cam.yaw += real * 0.03;
    if (this.box) cam.yaw += real * 0.16;
    if (mode === 'play') {
      const [x, y] = controls.push;
      if (x || y) {
        cam.slide(x * real * 0.85 * this.settings.sensitivity, y * real * 0.85 * this.settings.sensitivity);
        this.deeds.panned++;
      }
    }
    cam.aside = mode === 'title' ? -0.2 : 0;
    cam.update(real, this.time);
    if (this.mode === 'play') {
      orders.tidy();
      if (!orders.drag && !orders.box) orders.over = this.mouse.over ? this.spot(this.mouse.x, this.mouse.y) : NOTHING;
      controls.cursor(orders.aiming ? 'crosshair' : orders.drag ? 'grabbing' : orders.mine(orders.over.place) || orders.over.band >= 0 ? 'grab' : orders.any && orders.over.place >= 0 ? 'pointer' : '');
    }
    const picked = this.lit.length ? new Set([...orders.places, ...this.lit]) : orders.places;
    view.update(r, cam, { time: this.time, dt, real, at: { over: this.mode === 'play' ? orders.over.place : -1, picked, plain: mode === 'title' } });
    this.web.paint(real);
    if (this.mode === 'play') {
      const can = this.hud.cards.some((c) => c.o.steps <= r.you.run.points);
      const say = this.coach.step({ r, d: this.deeds, can }, real);
      this.hud.teach(say);
      if (this.untold.length && !this.hud.explaining) this.hud.explain(lawOf(this.untold.shift()!), r.you.run.laws.length - this.untold.length);
      this.marks.draw(r, cam, view.ground, orders, this.time, real, this.coach.hint && say ? this.whither() : null);
    }
    // Whoever is reading something else still hears what goes on in a match.
    if (this.mode === 'play' || this.match) this.hud.update(orders, cam, this.time, real, { rate: this.rate, share: orders.share });
    const picture = view.frame(cam, this.time, this.fade);
    if (this.leap) this.cover(picture);
    this.pipeline.render(picture);
    globals.uBlur.value = 0;
  }
  /** Where the world was when it was drawn last. */
  private clock = 0;
  /** Seconds of the world of a match that are new in this picture. */
  private passed(): number {
    const { time, ahead } = this.realm, was = this.clock;
    this.clock = time + ahead;
    return Math.min(0.25, Math.max(0, this.clock - was));
  }
  /** Nothing has been drawn for a while: the page is out of sight. */
  private get unseen(): boolean {
    return document.hidden || performance.now() - this.last > 1500;
  }
  /** What has happened in a match since the last time, whatever page is open and whether anything is drawn or not. */
  tidings(real: number): void {
    const r = this.realm;
    for (const e of r.news.splice(0) as Told[]) {
      if (this.club!.told(e)) continue;
      this.view!.tell(e as News, r, this.cam);
      if (this.mode === 'play' && !this.unseen) this.marks.tell(e as News, r, this.view!.ground);
      this.on(e as News);
    }
    this.hud.chronicle.sample(r);
    // Whoever they led is gone, and it goes on with somebody else.
    if (this.run !== r.you.run) {
      if (this.box) this.toMap();
      this.led();
    }
    if ((this.look -= real) > 0) return;
    this.look = 0.3;
    this.watch();
    this.parted();
  }
  /** There is more to spend in the web, or something else to spend it on. */
  renew(): void {
    if (this.box) this.web.renew();
  }
  /** Those who were about to go their own way may no longer be able to. */
  private parted(): void {
    const { parting } = this.hud, no = parting && whyNot(this.realm, parting.place);
    if (!no) return;
    this.hud.stay();
    this.hud.note(no, 'var(--gold)', 5);
  }
  /** Lets the world run on for so many seconds, in steps small enough for it. */
  private advance(dt: number): void {
    const r = this.realm, n = Math.ceil(dt / STEP), h = dt / Math.max(n, 1);
    for (let i = 0; i < n; i++) {
      if (this.mode === 'title' || this.auto) play(r, this.bot, h);
      r.step(h);
      this.hud.chronicle.sample(r);
    }
    for (const e of r.news.splice(0)) {
      this.view!.tell(e, r, this.cam);
      if (this.mode !== 'play') continue;
      this.marks.tell(e, r, this.view!.ground);
      this.learn(this.laws.tell(e));
      this.on(e);
      if (this.realm !== r) return;
    }
    if (this.mode === 'title' && r.over && !this.turning) {
      this.turning = true;
      void this.behind().finally(() => (this.turning = false));
    }
    if (this.mode !== 'play') return;
    if ((this.look -= dt) <= 0) {
      this.look = 0.3;
      this.watch();
      this.learn(this.laws.look());
      this.parted();
    }
    if ((this.saved -= dt) < 0) {
      this.saved = KEEP;
      this.keep();
    }
  }
  /** Where a newcomer should send the first ones: the nearest place that would feed them. */
  private whither(): { from: number; to: number } | null {
    const r = this.realm, from = most(r), home = r.places[from]!, others = (p: number) => r.clades.reduce((s, c) => s + (r.mine(c.i) ? 0 : r.n[c.i]![p]! * (c.side === 'wild' ? 6 : 15)), 0), far = (p: { i: number; x: number; z: number }) => others(p.i) + r.apart(p, home);
    const all = r.places.filter((p) => p.i !== from && r.seen[p.i] && r.fits[r.lead]![p.i]! > 0.8 && !r.mine(r.owner[p.i]!)).sort((a, b) => far(a) - far(b));
    return all[0] ? { from, to: all[0].i } : null;
  }

  /** For tests. */
  skipTo(lineage: Run['lineage'], genome: string[], path: Run['path'] = []): Promise<void> {
    const run = newRun(5);
    run.path = [...path, { lineage, genome: [], deaths: 0 }];
    rewind(run, path.length);
    run.genome.push(...genome.filter((id) => !run.genome.includes(id)));
    dropRealm(store);
    return this.begin(run);
  }
}

const cap = (s: string) => s.replace(/^./, (c) => c.toUpperCase());
/** The place where most of the species you are guiding live. */
const most = (r: Realm): number => r.n[r.lead]!.indexOf(Math.max(...r.n[r.lead]!));
/** Two realms with the same one have the same ground. */
export const siteOf = (r: Realm): string => `${r.stage.id}:${r.you.run.seed}:${r.places[0]!.name}${Math.round(r.places[0]!.x)}`;
