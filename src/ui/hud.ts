import * as THREE from 'three';
import type { Behaviour } from '../sim/behaviour';
import { actions, conditions, doingText, orderText, wayOn, type Choice, type Label } from '../sim/choices';
import { hidden } from '../sim/explore';
import { BREATH } from '../sim/flock';
import { LINEAGES, type Transition } from '../sim/lineages';
import { births, type Run } from '../sim/run';
import { STAGES } from '../sim/stages';
import type { LineageId } from '../sim/trees';
import { POISE, type World } from '../sim/world';
import type { Hit } from '../view/pick';
import { Bulletin, left, pressing, ring, STAR, WARNING } from './bulletin';
import { Clan } from './clan';
import { Coach } from './coach';
import { fill, h, svg, uiScale } from './dom';
import { Goals } from './goals';
import { icon } from './icons';
import { bequest, list } from './line';
import { MiniMap } from './map';
import { Pie } from './pie';
import { Skills } from './skills';
import { metres } from './text';
import { ago, Column, eraAt, tintEra } from './time';

interface Gauge { row: HTMLElement; bar: HTMLElement; limit: HTMLElement; label: HTMLElement; value: HTMLElement }

/** One line per thing that can kill you here, with your own limit marked on it. */
function gauge(name: string): Gauge {
  const bar = h('i'), limit = h('u'), label = h('span', {}, name), value = h('b');
  return { bar, limit, label, value, row: h('div', { class: 'gauge' }, label, value, h('div', { class: 'track' }, bar, limit)) };
}

/** On the body, on it and turning with it, or wherever the player puts it. */
export type CameraMode = 'follow' | 'behind' | 'free';

/** What the player can do through the interface. */
export interface HudHands {
  rate(r: number): void;
  drop(i: number): void;
  instinct(): void;
  camera(m: CameraMode): void;
  menu(): void;
  map(): void;
  /** The whole web of DNA. */
  web(): void;
  choose(c: Choice, later: boolean): void;
  depth(y: number): void;
  /** Everyone close together, for as long as it is on. */
  close(on: boolean): void;
  /** Go on as this one of the family. */
  lead(id: number): void;
  /** This spot in the web is the goal now. Null: none. */
  aim(key: string | null): void;
}

const HAZARD: Partial<Record<LineageId, 'heat' | 'oxygen' | 'uv'>> = { luca: 'heat', archaeon: 'oxygen', cyano: 'uv', alga: 'uv' };
const KEY: Record<string, string> = { feed: 'F', hide: 'H', rest: 'R', avoid: 'X', breathe: 'B', explore: 'N', genome: 'G' };
const v = new THREE.Vector3(), v2 = new THREE.Vector3(), q = new THREE.Vector3();
type Unwrap = (o: { x: number; y: number; z: number }, out: THREE.Vector3) => THREE.Vector3;

/** The water from the bottom to the top, on the right edge: where it is hot, light or poisonous, and where you are. */
class Depth {
  readonly el = h('div', { class: 'depth', title: '' });
  private readonly band = h('div', { class: 'band' });
  private readonly mark = h('i');
  private readonly goal = h('u');
  /** Height the next step asks for. */
  private readonly next = h('b', { class: 'next', hidden: true });
  private readonly say = h('span', { hidden: true });
  private timer = 0;
  private low = 0;
  private top = 1;
  private w: World | null = null;

  constructor(go: (y: number) => void) {
    this.el.append(this.band, this.goal, this.next, this.mark, this.say);
    const height = (e: MouseEvent) => {
      const r = this.el.getBoundingClientRect();
      return this.top - ((e.clientY - r.top) / r.height) * (this.top - this.low);
    };
    this.el.addEventListener('click', (e) => go(height(e)));
    this.el.addEventListener('mousemove', (e) => {
      const w = this.w;
      if (!w) return;
      const y = height(e), c = conditions(w, w.at(w.you.x, y, w.you.z), w.you.x, w.you.z);
      this.say.hidden = false;
      this.say.style.top = `${e.clientY - this.el.getBoundingClientRect().top}px`;
      this.say.classList.toggle('danger', !!c?.bad);
      fill(this.say, h('b', {}, `Go to ${metres(Math.max(0, y - this.low) * w.lineage.unit)} above the bottom`), c?.text ?? '');
    });
    this.el.addEventListener('mouseleave', () => (this.say.hidden = true));
  }

  update(w: World, goal: number | null, next: number | null, dt: number): void {
    this.w = w;
    const p = w.you, on = w.traits.swim >= 0.3 && !p.onLand;
    this.el.hidden = !on;
    if (!on) return;
    const floor = w.layout.field.height(p.x, p.z), top = w.stage.id === 'delta' ? 0 : w.stage.ceiling;
    this.low += (floor - this.low) * Math.min(1, dt * 3 || 1);
    this.top = top;
    const at = (y: number) => `${(Math.min(1, Math.max(0, (y - this.low) / (top - this.low))) * 100).toFixed(1)}%`;
    this.mark.style.bottom = at(p.y);
    this.goal.hidden = goal === null;
    if (goal !== null) this.goal.style.bottom = at(goal);
    this.next.hidden = next === null;
    if (next !== null) this.next.style.bottom = at(next);
    this.timer -= dt;
    if (this.timer > 0) return;
    this.timer = 0.4;
    const n = 22, stops: string[] = [];
    for (let i = 0; i <= n; i++) stops.push(this.colour(w, this.low + 0.5 + (i / n) * (top - this.low - 1)));
    this.band.style.background = `linear-gradient(to top, ${stops.join(',')})`;
  }
  private colour(w: World, y: number): string {
    const p = w.you, c = w.at(p.x, y, p.z), t = w.traits;
    const mix = (a: number[], b: number[], k: number) => a.map((x, i) => x + (b[i]! - x) * Math.min(1, Math.max(0, k)));
    let rgb = [22, 58, 66];
    if (w.stage.id === 'vent') {
      rgb = mix(rgb, [255, 205, 120], c.fuel ** 0.7);
      if (c.temperature > t.heat) rgb = mix([226, 92, 48], [255, 60, 30], (c.temperature - t.heat) / 30);
    } else if (w.lineage.oxygen === 'poison') {
      rgb = mix(rgb, [196, 226, 240], c.oxygen);
      if (c.oxygen > t.oxygen) rgb = mix(rgb, [255, 96, 64], 0.65);
    } else {
      rgb = mix([10, 32, 38], w.stage.micro ? [255, 243, 196] : [126, 196, 206], c.light ** 1.3);
      if (w.stage.micro && Math.max(0, c.uv * 15 - 1.4) * (1 - t.shade) > 0.4) rgb = mix(rgb, [190, 96, 255], 0.55);
      if (w.lineage.oxygen === 'need' && c.oxygen < 0.55) rgb = mix(rgb, [92, 84, 48], (0.55 - c.oxygen) * 3);
    }
    return `rgb(${rgb.map((x) => Math.round(x)).join(' ')})`;
  }
}

/** A sign at the edge of the picture for something further away, or above it once it is in view. A click goes there. */
class Pointer {
  readonly el: HTMLButtonElement;
  private readonly tip: SVGGElement;
  private readonly text = h('span');
  /** Where it is on screen, and whether that is the thing itself. */
  x = 0;
  y = 0;

  constructor(cls: string, name: string, tip: string, sign: SVGElement[], go: () => void) {
    this.tip = svg('g', {}, svg('path', { class: 'tip', d: tip }));
    this.el = h('button', { type: 'button', class: `way ${cls}`, title: name, 'aria-label': name, hidden: true, tabindex: '-1', onclick: go }, svg('svg', { viewBox: '-22 -22 44 44', 'aria-hidden': 'true' }, this.tip, sign), this.text);
  }
  /** `p` is the spot on screen, `free` whether nothing else is there. */
  show(p: THREE.Vector3 | null, text: string, o: { inside: boolean; top: number; right: number; bottom: number; free: (x: number, y: number) => boolean }): void {
    this.el.hidden = !p;
    if (!p) return;
    const cx = innerWidth / 2, cy = innerHeight / 2 - 40;
    let dx = p.x - cx, dy = p.y - cy;
    if (p.z < 0.1) [dx, dy] = [-dx, -dy];
    // Above the middle it stays below the messages.
    const on = o.inside && p.y > o.top && o.free(p.x, p.y);
    let k = on ? 1 : Math.min((dx > 0 ? o.right - 90 - cx : cx - 120) / Math.max(1, Math.abs(dx)), (dy > 0 ? o.bottom - 60 - cy : cy - o.top) / Math.max(1, Math.abs(dy)));
    // Towards the middle until nothing is in the way, and down from there if that is not enough.
    if (!on) for (let i = 0; i < 26 && !o.free(cx + dx * k, cy + dy * k); i++) k *= 0.95;
    [this.x, this.y] = [cx + dx * k, cy + dy * k];
    if (!on && dy < 0) for (let i = 0; i < 14 && !o.free(this.x, this.y); i++) this.y += 9 * uiScale();
    this.el.style.transform = `translate(${this.x.toFixed(0)}px, ${this.y.toFixed(0)}px)`;
    this.el.classList.toggle('there', on);
    this.tip.setAttribute('transform', `rotate(${(on ? 180 : (Math.atan2(dy, dx) * 180) / Math.PI + 90).toFixed(0)})`);
    if (this.text.textContent !== text) this.text.textContent = text;
  }
}

export class Hud {
  readonly el: HTMLElement;
  readonly column = new Column();
  readonly pie = new Pie();
  readonly skills: Skills;
  private readonly who = h('h2');
  private readonly when = h('p');
  /** What to evolve next, and the way there. */
  readonly goals: Goals;
  private readonly clan: Clan;
  readonly coach = new Coach();
  /** What is going on, and the sign that shows where. Its ring runs out with the time that is left. */
  readonly news: Bulletin;
  private readonly event: Pointer;
  private readonly eventRest = svg('circle', { class: 'rest', r: 12.5 });
  private readonly eventSign = svg('path', { class: 'sign' });
  /** Marks where the next step is waiting, the nearest place nobody has seen, and the nearest gene to pick up. */
  private readonly way: Pointer;
  private readonly unknown: Pointer;
  private readonly gene: Pointer;
  /** Another family of cells, and how many there are. */
  private readonly rival: Pointer;
  readonly map: MiniMap;
  private w: World | null = null;
  /** Parts of the screen that signs keep out of, measured now and then. */
  private boxes: DOMRect[] = [];
  private measured = 0;
  private disc = -1;
  /** Lower edge of the cards about what is going on. Messages and signs stay below it. */
  private low = 0;
  private readonly health = gauge('Health');
  private readonly energy = gauge('Energy');
  private readonly hazard = gauge('');
  private readonly food = gauge('');
  private readonly breath = gauge('Oxygen');
  private readonly moist = gauge('Moisture');
  private readonly stamina = gauge('Stamina');
  private readonly virus = gauge('Virus copies');
  private readonly nextBar = h('i');
  private readonly notes = h('div', { class: 'notes', role: 'status', 'aria-live': 'polite' });
  private readonly scale = h('div', { class: 'scale' }, h('span'));
  private readonly flash = h('div', { class: 'flash' });
  private readonly doing = h('p', { class: 'doing' });
  private readonly queue = h('ol', { class: 'queue' });
  /** Everyone close while it is held down, apart when it is let go. */
  private readonly hold: HTMLButtonElement;
  private readonly acts = h('div', { class: 'more' });
  private readonly rates: HTMLButtonElement[];
  private readonly instinct: HTMLButtonElement;
  private readonly cams: Record<CameraMode, HTMLButtonElement>;
  private readonly depth: Depth;
  private readonly tip = h('div', { class: 'tip', hidden: true });
  private readonly about = h('aside', { class: 'about', hidden: true });
  private readonly over = svg('svg', { class: 'over', 'aria-hidden': 'true' });
  private readonly route = svg('path', { class: 'route' });
  private readonly target = svg('path', { class: 'target' });
  private readonly hover = svg('path', { class: 'hover' });
  private readonly you = svg('path', { class: 'you' });
  private readonly plumb = svg('path', { class: 'plumb' });
  /** Where a hunter that takes aim is going to be in a moment, and how close that moment is. */
  private readonly lane = svg('path', { class: 'lane' });
  private readonly charge = svg('path', { class: 'charge' });
  private readonly wind = svg('path', { class: 'wind' });
  /** Points at a hunter that takes aim from out of view. */
  private readonly threat = svg('path', { class: 'threat' });
  private readonly front = svg('svg', { class: 'over', 'aria-hidden': 'true' });
  /** What is left of prey that all of you are after. */
  private readonly rest = svg('path', { class: 'rest' });
  private readonly hurtRing = svg('path', { class: 'whole' });
  private readonly scents: SVGPathElement[] = [];
  private shown = new Map<HTMLElement, boolean>();
  private barKey = '';
  private holdKey = '';
  private queueKey = '';
  private tipKey = '';
  private run: Run | null = null;

  constructor(private readonly hands: HudHands) {
    this.depth = new Depth((y) => hands.depth(y));
    this.skills = new Skills((c, later) => hands.choose(c, later), (why) => this.note(why, 'plain', 3));
    this.map = new MiniMap({ choose: (c, later) => { hands.choose(c, later); this.did('explore'); }, map: () => hands.map() });
    this.goals = new Goals({ aim: (key) => hands.aim(key), web: () => hands.web(), deed: (t) => hands.choose({ id: 'deed', label: 'Do it', icon: 'deed', order: { kind: 'deed', id: t.id } }, false) });
    this.clan = new Clan((id) => hands.lead(id));
    this.hold = h('button', { type: 'button', class: 'main', 'data-id': 'close', 'aria-pressed': 'false' }, h('i'), icon('huddle'), h('span', {}, 'Draw close'), h('kbd', {}, 'Hold Space'));
    this.hold.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      this.hold.setPointerCapture(e.pointerId);
      hands.close(true);
    });
    for (const off of ['pointerup', 'pointercancel', 'lostpointercapture']) this.hold.addEventListener(off, () => hands.close(false));
    const go = (order: () => Choice['order']) => () => {
      const o = order();
      if (o) hands.choose({ id: 'explore', label: 'Go there', icon: 'go', order: o }, false);
    };
    this.news = new Bulletin((c) => hands.choose(c, false));
    this.event = new Pointer('event', 'Something is going on there. Click to do something about it (C)', 'M0-21 7-12H-7z', [svg('circle', { r: 12.5 }), this.eventRest, this.eventSign], () => this.w && void this.news.act(this.w));
    this.way = new Pointer('', 'The next step is waiting there. Click to do it', 'M-14 9 0-11 14 9 0 1z', [], go(() => ((d) => d && { kind: 'deed', id: d.t.id })(this.w?.deeds.find((d) => d.progress < 1))));
    this.unknown = new Pointer('unknown', 'A place you have not seen yet. Click to go there', 'M0-21 7-12H-7z', [svg('circle', { r: 12.5 }), svg('text', { y: 5.6, 'text-anchor': 'middle' }, '?')], go(() => ((s) => s && { kind: 'travel', x: s.x, z: s.z, site: s.id })(this.w ? hidden(this.w)[0]?.site : undefined)));
    this.gene = new Pointer('dna', 'Genes you can pick up. Click to go there', 'M0-21 7-12H-7z', [svg('circle', { r: 12.5 }), svg('path', { class: 'strands', d: 'M-4-8C-4-4 4-4 4 0S-4 4-4 8M4-8C4-4-4-4-4 0S4 4 4 8' })], go(() => ((f) => (f ? { kind: 'gather', id: f.id } : undefined))(this.w ? this.closest(this.w) : null)));
    this.rival = new Pointer('rival', 'Another family of cells. Click to attack it', 'M0-21 7-12H-7z', [svg('circle', { r: 12.5 }), svg('path', { class: 'cells', d: 'M-7.4-2.8a3.1 3.1 0 1 0 6.2 0a3.1 3.1 0 1 0-6.2 0M1.2-2.8a3.1 3.1 0 1 0 6.2 0a3.1 3.1 0 1 0-6.2 0M-3.1 4.4a3.1 3.1 0 1 0 6.2 0a3.1 3.1 0 1 0-6.2 0' })], go(() => ((q) => q && { kind: 'raid', clan: q.id })(this.w?.rivals?.clans[0])));
    const rate = (r: number, id: 'pause' | 'play' | 'fast' | 'faster', name: string) =>
      h('button', { type: 'button', title: name, 'aria-label': name, 'aria-pressed': 'false', onclick: () => hands.rate(r) }, icon(id));
    this.rates = [rate(0, 'pause', 'Stop time (P)'), rate(1, 'play', 'Normal speed (1)'), rate(2, 'fast', 'Twice as fast (2)'), rate(3, 'faster', 'Three times as fast (3)')];
    this.instinct = h('button', { type: 'button', class: 'switch', title: 'It runs from hunters, leaves harmful water and eats what comes close, without being told (I)', onclick: () => hands.instinct() }, icon('instinct'), h('span', {}, 'Instinct'));
    const cam = (m: CameraMode, text: string, name: string) => h('button', { type: 'button', title: name, 'aria-pressed': 'false', onclick: () => hands.camera(m) }, icon(`${m}-cam`), text);
    this.cams = { follow: cam('follow', 'Follow', 'The camera stays on your body (V)'), behind: cam('behind', 'Behind', 'The camera stays on your body and turns with it'), free: cam('free', 'Free', 'The camera goes where you put it, with the arrow keys or the middle button (V)') };
    for (let i = 0; i < 9; i++) this.scents.push(svg('path', { d: 'M0 0' }));
    this.over.append(this.lane, this.charge, this.plumb, ...this.scents, this.route, this.target, this.hover, this.hurtRing, this.rest, this.wind, this.you);
    this.front.append(this.threat);
    this.el = h('div', { class: 'hud' },
      this.flash, this.over, this.depth.el,
      h('div', { class: 'top' }, h('div', { class: 'who' }, this.who, this.when, this.goals.course, this.coach.el, this.about), this.goals.el), this.unknown.el, this.gene.el, this.event.el, this.rival.el, this.way.el,
      this.news.el, this.notes, this.scale, h('div', { class: 'cams', role: 'group', 'aria-label': 'Camera' }, Object.values(this.cams)), this.map.el, this.clan.el, this.skills.el, this.front, this.tip, this.pie.el,
      h('div', { class: 'tray' },
        h('div', { class: 'growth', title: 'Fills with every birth. When it is full, there is a new mutation' }, this.nextBar),
        h('div', { class: 'now' },
          h('div', { class: 'clock' }, h('div', { class: 'rates', role: 'group', 'aria-label': 'Speed of time' }, this.rates), this.instinct,
            h('button', { type: 'button', class: 'switch', title: 'Menu (Esc)', 'aria-label': 'Menu', onclick: () => hands.menu() }, icon('menu'))),
          h('div', { class: 'orders' }, this.doing, this.queue)),
        h('div', { class: 'bar' }, this.hold, this.acts),
        h('div', { class: 'needs' }, this.health.row, this.energy.row, this.stamina.row, this.breath.row, this.moist.row, this.hazard.row, this.food.row, this.virus.row)));
  }

  begin(w: World, run: Run, name: string, year: number): void {
    this.w = w;
    this.measured = 0;
    this.map.begin(w, eraAt(year).color);
    this.notes.replaceChildren();
    this.barKey = this.queueKey = this.holdKey = '';
    this.clan.begin();
    this.pie.hide();
    this.change(w, run, name, year);
  }
  /** The genes are different, or the goal is. What is on screen stays there. */
  change(w: World, run: Run, name: string, year: number): void {
    this.run = run;
    fill(this.who, name);
    fill(this.when, `Generation ${run.generation + 1}, ${ago(year)}`);
    this.column.set(year);
    tintEra(year);
    this.goals.show(run, w);
    this.skills.begin(w);
    this.map.reward(w, run.aim ? 0 : run.points);
    this.barKey = '';
    this.measured = 0;
  }

  /** The window has a new size: look again at once where there is room. */
  fit(): void {
    this.measured = 0;
  }

  // --- field notes ------------------------------------------------------------------------

  /** Something from the first steps has been done. */
  did(id: string): void {
    this.coach.did(id);
  }

  /** With `seconds` it closes by itself. */
  explain(name: string, latin: boolean, size: string, text: string, seconds = 0): void {
    this.card([h('h3', { class: latin ? 'latin' : '' }, name), size ? h('p', { class: 'dim' }, size) : null, h('p', {}, text)], seconds);
  }
  /** What the great step has made of you, and what your past has left you for the life ahead. */
  arrive(t: Transition, run: Run): void {
    const L = LINEAGES[run.lineage], left = bequest(run);
    const more = left && h('button', { type: 'button', class: 'plainlink', onclick: () => this.card([h('h3', {}, 'What your past left you'), left], 90) }, 'What your past left you');
    this.card([h('h3', {}, L.name), h('p', {}, t.story), h('p', {}, L.what), h('p', { class: 'dim' }, STAGES[L.stage].crisis), more], 90);
  }
  private card(what: (Node | null)[], seconds: number): void {
    fill(this.about, ...what,
      h('button', { type: 'button', class: 'x', 'aria-label': 'Close', onclick: () => this.forget() }, icon('close')));
    this.about.hidden = false;
    this.asideFor(true);
    clearTimeout(this.closing);
    if (seconds) this.closing = window.setTimeout(() => this.forget(), seconds * 1000);
  }
  private closing = 0;
  /** Closes the field note. Returns false when none was open. */
  forget(): boolean {
    if (this.about.hidden) return false;
    this.about.hidden = true;
    this.asideFor(false);
    return true;
  }
  /** The first steps make room for a story, and the signs keep off it at once. */
  private asideFor(story: boolean): void {
    this.el.classList.toggle('told', story);
    this.measured = 0;
  }

  // --- gauges -------------------------------------------------------------------------------

  private show(g: Gauge, on: boolean): void {
    if (this.shown.get(g.row) === on) return;
    this.shown.set(g.row, on);
    g.row.hidden = !on;
  }
  private set(g: Gauge, k: number, text: string, limit?: number, bad = false): void {
    g.bar.style.transform = `scaleX(${Math.min(1, Math.max(0, k)).toFixed(3)})`;
    if (g.value.textContent !== text) g.value.textContent = text;
    g.limit.hidden = limit === undefined;
    if (limit !== undefined) g.limit.style.left = `${Math.min(100, limit * 100).toFixed(1)}%`;
    g.row.classList.toggle('bad', bad);
  }
  private gauges(w: World): void {
    const y = w.you, t = w.traits, c = w.here, L = w.lineage;
    this.set(this.health, y.health / w.body.maxHealth, `${Math.ceil(y.health)}`, undefined, y.health < w.body.maxHealth * 0.35);
    this.set(this.energy, y.energy / w.body.storage, `${Math.ceil(y.energy)}`, undefined, y.energy < w.body.storage * 0.18);
    this.nextBar.style.transform = `scaleX(${this.run ? Math.min(1, this.run.births / births(this.run)).toFixed(3) : 0})`;

    const danger = HAZARD[L.id];
    this.show(this.hazard, !!danger);
    if (danger === 'heat') {
      this.hazard.label.textContent = 'Temperature';
      this.set(this.hazard, (c.temperature - 20) / 110, `${Math.round(c.temperature)} °C`, (t.heat - 20) / 110, c.temperature > t.heat);
    } else if (danger === 'oxygen') {
      this.hazard.label.textContent = 'Oxygen here';
      this.set(this.hazard, c.oxygen / 1.4, `${Math.round(c.oxygen * 100)}%`, t.oxygen / 1.4, c.oxygen > t.oxygen);
    } else if (danger === 'uv') {
      this.hazard.label.textContent = 'Ultraviolet';
      this.set(this.hazard, c.uv, c.uv < 0.02 ? 'none' : `${Math.round(c.uv * 100)}%`, 0.1, c.uv > 0.1);
    }
    this.show(this.food, !!L.fuel || !!L.light);
    if (L.fuel) {
      this.food.label.textContent = 'Hydrogen';
      this.set(this.food, c.fuel, c.fuel < 0.05 ? 'trace' : `${Math.round(c.fuel * 100)}%`);
    } else if (L.light) {
      this.food.label.textContent = w.clock.sun < 0 ? 'Light (night)' : 'Light';
      this.set(this.food, c.light, `${Math.round(c.light * 100)}%`);
    }
    this.show(this.stamina, !w.stage.micro);
    this.set(this.stamina, y.stamina, `${Math.round(y.stamina * 100)}%`, undefined, y.stamina < 0.15);
    this.show(this.breath, L.oxygen === 'need');
    if (L.oxygen === 'need') this.set(this.breath, y.oxygen, `${Math.round(y.oxygen * 100)}%`, undefined, y.oxygen < 0.25);
    this.show(this.moist, w.stage.id === 'delta');
    this.set(this.moist, y.moisture, `${Math.round(y.moisture * 100)}%`, undefined, y.moisture < 0.25);
    this.show(this.virus, y.virus > 0);
    if (y.virus > 0) this.set(this.virus, y.virus / 10, `${Math.ceil(2 ** Math.min(8, y.virus))}`, undefined, true);
  }

  // --- what it does, and what it can do ----------------------------------------------------------

  private orders(w: World, b: Behaviour, rate: number, cam: CameraMode): void {
    // While time stands still, what counts is what happens next.
    const text = rate > 0 ? doingText(w, b.doing) : b.order ? `Next: ${orderText(w, b.order).text.replace(/^./, (c) => c.toLowerCase())}` : 'Time stands still';
    if (this.doing.textContent !== text) this.doing.textContent = text;
    this.doing.classList.toggle('alarm', b.doing.what === 'flee' || b.doing.what === 'leave');
    const key = b.queue.map((o) => orderText(w, o).text).join('|');
    if (key !== this.queueKey) {
      this.queueKey = key;
      fill(this.queue, b.queue.map((o, i) => {
        const t = orderText(w, o);
        // The first one is already spelled out beside it.
        return h('li', {}, h('button', { type: 'button', title: 'Cancel', 'aria-label': `Cancel: ${t.text}`, onclick: () => this.hands.drop(i) }, i ? [icon(t.icon), h('span', {}, t.text)] : null, icon('close')));
      }));
    }
    this.rates.forEach((el, i) => el.setAttribute('aria-pressed', String(i === rate)));
    this.instinct.setAttribute('aria-pressed', String(b.instinct));
    for (const [m, el] of Object.entries(this.cams)) el.setAttribute('aria-pressed', String(m === cam));

    // Drawn up together they fly apart as soon as it is let go. After that they need a moment.
    const { flock } = w, alone = w.family.length < 2, holdKey = `${alone}${b.close}${flock.tight > 0.7}${(flock.wait / BREATH).toFixed(2)}`;
    if (holdKey !== this.holdKey) {
      this.holdKey = holdKey;
      const { hold } = this;
      hold.setAttribute('aria-disabled', String(alone));
      hold.setAttribute('aria-pressed', String(b.close));
      hold.title = alone ? 'You are alone. Feed, and there will be more of you.' : 'Hold: all of you draw close. Let go: you shoot apart.';
      const ready = b.close && flock.tight > 0.7;
      hold.children[2]!.textContent = ready ? 'Let go' : 'Draw close';
      hold.children[3]!.textContent = ready ? 'to scatter' : 'Hold Space';
      (hold.firstElementChild as HTMLElement).style.transform = `scaleY(${Math.min(1, flock.wait / BREATH).toFixed(2)})`;
    }

    const list = actions(w, b), doing = b.order?.kind;
    const barKey = list.map((a) => `${a.id}${a.label}${a.why ? '-' : ''}${a.order?.kind === doing ? '*' : ''}`).join();
    if (barKey === this.barKey) return;
    this.barKey = barKey;
    fill(this.acts, list.map((a) => h('button', {
      type: 'button', 'data-id': a.id, class: a.id === 'avoid' && !a.why ? 'alarm' : '', 'aria-disabled': a.why ? 'true' : undefined, title: a.why ?? '', 'aria-pressed': a.order && a.order.kind === doing ? 'true' : undefined,
      onclick: (e: MouseEvent) => {
        // The menu may be a moment old: ask again what this stands for now.
        const c = actions(w, b).find((x) => x.id === a.id);
        if (c && !c.why) this.hands.choose(c, e.shiftKey);
        else if (c?.why) this.note(`${c.why}.`, 'plain', 3);
      },
    }, icon(a.icon), h('span', {}, a.label), h('kbd', {}, KEY[a.id] ?? ''))));
  }

  // --- marks in the world ---------------------------------------------------------------------------

  /** Screen position of a point in view space. z < 0 lies behind the lens. */
  private project(p: THREE.Vector3, camera: THREE.PerspectiveCamera): THREE.Vector3 {
    q.copy(p).applyMatrix4(camera.matrixWorldInverse);
    const depth = -q.z;
    q.applyMatrix4(camera.projectionMatrix);
    return q.set((q.x * 0.5 + 0.5) * innerWidth, (-q.y * 0.5 + 0.5) * innerHeight, depth);
  }
  /** A ring lying flat in the water, with a line down to the ground below it. */
  private flat(at: THREE.Vector3, r: number, ground: number, camera: THREE.PerspectiveCamera): string {
    let d = '';
    for (let i = 0; i <= 28; i++) {
      const a = (i / 28) * Math.PI * 2;
      const s = this.project(v.set(at.x + Math.cos(a) * r, at.y, at.z + Math.sin(a) * r), camera);
      if (s.z < 0.1) return '';
      d += `${i ? 'L' : 'M'}${s.x.toFixed(1)} ${s.y.toFixed(1)}`;
    }
    if (at.y - ground > r * 0.8) {
      const a = this.project(at, camera).clone(), b = this.project(v.set(at.x, ground, at.z), camera);
      if (b.z > 0.1) d += `M${a.x.toFixed(1)} ${a.y.toFixed(1)}L${b.x.toFixed(1)} ${b.y.toFixed(1)}m-5 0h10`;
    }
    return d;
  }
  private circle(at: THREE.Vector3, r: number, camera: THREE.PerspectiveCamera, least = 9): string {
    const s = this.project(at, camera);
    if (s.z < 0.1) return '';
    const px = Math.max(least, (r * innerHeight) / (2 * Math.tan((camera.fov * Math.PI) / 360) * s.z));
    return `M${(s.x - px).toFixed(1)} ${s.y.toFixed(1)}a${px.toFixed(1)} ${px.toFixed(1)} 0 1 0 ${(px * 2).toFixed(1)} 0a${px.toFixed(1)} ${px.toFixed(1)} 0 1 0 ${(-px * 2).toFixed(1)} 0`;
  }

  private marks(w: World, b: Behaviour, camera: THREE.PerspectiveCamera, at: THREE.Vector3, unwrap: Unwrap, hit: Hit | null, label: Label | null): void {
    // Smell and sight: a small ring on what is in view, an arrow at the edge for what is not.
    const right = innerWidth - 40, bottom = innerHeight - 128 * uiScale(), { micro } = w.stage;
    const inside = (p: THREE.Vector3) => p.z > 0.1 && p.x > 24 && p.x < right && p.y > 12 && p.y < bottom;
    const edge = (el: SVGPathElement, p: THREE.Vector3) => {
      const cx = innerWidth / 2, cy = innerHeight / 2 - 40;
      let dx = p.x - cx, dy = p.y - cy;
      if (p.z < 0.1) [dx, dy] = [-dx, -dy];
      const k = Math.min((dx > 0 ? right - 14 - cx : cx - 42) / Math.max(1, Math.abs(dx)), (dy > 0 ? bottom - 14 - cy : cy - 26) / Math.max(1, Math.abs(dy)));
      el.setAttribute('transform', `translate(${(cx + dx * k).toFixed(1)} ${(cy + dy * k).toFixed(1)}) rotate(${((Math.atan2(dy, dx) * 180) / Math.PI).toFixed(1)})`);
    };
    this.scents.forEach((el, i) => {
      const s = w.scents[i];
      if (!s) return el.setAttribute('d', '');
      const p = this.project(unwrap(s, v), camera);
      el.setAttribute('class', s.kind);
      el.style.opacity = Math.min(1, 0.3 + s.strength * 0.7).toFixed(2);
      if (inside(p)) {
        el.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
        return el.setAttribute('d', s.kind === 'fuel' || s.kind === 'light' ? 'M-7 0h4M3 0h4M0-7v4M0 3v4' : 'M-6.5 0a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0-13 0');
      }
      edge(el, p);
      el.setAttribute('d', 'M-9-7 8 0-9 7-5 0z');
    });

    // Your own body, wherever the camera is.
    const r = micro ? w.traits.size * 1.1 : w.traits.size * 0.2, top = this.project(v.set(at.x, at.y + r, at.z), camera);
    const seen = inside(top);
    this.you.setAttribute('d', seen ? 'M0 0-6.5-9.5 0-14 6.5-9.5z' : 'M-12-10 11 0-12 10-6 0z');
    if (seen) this.you.setAttribute('transform', `translate(${top.x.toFixed(1)} ${(top.y - 9).toFixed(1)})`);
    else edge(this.you, top);

    // Where it has been told to go.
    let route = '', target = '';
    const ring = micro ? w.traits.size * 1.2 : w.traits.size * 0.45;
    const here = this.project(at, camera).clone();
    let last = here.z > 0.1 ? here : null;
    for (const o of b.queue) {
      let p: { x: number; y: number; z: number } | null = null, r = 0;
      if (o.kind === 'go') p = o;
      else if (o.kind === 'travel') p = { x: o.x, y: w.layout.field.height(o.x, o.z) + ring * 0.3, z: o.z };
      else if (o.kind === 'gather') {
        const f = w.finds.find((x) => x.id === o.id);
        if (f) [p, r] = [f, micro ? 4.2 : w.traits.size * 0.6];
      } else if (o.kind === 'visit') {
        const e = w.happenings?.now.find((q) => q.id === o.id);
        if (e && !e.met) p = e;
      } else if (o.kind === 'take') p = o.grain;
      else if ('id' in o && typeof o.id === 'number' && o.kind !== 'avoid') {
        const c = w.creatures.find((x) => x.id === o.id);
        if (c) [p, r] = [c, micro ? c.size * 1.3 : c.size * 0.56];
      }
      if (!p) continue;
      const g = unwrap(p, new THREE.Vector3());
      target += o.kind === 'go' || o.kind === 'travel' ? this.flat(g, ring, w.layout.field.height(g.x, g.z), camera) : this.circle(g, Math.max(r, 0.2), camera, 8);
      const s = this.project(g, camera).clone();
      if (last && s.z > 0.1) route += `M${last.x.toFixed(1)} ${last.y.toFixed(1)}L${s.x.toFixed(1)} ${s.y.toFixed(1)}`;
      last = s.z > 0.1 ? s : null;
    }
    const floor = w.layout.field.height(at.x, at.z), high = at.y - floor;
    if (b.hand) {
      const g = unwrap(b.hand, new THREE.Vector3()), s = this.project(g, camera).clone();
      target = this.flat(g, ring, w.layout.field.height(g.x, g.z), camera);
      if (here.z > 0.1 && s.z > 0.1) route = `M${here.x.toFixed(1)} ${here.y.toFixed(1)}L${s.x.toFixed(1)} ${s.y.toFixed(1)}`;
    }
    this.route.setAttribute('d', route);
    this.target.setAttribute('d', target);
    // How high above the ground it is: a line straight down, with a ring where it lands.
    this.plumb.setAttribute('d', high > ring * 2 && high < 40 && here.z > 0.1 ? this.flat(v2.set(at.x, floor + 0.05, at.z), ring * 0.7, floor, camera) + this.drop(at, floor, camera) : '');
    this.danger(w, camera, unwrap, inside, edge);
    this.prey(w, camera, unwrap);
    this.lead(w, camera, unwrap, inside, right, bottom);

    if (hit && !this.pie.open) {
      const place = hit.thing.kind === 'place';
      this.hover.setAttribute('d', place ? this.flat(hit.at, hit.radius * 0.8, w.layout.field.height(hit.at.x, hit.at.z), camera) : this.circle(hit.at, hit.radius, camera));
      this.hover.setAttribute('class', `hover ${label?.tone ?? 'plain'}${place ? ' place' : ''}`);
    } else this.hover.setAttribute('d', '');
  }

  /** Hunters that take aim: the lane they are about to shoot through, and a ring that closes in until they do. */
  private danger(w: World, camera: THREE.PerspectiveCamera, unwrap: Unwrap, inside: (p: THREE.Vector3) => boolean, edge: (el: SVGPathElement, p: THREE.Vector3) => void): void {
    let lane = '', charge = '', wind = '', soon = -1;
    for (const c of w.creatures) {
      if (c.poise <= 0) continue;
      const { far, wide } = w.leap(c), k = 1 - c.poise / POISE, o = unwrap(c, new THREE.Vector3()), dir = new THREE.Vector3(c.hx, c.hy, c.hz);
      // Turned to the lens, so that it reads as a lane from every side.
      const side = new THREE.Vector3().subVectors(camera.position, o).cross(dir).normalize(), reach = far * 1.3 + wide * 0.6;
      lane += this.strip(o, dir, side, wide, reach, camera);
      charge += this.strip(o, dir, side, wide * (0.35 + 0.65 * k), reach * k, camera);
      wind += this.circle(o, w.radius(c) * (1.15 + 1.5 * (1 - k)), camera, 12);
      const p = this.project(o, camera);
      if (inside(p) || k <= soon) continue;
      soon = k;
      edge(this.threat, p);
      const s = uiScale() * (1 + 0.6 * k), t = (x: number, y: number) => `${(x * s).toFixed(1)} ${(y * s).toFixed(1)}`;
      this.threat.setAttribute('d', `M${t(4, 0)}L${t(-46, -29)}L${t(-35, 0)}L${t(-46, 29)}Z`);
    }
    if (soon < 0) this.threat.setAttribute('d', '');
    this.lane.setAttribute('d', lane);
    this.charge.setAttribute('d', charge);
    this.wind.setAttribute('d', wind);
  }
  /** A strip with a round end, from `o` along `dir`: as much of it as lies ahead of the lens. */
  private strip(o: THREE.Vector3, dir: THREE.Vector3, side: THREE.Vector3, wide: number, far: number, camera: THREE.PerspectiveCamera): string {
    const near = Math.max(0.5, camera.position.distanceTo(o) * 0.06), left: string[] = [], right: string[] = [], n = 14;
    for (let i = 0; i <= n; i++) {
      const y = (far * i) / n, end = Math.max(0, (y - far + wide) / wide), half = wide * Math.sqrt(Math.max(0, 1 - end * end));
      for (const [out, x] of [[left, -half], [right, half]] as const) {
        const p = this.project(v.copy(o).addScaledVector(dir, y).addScaledVector(side, x), camera);
        if (p.z > near) out.push(`${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
      }
    }
    return left.length < 2 || right.length < 2 ? '' : `M${[...left, ...right.reverse()].join('L')}Z`;
  }
  /** How much life is left in what all of you are biting. */
  private prey(w: World, camera: THREE.PerspectiveCamera, unwrap: Unwrap): void {
    const c = w.quarry, k = c && !w.fits(c) ? Math.max(0, Math.min(1, c.health / c.sp.health)) : 0, s = c && k ? this.project(unwrap(c, v), camera) : null;
    if (!c || !s || s.z < 0.1) {
      this.rest.setAttribute('d', '');
      return this.hurtRing.setAttribute('d', '');
    }
    const r = Math.max(16, (w.radius(c) * 1.35 * innerHeight) / (2 * Math.tan((camera.fov * Math.PI) / 360) * s.z)), a = Math.min(0.9999, k) * Math.PI * 2;
    this.hurtRing.setAttribute('d', `M${(s.x - r).toFixed(1)} ${s.y.toFixed(1)}a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(2 * r).toFixed(1)} 0a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(-2 * r).toFixed(1)} 0`);
    this.rest.setAttribute('d', `M${s.x.toFixed(1)} ${(s.y - r).toFixed(1)}A${r.toFixed(1)} ${r.toFixed(1)} 0 ${a > Math.PI ? 1 : 0} 1 ${(s.x + Math.sin(a) * r).toFixed(1)} ${(s.y - Math.cos(a) * r).toFixed(1)}`);
  }

  private drop(at: THREE.Vector3, ground: number, camera: THREE.PerspectiveCamera): string {
    const a = this.project(at, camera).clone(), b = this.project(v.set(at.x, ground, at.z), camera);
    return a.z > 0.1 && b.z > 0.1 ? `M${a.x.toFixed(1)} ${a.y.toFixed(1)}L${b.x.toFixed(1)} ${b.y.toFixed(1)}` : '';
  }
  private closest(w: World): World['finds'][number] | null {
    return w.finds.filter((f) => f.going === undefined && !w.happenings?.now.some((e) => e.find === f)).sort((a, b) => w.dist(a, w.you) - w.dist(b, w.you))[0] ?? null;
  }
  /** Shows where the next step is waiting and what else there is to find, or in which direction. */
  private lead(w: World, camera: THREE.PerspectiveCamera, unwrap: Unwrap, inside: (p: THREE.Vector3) => boolean, right: number, bottom: number): void {
    if ((this.measured -= 1) <= 0) {
      this.measured = 30;
      const box = (el: Element) => el.getBoundingClientRect(), low = Math.max(0, ...[...this.news.el.children].map((el) => box(el).bottom));
      // Moves the messages, so it comes before they are measured.
      if (low !== this.low) this.el.style.setProperty('--low', `${((this.low = low) / uiScale()).toFixed(0)}px`);
      // The round map takes the room that the goals leave.
      const room = (box(this.map.el).bottom - box(this.goals.el).bottom) / uiScale() - 72, disc = room < 112 ? 0 : Math.min(208, Math.floor(room));
      if (disc !== this.disc) {
        this.disc = disc;
        this.map.el.classList.toggle('shut', !disc);
        this.map.el.style.setProperty('--disc', `${disc}px`);
      }
      this.boxes = [...this.news.el.children, this.goals.el, ...this.map.el.children, this.who.parentElement!, this.skills.el, this.clan.el, ...this.notes.children].map(box).filter((r) => r.width && r.height);
    }
    const top = Math.max(0.13 * innerHeight + 76 * uiScale(), this.low + 74 * uiScale()), taken: Pointer[] = [];
    const k = uiScale(), free = (x: number, y: number) => !this.boxes.some((r) => x > r.left - 46 * k && x < r.right + 46 * k && y > r.top - 30 * k && y < r.bottom + 46 * k) && !taken.some((q) => Math.abs(q.x - x) < 62 * k && Math.abs(q.y - y) < 60 * k);
    const point = (q: Pointer, to: { x: number; y: number; z: number } | null, text = to ? metres(w.dist(w.you, to) * w.lineage.unit) : '') => {
      const p = to && this.project(unwrap(to, v), camera).clone();
      q.show(p, text, { inside: !!p && inside(p), top, right, bottom, free });
      if (to) taken.push(q);
    };
    point(this.way, wayOn(w));
    const e = pressing(w).find((q) => !q.kind.everywhere && !(q.met && !q.kind.hunters));
    if (e) {
      const bad = e.kind.omen === 'bad';
      this.event.el.classList.toggle('bad', bad);
      this.eventRest.style.strokeDasharray = ring(12.5, left(e));
      this.eventSign.setAttribute('d', bad ? WARNING : STAR);
    }
    point(this.event, e ? { x: e.x, y: e.y + (e.kind.hunters ? (w.stage.micro ? e.who[0]!.size * 1.4 : e.who[0]!.size * 0.3) : e.kind.rise ? 0 : w.traits.size * 0.8), z: e.z } : null);
    const q = w.rivals?.clans.find((c) => c.met);
    if (q) this.rival.el.classList.toggle('bad', w.rivals!.odds(q) > 1.05);
    point(this.rival, q ? { x: q.x, y: q.y + w.traits.size * (1.2 + 2.2 * Math.cbrt(q.all.length)), z: q.z } : null, q && `${q.all.length} rivals, ${w.family.length} of you`);
    // One thing at a time: the next step comes first.
    const calm = !w.deeds.some((d) => d.progress < 1), s = calm ? hidden(w)[0] : undefined;
    point(this.unknown, s && !s.hard ? { x: s.site.x, y: s.site.y + (w.stage.micro ? 5 : w.traits.size * 0.6), z: s.site.z } : null);
    const f = calm ? this.closest(w) : null;
    point(this.gene, f && { x: f.x, y: f.y + (w.stage.micro ? 4 : w.traits.size * 0.22), z: f.z });
  }

  private label(label: Label | null, x: number, y: number): void {
    const on = !!label && (!!label.name || !!label.text);
    this.tip.hidden = !on;
    if (!on) return;
    const key = `${label.name}|${label.text}|${label.tone}`;
    if (key !== this.tipKey) {
      this.tipKey = key;
      fill(this.tip, label.name ? h('b', { class: label.latin ? 'latin' : '' }, label.name) : null, label.text ? h('span', { class: label.tone }, label.text) : null);
    }
    const flip = x > innerWidth - 270;
    this.tip.style.transform = `translate(${(x + (flip ? -16 : 18)).toFixed(0)}px, ${(y + 16).toFixed(0)}px)${flip ? ' translateX(-100%)' : ''}`;
  }

  update(w: World, b: Behaviour, camera: THREE.PerspectiveCamera, at: THREE.Vector3, unwrap: Unwrap, o: { rate: number; cam: CameraMode; yaw: number; hit: Hit | null; label: Label | null; x: number; y: number; dt: number }): void {
    this.el.classList.toggle('asking', this.pie.open);
    this.gauges(w);
    this.goals.update();
    if (this.run) {
      this.clan.update(w, this.run);
      this.coach.update(w, this.run, o.dt);
    }
    this.orders(w, b, o.rate, o.cam);
    this.skills.update(w, b);
    const next = w.deeds[0]?.t.deed;
    this.depth.update(w, b.hand?.y ?? b.depth ?? (b.order?.kind === 'go' ? b.order.y : null), next?.kind === 'rise' ? next.height : null, o.dt);
    if (this.news.update(w, b)) this.measured = 0;
    this.marks(w, b, camera, at, unwrap, o.hit, o.label);
    this.label(o.label, o.x, o.y);
    this.map.update(w, b, o.yaw, camera.aspect, o.dt);

    // A scale bar, as on every micrograph.
    const dist = Math.max(0.01, camera.position.distanceTo(at));
    const mpp = (w.lineage.unit * 2 * Math.tan((camera.fov * Math.PI) / 360) * dist) / innerHeight;
    const want = mpp * 120, p10 = 10 ** Math.floor(Math.log10(want));
    const nice = [5, 2, 1].find((k) => k * p10 <= want)! * p10;
    this.scale.style.width = `${(nice / mpp).toFixed(1)}px`;
    this.scale.firstElementChild!.textContent = metres(nice);
  }

  /** A moment to remember, large and on top of everything else there is to read. */
  celebrate(o: { sign: Node; name: string; text: string; more?: string | null; tint?: string }, seconds = 5.5): void {
    this.notes.querySelector('.feat')?.remove();
    const el = h('div', { class: 'feat', style: { '--f': o.tint ?? 'var(--good)' } }, h('i', { class: 'bead' }, o.sign), h('div', {}, h('b', {}, o.name), h('span', {}, o.text), o.more ? h('span', { class: 'extra' }, o.more) : null));
    this.notes.prepend(el);
    this.measured = 0;
    setTimeout(() => el.classList.add('gone'), seconds * 1000);
    setTimeout(() => el.remove(), seconds * 1000 + 500);
  }

  /** Species seen for the first time, in one message however many there are. */
  sight(name: string): void {
    const old = this.notes.querySelector('.firsts:not(.gone)');
    this.firsts = old ? [...this.firsts, name] : [name];
    old?.remove();
    this.note(`First sight: ${list(this.firsts)}`, 'plain', 4.5);
    this.notes.lastElementChild!.classList.add('firsts');
  }
  private firsts: string[] = [];

  note(text: string, kind: 'plain' | 'warn' | 'good' = 'plain', seconds = 5, act?: { label: string; run: () => void }): void {
    for (const n of Array.from(this.notes.children)) if (n.firstChild?.textContent === text && !n.classList.contains('gone')) return;
    const n = h('p', { class: kind }, h('span', {}, text), act ? h('button', { type: 'button', onclick: () => { act.run(); n.remove(); } }, act.label) : null);
    this.notes.append(n);
    this.measured = 0;
    for (const old = this.notes.getElementsByTagName('p'); old.length > 3; ) old[0]!.remove();
    setTimeout(() => n.classList.add('gone'), seconds * 1000);
    setTimeout(() => n.remove(), seconds * 1000 + 500);
  }

  hit(tint: THREE.Color, k: number): void {
    this.flash.style.background = `radial-gradient(ellipse at center, transparent 45%, rgb(${Math.round(tint.r * 255)} ${Math.round(tint.g * 255)} ${Math.round(tint.b * 255)}) 140%)`;
    this.flash.style.opacity = Math.min(0.85, k).toFixed(2);
  }
}
