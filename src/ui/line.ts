/** The whole DNA line on one page: from the first cell, through every stage, to something alive today. */
import { list, say } from '../lang';
import { classOf, classTo, type Class } from '../sim/classes';
import { arrival, chapter, FAMILIES, FAMILY_IDS, familyOf, forecast, genesOf, inherited, outlook, past, plus, ripples, ROOTS, stageNo, strands, whole, within, type Family, type Line, type Strand } from '../sim/heritage';
import type { Kin } from '../sim/kin';
import { LINEAGES } from '../sim/lineages';
import { mutation } from '../sim/run';
import { STAGES } from '../sim/stages';
import { WEB } from '../sim/web/build';
import { TREES, type LineageId } from '../sim/trees';
import { fill, h, uiScale } from './dom';
import { glyph, strandGlyph } from './glyphs';
import { ago } from './time';

export type RGB = [number, number, number];
/** Every family of genes has a colour, and always its picture with it. */
export const HUE: Record<Family, string> = { sense: '#f2d36b', move: '#7cc4f0', cover: '#c9b29a', power: '#ff9d5c', guard: '#8fe0a8', bond: '#f49ac1', hunt: '#ef6a5a', store: '#b7a2f2', copy: '#e8eef0' };
const rgb = (hex: string): RGB => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as RGB;
export const TINT = Object.fromEntries(FAMILY_IDS.map((f) => [f, rgb(HUE[f])])) as Record<Family, RGB>;

/** Everything a line has changed itself, letters included, from the first cell until now. */
export const changesOf = (line: Line): number => whole(line).reduce((n, p) => n + p.genome.length - (p.born ?? 0) + (p.letters?.length ?? 0), 0);

type Gift = { id: string; family: Family };
export interface Stop {
  lineage: LineageId;
  /** Behind you, where you are, where you are heading, possible as well, or out of reach. */
  when: 'past' | 'now' | 'next' | 'maybe' | 'lost';
  /** The families of what it picked up there. */
  genes: Family[];
  born: Gift[];
  cls: Class | null;
  /** Would be different with the selected mutation. */
  stirs: boolean;
}

/** The line stage by stage. With `picked`, as it would be with that mutation too. */
export function stops(line: Line, picked: string | null): Stop[] {
  const then: Line = picked ? plus(line, picked) : line, behind = past(line), spells = whole(then);
  const legs = forecast(then)?.legs ?? [], reach = within(then), stirred = picked ? ripples(line, picked).map((r) => r.lineage) : [];
  const gifts = (l: LineageId, ids: readonly string[]): Gift[] => ids.map((id) => ({ id, family: familyOf(l, id) }));
  return (Object.keys(TREES) as LineageId[]).map((lineage): Stop => {
    const old = behind.find((c) => c.lineage === lineage) ?? (lineage === line.lineage ? then : null);
    if (old) {
      const born = old.born ?? 0;
      return { lineage, when: old === then ? 'now' : 'past', genes: old.genome.slice(born).map((id) => familyOf(lineage, id)), born: gifts(lineage, old.genome.slice(0, born)), cls: classOf(lineage, old.genome), stirs: false };
    }
    if (!reach.includes(lineage)) return { lineage, when: 'lost', genes: [], born: [], cls: null, stirs: false };
    const o = outlook(spells, lineage), leg = legs.find((q) => q.lineage === lineage), road = leg?.road ?? o.favoured;
    return { lineage, when: leg ? 'next' : 'maybe', genes: [], born: o.born, cls: road && o.born.length ? classTo(lineage, road) : null, stirs: stirred.includes(lineage) };
  });
}

// --- where everything goes ------------------------------------------------------------------------

/** The road to plants is on top, the one to insects and spiders below. */
const ROW: Partial<Record<LineageId, number>> = { cyano: 0, alga: 0, arthropod: 2, scorpion: 2, arachnid: 2 };
export interface Plan { width: number; height: number; cell: number; pitch: number; amp: number; at: Record<LineageId, { x0: number; x1: number; y: number; row: number }> }
export function plan(width: number, height: number): Plan {
  const cell = width / 7.5, pitch = height / 3, amp = Math.min(14, pitch * 0.18);
  const at = Object.fromEntries((Object.keys(TREES) as LineageId[]).map((l) => {
    const row = ROW[l] ?? 1, n = stageNo(l);
    return [l, { x0: (n + 0.06) * cell, x1: (n + 1.02) * cell, y: row * pitch + amp + 5, row }];
  })) as Plan['at'];
  return { width, height, cell, pitch, amp, at };
}

export const css = (c: RGB, a = 1) => `rgb(${c[0] | 0} ${c[1] | 0} ${c[2] | 0} / ${a})`;
export const mix = (a: RGB, b: RGB, k: number): RGB => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
export const DEEP: RGB = [20, 54, 62], PALE: RGB = [186, 214, 209], PAPER: RGB = [237, 243, 240];
const CLEAR = { past: 1, now: 1, next: 0.72, maybe: 0.34, lost: 0.13 };

interface Look { own: RGB; pulse: RGB | null; ends: LineageId | null }

/** Draws the line. A selected gene sends a wave of its colour through everything that comes later. */
export function paintLine(c: CanvasRenderingContext2D, q: Plan, list: readonly Stop[], look: Look, t: number): void {
  const { cell, pitch, amp, at } = q, turn = amp * 1.75;
  c.clearRect(0, 0, q.width, q.height);
  c.lineCap = 'round';
  const here = at[list.find((s) => s.when === 'now')?.lineage ?? 'luca'], head = here.x0 + ((t * 210) % (q.width - here.x0 + 240)) - 40;
  type Path = (k: number) => [number, number];
  /** Two strands around a line that runs from left to right. */
  const helix = (path: Path, length: number, wide: (k: number) => number, clear: number, colour: RGB, wave: boolean, half = turn) => {
    const n = Math.max(4, Math.round(length / 3.4)), back: (() => void)[] = [], front: (() => void)[] = [];
    const spot = (k: number, side: number): [number, number, number, number] => {
      const [x, y] = path(k), [x2, y2] = path(Math.min(1, k + 0.01)), [x1, y1] = path(Math.max(0, k - 0.01));
      const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy) || 1, a = (x * Math.PI) / half, off = side * wide(k) * Math.sin(a);
      return [x - (dy / d) * off, y + (dx / d) * off, side * Math.cos(a), x];
    };
    for (const side of [-1, 1]) for (let i = 0; i < n; i++) {
      const [x0, y0, z, x] = spot(i / n, side), [x1, y1] = spot((i + 1) / n, side);
      const shine = Math.exp(-(((x - ((t * 60 + (side > 0 ? 0 : q.width / 2)) % (q.width + 200)) + 100) / 40) ** 2)), hit = wave && look.pulse ? Math.exp(-(((x - head) / 34) ** 2)) : 0;
      let tone = mix(mix(DEEP, colour, 0.55 + 0.35 * z), PAPER, shine * 0.35);
      if (hit > 0.02) tone = mix(tone, look.pulse!, Math.min(1, hit * 1.2));
      const alpha = Math.min(1, clear + hit * 0.6), w = (wide(0.5) > 6 ? 2.9 : 1.6) + 0.9 * z + hit * 1.4;
      (z > 0 ? front : back).push(() => {
        c.strokeStyle = css(tone, alpha);
        c.lineWidth = Math.max(0.8, w);
        c.beginPath();
        c.moveTo(x0, y0);
        c.lineTo(x1, y1);
        c.stroke();
      });
    }
    back.forEach((f) => f());
    return () => front.forEach((f) => f());
  };
  const bow = (x0: number, y0: number, x1: number, y1: number): Path => (k) => [x0 + (x1 - x0) * k, y0 + (y1 - y0) * (k * k * (3 - 2 * k))];
  const by = (l: LineageId) => list.find((s) => s.lineage === l)!;
  const order: Stop['when'][] = ['lost', 'maybe', 'next', 'past', 'now'];
  // Where a road leaves the main one, the two strands part and each gets a new partner, as when DNA is copied.
  for (const [from, to] of [['luca', 'cyano'], ['animal', 'arthropod']] as const) {
    const a = at[from], b = at[to], x0 = a.x1 - cell * 0.34;
    helix(bow(x0, a.y, b.x0, b.y), Math.hypot(b.x0 - x0, b.y - a.y) * 1.1, (k) => amp * Math.min(1, k * 1.7), CLEAR[by(to).when] * 0.9, PALE, by(to).when !== 'lost')();
  }
  if (look.ends) {
    // From its last stage the line runs on, nearly unchanged, until today.
    const a = at[look.ends], late = a.row === 0 ? 3.06 * cell : 7.02 * cell;
    if (a.x1 < late - 4) helix((k) => [a.x1 + (late - a.x1) * k, a.y], late - a.x1, (k) => 3.4 + (amp - 3.4) * Math.max(0, 1 - k * 9), 0.7, PALE, true, 9)();
    if (a.row) helix(bow(late, a.y, 7.36 * cell, pitch * 0.84), Math.hypot(0.34 * cell, a.y - pitch * 0.84), (k) => (a.x1 < late - 4 ? 3.4 : amp + (3.4 - amp) * Math.min(1, k * 2)), 0.7, PALE, true, a.x1 < late - 4 ? 9 : turn)();
  }
  for (const s of [...list].sort((a, b) => order.indexOf(a.when) - order.indexOf(b.when))) {
    const a = at[s.lineage], long = a.x1 - a.x0, clear = CLEAR[s.when];
    const over = helix((k) => [a.x0 + long * k, a.y], long, () => amp, clear, s.when === 'now' ? mix(PALE, look.own, 0.75) : PALE, s.when !== 'past' && s.when !== 'lost');
    // Base pairs: a coloured one for every gene.
    const slots: number[] = [];
    for (let x = a.x0 + 3; x < a.x1 - 2; x += turn / 4) if (Math.abs(Math.sin((x * Math.PI) / turn)) > 0.42) slots.push(x);
    const from = s.born.length ? slots.filter((x) => x < a.x0 + s.born.length * 22 + 6).length : 0, room = slots.length - from, genes = s.genes.slice(0, room);
    const taken = new Map(genes.map((f, i) => [from + Math.floor(((i + 0.5) * room) / genes.length), f]));
    slots.forEach((x, i) => {
      const f = taken.get(i), y = amp * Math.abs(Math.sin((x * Math.PI) / turn)) - 1;
      c.strokeStyle = f ? css(TINT[f], clear) : css(PALE, clear * 0.2);
      c.lineWidth = f ? 3.6 : 1.4;
      if (f) {
        c.shadowColor = css(TINT[f], 0.8);
        c.shadowBlur = 7;
      }
      c.beginPath();
      c.moveTo(x, a.y - y);
      c.lineTo(x, a.y + y);
      c.stroke();
      c.shadowBlur = 0;
    });
    over();
  }
}

// --- words ----------------------------------------------------------------------------------------

const rootsOf = (l: LineageId, road: string): Family[] => ROOTS[l][road]!;
export const chip = (f: Family) => h('i', { class: 'fam', style: { '--f': HUE[f] } }, strandGlyph(f));
/** Which genes of a family a line owes something to: the oldest, by name. */
export const oldest = (s: Strand) => list([...new Set(s.genes.map((g) => mutation(g.lineage, g.id).name))].slice(0, 3));

/** What a line's past made of a stage: the genes it is born with, the class that comes easily, and the one it can no longer be. */
export function bequest(line: Line, over = false): HTMLElement | null {
  const o = inherited(line), weak = (road: string) => list([...o.strands].reverse().filter((s) => rootsOf(line.lineage, road).includes(s.family)).map((s) => FAMILIES[s.family].name));
  if (!o.born.length) return null;
  const good = o.favoured ? classTo(line.lineage, o.favoured) : null, gone = o.closed ? classTo(line.lineage, o.closed) : null;
  const strong = good ? list(rootsOf(line.lineage, good.road).map((f) => FAMILIES[f].name)) : '';
  return h('div', { class: 'bequest' },
    o.born.map((b) => h('p', {}, chip(b.family), h('span', {}, h('b', {}, mutation(line.lineage, b.id).name), h('small', {}, say('Born with it. It goes back to {what}.', { what: oldest(o.strands.find((s) => s.family === b.family)!) }))))),
    good ? h('p', {}, h('i', { class: 'bead ok' }, glyph(line.lineage, good.sign)), h('span', {}, h('b', {}, say(over ? '{class} came easily' : '{class} comes easily', { class: good.name })), h('small', {}, say(over ? 'It grows out of {what}.' : 'It grows out of {what}. Choose it, and its next step is free.', { what: strong })))) : null,
    gone ? h('p', {}, h('i', { class: 'bead no' }, glyph(line.lineage, gone.sign)), h('span', {}, h('b', {}, say(over ? '{class} was out of reach' : '{class} is out of reach', { class: gone.name })), h('small', {}, say('It would have needed more {what}.', { what: weak(gone.road) })))) : null);
}

/** What one more step changes later on, or several at once: at the very end, and body plan by body plan, those on the way there first. */
export function laterOn(line: Line, step: string | Line, most = 3): HTMLElement | null {
  const next = typeof step === 'string' ? plus(line, step) : step, then = forecast(next), was = forecast(line)?.kin, will = then?.kin, on = (l: LineageId) => Number(!then?.legs.some((q) => q.lineage === l));
  const all = ripples(line, next).sort((a, b) => on(a.lineage) - on(b.lineage));
  if (!all.length && was === will) return null;
  const f = typeof step === 'string' ? WEB.spots.get(`${line.lineage}/${step}`)?.family ?? familyOf(line.lineage, step) : null, name = (l: LineageId, g: Gift[]) => list(g.map((x) => mutation(l, x.id).name));
  return h('div', { class: 'later' },
    f ? h('p', {}, chip(f), h('b', {}, say('Adds to {family}. Later on:', { family: FAMILIES[f].name }))) : h('p', {}, h('b', {}, say('What this changes later on:'))),
    will && was !== will ? h('p', { class: 'fate' }, say('At the end of your line: '), h('b', {}, will.name), was ? ` ${say('instead of {name}.', { name: was.name })}` : '.') : null,
    h('ul', {}, all.slice(0, most).map((r) => h('li', {}, h('b', {}, LINEAGES[r.lineage].name), ' ', list([
      r.gains.length ? say(r.loses.length ? 'is born with {genes}, not {others}' : 'is born with {genes}', { genes: name(r.lineage, r.gains), others: name(r.lineage, r.loses) }) : '',
      r.closes ? say(r.opens ? '{class} closes, {other} opens' : '{class} closes', { class: r.closes.name, other: r.opens?.name ?? '' }) : '',
      r.favours ? say('{class} comes easily', { class: r.favours.name }) : '',
    ].filter(Boolean)), '.')), all.length > most ? h('li', {}, say(all.length - most === 1 ? 'And one more body plan changes.' : 'And {n} more body plans change.', { n: all.length - most })) : null));
}

// --- the thing itself -----------------------------------------------------------------------------

export interface LineState {
  line: Line;
  /** The stage whose helix is open. */
  view: LineageId;
  picked: string | null;
  /** What it became, when it is over. `null` when there is nothing to foresee. */
  end?: Kin | null;
}

const mark = (s: Stop) => (s.when === 'now' ? 'here' : s.when);

export class DnaLine {
  readonly el = h('section', { class: 'line', 'aria-label': say('Your DNA line, from the first cell until today') });
  private readonly canvas = h('canvas', { 'aria-hidden': 'true' });
  private q!: Plan;
  private stops: Stop[] = [];
  private pulse: RGB | null = null;
  private own: RGB | null = null;
  private ends: LineageId | null = null;

  constructor(private readonly open: ((l: LineageId) => void) | null) {}

  draw(s: LineState): void {
    const { line, picked } = s, W = this.el.clientWidth, H = this.el.clientHeight, q = (this.q = plan(W, H));
    const row = (this.stops = stops(line, picked)), then = picked ? plus(line, picked) : line;
    const f = forecast(then), was = picked ? forecast(line)?.kin : undefined, kin = s.end === undefined ? f?.kin : s.end;
    this.pulse = picked ? TINT[familyOf(line.lineage, picked)] : null;
    this.ends = kin ? f?.legs.at(-1)?.lineage ?? null : null;
    this.own = null;
    this.el.classList.toggle('tight', q.cell < 104);
    this.el.style.setProperty('--cell', `${q.cell}px`);
    this.canvas.style.width = `${W}px`;
    this.canvas.style.height = `${H}px`;
    const n = (x: Family) => genesOf(whole(line)).filter((g) => g.family === x).length;
    const strongest = strands(whole(then), stageNo(line.lineage) + 1).filter((x) => x.strength > 0).slice(0, 2).map((x) => x.family), add = picked ? familyOf(line.lineage, picked) : null;
    fill(this.el, this.canvas,
      row.map((x) => {
        const a = q.at[x.lineage], L = LINEAGES[x.lineage], lost = x.when === 'lost', sub = x.when === 'now' && s.end === undefined ? say('You are here') : x.cls?.name ?? '';
        const words = [h('b', {}, L.name), h('small', {}, sub)], at = { left: `${a.x0 - 6}px`, top: `${a.y - q.amp - 5}px`, width: `${a.x1 - a.x0 - 2}px`, height: `${q.pitch - 3}px`, 'padding-top': `${q.amp * 2 + 7}px` };
        const cls = `stop ${mark(x)} ${x.stirs ? 'stirs' : ''} ${s.view === x.lineage && this.open ? 'open' : ''}`;
        return lost || !this.open ? h('div', { class: cls, style: at }, words)
          : h('button', { type: 'button', class: cls, 'data-stage': x.lineage, 'aria-pressed': String(s.view === x.lineage), 'aria-label': `${L.name}, ${ago(STAGES[L.stage].from)}${x.born.length ? `, ${say('born with {genes}', { genes: list(x.born.map((b) => mutation(x.lineage, b.id).name)) })}` : ''}${sub ? `, ${sub}` : ''}`, title: `${ago(STAGES[L.stage].from)}. ${say('Click to see its genes.')}`, style: at, onclick: () => this.open!(x.lineage) }, words);
      }),
      row.flatMap((x) => x.born.map((b, i) => h('i', { class: `gift ${mark(x)} ${x.stirs ? 'stirs' : ''}`, title: say('{gene}, from {family}', { gene: mutation(x.lineage, b.id).name, family: FAMILIES[b.family].name }), style: { left: `${q.at[x.lineage].x0 + 12 + i * 23}px`, top: `${q.at[x.lineage].y}px`, '--f': HUE[b.family] } }, glyph(x.lineage, b.id)))),
      h('ul', { class: 'families', style: { top: `${q.pitch * 2 + 5}px`, width: `${q.cell * 3.5}px` } }, FAMILY_IDS.map((x) => h('li', { class: `${strongest.includes(x) ? 'top' : ''} ${n(x) || add === x ? '' : 'none'}`, title: `${FAMILIES[x].name}: ${FAMILIES[x].what}` }, chip(x), h('span', {}, FAMILIES[x].name), h('b', {}, n(x)), add === x ? h('em', {}, '+1') : null))),
      h('div', { class: 'today', style: { left: `${q.cell * 3.12}px`, height: `${q.pitch - 8}px`, width: `${q.width - q.cell * 3.12}px` } },
        kin ? [h('p', {}, h('b', {}, kin.name), ' ', h('i', {}, kin.latin), was && was !== kin ? [' ', h('s', {}, was.name)] : null), s.end ? null : h('small', {}, `${say('Where your line ends up if it goes all the way.')} ${kin.text}`)]
          : s.end === null ? null : [h('p', {}, h('b', {}, say('Everything is still open'))), h('small', {}, say('Your very first mutation already changes what your line can become, billions of years from now.'))]));
  }

  /** Draws itself for as long as it is on the page. */
  live(s: LineState): this {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lost = 0, size = '', last = -1e9;
    const frame = (now: number) => {
      if (!this.el.isConnected && ++lost > 90) return;
      requestAnimationFrame(frame);
      if (!this.el.isConnected || now - last < 30) return;
      last = now;
      const is = `${this.el.clientWidth} ${this.el.clientHeight}`;
      if (is !== size) {
        size = is;
        this.draw(s);
      } else if (still) return;
      this.paint(still ? 0 : now / 1000);
    };
    requestAnimationFrame(frame);
    return this;
  }

  /** One frame. */
  paint(t: number): void {
    const { q, canvas } = this;
    if (!q) return;
    const k = Math.min(3, (devicePixelRatio || 1) * uiScale()), w = Math.round(q.width * k), hgt = Math.round(q.height * k);
    if (canvas.width !== w || canvas.height !== hgt) Object.assign(canvas, { width: w, height: hgt });
    const c = canvas.getContext('2d')!;
    this.own ??= (getComputedStyle(canvas).color.match(/[\d.]+/g) ?? ['154', '220', '174']).slice(0, 3).map(Number) as RGB;
    c.setTransform(k, 0, 0, k, 0, 0);
    paintLine(c, q, this.stops, { own: this.own, pulse: this.pulse, ends: this.ends }, t);
  }
}

/** A stage of this line, wherever it is: as it was, as it is, or as it would begin. */
export function lineAt(line: Line, l: LineageId): Line {
  if (l === line.lineage) return line;
  const i = past(line).findIndex((c) => c.lineage === l);
  return i >= 0 ? chapter(line, i) : arrival(line, l);
}
