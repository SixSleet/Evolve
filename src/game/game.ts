import * as THREE from 'three';
import { Sound } from '../audio/sound';
import { setHaste } from '../core/breath';
import { globals } from '../gfx/globals';
import { Pipeline, type FrameInput } from '../gfx/pipeline';
import { Behaviour, same } from '../sim/behaviour';
import { Bot } from '../sim/bot';
import { choices, labelOf, obvious, rockKind, type Choice, type Label, type Thing } from '../sim/choices';
import { reachable } from '../sim/genome';
import { familyOf, kinOf, past, treeOf } from '../sim/heritage';
import { found, remember } from '../sim/kin';
import type { Transition } from '../sim/lineages';
import { NOTES } from '../sim/notes';
import { pack, unpack } from '../sim/chart';
import { describe, placeOf } from '../sim/sites';
import { speciesName } from '../sim/species';
import { STAGES } from '../sim/stages';
import { classOf } from '../sim/classes';
import { absorb, aimOf, bear, cross, die, FIND, forget, heir, legacyOf, load, mapOf, mutation, newRun, onward, openRoads, part, rewind, save, settle, SPOILS, spread, stay, yearOf, type Run, type Store } from '../sim/run';
import { canTake, holds, WEB } from '../sim/web/rules';
import type { LineageId } from '../sim/trees';
import { idle, STEP, World, type Cause, type GameEvent, type Input, type Player } from '../sim/world';
import { glyph, keepGlyphs } from '../ui/glyphs';
import { Hud, type CameraMode } from '../ui/hud';
import { icon } from '../ui/icons';
import { HUE } from '../ui/line';
import { mapPage } from '../ui/map';
import { CENTRE } from '../ui/pie';
import { SKILL_KEYS } from '../ui/skills';
import { WebScreen } from '../ui/web/screen';
import { builtIn, PRESETS, qualityOf, restore, settingsPage, type Settings } from '../ui/settings';
import { Meter } from './meter';
import * as screens from '../ui/screens';
import { anOf, CAUSE, explain, metres } from '../ui/text';
import { ago, eraAt } from '../ui/time';
import { createView } from '../view';
import { Ahead } from '../view/ahead';
import { ChaseCamera } from '../view/camera';
import { pick, type Hit } from '../view/pick';
import { frameOf, type Mood, type StageView } from '../view/stage-view';
import { wrap } from '../sim/layout';
import { Controls, type Key } from './input';
import { Leap } from './leap';

type Mode = 'title' | 'play' | 'leap' | 'dead' | 'screen';
const SETTINGS = 'evolve.settings.v1';
/** Set once the first steps are done. The number goes up when the game is played in another way. */
const TAUGHT = 'evolve.taught.v2';
/** Set when the graphics card gave up and the settings were lowered. */
const EASED = 'evolve.eased.v1';
const NEVER = new THREE.Color(1, 1, 1);
/** Where the camera starts: well above and behind, far enough back to see what is coming. */
const HOME = { pitch: -0.42, micro: 2.6, macro: 1.75 };
/** Seconds between two mutations that go where the player wants to get to, and between two saves. */
const BEAT = 0.9, KEEP = 10;
/** Distance of the lens while the haze is closed, and seconds in which a body becomes the next one. */
const CLOSE_UP = 1.05, CHANGE = 3.4;
/** How far you see when there is no haze to speak of. */
const CLEAR = 1500;
/** Time nearly stops while a menu is open. While a hunter takes aim it runs slowly as well, the first `HUSHED` times even more so. */
const MENU_PACE = 0.12, HUSH = 0.34, HUSHED = 2, HASTY = 0.62;
/** Storage can be missing or forbidden, for example inside a sandboxed frame. The game then runs without saving. */
const store: Store = (() => {
  try {
    localStorage.getItem(SETTINGS);
    return localStorage;
  } catch {
    const m = new Map<string, string>();
    return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => void m.set(k, v), removeItem: (k) => void m.delete(k) };
  }
})();

export class Game {
  readonly pipeline: Pipeline;
  readonly camera = new THREE.PerspectiveCamera(42, 1, 0.05, 600);
  readonly cam = new ChaseCamera(this.camera);
  readonly controls: Controls;
  readonly hud: Hud;
  readonly sound = new Sound();
  readonly settings: Settings;
  mode: Mode = 'title';
  run: Run | null = null;
  world!: World;
  private view: StageView | null = null;
  private readonly web: WebScreen;
  private readonly overlay = document.createElement('div');
  private readonly bot = new Bot(() => Math.random());
  /** Carries out the player's orders. */
  mind = new Behaviour(() => Math.random());
  /** Speed of time while playing: 0 stands still. */
  rate = 1;
  private lastRate = 1;
  /** The view the player last set up, kept while the camera is needed elsewhere. */
  private own: { yaw: number; pitch: number; zoom: number; micro: boolean } | null = null;
  /** What the open menu is about. */
  private subject: Hit | null = null;
  private resume: (() => void) | null = null;
  private last = 0;
  private acc = 0;
  private time = 0;
  private pain = 0;
  private readonly painTint = new THREE.Color(1, 0.3, 0.1);
  private fade = 1;
  private fadeTo = 0;
  /** A moment to watch: `each` is called with how far it has got, 0..1, and `then` when it is over. */
  private scene: { t: number; secs: number; each?: (k: number) => void; then: () => void } | null = null;
  private previewing: readonly string[] | null = null;
  private deathDelay = 0;
  private lastDeath: { cause: Cause; by?: string } | null = null;
  private readonly meter = new Meter();
  /** Pictures per second, for those who want to see it. */
  private readonly speed = document.createElement('output');
  private busy = false;
  private returnTo: (() => void) | null = null;
  /** Seconds until the next mutation can be put to use, and until the next save. */
  private beat = 0;
  private saved = 0;
  /** Those the family has just lost, told together. */
  private fallen: Extract<GameEvent, { type: 'fell' }>[] = [];
  private mourn = 0;
  private meals = 0;
  /** Not again before this moment: the news that there is too little to eat. */
  private lean = 0;
  /** Seconds of slow motion left, how slow it is, and how often there was some. */
  private hush = 0;
  private slow = HUSH;
  private hushed = 0;
  /** While the web is open the world is only a window in its panel: where that is, in pixels. */
  private box: { x: number; y: number; w: number; h: number } | null = null;
  /** The large map is open. */
  private mapped = false;
  /** The great step that is being taken: its course, the words that go with it, and the place it leads to once that is ready. */
  private leap: { way: Leap; t: Transition; words: ReturnType<typeof screens.passage>; next: StageView | null; old: StageView | null } | null = null;
  /** The place that the next great step leads to, made ready while you play. */
  private ahead: Ahead | null = null;

  constructor(private readonly root: HTMLElement, private readonly canvas: HTMLCanvasElement) {
    this.settings = restore(store.getItem(SETTINGS));
    this.pipeline = new Pipeline(canvas, qualityOf(this.settings));
    this.hud = new Hud({
      rate: (r) => this.setRate(r), drop: (i) => this.mind.drop(i), instinct: () => this.key('instinct'), camera: (m) => this.setCamera(m), menu: () => this.pause(), map: () => this.pause('map'), web: () => this.pause('genome'),
      close: (on) => (this.mind.close = on), aim: (key) => this.setAim(key),
      lead: (id) => this.lead(this.world.family.find((p) => p.id === id)),
      choose: (c, later) => this.act(c, later), depth: (y) => {
        this.mind.give({ kind: 'level', y });
        this.sound.tick();
      },
    });
    this.hud.coach.onDone = () => store.setItem(TAUGHT, '1');
    this.controls = new Controls(canvas, {
      click: (x, y, o) => this.click(x, y, o), ask: (x, y) => this.ask(x, y), key: (k) => this.key(k), close: (on) => (this.mind.close = on),
      turn: (dx, dy) => {
        this.cam.turn(dx * 0.0042 * this.settings.sensitivity, dy * 0.0036 * this.settings.sensitivity);
        this.hud.did('look');
      },
      drag: (dx, dy) => this.slide(-dx * this.cam.perPixel, dy * this.cam.perPixel * 1.7),
      zoom: (k) => {
        this.cam.scale(k);
        this.hud.did('look');
      },
    });
    // The menu closes the way it opened.
    addEventListener('keydown', (e) => {
      if (e.target instanceof HTMLInputElement && e.target.type === 'search') return;
      const k = e.key.toLowerCase();
      if ((k === 'escape' || (k === 'm' && this.mapped) || ((k === 'g' || k === 'e') && this.returnTo)) && this.resume && !this.controls.active && !e.repeat) {
        e.stopImmediatePropagation();
        this.resume();
      }
    }, true);
    this.web = new WebScreen({
      preview: (g) => this.preview(g), live: (steps) => this.live(steps), leave: () => this.leave(),
      aim: (key) => {
        this.run!.aim = key;
        save(this.run!, store);
      },
      sound: (what) => (what === 'take' ? this.sound.take() : what === 'back' ? this.sound.giveBack() : this.sound.tick()),
    });
    this.speed.className = 'speed';
    this.overlay.className = 'overlay';
    root.append(keepGlyphs(), this.hud.column.el, this.hud.el, this.overlay, this.speed);
    addEventListener('resize', () => {
      this.resize();
      this.web.fit();
      if (this.box) this.intoPanel();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (this.mode === 'play') this.pause();
        this.sound.sleep();
      } else if (this.run) this.sound.wake();
    });
    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      if (this.run) save(this.run, store);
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

  // --- settings and quality ---------------------------------------------------

  /** When the settings last changed. */
  private since = 0;
  private applySettings = (): void => {
    this.since = performance.now();
    const s = this.settings, { pipeline } = this, q = qualityOf(s);
    this.sound.setVolume(s.volume);
    if (this.run) this.world.harm = s.gentle ? 0.5 : 1;
    if ((Object.keys(q) as (keyof typeof q)[]).some((k) => q[k] !== pipeline.quality[k])) pipeline.setQuality(q);
    Object.assign(pipeline.taste, { bright: s.bright, sharp: s.sharp, grain: s.grain });
    this.root.style.setProperty('--ui', String(s.size));
    this.root.classList.toggle('middle', s.middle);
    this.speed.hidden = !s.showRate;
    this.resize();
    if (this.ahead && !this.leap && this.ahead.built !== builtIn(s)) {
      this.ahead.drop();
      this.ahead = null;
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
      const w = this.world, want = builtIn(this.settings), next = await createView(this.pipeline, w);
      if (w !== this.world || !this.view) {
        next.dispose();
        continue;
      }
      this.view.dispose();
      this.view = next;
      this.built = want;
      next.adopt(w, w.opts.genome);
      this.meter.settle();
    }
    this.refreshing = false;
  }
  private refreshing = false;
  /** The settings the scenery was built with. */
  private built = '';

  /** What is being drawn right now, in words. */
  private drawing = (): string => {
    const { width: w, height: h, unaided } = this.pipeline, { rate } = this.meter;
    return `Drawing ${w} × ${h} pixels${rate ? ` at ${Math.round(rate)} ${Math.round(rate) === 1 ? 'frame' : 'frames'} per second` : ''}.${unaided ? ' Your browser is not using your graphics card. Turn on hardware acceleration in the browser settings.' : ''}`;
  };
  private openSettings(back: () => void): void {
    store.removeItem(EASED);
    const done = () => {
      this.page = null;
      back();
    };
    this.resume = done;
    this.page = settingsPage({ settings: this.settings, changed: this.applySettings, drawing: this.drawing, back: done });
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
    this.hud.fit();
  }
  /** Once a second: how fast it runs, and one hint if that is far too slow. Changing something is up to the player. */
  private measure(ms: number): void {
    if (!this.meter.frame(ms)) return;
    this.speed.textContent = `${Math.round(this.meter.rate)} fps`;
    this.page?.tick();
    if (this.meter.slow && !this.hinted && this.mode === 'play') {
      this.hinted = true;
      this.hud.note('This runs slowly here. A lower resolution or simpler shadows help most.', 'warn', 14, { label: 'Settings', run: () => this.pause('settings') });
    }
  }
  private hinted = false;

  /** Moves the subject off centre, in half screens. */
  private frameSubject(right: number, up: number): void {
    this.cam.aside = right;
    this.cam.above = up;
  }
  /** Gives the camera back to the player, the way they left it. */
  private ownView(): void {
    const { micro } = this.world.stage, y = this.world.you;
    if (!this.own) {
      // The first look: towards what matters most here.
      const q = this.world.layout.plumes[0];
      const yaw = q ? Math.atan2(wrap(q.z - y.z, this.world.tile), wrap(q.x - y.x, this.world.tile)) + 0.5 : Math.atan2(y.hz, y.hx);
      this.own = { yaw, pitch: HOME.pitch, zoom: micro ? HOME.micro : HOME.macro, micro };
    } else if (this.own.micro !== micro) Object.assign(this.own, { zoom: micro ? HOME.micro : HOME.macro, pitch: HOME.pitch, micro });
    Object.assign(this.cam, { yaw: this.own.yaw, pitch: this.own.pitch, zoom: this.own.zoom });
    this.frameSubject(0, 0);
  }
  /** The world goes into the window of the web's panel, and the lens close to the body. */
  private intoPanel(): void {
    const { x, y, w, h } = this.web.stage(), { you, stage } = this.world;
    this.box = { x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h) };
    this.cam.setFree(false);
    this.cam.zoom = (stage.micro ? 0.85 : 0.62) / Math.min(1, w / h);
    // An animal is seen from the side, a little from the front.
    if (!stage.micro) Object.assign(this.cam, { yaw: Math.atan2(you.hz, you.hx) + 2, pitch: -0.26 });
    this.frameSubject(0, 0);
    this.resize();
  }
  /** And back to the whole screen. */
  private outOfPanel(): void {
    this.web.close();
    if (!this.box) return;
    this.box = null;
    this.resize();
  }

  // --- worlds -----------------------------------------------------------------

  /** Off for tests that need the place to themselves. */
  lively = true;
  /** What happened lately, in earlier lives too, so that it does not happen again at once. */
  private recent: string[] = [];
  private makeWorld(run: Run): World {
    const w = new World({
      lineage: run.lineage, ...heir(run), legacy: legacyOf(run), seed: run.seed + run.generation * 31 + run.path.length * 1009, harm: this.settings.gentle ? 0.5 : 1,
      map: mapOf(run), found: run.places, chart: unpack(run.chart), lively: this.lively, recent: this.recent, kin: run.kin,
    });
    for (const [id, g] of Object.entries(run.genes)) w.setGenes(id, g);
    return w;
  }

  /** Puts a world on screen. The scenery is kept when the place is the same. */
  private async stage(w: World, genome: readonly string[]): Promise<void> {
    if (this.view && this.world?.layout === w.layout && this.world.lineage.id === w.lineage.id) this.world = w;
    else {
      // Everyone waits for this, so it is not done in small pieces.
      setHaste('once');
      const want = builtIn(this.settings), next = await createView(this.pipeline, w);
      setHaste('gentle');
      this.view?.dispose();
      this.view = next;
      this.built = want;
      this.meter.settle();
      this.world = w;
    }
    this.view!.adopt(w, genome);
    this.cam.cut();
    if (this.run) this.ownView();
    else Object.assign(this.cam, { yaw: Math.atan2(w.you.hz, w.you.hx), pitch: -0.12, zoom: 1 });
    this.pain = 0;
    this.acc = 0;
    this.sound.ambience(w.stage.id);
  }

  /** The world no longer listens to the mouse. */
  private rest(): void {
    this.controls.active = false;
    this.controls.release();
    this.closeMenu();
    this.resume = null;
  }

  async start(): Promise<void> {
    requestAnimationFrame(this.loop);
    await this.showTitle();
  }

  private show(el: HTMLElement | null, dim = true): void {
    this.overlay.replaceChildren(...(el ? [el] : []));
    this.overlay.classList.toggle('veil', !!el && dim);
    this.root.dataset.mode = this.mode;
    el?.querySelector<HTMLElement>('.go:not([disabled])')?.focus({ preventScroll: true });
  }

  async showTitle(): Promise<void> {
    this.mode = 'title';
    this.rest();
    this.endLeap();
    this.ahead?.drop();
    this.ahead = null;
    this.run = null;
    this.cam.setFree(false);
    this.own = null;
    this.frameSubject(0.36, 0);
    this.hud.column.set(4200);
    this.titlePage();
    // Something lives behind the title: the bot, as a cell at the vent.
    const w = new World({ lineage: 'luca', genome: ['etherLipids', 'archaellum', 'skeleton'], seed: 11, age: 0.3, harm: 0 });
    this.fade = 1;
    await this.stage(w, w.opts.genome);
    this.fadeTo = 0;
  }

  private warning(): string | null {
    if (this.pipeline.unaided) return 'Your browser draws this without your graphics card, so it will be slow. Turn on hardware acceleration in the browser settings, then reload.';
    return store.getItem(EASED) ? 'The graphics card gave up at the last settings, so the picture is simpler now. You can change it in the settings.' : null;
  }
  private titlePage = (): void => {
    const saved = load(store);
    this.resume = null;
    this.show(screens.title({
      saved, found: found(store), warning: this.warning(), settings: () => this.openSettings(this.titlePage),
      play: () => void this.begin(saved!), fresh: () => { forget(store); void this.begin(newRun(Math.floor(Math.random() * 1e6) + 1)); },
    }), false);
  };

  private async begin(run: Run): Promise<void> {
    if (this.busy) return;
    this.busy = true;
    this.sound.wake();
    this.endLeap();
    this.run = run;
    this.own = null;
    if (run.ending) {
      this.busy = false;
      return this.finish();
    }
    this.fadeTo = 1;
    await this.stage(this.makeWorld(run), run.genome);
    this.busy = false;
    this.play();
  }

  private play(): void {
    const run = this.run!, w = this.world;
    save(run, store);
    this.mode = 'play';
    this.show(null);
    this.fadeTo = 0;
    this.mind = new Behaviour(() => Math.random());
    this.mind.instinct = this.settings.instinct;
    this.rate = 1;
    this.beat = 1.5;
    this.saved = KEEP;
    this.fallen = [];
    this.hush = this.lean = 0;
    this.takeOver();
    this.hud.forget();
    this.hud.begin(w, run, this.title(), yearOf(run));
    if (store.getItem(TAUGHT)) this.hud.coach.stop();
    else if (!this.hud.coach.on) this.hud.coach.start();
    if (w.deeds.length) this.goOn('Your genes have all it takes for the next step');
    this.lookAhead();
    // Nobody should have to wait for the drawings of the web.
    const early = () => this.web.prepare();
    if ('requestIdleCallback' in window) requestIdleCallback(early, { timeout: 8000 });
    else setTimeout(early, 3000);
  }
  private title(): string {
    const { lineage: L } = this.world, cls = classOf(L.id, this.run!.genome);
    return cls ? `${L.name}, ${cls.name.toLowerCase()}` : L.name;
  }

  /** Says that the way on is open, with a button that takes it. */
  private goOn(why: string): void {
    const t = this.world.deeds.find((d) => d.progress < 1)?.t;
    if (t) this.hud.note(`${why}: ${t.name.toLowerCase()}.`, 'good', 14, { label: 'Do it for me', run: () => this.mind.give({ kind: 'deed', id: t.id }) });
  }

  // --- mutations ------------------------------------------------------------------

  /** Where in the web the player wants to get to. */
  private setAim(key: string | null): void {
    const run = this.run!;
    run.aim = key;
    this.beat = 0.3;
    save(run, store);
    this.sound.tick();
    if (key) this.hud.did('goal');
    this.hud.goals.show(run, this.world);
  }
  /** Mutations that have turned up go there by themselves, one after the other, so that each of them can be seen. */
  private unfold(dt: number): void {
    const run = this.run!;
    if ((this.beat -= dt) > 0 || !run.points || !run.aim || !this.world.you.alive) return;
    this.beat = BEAT;
    const step = onward(run);
    if (step && canTake(run, step)) this.mutate([step]);
  }
  /** These changes run through the whole family. */
  private mutate(steps: readonly string[]): void {
    const run = this.run!, had = run.genome.length, free = spread(run, steps);
    this.changed(run.genome.slice(had), free);
  }
  /** The genes are different, and so is everything that comes of them. `free`: those that came along by themselves. */
  private changed(genes: readonly string[], free: readonly string[] = [], how = ''): void {
    const run = this.run!, w = this.world, l = run.lineage, goal = run.aim ? WEB.spots.get(run.aim) : null, ready = w.deeds.length;
    w.evolve(heir(run, w.finds.map((f) => f.gene)));
    // Once it is reached, it is time for another one.
    if (goal && goal.lineage === l && goal.id && holds(run, goal.id)) run.aim = null;
    if (genes.length) {
      this.view!.adopt(w, run.genome, CHANGE);
      this.sound.mutate();
      this.praise(genes, free, how);
    } else this.sound.take();
    this.keep();
    save(run, store);
    if (!openRoads(run).length) {
      stay(run);
      save(run, store);
      return this.finish();
    }
    this.hud.change(w, run, this.title(), yearOf(run));
    if (!ready && w.deeds.length) this.goOn('Now your genes have all it takes for the next step');
    this.lookAhead();
  }
  /** What a new gene does, for everyone to see. */
  private praise(genes: readonly string[], free: readonly string[], how: string): void {
    const w = this.world, l = w.lineage.id, id = genes.find((g) => !free.includes(g)) ?? genes[0]!, m = mutation(l, id), cls = classOf(l, this.run!.genome), at = w.abilities.findIndex((a) => a.id === id), others = genes.filter((g) => g !== id).map((g) => mutation(l, g).name);
    const more = [
      cls?.sign === id ? `That decides your class: ${cls.name.toLowerCase()}. ${cls.text}` : null,
      at >= 0 ? `New action: ${w.abilities[at]!.label.toLowerCase()}${SKILL_KEYS[at] ? ` (${SKILL_KEYS[at]})` : ''}. ${w.abilities[at]!.text}` : null,
      others.length ? `${others.join(' and ')} came with it${free.length ? ', because it runs in your family' : ''}.` : null,
    ].filter(Boolean).join(' ');
    this.hud.celebrate({ sign: glyph(l, id), name: m.name, text: `${how}${m.gain}`, more, tint: HUE[familyOf(l, id)] }, more ? 9 : 6);
  }

  /** The mouse is back in the world. */
  private takeOver(): void {
    this.resume = null;
    this.ownView();
    this.cam.setFree(this.settings.free);
    this.controls.active = true;
  }

  /** What this generation did to everyone else stays in their gene pools, and what it saw stays on the map. */
  private keep(): void {
    this.run!.chart = pack(this.world.chart);
    for (const sp of new Set(this.world.creatures.map((c) => c.sp.id))) {
      const g = this.world.genes(sp);
      if (g) this.run!.genes[sp] = g;
    }
  }

  // --- the web of DNA -------------------------------------------------------------

  private showWeb(): void {
    this.show(this.web.el, false);
    this.web.open(this.run!, (g, small) => this.world.phenotype(g, small));
    this.intoPanel();
  }
  private preview(genome: readonly string[]): void {
    if (this.previewing?.join() !== genome.join()) this.view?.adopt(this.world, genome, this.previewing ? 0.7 : 0);
    this.previewing = genome;
  }

  /** From the web back into the water. */
  private surface(): void {
    this.returnTo = this.previewing = null;
    this.outOfPanel();
    this.mode = 'play';
    this.show(null);
    this.takeOver();
  }
  /** From the web straight to the next great step. */
  private leave(): void {
    const d = this.world.deeds.find((q) => q.progress < 1);
    this.surface();
    this.view?.adopt(this.world, this.run!.genome);
    this.sound.tick();
    if (d) this.mind.give({ kind: 'deed', id: d.t.id });
  }
  /** Done with the web. What was taken there runs through the family now. */
  private live(steps: readonly string[]): void {
    if (!steps.length) return this.returnTo?.();
    this.surface();
    this.mutate(steps);
  }

  // --- the end of a life -------------------------------------------------------------

  private showDeath(): void {
    const { cause, by } = this.lastDeath!, run = this.run!, w = this.world;
    this.mode = 'dead';
    this.rest();
    const c = CAUSE[cause];
    const why = explain(w, cause, by);
    // Reachable changes that move the trait that failed.
    const base = w.phenotype(run.genome);
    const helps = reachable(treeOf(run), run.genome)
      .map((m) => {
        const t = w.phenotype([...run.genome, m.id]);
        return { m, s: c.helps.reduce((s, k, i) => s + Math.max(0, k === 'upkeep' ? base[k] - t[k] : t[k] - base[k]) / (Math.abs(base[k]) + 0.3) / (i + 1), 0) };
      })
      .filter((x) => x.s > 0.03).sort((a, b) => b.s - a.s).slice(0, 3).map((x) => x.m.name);
    this.keep();
    const loss = die(run);
    save(run, store);
    this.show(screens.dead({
      title: c.title, why, helps, run, loss,
      again: () => {
        this.show(null);
        // Life goes on with a cousin, elsewhere in the same water.
        this.fadeTo = 1;
        this.scene = {
          t: 0, secs: 0.5,
          then: () => {
            w.elsewhere(heir(run, [], true), run.kin);
            this.view!.adopt(w, run.genome);
            this.cam.cut();
            this.play();
          },
        };
      },
    }));
  }

  // --- great steps ------------------------------------------------------------------

  /** Where this genome can go next is made ready while you play. Without a graphics card that would slow down the game. */
  private lookAhead(): void {
    const { deeds } = this.world, road = aimOf(this.run!).road?.id, to = (deeds.find((d) => d.t.id === road) ?? deeds[0])?.t.to;
    if (to && !this.pipeline.unaided) this.makeReady(to);
  }
  private makeReady(to: LineageId): Ahead {
    const map = mapOf(this.run!), want = builtIn(this.settings);
    if (!this.ahead?.fits(to, map, want)) {
      this.ahead?.drop();
      this.ahead = new Ahead(this.pipeline, this.camera, to, map, want);
    }
    return this.ahead!;
  }

  /** The deed is done: millions of years go by, and what is left of the old body is in the new one. */
  private crossOver(t: Transition): void {
    const run = this.run!, from = yearOf(run);
    cross(run, t);
    save(run, store);
    this.sound.cross();
    if (run.ending) return this.finish();
    this.mode = 'leap';
    this.rest();
    this.leap = { way: new Leap(from, yearOf(run)), t, words: screens.passage(), next: null, old: null };
    this.leap.words.set(from);
    this.show(this.leap.words.el, false);
    this.world.harm = 0;
    for (const p of this.world.family) p.grace = 60;
    this.cam.setFree(false);
    this.frameSubject(0, 0);
    Object.assign(this.cam, { zoom: CLOSE_UP, calm: 2 });
    void this.reach();
  }
  /** Waits for the place ahead, which is ready already if there was time to prepare it. */
  private async reach(): Promise<void> {
    const leap = this.leap!, ahead = this.makeReady(leap.t.to!);
    setHaste('quick');
    try {
      leap.next = await ahead.open();
    } catch {
      this.ahead = null;
      leap.words.fail(() => void this.reach());
    }
    setHaste('gentle');
  }
  private leaping(dt: number): void {
    const leap = this.leap!, { way, words } = leap, due = way.step(dt, !!leap.next);
    if (way.part !== 'open' && way.part !== 'over') {
      this.hud.column.set(way.year);
      words.set(way.year, Math.min(1, (1 - way.turn) * 7));
    }
    if (due === 'arrive') this.arrive(leap.next!);
    else if (due === 'land') this.land();
    else if (due === 'over') this.endLeap();
  }
  /** The haze is as thick as it gets: from here on it is another place, and the body begins to change. */
  private arrive(next: StageView): void {
    const run = this.run!, leap = this.leap!, was = this.world, w = this.makeWorld(run), { hx, hy, hz, phase } = was.you, flat = Math.hypot(hx, hz) || 1;
    this.pipeline.keep();
    // It goes on the way it was going.
    for (const p of w.family) Object.assign(p, { grace: 60 }, w.stage.micro ? { hx, hy, hz } : { hx: hx / flat, hy: 0, hz: hz / flat });
    w.you.phase = phase;
    w.harm = 0;
    leap.old = this.view;
    this.built = this.ahead!.built;
    this.ahead = null;
    this.world = w;
    this.view = next;
    next.adopt(w, run.genome, CHANGE, leap.old!);
    this.cam.cut(true);
    this.pain = this.acc = 0;
    this.sound.ambience(w.stage.id);
    this.meter.settle();
  }
  /** The haze lifts, and the body is yours again. */
  private land(): void {
    const run = this.run!, leap = this.leap!, w = this.world, { micro } = w.stage, { yaw, pitch } = this.cam;
    leap.old?.dispose();
    leap.old = null;
    w.harm = this.settings.gentle ? 0.5 : 1;
    for (const p of w.family) p.grace = 12;
    if (this.own) Object.assign(this.own, { yaw, pitch, micro }, this.own.micro === micro ? {} : { zoom: micro ? HOME.micro : HOME.macro });
    this.play();
    this.cam.calm = 4;
    this.hud.arrive(leap.t, run);
  }
  private endLeap(): void {
    this.leap?.old?.dispose();
    this.leap = null;
    this.pipeline.letGo();
  }
  /** Swims on by itself, without haste. */
  private drift(w: World): Input {
    const { hx, hy, hz } = w.you;
    return { ...idle(), mx: hx * 0.3, my: w.stage.micro ? hy * 0.3 : 0, mz: hz * 0.3 };
  }
  /** Haze from just behind the body on, and the old picture giving way to the new one. */
  private cover(f: FrameInput): void {
    const { way } = this.leap!, { camera, world: w } = this, { micro } = w.stage, { size } = w.traits, pos = this.view!.pos;
    const from = camera.position.distanceTo(pos) + size * (micro ? 1.8 : 0.5);
    if (way.haze > 0) f.veil = { from, reach: CLEAR * ((size * (micro ? 2.4 : 0.6)) / CLEAR) ** way.haze };
    if (way.part !== 'turn') return;
    const { hx, hy, hz } = w.you, p = pos.clone().project(camera), q = pos.clone().add(new THREE.Vector3(hx, hy, hz).multiplyScalar(size * (micro ? 1.3 : 0.5))).project(camera);
    f.turn = { k: way.turn, at: new THREE.Vector2(p.x * 0.5 + 0.5, p.y * 0.5 + 0.5), to: new THREE.Vector2((q.x - p.x) * 0.5 * camera.aspect, (q.y - p.y) * 0.5), near: from };
  }

  private finish(): void {
    this.mode = 'screen';
    this.rest();
    this.fadeTo = 0;
    const run = this.run!, kin = run.ending && run.ending !== 'stayed' ? kinOf(run.ending, past(run)) : null;
    const first = !!kin && remember(store, kin.id);
    this.show(screens.ending(run, { kin, first, found: found(store), rewind: (c) => this.back(c), fresh: () => { forget(store); void this.begin(newRun(Math.floor(Math.random() * 1e6) + 1)); } }));
  }
  private back(chapter: number): void {
    rewind(this.run!, chapter);
    save(this.run!, store);
    void this.begin(this.run!);
  }

  /** Stops the world. With `genome`, goes straight to the web of DNA and back into the water from there. */
  pause(to: 'menu' | 'genome' | 'settings' | 'map' = 'menu'): void {
    if (this.mode !== 'play') return;
    this.mode = 'screen';
    this.rest();
    const run = this.run!, { yaw } = this.cam;
    run.chart = pack(this.world.chart);
    save(run, store);
    const shut = () => {
      this.outOfPanel();
      if (this.previewing) this.view?.adopt(this.world, run.genome);
      this.returnTo = this.previewing = null;
    };
    const resume = () => {
      shut();
      this.mapped = false;
      this.mode = 'play';
      this.show(null);
      this.takeOver();
    };
    const look = (back: () => void) => {
      this.returnTo = () => {
        shut();
        back();
      };
      // Whatever key closes it, what was taken is taken.
      this.resume = () => this.web.done();
      this.showWeb();
    };
    const menu = () => {
      this.mode = 'screen';
      this.resume = resume;
      this.ownView();
      this.show(screens.paused({
        run, settings: () => this.openSettings(menu), resume, quit: () => void this.showTitle(),
        genome: () => look(menu),
        stay: () => { stay(run); save(run, store); this.finish(); },
      }));
    };
    if (to === 'map') {
      const w = this.world, year = yearOf(run);
      this.mapped = true;
      this.resume = resume;
      this.show(mapPage({
        w, b: this.mind, relief: this.hud.map.relief, era: eraAt(year).color, yaw, aspect: this.camera.aspect, points: run.points, earlier: run.places, where: `${STAGES[w.stage.id].place}, ${ago(year)}`, back: resume,
        choose: (c) => {
          resume();
          this.act(c, false);
        },
      }));
    } else if (to === 'genome') look(resume);
    else if (to === 'settings') this.openSettings(resume);
    else menu();
  }

  // --- events -----------------------------------------------------------------------

  private on(e: GameEvent): void {
    const w = this.world, name = (id: string) => speciesName(w.stage.id, id);
    switch (e.type) {
      case 'eat':
        if (++this.meals >= 3) this.hud.did('eat');
        return this.sound.eat(e.big, w.frenzy, e.mine);
      case 'birth': {
        const run = this.run!;
        run.kin = w.family.length - 1;
        if (e.left) part(run);
        this.hud.did('birth');
        this.sound.born(e.n);
        if (!bear(run, w.variety)) return;
        // With a goal it goes there at once.
        if (!run.aim) this.sound.ready();
        this.beat = Math.min(this.beat, 0.4);
        this.hud.goals.show(run, w);
        return this.hud.map.reward(w, run.aim ? 0 : run.points);
      }
      case 'strayed':
        part(this.run!);
        this.run!.kin = w.family.length - 1;
        if (e.hungry) {
          if (w.time < this.lean) return;
          this.lean = w.time + 25;
          return this.hud.note('Not enough to eat here for so many of you. The hungriest leave to look elsewhere. Lead the others to new ground.', 'warn', 7);
        }
        return this.hud.note('One of you has lost sight of the others. It lives on somewhere else.', 'plain', 4);
      case 'fell':
        this.run!.kin = w.family.length - 1;
        this.fallen.push(e);
        this.mourn = Math.max(this.mourn, 0.7);
        if (e.led) this.pain = Math.min(1, this.pain + 0.5);
        return this.sound.fell(e.led);
      case 'poise': {
        this.sound.poise();
        // No time to think at three times the speed of life.
        if (this.rate > 1) this.setRate(1);
        this.hush = Math.max(this.hush, 1.1);
        this.slow = HASTY;
        if (this.hushed >= HUSHED || !this.hud.coach.on) return;
        this.hushed++;
        this.hush = 1.9;
        this.slow = HUSH;
        return this.hud.note(w.family.length > 1 ? 'It is about to strike along the red lane. Swim out of it, or hold Space and let go: you scatter.' : 'It is about to strike along the red lane. Swim out of it.', 'warn', 7);
      }
      case 'rivals':
        this.sound.news();
        return this.hud.note(e.n > w.family.length * 1.05 ? `Another family: ${e.n} cells, more than you. Stay away from them until there are more of you.` : `Another family: ${e.n} cells. Cells that touch poison each other, and the side with more of them wins. Click one to attack.`, e.n > w.family.length * 1.05 ? 'warn' : 'plain', 9);
      case 'raid':
        this.sound.warn();
        if (this.rate > 1) this.setRate(1);
        return this.hud.note(`${e.n} rivals are coming for you. Hold Space to stay close together, or lead everyone away.`, 'warn', 6);
      case 'struck': return this.sound.eat(true, w.frenzy, true);
      case 'routed': {
        const run = this.run!;
        run.points += SPOILS;
        save(run, store);
        this.hud.goals.show(run, w);
        this.sound.felled();
        this.cam.bump(0.25);
        return this.hud.celebrate({ sign: icon('bite'), name: 'You wiped out a rival family', text: `You take up the DNA they leave behind: ${SPOILS} more mutations.`, tint: 'var(--gold)' }, 5);
      }
      case 'missed': return this.hud.note(`${name(e.by)} missed`, 'good', 2.2);
      case 'scatter':
        this.hud.did('close');
        return this.sound.scatter();
      case 'felled': {
        const it = w.creatures.find((c) => c.sp.id === e.what)?.sp;
        this.sound.felled();
        this.cam.bump(0.35);
        return this.hud.celebrate({ sign: icon('bite'), name: `You brought down ${it ? anOf(it) : 'a giant'}`, text: 'There is enough of it for everyone.', tint: 'var(--gold)' }, 4.5);
      }
      case 'hurt': {
        const c = CAUSE[e.cause];
        this.pain = Math.min(1, this.pain + 0.2 + e.amount / 40);
        this.painTint.setRGB(...c.tint);
        this.cam.bump(e.cause === 'eaten' || e.cause === 'stung' ? 0.8 : 0.15);
        this.sound.hurt(Math.min(1, e.amount / 30));
        return this.hud.note(e.by ? `${c.short} by ${name(e.by).toLowerCase()}` : c.short, 'warn', 2.4);
      }
      case 'death':
        this.lastDeath = { cause: e.cause, ...(e.by ? { by: e.by } : {}) };
        this.deathDelay = 1.7;
        this.controls.active = false;
        return this.sound.death();
      case 'bite': return this.sound.bite();
      case 'noticed': {
        this.sound.warn();
        // No time to think at three times the speed of life.
        if (this.rate > 1) this.setRate(1);
        const c = w.creatures.find((q) => q.state === 'hunt' && q.target === -1 && q.sp.id === e.by);
        return this.hud.note(`${name(e.by)} has noticed you`, 'warn', 4, c ? { label: 'Get away', run: () => this.mind.give({ kind: 'avoid', id: c.id }) } : undefined);
      }
      case 'lost': return this.hud.note(`${name(e.by)} has lost you`, 'good', 4);
      case 'happen': {
        const h = w.happenings?.now.find((q) => q.id === e.id);
        if (!h) return;
        this.recent = [...this.recent, h.kind.id].slice(-5);
        // There is something to decide, so not at three times the speed of life.
        if (this.rate > 1) this.setRate(1);
        return h.kind.omen === 'bad' ? this.sound.warn() : this.sound.news();
      }
      case 'arrive': return this.sound.tick();
      case 'over':
        if (e.id === 'hunter' && !e.met) this.hud.note('The hunter has moved on without noticing you.', 'good', 5);
        else if (e.id === 'rain') this.hud.note('The rain is over. On land your skin will dry out again.', 'plain', 5);
        else if (e.id === 'dead') this.hud.note('The dead water has sunk back.', 'plain', 5);
        return;
      case 'use': {
        const a = w.abilities.find((q) => q.id === e.id)!;
        this.sound.use(a.strike!.kind);
        if (a.strike!.kind === 'cloud') this.hud.note(e.hits ? `${e.hits === 1 ? 'A hunter turns' : `${e.hits} hunters turn`} away` : 'No hunter was close enough to notice', e.hits ? 'good' : 'plain', 3);
        return;
      }
      case 'spared':
        this.sound.bite();
        return this.hud.note(`${name(e.by)} cannot get through and gives up`, 'good', 4);
      case 'swap':
        this.sound.mutate();
        return this.hud.note('Genes have passed both ways. From now on new mutations turn up sooner.', 'good', 7);
      case 'infected': return this.hud.note(w.family.length > 1 ? 'A virus has got into one of you. If it wins, that one bursts and sets more of them free.' : 'A virus has injected its DNA. Your defences are at work.', 'warn', 5);
      case 'cured': return this.hud.note('One virus less. All of you remember it for a while.'.replace('All of you', w.family.length > 1 ? 'All of you' : 'You'), 'good', 4);
      case 'gulp': return this.hud.note('Air.', 'good', 1.5);
      case 'place': {
        const run = this.run!, { name, text } = describe(placeOf(e.id)!, run.lineage);
        settle(run, e.id);
        run.chart = pack(w.chart);
        save(run, store);
        this.hud.map.reward(w, run.aim ? 0 : run.points);
        this.hud.goals.show(run, w);
        this.sound.discover();
        this.hud.did('explore');
        this.hud.explain(name, false, '', text, 40);
        return this.hud.note(`You found ${name.replace(/^[AT]/, (x) => x.toLowerCase())}. There is room for more of you here: ${FIND} more mutations.`, 'good', 10);
      }
      case 'gene': {
        const run = this.run!, got = absorb(run, [e.id]);
        if (!got.length) return this.hud.note('You have no use for that gene.', 'plain', 4);
        run.generation++;
        return this.changed(got, [], e.from === 'dna' ? 'Taken up from the water. ' : 'From the other parent. ');
      }
      case 'met':
        if (this.run && !this.run.met.includes(e.species)) {
          this.run.met.push(e.species);
          this.hud.sight(name(e.species));
        }
        return;
    }
  }

  // --- pointing and choosing ---------------------------------------------------------------

  private setRate(r: number): void {
    if (r === 0 && this.rate === 0) r = this.lastRate;
    else if (r === 0) this.lastRate = this.rate;
    this.rate = r;
    this.sound.tick();
  }
  /** Go on as another one of you. */
  private lead(p: Player | undefined): void {
    const w = this.world;
    if (this.mode !== 'play' || !p?.alive || p === w.you) return;
    w.lead(p);
    this.sound.tick();
  }
  /** The next one in line who is well. */
  private following(): Player | undefined {
    const w = this.world, all = w.family.slice().sort((a, b) => a.id - b.id), i = all.indexOf(w.you), rest = [...all.slice(i + 1), ...all.slice(0, i)];
    return rest.find((p) => p.virus <= 0 && p.health > w.body.maxHealth * 0.4) ?? rest[0];
  }

  private key(k: Key): void {
    if (this.mode !== 'play') return;
    const bar = (id: string) => (this.root.querySelector(`.bar [data-id="${id}"]`) as HTMLElement | null)?.click();
    switch (k) {
      case 'pause': return this.setRate(0);
      case 'settings': return this.pause('settings');
      case 'speed1': return this.setRate(1);
      case 'speed2': return this.setRate(2);
      case 'speed3': return this.setRate(3);
      case 'map': return this.pause('map');
      case 'genome': return this.pause('genome');
      case 'next': return this.lead(this.following());
      case 'event':
        if (!this.hud.news.act(this.world)) this.hud.note('Nothing is going on nearby at the moment.', 'plain', 3);
        return;
      case 'escape':
        if (this.hud.pie.open) return this.closeMenu();
        if (this.hud.forget()) return;
        return this.pause();
      case 'instinct':
        this.mind.instinct = this.settings.instinct = !this.mind.instinct;
        this.applySettings();
        return this.hud.note(this.mind.instinct ? 'Instinct on: it runs from hunters, leaves harmful water and eats what comes close.' : 'Instinct off: it only does what you tell it.', 'plain', 4);
      case 'camera': return this.setCamera(!this.cam.free ? 'free' : this.settings.behind ? 'behind' : 'follow');
      case 'skill0': case 'skill1': case 'skill2': case 'skill3': case 'skill4': case 'skill5': return this.hud.skills.press(+k.slice(-1));
      default: return bar(k);
    }
  }
  private get cameraMode(): CameraMode {
    return this.cam.free ? 'free' : this.settings.behind ? 'behind' : 'follow';
  }
  private setCamera(m: CameraMode): void {
    this.settings.free = m === 'free';
    if (m !== 'free') this.settings.behind = m === 'behind';
    this.cam.setFree(this.settings.free);
    this.applySettings();
    this.sound.tick();
    if (m === 'free') this.hud.note('Move the camera with the arrow keys, or drag with the middle button.', 'plain', 4.5);
  }
  /** Moves the view over the ground, which lets go of the body. */
  private slide(right: number, ahead: number): void {
    // Only for now: the next life starts with the camera on the body again.
    this.cam.move(right, ahead);
  }

  /** What lies under the pointer. `all`: the family too, which would be in the way of everything else otherwise. */
  private at(x: number, y: number, all = false): Hit | null {
    return this.view ? pick(this.world, this.camera, this.view.pos, x, y, all ? 'all' : undefined) : null;
  }

  /** While the left button is held the body swims after the pointer, or after whoever is under it. */
  private follow(): void {
    const { controls, mind, world: w } = this;
    controls.tick();
    if (!controls.leading || !w.you.alive) return mind.hand ? mind.lead(null) : undefined;
    if (this.hud.pie.open) this.closeMenu();
    const hit = this.at(controls.x, controls.y), t = hit?.thing, { hurry } = controls;
    if (t?.kind === 'creature' && !t.c.sp.hunts?.includes('you')) mind.lead({ x: t.c.x, y: t.c.y, z: t.c.z, id: t.id, hurry });
    else if (t?.kind === 'grain') mind.lead({ x: t.grain.x, y: t.grain.y, z: t.grain.z, hurry });
    else {
      const p = t?.kind === 'place' ? t : pick(w, this.camera, this.view!.pos, controls.x, controls.y, 'place')?.thing;
      if (p?.kind !== 'place') return;
      mind.lead({ ...this.cam.lead(p, w, controls.x, controls.y), hurry });
    }
    this.hud.did('steer');
  }

  private click(x: number, y: number, o: { again: boolean; later: boolean }): void {
    if (this.mode !== 'play' || !this.world.you.alive) return;
    const { pie } = this.hud, open = pie.open;
    if (open) {
      const first = o.again || Math.hypot(x - pie.x, y - pie.y) < CENTRE ? pie.first : null;
      if (first) return this.act(first, o.later);
      this.closeMenu();
    }
    const hit = this.at(x, y);
    if (!hit) return;
    const t = hit.thing;
    if (t.kind !== 'place') {
      // Where there is only one thing anybody would want to do, it is done.
      const c = obvious(this.world, t);
      if (!c?.order) return this.openMenu(hit, x, y);
      this.mind.give(c.order, o.later);
      return this.sound.tick();
    }
    if (open) return;
    const now = this.mind.order;
    if (o.again && now?.kind === 'go') now.hurry = true;
    else this.mind.give({ kind: 'go', x: t.x, y: t.y, z: t.z }, o.later);
    this.sound.tick();
    this.hud.did('steer');
  }

  /** The menu for anything, the open water and your own family included. */
  private ask(x: number, y: number): void {
    if (this.mode !== 'play' || !this.world.you.alive) return;
    this.closeMenu();
    const hit = this.at(x, y, true);
    if (!hit) return;
    const t = hit.thing;
    if (t.kind === 'place') {
      const plume = this.world.layout.plumes.find((q) => Math.hypot(wrap(t.x - q.x, this.world.tile), wrap(t.z - q.z, this.world.tile)) < q.width * 1.6);
      if (plume) hit.thing = { kind: 'plume', plume, x: t.x, y: t.y, z: t.z };
    }
    this.openMenu(hit, x, y);
  }

  private openMenu(hit: Hit, x: number, y: number): void {
    const label = this.name(hit.thing), list = choices(this.world, hit.thing);
    if (!list.length) return;
    this.subject = hit;
    this.sound.tick();
    this.hud.pie.show(x, y, hit.thing.kind === 'place' ? { ...label, name: 'Here' } : label, list, (c, later) => this.act(c, later));
  }
  private closeMenu(): void {
    this.hud.pie.hide();
    this.subject = null;
  }
  private name(t: Thing): Label {
    return labelOf(this.world, t);
  }

  /** Carries out a choice from the menu or the bar. */
  private act(c: Choice, later: boolean): void {
    const about = this.subject;
    const fromMenu = this.hud.pie.open;
    this.closeMenu();
    if (c.why) return;
    this.sound.tick();
    if (c.id === 'explore') this.hud.did('explore');
    switch (c.act) {
      case 'lead': return about?.thing.kind === 'kin' ? this.lead(about.thing.p) : undefined;
      case 'genome': return this.pause('genome');
      case 'about': return about ? this.explain(about.thing) : undefined;
    }
    if (!c.order) return;
    // A button that is already on switches off.
    if (!fromMenu && !later && same(this.mind.order, c.order)) return this.mind.drop(0);
    this.mind.give(c.order, later);
  }

  private explain(t: Thing): void {
    const L = this.world.lineage, label = this.name(t);
    const id = t.kind === 'creature' ? t.c.sp.id : t.kind === 'rock' ? rockKind(this.world, t.rock.kind) : t.kind === 'find' ? t.find.kind : t.kind;
    const size = t.kind === 'creature' ? t.c.size * (this.world.stage.micro ? 2 : 1) : t.kind === 'rock' ? (t.rock.kind === 'grain' ? t.rock.r * 2 : t.rock.size) : 0;
    this.hud.explain(label.name, label.latin, size ? `This one: ${metres(size * L.unit)} ${t.kind === 'creature' && !this.world.stage.micro ? 'long' : 'across'}` : '', NOTES[id]?.text ?? '');
  }

  // --- the frame -----------------------------------------------------------------------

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

  frame(dt: number): void {
    this.fade += Math.sign(this.fadeTo - this.fade) * Math.min(Math.abs(this.fadeTo - this.fade), dt * 2.2);
    if (this.leap) this.leaping(dt);
    const { view, mode, hud, controls } = this;
    if (!view) return;
    const w = this.world;
    const live = mode === 'play' || mode === 'title' || mode === 'leap';
    this.hush = Math.max(0, this.hush - dt);
    const pace = mode === 'play' ? this.rate * (hud.pie.open ? MENU_PACE : 1) * (this.hush > 0 ? this.slow : 1) : 1;
    const wdt = dt * pace;
    this.time += wdt;
    if (mode === 'play') this.follow();
    if (live) {
      this.acc = Math.min(this.acc + wdt, 0.12 * Math.max(1, pace));
      while (this.acc >= STEP) {
        w.step(mode === 'title' ? this.bot.act(w) : mode === 'leap' ? this.drift(w) : w.you.alive && mode === 'play' ? this.mind.act(w) : idle());
        this.acc -= STEP;
      }
      // What happens during a leap is not told.
      const list = w.events.splice(0);
      if (mode === 'play') {
        for (const e of list) if (this.mode === 'play') this.on(e);
        this.tell(dt);
        if (this.mode === 'play') this.unfold(wdt);
        // Looked up every time, so that a step that is done cannot go unnoticed.
        const next = w.done[0];
        if (next && this.mode === 'play' && w.you.alive) this.crossOver(next);
        if (this.run) this.run.seconds += wdt;
        if ((this.saved -= dt) < 0 && this.mode === 'play' && w.you.alive) {
          this.saved = KEEP;
          this.keep();
          save(this.run!, store);
        }
      }
    }
    if (mode === 'title' && innerWidth > 0) this.cam.yaw += dt * 0.05;
    if (mode === 'screen' && this.returnTo) {
      this.cam.yaw += dt * 0.22;
      this.cam.pitch += (-0.14 - this.cam.pitch) * Math.min(1, dt * 2);
    }
    if (this.scene) {
      const { scene } = this;
      scene.t += dt;
      scene.each?.(Math.min(1, scene.t / scene.secs));
      if (scene.t >= scene.secs) {
        this.scene = null;
        scene.then();
      }
    }
    if (this.deathDelay > 0) {
      this.deathDelay -= dt;
      if (this.deathDelay <= 0) this.showDeath();
    }
    this.pain = Math.max(0, this.pain - wdt * 1.3);
    if (mode === 'play') {
      const [right, ahead] = controls.pan, step = this.cam.perPixel * innerHeight * 0.75 * dt;
      if (right || ahead) this.slide(right * step, ahead * step);
      if (this.own) Object.assign(this.own, { yaw: this.cam.yaw, pitch: this.cam.pitch, zoom: this.cam.zoom });
    }
    const mood: Mood = { lag: live ? this.acc : 0, time: this.time, dt: wdt, pain: this.pain, painTint: this.painTint };
    this.web.paint(dt);
    view.update(w, this.camera, mood);
    this.cam.behind = this.settings.behind && mode === 'play' && pace > 0;
    this.cam.update(w, view.centre, view.framing, dt, this.time);
    const blur = this.cam.depthOfField * this.settings.blur;
    globals.uBlur.value = blur;
    view.env.update(this.camera, view.pos, this.time, this.cam.focus);
    if (mode === 'play') this.interface(dt);
    const picture = frameOf(view, this.camera, this.time, this.cam.focus, this.fade, blur);
    if (this.leap) this.cover(picture);
    this.pipeline.render(picture);
  }

  /** Losses are told together: who it was, and how many are left. */
  private tell(dt: number): void {
    const { fallen, world: w } = this;
    if (!fallen.length || (this.mourn -= dt) > 0 || !w.you.alive) return;
    const n = fallen.length, by = fallen.find((e) => e.by)?.by, first = fallen[0]!, one = n === 1 ? 'one of you' : `${n} of you`, who = by ? speciesName(w.stage.id, by) : '';
    const what: Record<Cause, string> = {
      heat: `The heat killed ${one}`, starved: `${n === 1 ? 'One' : n} of you starved`, virus: `A virus burst ${one}`, oxygen: `Oxygen poisoned ${one}`, uv: `The sun burned ${one}`, eaten: `${who} caught ${one}`, stung: `${who} stung ${one} to death`,
      rival: `Rivals killed ${one}`,
      suffocated: `${n === 1 ? 'One' : n} of you suffocated`, dried: `${n === 1 ? 'One' : n} of you dried out`, digested: `${who} swallowed ${one}`,
    };
    this.hud.note(`${what[first.cause]}. ${fallen.some((e) => e.led) ? 'You go on as another one. ' : ''}${w.family.length < 2 ? 'You are the last one here.' : `${w.family.length} are left.`}`, 'warn', 4.5);
    fallen.length = 0;
  }

  /** Everything on screen that is not the world. */
  private interface(dt: number): void {
    const w = this.world, y = w.you, view = this.view!, { hud, controls } = this;
    const unwrap = (o: { x: number; y: number; z: number }, out: THREE.Vector3) => out.set(view.pos.x + wrap(o.x - y.x, w.tile), o.y, view.pos.z + wrap(o.z - y.z, w.tile));
    let hit: Hit | null = null;
    if (hud.pie.open && this.subject) {
      // The menu stays on what it is about.
      hit = this.subject;
      const t = hit.thing, p = t.kind === 'creature' ? (t.c.id === t.id ? t.c : null) : t.kind === 'grain' ? (w.particles.includes(t.grain) ? t.grain : null) : t.kind === 'self' ? y : t.kind === 'kin' ? (t.p.alive ? t.p : null) : hit.at;
      if (!p || !y.alive) this.closeMenu();
      else if (t.kind === 'creature' || t.kind === 'grain' || t.kind === 'self' || t.kind === 'kin') {
        const v = unwrap(p, hit.at).clone().project(this.camera);
        if (Math.abs(v.x) < 0.95 && Math.abs(v.y) < 0.95 && v.z < 1) hud.pie.move((v.x * 0.5 + 0.5) * innerWidth, (-v.y * 0.5 + 0.5) * innerHeight);
      }
    } else if (controls.over && !controls.dragging && !controls.leading && y.alive) hit = this.at(controls.x, controls.y);
    if (!controls.dragging && !controls.leading) this.canvas.style.cursor = hit && hit.thing.kind !== 'place' ? 'pointer' : '';
    hud.update(w, this.mind, this.camera, view.shown, unwrap, { rate: this.rate, cam: this.cameraMode, yaw: this.cam.yaw, hit, label: hit && !hud.pie.open ? this.name(hit.thing) : null, x: controls.x, y: controls.y, dt });
    hud.hit(this.pain > 0 ? this.painTint : NEVER, this.pain * 0.8 + (y.health < w.body.maxHealth * 0.3 && y.alive ? 0.18 + 0.1 * Math.sin(performance.now() / 200) : 0));
  }

  /** For tests. */
  skipTo(lineage: Run['lineage'], genome: string[], path: Run['path'] = []): Promise<void> {
    const run = newRun(5);
    run.path = [...path, { lineage, genome: [], deaths: 0 }];
    rewind(run, path.length);
    run.genome.push(...genome.filter((id) => !run.genome.includes(id)));
    return this.begin(run);
  }
}
