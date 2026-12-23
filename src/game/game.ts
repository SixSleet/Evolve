import * as THREE from 'three';
import { Sound } from '../audio/sound';
import { Rng } from '../core/rng';
import { Pipeline, QUALITY } from '../gfx/pipeline';
import { Bot } from '../sim/bot';
import { reachable } from '../sim/genome';
import { LINEAGES, type Transition } from '../sim/lineages';
import { ageOf, conceive, cross, die, forget, legacyOf, load, newRun, openRoads, reproduce, rewind, save, stay, yearOf, type Run, type Store } from '../sim/run';
import { TREES } from '../sim/trees';
import { idle, STEP, World, type Cause, type GameEvent } from '../sim/world';
import { EvolveScreen } from '../ui/evolve';
import { Hud } from '../ui/hud';
import * as screens from '../ui/screens';
import { CAUSE, explain } from '../ui/text';
import { ChaseCamera } from '../view/camera';
import { createView, NotBuilt } from '../view';
import { frameOf, type Mood, type StageView } from '../view/stage-view';
import { wrap } from '../sim/layout';
import { Controls } from './input';

type Mode = 'title' | 'play' | 'evolve' | 'birth' | 'dead' | 'screen';
const SETTINGS = 'evolve.settings.v1';
const NEVER = new THREE.Color(1, 1, 1);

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
  readonly hud = new Hud();
  readonly sound = new Sound();
  readonly settings: screens.Settings;
  mode: Mode = 'title';
  run: Run | null = null;
  world!: World;
  private view: StageView | null = null;
  private readonly evolve: EvolveScreen;
  private readonly overlay = document.createElement('div');
  private readonly bot = new Bot(() => Math.random());
  private last = 0;
  private acc = 0;
  private time = 0;
  private pain = 0;
  private readonly painTint = new THREE.Color(1, 0.3, 0.1);
  private divide = 0;
  private fade = 1;
  private fadeTo = 0;
  private birth: { t: number; then: () => void } | null = null;
  private previewing: readonly string[] | null = null;
  private deathDelay = 0;
  private lastDeath: { cause: Cause; by?: string } | null = null;
  private pace = { sum: 0, n: 0, scale: 1, good: 0 };
  private busy = false;
  private returnTo: (() => void) | null = null;

  constructor(private readonly root: HTMLElement, canvas: HTMLCanvasElement) {
    this.settings = { ...screens.DEFAULTS, ...this.readSettings() };
    this.pipeline = new Pipeline(canvas, QUALITY[this.preset()]);
    this.controls = new Controls(canvas, this.cam);
    this.controls.onConfirm = () => this.confirm();
    this.controls.onPause = () => this.pause();
    this.hud.onPrompt = () => this.confirm();
    this.evolve = new EvolveScreen({ preview: (g) => this.preview(g), choose: (id) => this.choose(id), tick: () => this.sound.tick() });
    this.overlay.className = 'overlay';
    root.append(this.hud.column.el, this.hud.el, this.controls.pad, this.touchButtons(), this.overlay);
    addEventListener('resize', () => this.resize());
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (this.mode === 'play') this.pause();
        this.sound.sleep();
      } else if (this.run) this.sound.wake();
    });
    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      if (this.run) save(this.run, store);
      location.reload();
    });
    this.applySettings();
    this.resize();
  }

  // --- settings and quality ---------------------------------------------------

  private readSettings(): Partial<screens.Settings> {
    try {
      return JSON.parse(store.getItem(SETTINGS) ?? '{}') as Partial<screens.Settings>;
    } catch {
      return {};
    }
  }
  private preset(): keyof typeof QUALITY {
    const q = this.settings.quality;
    if (q !== 'auto') return q;
    const small = matchMedia('(pointer: coarse)').matches || (navigator.hardwareConcurrency ?? 8) <= 4;
    return small ? 'low' : 'medium';
  }
  private applySettings = (): void => {
    this.controls.sensitivity = this.settings.sensitivity;
    this.sound.setVolume(this.settings.volume);
    const q = QUALITY[this.preset()];
    if (q !== this.pipeline.quality) {
      this.pace.scale = 1;
      this.pipeline.setQuality(q);
      this.resize();
    }
    try {
      store.setItem(SETTINGS, JSON.stringify(this.settings));
    } catch {
      /* Not saved, still applied. */
    }
  };
  resize(): void {
    const w = innerWidth, hgt = innerHeight;
    // A 4K screen gains little here and costs four times as much.
    const most = this.preset() === 'ultra' ? 4.2e6 : this.preset() === 'high' ? 2.4e6 : 1.6e6;
    const dpr = Math.min(devicePixelRatio || 1, Math.sqrt(most / (w * hgt)));
    this.camera.aspect = w / hgt;
    this.camera.fov = w < hgt ? 56 : 42;
    this.camera.updateProjectionMatrix();
    this.pipeline.resize(w, hgt, dpr * this.pace.scale);
  }
  /** Keeps the frame rate up by drawing fewer pixels when the machine cannot keep pace. */
  private keepPace(ms: number): void {
    const p = this.pace;
    // A long gap is a hidden tab or a shader being compiled, not a slow machine.
    if (ms > 1500 || document.hidden) return;
    p.sum += Math.min(ms, 300);
    p.n++;
    if (p.n < 40 && p.sum < 1800) return;
    const avg = p.sum / p.n;
    p.sum = p.n = 0;
    if (avg > 23 && p.scale > 0.42) {
      p.scale = Math.max(0.42, p.scale * (avg > 90 ? 0.5 : avg > 40 ? 0.72 : 0.87));
      p.good = 0;
      this.resize();
    } else if (avg < 17.6 && p.scale < 1 && ++p.good > 10) {
      p.scale = Math.min(1, p.scale * 1.12);
      p.good = 0;
      this.resize();
    }
  }

  /** Moves the subject off centre, in half screens. */
  private frameSubject(right: number, up: number): void {
    if (!right && !up) this.cam.zoom = 1;
    this.cam.aside = right;
    this.cam.above = up;
  }
  private besidePanel(): [number, number] {
    // In the space above the details on a wide screen, above everything on a narrow one.
    if (innerWidth <= 900) return [0, 0.5];
    const free = this.evolve.clear || innerHeight * 0.3;
    this.cam.zoom = Math.min(1.9, Math.max(1, (innerHeight / Math.max(150, free)) * 0.42));
    return [1 - (this.evolve.panel || 400) / innerWidth, Math.min(0.76, 1 - free / innerHeight)];
  }

  // --- worlds -----------------------------------------------------------------

  private makeWorld(run: Run, day?: number): World {
    const w = new World({
      lineage: run.lineage, genome: run.genome.slice(), legacy: legacyOf(run), seed: run.seed + run.generation * 31 + run.path.length * 1009, age: ageOf(run), harm: this.settings.gentle ? 0.5 : 1,
      ...(day === undefined ? {} : { start: day }),
    });
    for (const [id, g] of Object.entries(run.genes)) w.setGenes(id, g);
    return w;
  }

  /** Puts a world on screen. The scenery is kept when the place is the same. */
  private async stage(w: World, genome: readonly string[]): Promise<void> {
    if (this.view && this.world?.stage.id === w.stage.id && this.world.lineage.id === w.lineage.id) this.world = w;
    else {
      const next = await createView(this.pipeline, w);
      this.view?.dispose();
      this.view = next;
      this.world = w;
    }
    this.view!.adopt(w, genome);
    this.cam.cut();
    this.cam.yaw = Math.atan2(w.you.hz, w.you.hx);
    this.cam.pitch = -0.12;
    this.pain = 0;
    this.divide = 0;
    this.acc = 0;
    this.sound.ambience(w.stage.id);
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
    this.controls.active = false;
    this.controls.letGo();
    this.run = null;
    const saved = load(store);
    this.frameSubject(innerWidth > innerHeight ? 0.36 : 0, innerWidth > innerHeight ? 0 : 0.4);
    this.hud.column.set(4200);
    this.show(screens.title({
      saved, settings: this.settings, touch: this.controls.touch, changed: this.applySettings,
      play: () => void this.begin(saved!), fresh: () => { forget(store); void this.begin(newRun(Math.floor(Math.random() * 1e6) + 1)); },
    }), false);
    // Something lives behind the title: the bot, as a cell at the vent.
    const w = new World({ lineage: 'luca', genome: ['etherLipids', 'archaellum', 'skeleton'], seed: 11, age: 0.3, harm: 0 });
    this.fade = 1;
    await this.stage(w, w.opts.genome);
    this.fadeTo = 0;
  }

  private async begin(run: Run): Promise<void> {
    if (this.busy) return;
    this.busy = true;
    this.sound.wake();
    this.run = run;
    this.frameSubject(0, 0);
    if (run.ending) {
      this.busy = false;
      return this.finish();
    }
    this.fadeTo = 1;
    try {
      await this.stage(this.makeWorld(run), run.genome);
    } catch (e) {
      if (!(e instanceof NotBuilt)) throw e;
      this.busy = false;
      this.fadeTo = 0;
      this.mode = 'screen';
      return this.show(screens.unfinished(run, { rewind: (c) => this.back(c), title: () => void this.showTitle() }));
    }
    this.busy = false;
    if (run.offered) return this.openEvolve();
    this.play();
  }

  private play(): void {
    const run = this.run!, w = this.world;
    save(run, store);
    this.mode = 'play';
    this.show(null);
    this.fadeTo = 0;
    this.frameSubject(0, 0);
    this.controls.active = true;
    this.controls.capture();
    this.hud.begin(w, w.lineage.name, yearOf(run), run.generation);
    this.refreshPrompt();
    if (run.generation === 0) {
      if (run.path.length === 0) this.hud.note(this.controls.touch ? 'Left thumb swims, right thumb looks around.' : 'W swims where you look. Move the mouse to look around. Shift sprints.', 'plain', 11);
    }
    if (w.deeds.length) this.hud.note(`Your genome is ready for something new: ${w.deeds[0]!.t.name.toLowerCase()}.`, 'good', 9);
  }

  private refreshPrompt(): void {
    const w = this.world, y = w.you;
    if (this.mode !== 'play') return this.hud.ask(null);
    if (w.deeds.some((d) => d.t.deed.kind === 'cells') && !w.colony) this.hud.ask('Stay together');
    else if (y.biomass >= 1 && !w.colony) this.hud.ask(w.stage.micro ? 'Divide' : 'Reproduce');
    else this.hud.ask(null);
  }

  /** E, Enter, or a tap on the prompt. */
  private confirm(): void {
    if (this.mode !== 'play' || !this.world.you.alive) return;
    const w = this.world;
    if (w.deeds.some((d) => d.t.deed.kind === 'cells') && !w.colony) {
      w.stayTogether();
      this.hud.note('Your daughters no longer leave. Feed, and the body grows.', 'good', 7);
      this.sound.mutate();
      return this.refreshPrompt();
    }
    if (w.you.biomass < 1 || w.colony) return;
    this.keepGenes();
    conceive(this.run!, w.traits.mutation);
    save(this.run!, store);
    this.openEvolve();
  }

  /** What this generation did to everyone else stays in their gene pools. */
  private keepGenes(): void {
    for (const sp of new Set(this.world.creatures.map((c) => c.sp.id))) {
      const g = this.world.genes(sp);
      if (g) this.run!.genes[sp] = g;
    }
  }

  // --- evolution -----------------------------------------------------------------

  private openEvolve(): void {
    this.mode = 'evolve';
    this.controls.active = false;
    this.controls.letGo();
    this.hud.ask(null);
    this.world.you.biomass = 1;
    this.frameSubject(...this.besidePanel());
    this.cam.zoom = 1;
    this.fadeTo = 0;
    this.sound.ready();
    this.evolve.open(this.run!, (g) => this.world.phenotype(g), true);
    this.show(this.evolve.el, false);
  }

  private preview(genome: readonly string[]): void {
    if (this.previewing && this.previewing.join() === genome.join()) return;
    this.previewing = genome;
    this.view?.adopt(this.world, genome);
    requestAnimationFrame(() => {
      if (this.previewing) this.frameSubject(...this.besidePanel());
    });
  }

  private choose(id: string | null): void {
    if (this.returnTo) {
      const back = this.returnTo;
      this.returnTo = null;
      this.preview(this.run!.genome);
      this.previewing = null;
      return back();
    }
    const run = this.run!;
    reproduce(run, id);
    save(run, store);
    this.previewing = null;
    this.sound.mutate();
    this.sound.divide();
    this.mode = 'birth';
    this.show(null);
    this.frameSubject(0, 0);
    // The parent splits, the picture closes, and one of the daughters opens its eyes somewhere else.
    this.birth = {
      t: 0,
      then: () => {
        if (!openRoads(run).length) {
          stay(run);
          save(run, store);
          return this.finish();
        }
        const day = this.world.clock.day;
        void this.stage(this.makeWorld(run, day), run.genome).then(() => this.play());
      },
    };
  }

  // --- the end of a life -------------------------------------------------------------

  private showDeath(): void {
    const { cause, by } = this.lastDeath!, run = this.run!, w = this.world;
    this.mode = 'dead';
    this.controls.active = false;
    this.controls.letGo();
    const c = CAUSE[cause];
    const why = explain(w, cause, by);
    // Reachable changes that move the trait that failed.
    const base = w.phenotype(run.genome);
    const helps = reachable(TREES[run.lineage], run.genome)
      .map((m) => {
        const t = w.phenotype([...run.genome, m.id]);
        return { m, s: c.helps.reduce((s, k, i) => s + Math.max(0, k === 'upkeep' ? base[k] - t[k] : t[k] - base[k]) / (Math.abs(base[k]) + 0.3) / (i + 1), 0) };
      })
      .filter((x) => x.s > 0.03).sort((a, b) => b.s - a.s).slice(0, 3).map((x) => x.m.name);
    this.keepGenes();
    const loss = die(run);
    save(run, store);
    this.show(screens.dead({
      title: c.title, why, helps, run, loss,
      again: () => {
        this.show(null);
        this.fadeTo = 1;
        void this.stage(this.makeWorld(run), run.genome).then(() => this.play());
      },
    }));
  }

  private async crossOver(t: Transition): Promise<void> {
    const run = this.run!;
    this.mode = 'screen';
    this.controls.active = false;
    this.controls.letGo();
    this.sound.cross();
    const from = yearOf(run);
    cross(run, t);
    save(run, store);
    if (run.ending) return this.finish();
    const el = screens.story(t, from, () => this.play());
    this.show(el);
    try {
      await this.stage(this.makeWorld(run), run.genome);
      el.ready(true);
      this.hud.column.set(yearOf(run));
    } catch (e) {
      if (!(e instanceof NotBuilt)) throw e;
      this.show(screens.unfinished(run, { rewind: (c) => this.back(c), title: () => void this.showTitle() }));
    }
  }

  private finish(): void {
    this.mode = 'screen';
    this.controls.active = false;
    this.controls.letGo();
    this.fadeTo = 0;
    this.show(screens.ending(this.run!, { rewind: (c) => this.back(c), fresh: () => { forget(store); void this.begin(newRun(Math.floor(Math.random() * 1e6) + 1)); } }));
  }
  private back(chapter: number): void {
    rewind(this.run!, chapter);
    save(this.run!, store);
    void this.begin(this.run!);
  }

  pause(): void {
    if (this.mode !== 'play') return;
    this.mode = 'screen';
    this.controls.active = false;
    this.controls.letGo();
    const run = this.run!;
    save(run, store);
    const resume = () => {
      this.mode = 'play';
      this.show(null);
      this.frameSubject(0, 0);
      this.controls.active = true;
      this.controls.capture();
    };
    const menu = () => {
      this.mode = 'screen';
      this.frameSubject(0, 0);
      this.show(screens.paused({
        run, settings: this.settings, touch: this.controls.touch, changed: this.applySettings, resume, quit: () => void this.showTitle(),
        genome: () => {
          this.returnTo = menu;
          this.frameSubject(...this.besidePanel());
          this.evolve.open(run, (g) => this.world.phenotype(g), false);
          this.show(this.evolve.el, false);
        },
        stay: () => { stay(run); save(run, store); this.finish(); },
      }));
    };
    menu();
  }

  // --- events -----------------------------------------------------------------------

  private on(e: GameEvent): void {
    const w = this.world, name = (id: string) => w.creatures.find((c) => c.sp.id === id)?.sp.name ?? id;
    switch (e.type) {
      case 'eat': return this.sound.eat(e.big);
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
      case 'ready':
        this.sound.ready();
        this.hud.note(w.stage.micro ? 'Two copies of your DNA, enough of everything else. You can divide.' : 'You can reproduce.', 'good', 6);
        return this.refreshPrompt();
      case 'bite': return this.sound.bite();
      case 'noticed':
        this.sound.warn();
        return this.hud.note(`${name(e.by)} has noticed you`, 'warn', 3.5);
      case 'infected': return this.hud.note('A virus has injected its DNA. Your defences are at work.', 'warn', 5);
      case 'cured': return this.hud.note('Infection cleared.', 'good', 4);
      case 'gulp': return this.hud.note('Air.', 'good', 1.5);
      case 'cells': return this.sound.divide();
      case 'met':
        if (this.run && !this.run.met.includes(e.species)) {
          this.run.met.push(e.species);
          this.hud.note(`First sight: ${name(e.species)}`, 'plain', 4);
        }
        return;
      case 'deed': {
        const t = w.lineage.transitions.find((x) => x.id === e.id);
        if (t) void this.crossOver(t);
      }
    }
  }

  // --- the frame -----------------------------------------------------------------------

  private loop = (now: number): void => {
    requestAnimationFrame(this.loop);
    const ms = this.last ? now - this.last : 16;
    this.last = now;
    if (document.hidden) return;
    this.keepPace(ms);
    this.frame(Math.min(0.1, ms / 1000));
  };

  frame(dt: number): void {
    this.time += dt;
    this.fade += Math.sign(this.fadeTo - this.fade) * Math.min(Math.abs(this.fadeTo - this.fade), dt * 2.2);
    const { view, mode } = this;
    if (!view) return;
    const w = this.world;
    const live = mode === 'play' || mode === 'title';
    if (live) {
      this.acc = Math.min(this.acc + dt, 0.12);
      const input = mode === 'title' ? idle() : this.controls.read(dt);
      while (this.acc >= STEP) {
        w.step(mode === 'title' ? this.bot.act(w) : w.you.alive ? input : idle());
        input.act = false;
        this.acc -= STEP;
      }
      const list = w.events.splice(0);
      if (mode === 'play') {
        for (const e of list) if (this.mode === 'play') this.on(e);
        if (this.run) this.run.seconds += dt;
        this.refreshPrompt();
      }
    }
    if (mode === 'title' && innerWidth > 0) this.cam.yaw += dt * 0.05;
    if (mode === 'evolve' || (mode === 'screen' && this.returnTo)) {
      this.cam.yaw += dt * 0.22;
      this.cam.pitch += (-0.14 - this.cam.pitch) * Math.min(1, dt * 2);
    }
    if (this.birth) {
      this.birth.t += dt;
      this.divide = Math.min(1, this.birth.t / 1.15);
      if (this.birth.t > 0.9) this.fadeTo = 1;
      if (this.birth.t > 1.5) {
        const { then } = this.birth;
        this.birth = null;
        then();
      }
    }
    if (this.deathDelay > 0) {
      this.deathDelay -= dt;
      if (this.deathDelay <= 0) this.showDeath();
    }
    this.pain = Math.max(0, this.pain - dt * 1.3);
    const mood: Mood = { lag: live ? this.acc : 0, time: this.time, dt, divide: this.divide, pain: this.pain, painTint: this.painTint };
    view.update(w, this.camera, mood);
    this.cam.update(w, view.pos, view.framing, dt, this.time);
    view.env.update(this.camera, view.pos, this.time, this.cam.focus);
    if (mode === 'play') {
      const y = w.you;
      this.hud.update(w, this.camera, view.pos, (o, out) => out.set(view.pos.x + wrap(o.x - y.x, w.tile), o.y, view.pos.z + wrap(o.z - y.z, w.tile)));
      this.hud.hit(this.pain > 0 ? this.painTint : NEVER, this.pain * 0.8 + (y.health < w.body.maxHealth * 0.3 && y.alive ? 0.18 + 0.1 * Math.sin(this.time * 5) : 0));
    }
    this.pipeline.render(frameOf(view, this.camera, this.time, this.cam.focus, this.fade));
  }

  private touchButtons(): HTMLElement {
    const el = document.createElement('div');
    el.className = 'thumbs';
    const make = (text: string, what: string) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = text;
      const on = (e: Event) => { e.preventDefault(); this.controls.hold(what, true); };
      const off = (e: Event) => { e.preventDefault(); this.controls.hold(what, false); };
      b.addEventListener('touchstart', on, { passive: false });
      b.addEventListener('touchend', off, { passive: false });
      b.addEventListener('touchcancel', off, { passive: false });
      return b;
    };
    const stop = document.createElement('button');
    stop.type = 'button';
    stop.className = 'stop';
    stop.textContent = 'Pause';
    stop.addEventListener('click', () => this.pause());
    el.append(make('Up', 'up'), make('Sprint', 'burst'), stop);
    return el;
  }

  /** For tests. */
  skipTo(lineage: Run['lineage'], genome: string[]): Promise<void> {
    const run = newRun(5);
    run.lineage = lineage;
    run.genome = genome;
    void Rng;
    void LINEAGES;
    return this.begin(run);
  }
}
