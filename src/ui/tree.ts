/** The tree of life that you made. It grows upwards through the rock, from the first cell to whatever lives today. */
import { later, many, say } from '../lang';
import { DAWN, kinById, named, twig, type Twig } from '../sim/branches';
import { classOf } from '../sim/classes';
import { familyOf } from '../sim/heritage';
import { LINEAGES } from '../sim/lineages';
import { mutation, startOf, yearOf, type Run } from '../sim/run';
import type { StageId } from '../sim/stages';
import { fill, h, uiScale } from './dom';
import { endGlyph, glyph } from './glyphs';
import { changesOf, css, DEEP, HUE, mix, TINT, type RGB } from './line';
import { ago, ERAS } from './time';
import { along, planTree, wayTo, type Limb, type TreePlan } from './tree-plan';

const PALE: RGB = [186, 214, 209], PAPER: RGB = [237, 243, 240], YOURS: RGB = [154, 220, 174], SISTER: RGB = [156, 200, 255], OTHER: RGB = [206, 184, 160];
const WHERE: Record<StageId, string> = later({
  vent: 'at the hydrothermal vent', mat: 'in the microbial mat', sand: 'between the grains of sand', seafloor: 'on the Ediacaran sea floor', cambrian: 'on the Cambrian shelf', reef: 'on the Devonian reef', delta: 'in the river delta',
});
type P = [number, number];
/** Without `lead` it is only for looking. */
interface Hooks { back: () => void; back_: string; lead: ((id: number) => void) | null }

/** Points at even distances, with the direction across. */
function even(line: readonly P[], step: number): { x: number; y: number; nx: number; ny: number }[] {
  const out: { x: number; y: number; nx: number; ny: number }[] = [];
  let rest = 0;
  for (let i = 1; i < line.length; i++) {
    const [x0, y0] = line[i - 1]!, [x1, y1] = line[i]!, d = Math.hypot(x1 - x0, y1 - y0);
    if (d < 1e-3) continue;
    for (; rest <= d; rest += step) out.push({ x: x0 + ((x1 - x0) * rest) / d, y: y0 + ((y1 - y0) * rest) / d, nx: -(y1 - y0) / d, ny: (x1 - x0) / d });
    rest -= d;
  }
  return out;
}
/** Two strands around a line, with a coloured pair of bases for every gene. */
function helix(c: CanvasRenderingContext2D, line: readonly P[], o: { amp: number; half: number; colour: RGB; clear: number; wide: number; turn: number; genes?: (x: number, y: number) => RGB | null; rungs?: boolean }): void {
  const step = 2.4, pts = even(line, step), { amp, half, turn, clear } = o, front: (() => void)[] = [], angle = (i: number) => (i * step * Math.PI) / half + turn;
  const spot = (i: number, side: number): P => {
    const p = pts[i]!, off = side * amp * Math.sin(angle(i)) * Math.min(1, (i * step) / 26);
    return [p.x + p.nx * off, p.y + p.ny * off];
  };
  c.lineCap = 'round';
  const bit = (i: number, side: number, z: number) => {
    const [x0, y0] = spot(i, side), [x1, y1] = spot(i + 1, side);
    c.strokeStyle = css(mix(DEEP, o.colour, 0.6 + 0.35 * z), clear);
    c.lineWidth = o.wide * (1 + 0.28 * z);
    c.beginPath();
    c.moveTo(x0, y0);
    c.lineTo(x1, y1);
    c.stroke();
  };
  for (const side of [-1, 1]) for (let i = 0; i < pts.length - 1; i++) {
    const z = side * Math.cos(angle(i));
    if (z > 0) front.push(() => bit(i, side, z));
    else bit(i, side, z);
  }
  if (o.rungs) for (let i = 4; i < pts.length - 1; i += Math.max(2, Math.round(half / 5 / step))) {
    const q = Math.abs(Math.sin(angle(i))) * Math.min(1, (i * step) / 26), p = pts[i]!, gene = o.genes?.(p.x, p.y) ?? null;
    if (q < 0.3) continue;
    c.strokeStyle = gene ? css(gene, clear) : css(PALE, clear * 0.22);
    c.lineWidth = gene ? 3 : 1.2;
    c.beginPath();
    c.moveTo(p.x - p.nx * (amp * q - 1), p.y - p.ny * (amp * q - 1));
    c.lineTo(p.x + p.nx * (amp * q - 1), p.y + p.ny * (amp * q - 1));
    c.stroke();
  }
  front.forEach((f) => f());
}

export class TreePage {
  private readonly rock = h('canvas', { 'aria-hidden': 'true' });
  private readonly line = h('canvas', { 'aria-hidden': 'true' });
  private readonly marks = h('div', { class: 'tips' });
  private readonly tale = h('div', { class: 'tale', 'aria-live': 'polite' });
  private readonly field = h('div', { class: 'treefield' }, this.rock, this.line, this.marks);
  readonly el: HTMLElement;
  private plan!: TreePlan;
  private size = '';
  /** The species that is told about. */
  private pick: number;
  private readonly year: number;
  private genes: { y: number; colour: RGB }[] = [];

  constructor(private readonly run: Run, private readonly hooks: Hooks) {
    this.pick = run.twig;
    this.year = run.ending ? 0 : yearOf(run);
    const own = run.tree.filter((t) => t.own), rivals = run.tree.filter((t) => !t.own), gone = (l: readonly Twig[]) => l.filter((t) => t.till).length;
    this.el = h('div', { class: 'treepage' }, this.field,
      h('aside', { class: 'treeside' },
        h('h1', {}, say('Your tree of life')),
        own.length < 2 ? h('p', {}, say('One line so far. Split off a species of your own on the map, and a new branch grows here.'))
          : h('p', {}, [say(gone(own) ? '{n} species of yours, {gone} of them extinct.' : '{n} species of yours.', { n: own.length, gone: gone(own) }), rivals.length ? ` ${say(gone(rivals) ? '{others} lived beside them, and {gone} died out.' : '{others} lived beside them.', { others: many(rivals.length, 'other'), gone: gone(rivals) })}` : ''].join('')),
        this.tale,
        h('div', { class: 'choices' }, h('button', { type: 'button', class: 'quiet', onclick: hooks.back }, hooks.back_))));
    this.tell(this.pick);
    this.live();
  }

  // --- the page ---------------------------------------------------------------------------------

  private live(): void {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lost = 0, last = -1e9;
    const frame = (now: number) => {
      if (!this.el.isConnected && ++lost > 90) return;
      requestAnimationFrame(frame);
      if (!this.el.isConnected || now - last < 30) return;
      last = now;
      const is = `${this.field.clientWidth} ${this.field.clientHeight} ${devicePixelRatio} ${uiScale()}`;
      if (is !== this.size) {
        this.size = is;
        this.lay();
        this.paintRock();
      } else if (still) return;
      this.paintLine(still ? 0.6 : now / 1000);
    };
    requestAnimationFrame(frame);
  }
  private lay(): void {
    const { run, field } = this, W = field.clientWidth, H = field.clientHeight, all = run.path.map((c) => c.lineage);
    // The names of those who live today lean to the right, over the ends of the branches.
    this.plan = planTree(run.tree, run.twig, this.year, [...all, run.lineage], { left: 128, right: W - Math.min(110, W * 0.1), top: Math.min(168, H * 0.2), bottom: H - 18 });
    const { plan } = this;
    // A pair of bases for every gene, in the years in which it was taken.
    this.genes = [...run.path, ...(run.ending ? [] : [run])].flatMap((c, i) => {
      const from = plan.y(startOf(run, i, c.lineage)), to = plan.y(yearOf({ path: run.path.slice(0, i), ending: null, lineage: c.lineage, genome: c.genome, born: c.born ?? 0, letters: c.letters ?? [] })), own = c.genome.slice(c.born ?? 0);
      return own.map((g, k) => ({ y: from + ((to - from) * (k + 0.7)) / own.length, colour: TINT[familyOf(c.lineage, g)] }));
    });
    const eras = ERAS.map((e) => ({ e, a: plan.y(Math.min(DAWN, e.from)), b: plan.y(e.to) })).filter(({ e, a, b }) => e.to < DAWN && a - b > 15);
    this.marks.classList.toggle('tight', plan.unit < 34);
    fill(this.marks,
      h('span', { class: 'today', style: { top: `${plan.y(0)}px` } }, say('Today')),
      eras.map(({ e, a, b }) => h('span', { class: 'age', style: { top: `${(a + b) / 2}px`, '--c': e.color } }, e.name)),
      plan.limbs.map((l) => this.tip(l)));
  }
  private tip(l: Limb): HTMLElement {
    const { t } = l, k = kinById(t.kin), you = t.id === this.run.twig, name = you && !this.run.ending ? say('You are here') : k && l.is === 'alive' ? k.kin.name : named(t.name), crowd = this.plan.unit < 22;
    return h('button', {
      type: 'button', 'data-twig': t.id, class: `tip ${l.is} ${t.own ? 'own' : 'other'} ${you ? 'you' : ''} ${crowd && !t.own ? 'mute' : ''}`, 'aria-label': `${name}. ${say(l.is === 'gone' ? 'Extinct' : l.is === 'alive' ? 'Alive today' : 'Still changing')}`, 'aria-pressed': String(t.id === this.pick),
      style: { left: `${l.x}px`, top: `${l.high}px`, '--w': `${Math.min(38, Math.max(15, l.wide * 0.84))}px` },
      onpointerenter: () => this.choose(t.id), onfocus: () => this.choose(t.id), onclick: () => this.choose(t.id),
    }, h('i', {}, l.is === 'alive' && k ? endGlyph(k.ending) : null), h('span', {}, name));
  }
  private choose(id: number): void {
    if (id === this.pick) return;
    this.pick = id;
    for (const b of this.marks.querySelectorAll('[data-twig]')) b.setAttribute('aria-pressed', String(b.getAttribute('data-twig') === String(id)));
    this.tell(id);
    this.paintRock();
  }

  // --- words ------------------------------------------------------------------------------------

  private tell(id: number): void {
    const { run } = this, t = twig(run.tree, id)!, k = kinById(t.kin), you = id === run.twig, place = say(WHERE[LINEAGES[t.lineage].stage]), name = named(t.name), mother = twig(run.tree, t.from), { left } = t;
    const apart = t.gene ? h('p', { class: 'gene', style: { '--f': HUE[familyOf(t.lineage, t.gene)] } }, h('i', {}, glyph(t.lineage, t.gene)), h('span', {}, h('b', {}, mutation(t.lineage, t.gene).name), h('small', {}, say('The gene that set it apart')))) : null;
    const since = !mother ? (t.own ? say('This is your first line. It began {when}, {place}.', { when: ago(t.since), place }) : null) : t.gene ? say(mother.from < 0 ? 'It split off from your first line {when}, {place}.' : 'It split off from the {name} {when}, {place}.', { name: named(mother.name), when: ago(t.since), place }) : t.own ? say('You went back and began again, {when}.', { when: ago(t.since) }) : null;
    const body = left ? say('{what}, with {mutations} since the first cell.', { what: classOf(left.lineage, left.genome)?.name ?? LINEAGES[left.lineage].name, mutations: many(changesOf(left), 'mutation') }) : null;
    fill(this.tale,
      you && !run.ending ? [h('h2', {}, LINEAGES[run.lineage].name), h('p', {}, `${say('The species you lead now.')} ${say('{when}, {mutations} since the first cell.', { when: ago(this.year), mutations: many(changesOf(run), 'mutation') })}`), apart, since ? h('p', { class: 'dim' }, since) : null]
        : k && t.till === 0 ? [h('h2', {}, k.kin.name), h('p', { class: 'latin' }, k.kin.latin), h('p', {}, k.kin.text), apart,
          h('p', { class: 'dim' }, t.own ? [you ? say('This is what became of the line you led to the end.') : say('This is what your {name} is today.', { name }), ' ', since] : say('They were the {name} on your map. They went their own way {when}.', { name, when: ago(t.since) })),
          body && !you ? h('p', { class: 'dim' }, say('As you left it: {what}', { what: body })) : null]
          : t.till ? [h('h2', {}, name), h('p', {}, say('Extinct. The last ones lived {when}, {place}.', { when: ago(t.till), place })), apart, h('p', { class: 'dim' }, since ?? say('They had parted from your line {when}.', { when: ago(t.since) }))]
            : [h('h2', {}, name), h('p', {}, t.own ? say('One of the species you lead right now.') : say('They live beside you right now, {place}.', { place })), apart, h('p', { class: 'dim' }, since ?? say('They parted from your line {when}.', { when: ago(t.since) }))],
      left && !you && this.hooks.lead ? h('div', { class: 'choices' }, h('button', { type: 'button', class: 'go', onclick: () => this.hooks.lead!(id) }, say('Lead this species')), h('small', {}, say('Whoever you lead now stays in the tree, and you can come back to them.'))) : null);
  }

  // --- pictures ---------------------------------------------------------------------------------

  private brush(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
    const { clientWidth: W, clientHeight: H } = this.field, k = Math.min(3, (devicePixelRatio || 1) * uiScale()), w = Math.round(W * k), hgt = Math.round(H * k), c = canvas.getContext('2d')!;
    if (canvas.width !== w || canvas.height !== hgt) Object.assign(canvas, { width: w, height: hgt });
    c.setTransform(k, 0, 0, k, 0, 0);
    c.clearRect(0, 0, W, H);
    return c;
  }
  private trace(c: CanvasRenderingContext2D, line: readonly P[]): void {
    c.beginPath();
    line.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  }
  /** The layers of rock, and everyone but your own line. */
  private paintRock(): void {
    const { plan, pick } = this;
    if (!plan) return;
    const c = this.brush(this.rock), W = this.field.clientWidth, H = this.field.clientHeight;
    // No layer is quite level.
    const wave = (y: number, seed: number) => (x: number) => y + 2.6 * Math.sin(x * 0.0052 + seed) + 1.3 * Math.sin(x * 0.017 + seed * 2.3);
    const edge = (f: (x: number) => number, back = false) => {
      for (let i = 0; i <= 60; i++) {
        const x = (W * (back ? 60 - i : i)) / 60;
        c.lineTo(x, f(x));
      }
    };
    ERAS.forEach((e, i) => {
      if (e.to >= DAWN) return;
      const low = e.from >= DAWN ? H + 8 : plan.y(e.from), top = plan.y(e.to), a = wave(low, i), b = e.to ? wave(top, i + 1) : () => top;
      c.fillStyle = e.color;
      c.globalAlpha = 0.17;
      c.beginPath();
      edge(a);
      edge(b, true);
      c.closePath();
      c.fill();
      c.strokeStyle = e.color;
      c.lineWidth = 1;
      c.globalAlpha = 0.1;
      for (let y = low - 9; y > top + 5; y -= 9) {
        c.beginPath();
        edge(wave(y, i + (low - y) / Math.max(1, low - top)));
        c.stroke();
      }
      c.globalAlpha = 0.5;
      c.beginPath();
      edge(b);
      c.stroke();
    });
    c.globalAlpha = 1;
    // How the one that is told about came to be.
    this.trace(c, wayTo(plan, pick));
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.strokeStyle = 'rgb(237 243 240 / 0.17)';
    c.lineWidth = 27;
    c.stroke();
    for (const l of [...plan.limbs].sort((a, b) => Number(a.t.own) - Number(b.t.own))) {
      const line = along(l), on = l.t.id === pick, fade = l.is === 'gone' ? 0.5 : 1;
      if (l.t.own && !l.main) helix(c, line, { amp: 4.6, half: 15, colour: SISTER, clear: on ? 1 : 0.92 * fade, wide: 1.9, turn: 0 });
      else if (!l.t.own) {
        this.trace(c, line);
        c.strokeStyle = css(on ? PAPER : OTHER, on ? 1 : 0.62 * fade);
        c.lineWidth = on ? 2.6 : 2;
        c.stroke();
      }
      if (l.is === 'gone') {
        c.strokeStyle = css(l.t.own ? SISTER : OTHER, on ? 1 : 0.8);
        c.lineWidth = 2.4;
        c.beginPath();
        c.moveTo(l.x - 6, l.high);
        c.lineTo(l.x + 6, l.high);
        c.stroke();
      }
    }
    // Your own line goes on after a sister has left it, and so does whoever you left for her.
    for (const l of plan.limbs) {
      const next = plan.limbs.find((k) => k.main && k.t.from === l.t.id);
      if (l.main && next) helix(c, along(l, next.low, l.high), { amp: 4.6, half: 15, colour: SISTER, clear: l.is === 'gone' ? 0.5 : 0.92, wide: 1.9, turn: 0 });
    }
  }
  /** Your own line, as DNA. */
  private paintLine(t: number): void {
    const { plan, run, genes } = this;
    if (!plan) return;
    const c = this.brush(this.line), way = wayTo(plan, run.twig), end = way[way.length - 1]!, taken = new Set<number>();
    helix(c, way, {
      amp: 10, half: 31, colour: YOURS, clear: 1, wide: 3, turn: -t * 0.5, rungs: true,
      genes: (_x, y) => {
        const i = genes.findIndex((g, k) => !taken.has(k) && g.y >= y);
        if (i < 0) return null;
        taken.add(i);
        return genes[i]!.colour;
      },
    });
    if (run.ending) return;
    const r = 15 + 3 * Math.sin(t * 2.4), glow = c.createRadialGradient(end[0], end[1], 1, end[0], end[1], r);
    glow.addColorStop(0, css(PAPER, 0.95));
    glow.addColorStop(0.3, css(YOURS, 0.8));
    glow.addColorStop(1, css(YOURS, 0));
    c.fillStyle = glow;
    c.beginPath();
    c.arc(end[0], end[1], r, 0, 7);
    c.fill();
  }
}
