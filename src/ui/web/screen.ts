/**
 * The web of DNA on the whole screen. Between generations it is where the mutations that turned up are put to use,
 * at any other time it is there to look around and to set a goal.
 */
import { ABILITIES } from '../../sim/abilities';
import { CLASSES, classOf, classTo } from '../../sim/classes';
import { blockedBy, isClosed } from '../../sim/genome';
import { FAMILIES, FAMILY_IDS, familyOf, forecast, included, ROOTS, stageNo, treeOf, whole, type Family, type Line } from '../../sim/heritage';
import { ENDINGS, LINEAGES, type EndingId } from '../../sim/lineages';
import { aimOf, lettersOf, mutation, openRoads, roadsClosedBy, take, type Run } from '../../sim/run';
import { STAGES } from '../../sim/stages';
import type { Fx, Traits } from '../../sim/traits';
import { TREES, type LineageId } from '../../sim/trees';
import { THEMES, type Ring, type Spot } from '../../sim/web/build';
import { circuits, formOf, holds, isLetter, journey, keyOf, lengthOf, nextSteps, route, WEB, type Journey } from '../../sim/web/rules';
import { Is, standing, wayOf, type Standing } from '../../sim/web/standing';
import { fill, h, uiScale, type Child } from '../dom';
import { endGlyph, glyph } from '../glyphs';
import { icon } from '../icons';
import { bequest, chip, HUE, laterOn, lineAt, list } from '../line';
import { price } from '../skills';
import { ago } from '../time';
import { LEAST, Mark, Painter, type Lens } from './painter';
import { changes, effect, KIND, many, strand } from './words';

export interface WebHooks {
  /** Show this body in the window of the panel. */
  preview(genome: readonly string[], small: readonly Fx[]): void;
  /** Hand the genome on with these changes, in this order. */
  live(steps: string[]): void;
  close(): void;
  /** Take the next great step now, with the body that is alive. */
  leave(): void;
  aim(key: string | null): void;
  sound(what: 'tick' | 'take' | 'back'): void;
}
type Phenotype = (genome: readonly string[], small?: readonly Fx[]) => Traits;

const LIST = [...WEB.spots.values()], NAMED = LIST.filter((s) => s.tier !== 'letter');
const X = LIST.map((s) => s.x), Y = LIST.map((s) => s.y), BOX = { x0: Math.min(...X) - 90, x1: Math.max(...X) + 90, y0: Math.min(...Y) - 90, y1: Math.max(...Y) + 110 };
const CLOSEST = 2.6;
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const endOf = (s: Spot) => ENDINGS[LINEAGES[s.lineage].transitions.find((t) => t.id === s.id)!.ending as EndingId];

/** Which side of a gene has room for its name: below, above, right or left. */
const SIDES = [[0, 1], [0, -1], [1, 0], [-1, 0]] as const;
const beside = new Map<string, number>();
/** Spots, strands and other names in the way, tried out once for all genes at the size they are first seen in. */
function makeRoom(): void {
  const dots = LIST.map((s) => [s.x, s.y, s.r + 3] as const), taken: [number, number, number, number][] = [];
  for (const { curve: c } of WEB.bonds) for (let i = 1; i < 12; i++) {
    const t = i / 12, u = 1 - t, at = (k: number) => u * u * u * c[k]! + 3 * u * u * t * c[k + 2]! + 3 * u * t * t * c[k + 4]! + t * t * t * c[k + 6]!;
    dots.push([at(0), at(1), 5]);
  }
  const box = (s: Spot, side: number, wide: number, high: number): [number, number, number, number] => {
    const [ax, ay] = SIDES[side]!, x = s.x + ax * (s.r + 7 + wide / 2), y = s.y + ay * (s.r + 5 + high / 2);
    return [x - wide / 2, y - high / 2, x + wide / 2, y + high / 2];
  };
  const size = (s: Spot, em: number): [number, number] => {
    const n = nameOf(s).length;
    return n > 17 ? [n * 0.56 * em * 0.56, em * 2.3] : [n * em * 0.56, em * 1.15];
  };
  for (const s of NAMED) if (s.tier !== 'gene') taken.push(box(s, 0, ...size(s, 14)));
  for (const s of NAMED) if (s.tier === 'gene') {
    const [w, hgt] = size(s, 12), costs = SIDES.map((_, side) => {
      const b = box(s, side, w, hgt);
      let sum = side * 6;
      for (const [x, y, r] of dots) {
        const dx = Math.max(b[0] - x, 0, x - b[2]), dy = Math.max(b[1] - y, 0, y - b[3]);
        if (dx * dx + dy * dy < r * r) sum += r > 5 ? 30 : 7;
      }
      for (const q of taken) if (b[0] < q[2] && b[2] > q[0] && b[1] < q[3] && b[3] > q[1]) sum += 60;
      return sum;
    }), best = costs.indexOf(Math.min(...costs));
    beside.set(s.key, best);
    taken.push(box(s, best, w, hgt));
  }
}

/** What a spot is called. */
export function nameOf(s: Spot): string {
  if (s.tier === 'letter') return effect(s.letter!, LINEAGES[s.lineage]);
  if (s.tier === 'form') return LINEAGES[s.lineage].name;
  if (s.tier === 'end') return classTo(s.lineage, s.id)!.becomes;
  return mutation(s.lineage, s.id).name;
}

export class WebScreen {
  readonly el: HTMLElement;
  /** Lies behind the world, which is only a window in the panel while the web is open. */
  readonly canvas = h('canvas', { class: 'webcanvas', hidden: true, 'aria-hidden': 'true' });
  private painter: Painter | null = null;
  private readonly names = h('div', { class: 'names' });
  private readonly hits = h('div', { class: 'hits' });
  private readonly tip = h('div', { class: 'spottip', hidden: true });
  private readonly sky = h('div', { class: 'sky', tabindex: '-1', role: 'group', 'aria-label': 'The web of DNA. Arrow keys go from spot to spot, Enter takes one, Backspace gives the last one back.' }, this.names, this.hits);
  private readonly stock = h('div', { class: 'stock', 'aria-live': 'polite' });
  private readonly query = h('input', { type: 'search', placeholder: 'Search the web', 'aria-label': 'Search the web', spellcheck: 'false' });
  private readonly count = h('span', { class: 'hitcount' });
  private readonly kin = h('ul', { class: 'kin' });
  private readonly body = h('div', { class: 'body' });
  private readonly text = h('div', { class: 'text' });
  private readonly acts = h('div', { class: 'acts' });
  private readonly side = h('section', { class: 'side' }, this.body, this.text, this.acts);
  private readonly labels = new Map<string, HTMLElement>();

  /** Pixels per real pixel: follows the settings. */
  ratio = 1;
  private run!: Run;
  /** The line with the steps the player is trying out. */
  private draft!: Run;
  private steps: string[] = [];
  private free = new Map<string, string>();
  private pheno!: Phenotype;
  private choosing = true;
  private gained: readonly string[] = [];
  private at!: Standing;
  private picked: string | null = null;
  private under: string | null = null;
  private ring: Ring | null = null;
  private family: Family | null = null;
  private lens: Lens = { x: 0, y: 0, zoom: 1 };
  private goal: Lens = { x: 0, y: 0, zoom: 1 };
  /** While zooming, the point of the web that stays under the pointer. */
  private anchor: { px: number; py: number; x: number; y: number } | null = null;
  private drag: { x: number; y: number; moved: boolean; id: number } | null = null;
  private time = 0;
  private stale = true;
  private hintGone = false;

  constructor(private readonly hooks: WebHooks) {
    const tool = (label: string, text: string, run: () => void, key = '') => h('button', { type: 'button', 'aria-label': label, title: `${label}${key ? ` (${key})` : ''}`, onclick: run }, text);
    this.el = h('div', { class: 'web', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Your DNA' }, this.sky, this.stock,
      h('div', { class: 'tools' }, this.kin, h('div', { class: 'row' },
        tool('Closer', '+', () => this.zoom(1.5), '+'), tool('Further away', '−', () => this.zoom(1 / 1.5), '−'),
        tool('Go to where you are', 'You', () => this.home(), 'Home'), tool('See the whole web', 'Everything', () => this.whole(), 'End'), this.query, this.count)), this.tip, this.side);
    makeRoom();
    for (const s of NAMED) {
      const c = s.tier === 'class' ? CLASSES[s.lineage]!.find((k) => k.sign === s.id)! : null;
      const l = h('span', { class: s.tier }, h('b', {}, c?.name ?? nameOf(s)), s.tier === 'form' ? h('small', {}, ago(STAGES[LINEAGES[s.lineage].stage].from)) : c ? h('small', {}, nameOf(s)) : null);
      this.labels.set(s.key, l);
      this.names.append(l);
    }
    this.sky.addEventListener('pointerdown', (e) => this.down(e));
    this.sky.addEventListener('pointermove', (e) => this.move(e));
    this.sky.addEventListener('pointerup', (e) => this.up(e));
    this.sky.addEventListener('pointercancel', () => (this.drag = null));
    this.sky.addEventListener('pointerleave', () => this.hover(null, null));
    this.sky.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.zoom(Math.exp(-Math.sign(e.deltaY) * Math.min(120, Math.abs(e.deltaMode ? e.deltaY * 33 : e.deltaY)) * 0.0022), e.clientX, e.clientY);
    }, { passive: false });
    this.sky.addEventListener('contextmenu', (e) => e.preventDefault());
    // With the mouse, the spot under the pointer counts. A click without one comes from the keyboard.
    this.hits.addEventListener('click', (e) => {
      const key = (e.target as HTMLElement).closest<HTMLElement>('[data-key]')?.dataset.key;
      if (key && e.detail === 0) this.press(key);
    });
    this.el.addEventListener('keydown', (e) => this.key(e));
    this.query.addEventListener('input', () => this.search());
    // The graphics card can drop everything at any time. The names and buttons still work until it is back.
    this.canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      this.painter = null;
    });
    this.canvas.addEventListener('webglcontextrestored', () => {
      this.prepare();
      if (this.isOpen) this.mark(true);
    });
  }

  /** Gets the drawings ready. Takes a moment, so it is better done before anyone waits for it. */
  prepare(): void {
    try {
      this.painter ??= new Painter(this.canvas);
    } catch (e) {
      console.warn(e);
    }
  }

  // --- opening and closing ------------------------------------------------------------------------

  open(run: Run, phenotype: Phenotype, choosing: boolean, gained: readonly string[] = []): void {
    Object.assign(this, { run, pheno: phenotype, choosing, gained, steps: [], picked: null, under: null, ring: null, family: null });
    this.query.value = '';
    this.prepare();
    if (!this.canvas.isConnected) document.body.prepend(this.canvas);
    this.canvas.hidden = false;
    this.replay();
    this.change(true);
    requestAnimationFrame(() => {
      this.home(true);
      this.sky.focus({ preventScroll: true });
    });
  }
  close(): void {
    this.canvas.hidden = true;
  }
  get isOpen(): boolean {
    return !this.canvas.hidden;
  }
  /** The window has a new size. */
  fit(): void {
    this.stale = true;
  }
  /** The part of the window left free for the living body, in pixels. */
  stage(): { x: number; y: number; w: number; h: number } {
    const r = this.body.getBoundingClientRect();
    return { x: r.x, y: r.y, w: Math.max(80, r.width), h: Math.max(80, r.height) };
  }

  // --- trying things out ----------------------------------------------------------------------------

  /** Goes through the steps again from the beginning. Those that no longer hang together fall out. */
  private replay(): void {
    const d = structuredClone(this.run), kept: string[] = [];
    this.free.clear();
    for (const id of this.steps) {
      if (holds(d, id)) continue;
      try {
        const more = take(d, id);
        if (more) this.free.set(more, id);
        kept.push(id);
      } catch {
        /* What it was joined to has been given back. */
      }
    }
    this.steps = kept;
    this.draft = d;
  }
  private takeAll(ids: readonly string[]): void {
    this.steps.push(...ids);
    this.replay();
    this.hintGone = true;
    this.hooks.sound('take');
    this.change();
  }
  private giveBack(id: string): void {
    // A gene that came along for free goes with the one that brought it.
    const what = this.free.get(id) ?? id;
    this.steps = this.steps.filter((x) => x !== what);
    this.replay();
    this.hooks.sound('back');
    this.change();
  }
  private get here(): LineageId {
    return this.run.lineage;
  }
  /** Something that can be taken in the body plan the line has now. */
  private inPlay(s: Spot): boolean {
    return s.lineage === this.here && (s.tier === 'letter' || s.tier === 'gene' || s.tier === 'class');
  }

  /** The way from the line as it is now to a spot. */
  private wayTo(key: string): Journey | null {
    const s = WEB.spots.get(key)!;
    if (this.inPlay(s)) {
      if (holds(this.draft, s.id)) return null;
      const steps = route(this.draft, s.id);
      return steps ? { laps: [{ lineage: s.lineage, has: [...this.draft.genome, ...this.draft.letters], steps }], shut: null } : null;
    }
    return journey(this.draft, key);
  }

  /** A click on a spot, or Enter. */
  private press(key: string): void {
    const s = WEB.spots.get(key)!;
    this.picked = key;
    if (this.choosing && this.inPlay(s)) {
      if (this.steps.includes(s.id) || this.free.has(s.id)) return this.giveBack(s.id);
      const steps = holds(this.draft, s.id) ? null : route(this.draft, s.id);
      if (steps?.length && steps.length <= this.draft.points) return this.takeAll(steps);
    }
    this.hooks.sound('tick');
    this.change();
  }
  private setGoal(key: string | null): void {
    this.run.aim = key;
    this.draft.aim = key;
    this.hooks.aim(key);
    this.hooks.sound('tick');
    this.change();
  }

  // --- what is shown -----------------------------------------------------------------------------------

  /** Something is different: work everything out again and show it. */
  private change(quiet = false): void {
    this.at = standing(this.draft, this.run);
    this.mark(quiet);
    this.drawStock();
    this.drawFamilies();
    this.drawHits();
    this.drawSide();
    this.hover(this.under, this.ring);
    this.hooks.preview(this.draft.genome, lettersOf(this.draft));
  }

  private matches(s: Spot, q: string): boolean {
    const m = s.tier === 'gene' || s.tier === 'class' ? mutation(s.lineage, s.id) : null, c = s.tier === 'class' ? CLASSES[s.lineage]!.find((k) => k.sign === s.id) : null;
    const text = [nameOf(s), s.family ? FAMILIES[s.family].name : '', m?.gain, m?.cost, c?.name, c?.becomes, s.tier === 'end' ? endOf(s).living : ''].join(' ').toLowerCase();
    return text.includes(q);
  }
  private found: Spot[] = [];
  private mark(quiet = false): void {
    const q = this.query.value.trim().toLowerCase(), looking = q.length > 1 || !!this.family;
    this.found = !looking ? [] : LIST.filter((s) => (this.family ? s.family === this.family : this.matches(s, q)));
    this.count.textContent = q.length > 1 ? many(this.found.length, 'spot') : '';
    const hit = new Set(this.found.map((s) => s.key)), focus = this.under ?? this.picked ?? this.run.aim, done = new Set(circuits(this.draft)), past = new Map(whole(this.draft).map((p) => [p.lineage, p]));
    const journeyTo = focus && focus !== formOf(this.here) ? this.wayTo(focus) : null;
    const way = journeyTo ? wayOf(journeyTo.laps, focus!) : [];
    this.painter?.set({
      at: this.at, way,
      marks: (s) => (s.key === this.picked ? Mark.picked : 0) + (s.key === this.under ? Mark.under : 0) + (looking && hit.has(s.key) ? Mark.found : 0) + (looking && !hit.has(s.key) && s.tier !== 'form' ? Mark.dim : 0),
      ring: (r) => {
        if (done.has(r)) return 1;
        const p = past.get(r.lineage);
        return p ? r.letters.filter((id) => p.letters?.includes(id)).length / 6 : 0;
      },
      light: (l) => (l === this.here ? 1 : past.has(l) ? 0.8 : this.at.reach.has(l) ? 0.62 : 0.14),
    }, quiet);
    this.stale = true;
  }

  private drawStock(): void {
    const n = this.draft.points, aim = this.run.aim ? WEB.spots.get(this.run.aim) : null, way = aim ? this.wayTo(aim.key) : null, got = !!aim && this.inPlay(aim) && holds(this.draft, aim.id);
    fill(this.stock,
      h('p', { class: `purse ${n ? '' : 'empty'}` }, h('b', {}, n), h('span', {}, `${n === 1 ? 'mutation' : 'mutations'} ${this.choosing ? 'to use' : 'saved up'}`)),
      aim ? h('p', { class: 'goal' }, h('button', { type: 'button', class: 'link', title: 'Go there', onclick: () => this.flyTo(aim) }, `Your goal: ${this.lower(nameOf(aim), aim)}`),
        h('span', {}, got ? 'You have it.' : way ? `${many(lengthOf(way.laps), 'mutation')} away${way.laps.length > 1 ? `, ${many(way.laps.length - 1, 'body plan')} from here` : ''}.` : 'Out of reach by now.'),
        h('button', { type: 'button', class: 'link', onclick: () => this.setGoal(null) }, 'Forget it')) : null,
      !this.hintGone && this.choosing && !this.run.genome.length && !this.run.letters.length && !this.run.path.length ? h('p', { class: 'hint' }, 'Drag to look around, scroll to come closer. Click a glowing spot to take it.') : null);
  }
  private lower(name: string, s: Spot): string {
    return s.tier === 'form' || s.tier === 'end' || /^[A-Z]{2}|^DNA/.test(name) ? name : name.replace(/^./, (c) => c.toLowerCase());
  }

  /** Every family with what the line has of it. A click shows where the rest is. */
  private drawFamilies(): void {
    const all = whole(this.draft), n = (f: Family) => all.reduce((sum, p) => sum + p.genome.slice(p.born ?? 0).filter((id) => familyOf(p.lineage, id) === f).length + (p.letters ?? []).filter((id) => WEB.spots.get(keyOf(p.lineage, id))?.family === f).length, 0);
    fill(this.kin, FAMILY_IDS.map((f) => h('li', {}, h('button', {
      type: 'button', 'aria-pressed': String(this.family === f), title: `${FAMILIES[f].name}: ${FAMILIES[f].what} Click to see where they are.`, 'aria-label': `${FAMILIES[f].name}, ${n(f)}`, style: { '--f': HUE[f] },
      onclick: () => {
        this.family = this.family === f ? null : f;
        this.query.value = '';
        this.hooks.sound('tick');
        this.mark();
        this.drawFamilies();
      },
    }, chip(f), h('span', {}, FAMILIES[f].name), h('b', {}, n(f))))));
  }

  /** Real buttons over everything one mutation can buy, for the keyboard and for screen readers. */
  private drawHits(): void {
    const was = (document.activeElement as HTMLElement | null)?.dataset?.key, list = [...nextSteps(this.draft), ...this.steps];
    fill(this.hits, list.map((id) => {
      const s = WEB.spots.get(keyOf(this.here, id))!, mine = this.steps.includes(id);
      return h('button', { type: 'button', 'data-key': s.key, 'data-id': id, class: mine ? 'mine' : '', 'aria-pressed': String(mine), 'aria-label': `${nameOf(s)}${s.family ? `, ${FAMILIES[s.family].name}` : ''}${mine ? ', taken' : ''}` });
    }));
    if (was) (this.hits.querySelector<HTMLElement>(`[data-key="${CSS.escape(was)}"]`) ?? this.sky).focus({ preventScroll: true });
    this.stale = true;
  }

  // --- pointer and keys -----------------------------------------------------------------------------------

  private toWeb(px: number, py: number): { x: number; y: number } {
    return { x: this.lens.x + (px - innerWidth / 2) / this.lens.zoom, y: this.lens.y + (py - innerHeight / 2) / this.lens.zoom };
  }
  /** How large a spot is drawn, in the web's own units. */
  private radius(s: Spot): number {
    return Math.max(s.r, LEAST[s.tier] / this.lens.zoom);
  }
  private spotAt(px: number, py: number): Spot | null {
    const p = this.toWeb(px, py), slop = 7 / this.lens.zoom;
    let best: Spot | null = null, least = Infinity;
    for (const s of LIST) {
      const d = Math.hypot(s.x - p.x, s.y - p.y) - this.radius(s);
      if (d < slop && d < least) {
        best = s;
        least = d;
      }
    }
    return best;
  }
  private ringAt(px: number, py: number): Ring | null {
    const p = this.toWeb(px, py);
    return WEB.rings.find((r) => Math.hypot(r.x - p.x, r.y - p.y) < r.r * 0.6) ?? null;
  }
  private down(e: PointerEvent): void {
    if (e.button > 2) return;
    this.drag = { x: e.clientX, y: e.clientY, moved: false, id: e.pointerId };
    this.anchor = null;
  }
  private move(e: PointerEvent): void {
    const d = this.drag;
    if (!d) {
      const s = this.spotAt(e.clientX, e.clientY);
      return this.hover(s?.key ?? null, s ? null : this.ringAt(e.clientX, e.clientY));
    }
    if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 5) return;
    if (!d.moved) {
      d.moved = true;
      this.sky.setPointerCapture(d.id);
      this.hover(null, null);
      this.sky.classList.add('moving');
    }
    this.goal.x -= (e.clientX - d.x) / this.lens.zoom;
    this.goal.y -= (e.clientY - d.y) / this.lens.zoom;
    this.goal.zoom = this.lens.zoom;
    this.clamp();
    Object.assign(this.lens, this.goal);
    d.x = e.clientX;
    d.y = e.clientY;
    this.stale = true;
  }
  private up(e: PointerEvent): void {
    const d = this.drag;
    this.drag = null;
    this.sky.classList.remove('moving');
    if (!d || d.moved || e.button !== 0) return;
    const s = this.spotAt(e.clientX, e.clientY);
    if (s) this.press(s.key);
    else if (this.picked) {
      this.picked = null;
      this.change();
    }
  }
  private hover(key: string | null, ring: Ring | null): void {
    const same = key === this.under && ring === this.ring;
    this.under = key;
    this.ring = ring;
    this.sky.classList.toggle('onspot', !!key);
    if (!same) this.mark();
    this.drawTip();
  }
  private key(e: KeyboardEvent): void {
    const typing = e.target === this.query;
    if (typing) {
      if (e.key === 'Escape') {
        this.query.value = '';
        this.search();
        this.sky.focus({ preventScroll: true });
      } else if (e.key === 'Enter' && this.found.length) {
        const i = this.found.findIndex((s) => s.key === this.picked), s = this.found[(i + 1) % this.found.length]!;
        this.picked = s.key;
        this.flyTo(s);
        this.change();
      }
      return;
    }
    const at = e.target as HTMLElement, turn = { ArrowRight: 0, ArrowDown: 1, ArrowLeft: 2, ArrowUp: 3 }[e.key];
    if (turn !== undefined) this.step((turn * Math.PI) / 2);
    else if (e.key === 'Enter' && !at.closest('button') && this.picked) this.press(this.picked);
    else if (e.key === 'Backspace' && this.steps.length) this.giveBack(this.steps.at(-1)!);
    else if (e.key === '+' || e.key === '=') this.zoom(1.35);
    else if (e.key === '-') this.zoom(1 / 1.35);
    else if (e.key === 'Home') this.home();
    else if (e.key === 'End') this.whole();
    else if (e.key === 'Escape' && this.choosing && this.picked) {
      this.picked = null;
      this.change();
    } else return;
    e.preventDefault();
  }
  /** To the neighbour that lies that way. */
  private step(way: number): void {
    const from = WEB.spots.get(this.picked ?? (document.activeElement as HTMLElement | null)?.dataset?.key ?? formOf(this.here))!;
    const lean = (s: Spot) => Math.cos(Math.atan2(s.y - from.y, s.x - from.x) - way), near = (WEB.near.get(from.key) ?? []).map((k) => WEB.spots.get(k)!).filter((s) => lean(s) > 0.5);
    const next = near.sort((a, b) => lean(b) - lean(a))[0] ?? LIST.filter((s) => s !== from && lean(s) > 0.75).sort((a, b) => Math.hypot(a.x - from.x, a.y - from.y) - Math.hypot(b.x - from.x, b.y - from.y))[0];
    if (!next) return;
    this.picked = next.key;
    this.hooks.sound('tick');
    this.change();
    this.sky.focus({ preventScroll: true });
    // Follow it, but only if it leaves the middle of the picture.
    const r = this.room(), px = (next.x - this.goal.x) * this.goal.zoom + innerWidth / 2, py = (next.y - this.goal.y) * this.goal.zoom + innerHeight / 2;
    if (px < r.x + r.w * 0.2 || px > r.x + r.w * 0.8 || py < r.h * 0.2 || py > r.h * 0.8) this.look(next.x, next.y, this.goal.zoom);
  }
  private search(): void {
    this.family = null;
    this.mark();
    this.drawFamilies();
  }

  // --- the lens ---------------------------------------------------------------------------------------------

  /** What the panel leaves free. */
  private room(): { x: number; w: number; h: number } {
    const r = this.sky.getBoundingClientRect();
    return r.width ? { x: r.left, w: r.width, h: innerHeight } : { x: 0, w: innerWidth * 0.75, h: innerHeight };
  }
  private look(x: number, y: number, zoom: number, now = false): void {
    const r = this.room();
    this.anchor = null;
    this.goal = { x: x + (innerWidth / 2 - r.x - r.w / 2) / zoom, y, zoom };
    this.clamp();
    if (now || still()) this.lens = { ...this.goal };
    this.stale = true;
  }
  private clamp(): void {
    const g = this.goal;
    g.zoom = Math.min(CLOSEST, Math.max(this.least(), g.zoom));
    const r = this.room(), off = (innerWidth / 2 - r.x - r.w / 2) / g.zoom;
    g.x = Math.min(BOX.x1 + off, Math.max(BOX.x0 + off - 400, g.x));
    g.y = Math.min(BOX.y1, Math.max(BOX.y0, g.y));
  }
  /** Zoomed out this far, everything is on screen. */
  private least(): number {
    const r = this.room();
    return Math.min(r.w / (BOX.x1 - BOX.x0), r.h / (BOX.y1 - BOX.y0));
  }
  home(now = false): void {
    const s = WEB.spots.get(formOf(this.here))!, r = this.room();
    this.look(s.x, s.y, Math.min(1.25, Math.min(r.w, r.h) / 830), now);
  }
  private whole(): void {
    // The families stand on the left, so the web moves over as far as there is room.
    const z = this.least(), r = this.room(), free = r.w - (BOX.x1 - BOX.x0) * z, left = this.kin.getBoundingClientRect().right - r.x;
    this.look((BOX.x0 + BOX.x1) / 2 - Math.max(0, Math.min(free, left) - free / 2) / z, (BOX.y0 + BOX.y1) / 2, z);
  }
  private flyTo(s: Spot): void {
    this.look(s.x, s.y, Math.max(0.8, Math.min(1.4, this.lens.zoom)));
  }
  private zoom(by: number, px?: number, py?: number): void {
    const r = this.room(), at = px === undefined || py === undefined ? [r.x + r.w / 2, r.h / 2] as const : [px, py] as const;
    const p = this.anchor && Math.hypot(this.anchor.px - at[0], this.anchor.py - at[1]) < 3 ? this.anchor : { px: at[0], py: at[1], ...this.toWeb(at[0], at[1]) };
    this.goal.zoom = Math.min(CLOSEST, Math.max(this.least(), this.goal.zoom * by));
    this.goal.x = p.x - (p.px - innerWidth / 2) / this.goal.zoom;
    this.goal.y = p.y - (p.py - innerHeight / 2) / this.goal.zoom;
    this.anchor = p;
    if (still()) this.lens = { ...this.goal };
    this.stale = true;
  }

  /** One picture. */
  paint(dt: number): void {
    if (this.canvas.hidden) return;
    const { lens, goal, anchor } = this, k = 1 - Math.exp(-dt * 11), quiet = still();
    this.time += quiet ? 0 : dt;
    if (Math.abs(goal.zoom / lens.zoom - 1) > 0.0005 || Math.hypot(goal.x - lens.x, goal.y - lens.y) * lens.zoom > 0.05) {
      lens.zoom *= (goal.zoom / lens.zoom) ** k;
      if (anchor) {
        lens.x = anchor.x - (anchor.px - innerWidth / 2) / lens.zoom;
        lens.y = anchor.y - (anchor.py - innerHeight / 2) / lens.zoom;
      } else {
        lens.x += (goal.x - lens.x) * k;
        lens.y += (goal.y - lens.y) * k;
      }
      this.stale = true;
    }
    this.painter?.draw(lens, innerWidth, innerHeight, this.ratio, this.time);
    if (this.stale) this.place();
  }
  /** Puts names, buttons and the tip where their spots are. */
  private place(): void {
    this.stale = false;
    const { lens } = this, W = innerWidth, H = innerHeight, at = (s: Spot) => [(s.x - lens.x) * lens.zoom + W / 2, (s.y - lens.y) * lens.zoom + H / 2] as const, ui = uiScale();
    // Everything is read before anything is written, so that the page is laid out once.
    const sky = this.sky.getBoundingClientRect(), ox = sky.left, wide = this.tip.offsetWidth, high = this.tip.offsetHeight, close = lens.zoom > 0.9 * ui, fair = lens.zoom > 0.72 * ui;
    this.names.classList.toggle('far', lens.zoom < 0.5);
    this.names.classList.toggle('distant', lens.zoom < 0.3);
    for (const s of NAMED) {
      const el = this.labels.get(s.key)!, [x, y] = at(s), on = (s.tier !== 'gene' || close || (fair && s.lineage === this.here)) && x > -120 && x < sky.right + 120 && y > -60 && y < H + 60;
      if (el.hidden === on) el.hidden = !on;
      if (!on) continue;
      const st = this.at.spots.get(s.key)!, state = st === Is.closed ? 'is-closed' : st === Is.later ? '' : 'is-lit';
      if (s.tier === 'gene') {
        const side = beside.get(s.key)!, [ax, ay] = SIDES[side]!, r = this.radius(s) * lens.zoom;
        el.style.transform = `translate(${(x - ox + ax * (r + 7)).toFixed(1)}px, ${(y + ay * (r + 5)).toFixed(1)}px) translate(${['-50%, 0', '-50%, -100%', '0, -50%', '-100%, -50%'][side]})`;
        el.className = `gene ${['', '', 'right', 'left'][side]} ${state}`;
        continue;
      }
      el.style.transform = `translate(${(x - ox).toFixed(1)}px, ${(y + this.radius(s) * lens.zoom + (s.tier === 'form' ? 1 : 5)).toFixed(1)}px) translateX(-50%)`;
      el.className = `${s.tier} ${state}`;
    }
    for (const b of Array.from(this.hits.children) as HTMLElement[]) {
      const s = WEB.spots.get(b.dataset.key!)!, [x, y] = at(s), r = Math.max(9, s.r * lens.zoom);
      b.style.cssText = `width:${2 * r}px;height:${2 * r}px;transform:translate(${x - ox - r}px,${y - r}px)`;
    }
    const s = this.under ? WEB.spots.get(this.under)! : null, c = s ?? this.ring;
    if (c && !this.tip.hidden) {
      const x = (c.x - lens.x) * lens.zoom + W / 2 - ox, y = (c.y - lens.y) * lens.zoom + H / 2, r = (s ? this.radius(s) : this.ring!.r * 0.4) * lens.zoom + 14, left = x + r + wide < sky.width - 8 ? x + r : x - r - wide;
      this.tip.style.transform = `translate(${Math.max(8, left)}px, ${Math.min(H - high - 8, Math.max(8, y - high * 0.35))}px)`;
    }
  }

  // --- words ------------------------------------------------------------------------------------------------

  /** Where a spot stands, in one sentence. */
  private stand(s: Spot): { text: string; cls: string } {
    const st = this.at.spots.get(s.key)!, now = this.inPlay(s);
    if (s.key === formOf(this.here)) return { text: 'You are here.', cls: 'good' };
    if (st === Is.fresh) return { text: this.free.has(s.id) ? 'Comes with your class, because it runs in your family.' : 'Taken. Click again to give it back.', cls: 'good' };
    if (st === Is.born) return { text: 'Your line was born with it.', cls: 'good' };
    if (st === Is.own) return { text: s.tier === 'form' ? 'Your line has been here.' : 'Part of your DNA.', cls: 'good' };
    if (st === Is.gift) return { text: 'Your line will be born with it, if it comes this far as it is now.', cls: 'good' };
    if (stageNo(s.lineage) < stageNo(this.here) && !now) return { text: 'Behind you. That time is over.', cls: 'dim' };
    const way = this.wayTo(s.key), n = way ? lengthOf(way.laps) : 0;
    if (!way) return { text: now ? this.shut(s) : 'Closed: your line has taken another road.', cls: 'bad' };
    if (way.shut) return { text: `About ${many(n, 'mutation')} away. As your line is now, it could not become ${this.anOr(classTo(way.shut.lineage, way.shut.road)!.name)}: too little ${this.roots(way.shut.lineage, way.shut.road)}.`, cls: 'bad' };
    if (!now) return { text: n ? `${way.laps.length > 1 ? 'About ' : ''}${many(n, 'mutation')} away.` : 'The way is open.', cls: '' };
    const have = this.draft.points;
    if (!this.choosing) return { text: `${many(n, 'mutation')} away.`, cls: '' };
    return n <= have ? { text: n === 1 ? 'Click to take it.' : `Click to take the whole way: ${many(n, 'mutation')}.`, cls: 'can' } : { text: `${many(n, 'mutation')} away. You have ${have}.`, cls: '' };
  }
  private anOr(name: string): string {
    return `${/^[aeiou]/i.test(name) ? 'an' : 'a'} ${name.toLowerCase()}`;
  }
  private roots(l: LineageId, road: string): string {
    return list(ROOTS[l][road]!.map((f) => FAMILIES[f].name));
  }
  /** Why something in the present body plan can no longer be had. */
  private shut(s: Spot): string {
    if (isLetter(s.id)) return 'Closed: it lies on a road your line has not taken.';
    const tree = treeOf(this.draft), m = tree.nodes.find((n) => n.id === s.id)!, by = blockedBy(tree, this.draft.genome, m) ?? isClosed(tree, this.draft.genome, m);
    const c = by?.barred ? CLASSES[s.lineage]!.find((k) => k.sign === by.id) : null;
    if (c) return `Closed by your past: your line has too little ${this.roots(s.lineage, c.road)} for it.`;
    return `Closed: your line has ${by ? this.lower(by.name, s) : 'taken another road'}.`;
  }

  private drawTip(): void {
    const s = this.under ? WEB.spots.get(this.under)! : null, r = this.ring;
    this.tip.hidden = !s && !r;
    if (r) {
      const p = whole(this.draft).find((q) => q.lineage === r.lineage), n = r.letters.filter((id) => p?.letters?.includes(id)).length;
      fill(this.tip, h('b', {}, `Ring of six: ${THEMES[r.theme]!.name.toLowerCase()}`), h('p', {}, n === 6 ? 'Complete. Its letters switch each other on, and count twice.' : `You have ${n} of its six letters. Once it is complete they switch each other on, and count twice.`));
    } else if (s) {
      const m = s.tier === 'gene' || s.tier === 'class' ? mutation(s.lineage, s.id) : null, c = s.tier === 'class' ? CLASSES[s.lineage]!.find((k) => k.sign === s.id)! : null, st = this.stand(s);
      fill(this.tip, h('b', {}, nameOf(s)),
        s.tier === 'letter' ? h('p', { class: 'kind' }, chip(s.family!), `One letter in a gene for ${FAMILIES[s.family!].name}`) : null,
        c ? h('p', { class: 'major' }, `Decides what you become: ${this.anOr(c.name)}. Leads to ${c.becomes.replace(/^(The|An?) /, (x) => x.toLowerCase())}.`) : null,
        m ? [h('p', {}, m.gain), h('p', { class: 'cost' }, m.cost)] : null,
        s.tier === 'form' ? h('p', {}, LINEAGES[s.lineage].what) : null, s.tier === 'end' ? h('p', {}, endOf(s).living) : null,
        h('p', { class: `stand ${st.cls}` }, st.text));
    }
    this.stale = true;
  }

  private tell(text: Child, acts: (HTMLElement | null)[]): void {
    fill(this.text, text);
    this.text.scrollTop = 0;
    fill(this.acts, acts);
  }
  private button(cls: string, text: string, run: () => void): HTMLElement {
    return h('button', { type: 'button', class: cls, onclick: run }, text);
  }
  private drawSide(): void {
    const s = this.picked ? WEB.spots.get(this.picked)! : null, run = this.run, on = this.choosing ? this.button('go live', 'Live on', () => this.hooks.live(this.steps)) : this.button('go live', 'Back', () => this.hooks.close());
    if (!s || s.key === formOf(this.here)) {
      const { road, ready } = aimOf(run);
      return this.tell(this.now(), [ready && road && !this.steps.length ? this.button('quiet leave', `${road.name} now`, () => this.hooks.leave()) : null,
        this.steps.length > 1 ? this.button('quiet', 'Give all back', () => {
          this.steps = [];
          this.replay();
          this.hooks.sound('back');
          this.change();
        }) : null, on]);
    }
    const st = this.stand(s), way = [Is.own, Is.born, Is.fresh].includes(this.at.spots.get(s.key) as 3) ? null : this.wayTo(s.key), n = way ? lengthOf(way.laps) : 0, have = this.draft.points, steps = way?.laps[0]?.steps ?? [];
    const first = this.choosing && way && n > have && have > 0 && way.laps[0]?.lineage === this.here && steps.length ? Math.min(have, steps.length) : 0;
    const [title, ...rest] = this.about(s);
    this.tell([title, h('p', { class: `stand ${st.cls}` }, st.text), rest], [
      this.steps.includes(s.id) && this.inPlay(s) ? this.button('quiet back', 'Give it back', () => this.giveBack(s.id)) : null,
      first ? this.button('quiet some', first === 1 ? 'Take the first step' : `Take the first ${first} steps`, () => this.takeAll(steps.slice(0, first))) : null,
      way && n > (this.choosing ? have : 0) ? (run.aim === s.key ? this.button('quiet goal', 'Forget this goal', () => this.setGoal(null)) : this.button('quiet goal', 'Make it my goal', () => this.setGoal(s.key))) : null, on]);
  }

  private traits(before: Traits, after: Traits): HTMLElement | null {
    const all = changes(before, after);
    return all.length ? h('ul', { class: 'traits' }, all.map((c) => h('li', { class: c.good ? 'good' : 'bad' }, h('span', {}, c.label), h('b', {}, c.text)))) : null;
  }
  private crowd(): string {
    return (Math.round((this.run.population / 100) * 90 + 10) * 1e6).toLocaleString('en-US');
  }

  /** The line as it is, what it can do with its mutations, and where it could go. */
  private now(): Child {
    const run = this.run, d = this.draft, { road, ready } = aimOf(run), n = this.steps.length, fresh = run.genome.length === run.born && !run.letters.length && run.path.length > 0;
    const picks = this.steps.map((id) => {
      const s = WEB.spots.get(keyOf(this.here, id))!;
      return h('li', {}, this.button('pick', nameOf(s), () => this.giveBack(id)));
    });
    const later = n ? laterOn(run, d) : null, fate = forecast(d)?.kin;
    return [
      h('h1', {}, !this.choosing ? 'Your DNA' : n ? 'Your next generation' : 'Your offspring are not all alike'),
      this.gained.length && !n ? h('p', { class: 'gain' }, `Picked up on the way, and yours from now on: ${list(this.gained.map((id) => mutation(run.lineage, id).name.toLowerCase()))}.`) : null,
      this.choosing && !n ? h('p', {}, run.points ? `Among ${this.crowd()} ${STAGES[LINEAGES[this.here].stage].micro ? 'daughters' : 'young'} there are changes that do something useful. You can put ${many(run.points, 'of them', 'of them')} to use, step by step from what you have. What you do not use now is kept.` : 'None of them differs in a way that would help this time.') : null,
      !this.choosing ? h('p', {}, run.points ? `You have ${many(run.points, 'mutation')} left over. They can be used when you next ${STAGES[LINEAGES[this.here].stage].micro ? 'divide' : 'reproduce'}.` : `Every time you ${STAGES[LINEAGES[this.here].stage].micro ? 'divide' : 'reproduce'}, a few new mutations turn up. Look around, and set yourself a goal.`) : null,
      n ? [h('ul', { class: 'picks', 'aria-label': 'Taken. Click one to give it back.' }, picks), this.traits(this.pheno(run.genome, lettersOf(run)), this.pheno(d.genome, lettersOf(d))), later] : null,
      ready && road ? h('div', { class: 'decides' }, h('b', {}, `The way on is open: ${road.name.toLowerCase()}`), h('p', {}, road.how)) : null,
      n ? null : this.ways(),
      fresh && !n ? bequest(run) : null,
      fate && !n ? h('p', { class: 'fate' }, 'If your line follows its strengths to the end, it becomes ', h('b', {}, fate.name), `. ${fate.text}`) : null,
    ];
  }
  /** The roads out of this body plan that are still open. */
  private ways(): HTMLElement {
    const roads = openRoads(this.draft), mine = classOf(this.here, this.draft.genome), shown = mine ? roads.filter((t) => t.id === mine.road) : roads;
    return h('div', { class: 'ways' }, h('h2', {}, mine ? 'Where your class leads' : shown.length > 1 ? `${['', 'One', 'Two', 'Three'][shown.length]} ways lead on from here` : 'One way leads on from here'),
      shown.map((t) => {
        const c = classTo(this.here, t.id)!, key = t.to ? formOf(t.to) : keyOf(this.here, `=${t.id}`), n = route(this.draft, t.needs)?.length ?? 0;
        return h('button', { type: 'button', class: `wayon ${this.run.aim === key ? 'on' : ''}`, 'data-road': t.id, onclick: () => {
          this.setGoal(this.run.aim === key ? null : key);
          this.picked = null;
          const s = WEB.spots.get(keyOf(this.here, c.sign))!, o = WEB.spots.get(formOf(this.here))!;
          this.look((s.x + o.x) / 2, (s.y + o.y) / 2, Math.min(1.1, this.goal.zoom));
        } }, h('i', { class: 'bead' }, t.to ? glyph(this.here, c.sign) : endGlyph(t.ending!)), h('span', {}, h('b', {}, c.becomes), h('small', {}, c.text)), h('em', {}, n ? many(n, 'mutation') : 'open'));
      }));
  }

  /** Everything about one spot. */
  private about(s: Spot): Child[] {
    const L = LINEAGES[s.lineage], line = lineAt(this.draft, s.lineage), was = stageNo(s.lineage) < stageNo(this.here);
    if (s.tier === 'letter') return this.aboutLetter(s);
    if (s.tier === 'form') return [h('h1', {}, L.name), h('p', { class: 'gene' }, `${STAGES[L.stage].title}, ${ago(STAGES[L.stage].from)}`), h('p', {}, L.what), was || !this.at.reach.has(s.lineage) ? null : [bequest(line), h('p', { class: 'dim' }, 'This is how it would begin with the genes you have now. Every mutation you still take can change it.')]];
    if (s.tier === 'end') {
      const e = endOf(s), c = classTo(s.lineage, s.id)!;
      return [h('div', { class: 'mutant' }, h('i', { class: 'bead' }, endGlyph(e.id)), h('h1', {}, c.becomes)), h('p', {}, e.living), h('p', { class: 'dim' }, e.text), h('p', {}, `Out of ${L.name.toLowerCase() === 'luca' ? 'LUCA' : L.name.toLowerCase()}, as ${this.anOr(c.name)}. This is where a line can end: something that is alive today, or was for a long time.`)];
    }
    return this.aboutGene(s, line);
  }
  private aboutLetter(s: Spot): Child[] {
    const l = s.letter!, ring = s.ring, p = whole(this.draft).find((q) => q.lineage === s.lineage), n = ring ? ring.letters.filter((id) => p?.letters?.includes(id)).length : 0, now = this.inPlay(s) && !holds(this.draft, s.id);
    return [h('h1', {}, nameOf(s)), h('p', { class: 'gene' }, chip(s.family!), h('span', {}, `Point mutation: one ${l.was} became ${/[AT]/.test(l.is) ? 'an' : 'a'} ${l.is}. Family: ${FAMILIES[s.family!].name}.`.replace('an T', 'a T'))),
      strand({ id: s.id + s.lineage, gene: s.family!, kind: 'point' }, l),
      h('p', {}, 'A single letter. By itself it does little, but most of evolution is made of these, and larger changes lie behind them.'),
      ring ? h('p', { class: 'dim' }, n === 6 ? 'It is part of a complete ring, and counts twice.' : `It is part of a ring of six. You have ${n}. All six together count twice.`) : null,
      now ? laterOn(this.draft, s.id) : null];
  }
  private aboutGene(s: Spot, line: Line): Child[] {
    const m = mutation(s.lineage, s.id), f = s.family!, here = this.inPlay(s), d = this.draft, tree = here ? treeOf(d) : TREES[s.lineage], own = holds(line, s.id), fresh = here && this.at.spots.get(s.key) === Is.fresh, gone = this.at.spots.get(s.key) === Is.closed;
    const decides = CLASSES[s.lineage]!.find((c) => c.sign === m.id), signs = CLASSES[s.lineage]!.map((c) => c.sign), able = ABILITIES[s.lineage].find((a) => a.id === m.id);
    // What it changes, against the same body without it. On the way there, other things change as well.
    const steps = here && !own ? (route(d, m.id) ?? [m.id]).filter((id) => !isLetter(id)) : [], small = lettersOf(d);
    const before = !here ? null : own ? this.pheno(d.genome.filter((g) => g !== m.id), small) : this.pheno([...d.genome, ...steps.filter((id) => id !== m.id)], small), after = !here ? null : own ? this.pheno(d.genome, small) : this.pheno([...d.genome, ...(steps.length ? steps : [m.id])], small);
    const from: Line = fresh ? this.run : d, matters = here && (fresh || (!own && !gone)), closes = matters ? roadsClosedBy(from, m.id) : [];
    const rivals = matters ? tree.nodes.filter((x) => (m.excludes?.includes(x.id) || x.excludes?.includes(m.id)) && !isClosed(treeOf(from), from.genome, x) && !(decides && signs.includes(x.id))) : [];
    const more = here && !own && !gone ? included(d, m.id) : null, road = s.road && !decides ? classTo(s.lineage, s.road) : null;
    return [
      h('div', { class: `mutant ${own ? 'have' : ''}` }, h('i', { class: 'bead', style: { '--f': HUE[f] } }, glyph(s.lineage, m.id)), h('h1', {}, m.name)),
      h('p', { class: 'gene' }, chip(f), h('span', {}, `${KIND[m.kind]} in ${m.gene}. Family: ${FAMILIES[f].name}.${here ? '' : ` ${LINEAGES[s.lineage].name}, ${ago(STAGES[LINEAGES[s.lineage].stage].from)}.`}`)), strand(m),
      decides ? h('div', { class: 'decides' }, h('b', {}, `${own ? 'Your class' : 'Decides your class'}: ${decides.name}`), h('p', {}, decides.text), h('p', {}, `You evolve into: ${decides.becomes}.`), more ? h('p', { class: 'gain' }, `It runs in your family: ${mutation(s.lineage, more).name} comes with it.`) : null) : null,
      h('p', { class: 'gain' }, m.gain), h('p', { class: 'cost' }, m.cost),
      able ? h('p', { class: 'able' }, icon(able.icon), h('span', {}, h('b', {}, `${own ? 'Action' : 'New action'}: ${able.label}`), able.text, ' ', h('span', {}, price(able)))) : null,
      before && after ? this.traits(before, after) : null,
      road ? h('p', { class: 'dim' }, `Lies on the road of the ${road.name.toLowerCase()}, which leads to ${road.becomes.replace(/^(The|An?) /, (x) => x.toLowerCase())}.`) : null,
      closes.length || rivals.length || (matters && m.closes) ? h('div', { class: 'closing' }, m.closes ? h('p', {}, m.closes) : null,
        rivals.length ? h('p', {}, `You can never take: ${rivals.map((x) => x.name).join(', ')}.`) : null,
        closes.length ? h('p', { class: 'shutting' }, `Closes for good: ${closes.map((t) => classTo(s.lineage, t.id)!.name).join(' and ')}.`) : null,
        m.becomes && !openRoads({ ...from, genome: [...from.genome, m.id] }).length ? h('p', {}, `If you stop here, your descendants are ${m.becomes}.`) : null) : null,
      matters ? laterOn(from, m.id) : null, h('p', { class: 'evidence' }, m.evidence)];
  }
}
