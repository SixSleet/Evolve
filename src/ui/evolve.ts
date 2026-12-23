import { ABILITIES } from '../sim/abilities';
import { blockedBy, isClosed, type Mutation, type Tree } from '../sim/genome';
import { LINEAGES, type Transition } from '../sim/lineages';
import { mutation, openRoads, roadsClosedBy, type Run } from '../sim/run';
import { TRAIT_LABEL, type Traits, type TraitKey } from '../sim/traits';
import { TREES } from '../sim/trees';
import { fill, h, svg, uiScale } from './dom';
import { icon } from './icons';
import { price } from './skills';

const KIND: Record<Mutation['kind'], string> = {
  point: 'Point mutation', duplication: 'Gene duplication', regulatory: 'Change in a gene switch', loss: 'Gene loss', transfer: 'Gene picked up from a neighbour', symbiosis: 'Living partner taken in', genome: 'Whole genome copied',
};

interface Spot { m: Mutation; x: number; y: number }
interface Plan { spots: Spot[]; width: number; height: number; heads: { name: string; x: number; y: number; w: number }[]; box: number }
interface Limb { name: string; cols: number; top: number; cells: { m: Mutation; col: number; row: number }[] }
const ROW = 70, GAP = 20, TALL = 46, FOOT = 34, NARROW = 97;

/** One branch on its own. Every chain keeps its own columns, so lines never pass behind a mutation they have nothing to do with. */
function limb(tree: Tree, id: string, name: string): Limb {
  const mine = tree.nodes.filter((n) => n.branch === id);
  const parent = (m: Mutation) => m.needs?.find((n) => mine.some((x) => x.id === n));
  const kids = (n: string) => mine.filter((m) => parent(m) === n);
  const cells: Limb['cells'] = [];
  let col = 0, top = 0;
  const place = (m: Mutation, row: number): number => {
    top = Math.max(top, row);
    const at = kids(m.id).map((k) => place(k, row + 1));
    const mine = at.length ? (at[0]! + at[at.length - 1]!) / 2 : col++;
    cells.push({ m, col: mine, row });
    return mine;
  };
  const roots = mine.filter((m) => !parent(m));
  for (const r of roots.filter((m) => kids(m.id).length)) place(r, 0);
  // Lone mutations share a column.
  const single = roots.filter((m) => !kids(m.id).length);
  const stack = Math.max(2, Math.ceil(single.length / Math.max(1, Math.round(single.length / 3.4))));
  single.forEach((m, i) => {
    top = Math.max(top, i % stack);
    cells.push({ m, col: col + Math.floor(i / stack), row: i % stack });
  });
  return { name, cols: col + Math.ceil(single.length / stack), top, cells };
}

/** Branches side by side, growing upwards, in as many rows as the window needs. */
export function arrange(tree: Tree, room: number): Plan {
  const limbs = tree.branches.map((b) => limb(tree, b.id, b.name));
  const span = (l: Limb[]) => l.reduce((s, x) => s + x.cols, 0);
  const fits = (l: Limb[], w: number) => span(l) * w + GAP * (l.length - 1) + 8 <= room;
  const lines: Limb[][] = [[]];
  for (const l of limbs) {
    const line = lines[lines.length - 1]!;
    if (line.length && !fits([...line, l], NARROW)) lines.push([l]);
    else line.push(l);
  }
  const w = Math.min(158, Math.max(NARROW, Math.min(...lines.map((l) => (room - GAP * (l.length - 1) - 8) / span(l)))));
  const spots: Spot[] = [], heads: Plan['heads'] = [];
  let y = 8, width = 0;
  const wide = Math.max(...lines.map((l) => span(l) * w + GAP * (l.length - 1)));
  for (const line of lines) {
    const base = y + (Math.max(...line.map((l) => l.top)) + 1) * ROW;
    let x = 4 + (wide - span(line) * w - GAP * (line.length - 1)) / 2;
    for (const l of line) {
      for (const c of l.cells) spots.push({ m: c.m, x: x + (c.col + 0.5) * w, y: base - c.row * ROW - TALL / 2 });
      heads.push({ name: l.name, x, y: base + 5, w: l.cols * w });
      x += l.cols * w + GAP;
    }
    width = Math.max(width, wide + 8);
    y = base + FOOT;
  }
  return { spots, width, height: y, heads, box: w - 9 };
}

const SHARE = new Set<TraitKey>(['armour', 'stealth', 'immunity', 'shade', 'support', 'skin', 'swim', 'oxygen']);

/** Traits that change, in units that mean something, and whether that is good for you. */
export function changes(before: Traits, after: Traits): { label: string; text: string; good: boolean }[] {
  const out = [];
  for (const [k, [label, better]] of Object.entries(TRAIT_LABEL) as [TraitKey, [string, 'more' | 'less']][]) {
    const a = before[k], b = after[k];
    if (Math.abs(a - b) < 1e-6) continue;
    const pct = (v: number) => `${Math.round(v * 100)}%`;
    const text = k === 'heat' ? `${Math.round(a)} to ${Math.round(b)} °C` : SHARE.has(k) ? `${pct(a)} to ${pct(b)}` : a < 0.02 ? 'new' : `${b > a ? '+' : '−'}${Math.max(1, Math.round(Math.abs(b / a - 1) * 100))}%`;
    out.push({ label, text, good: (b > a) === (better === 'more') });
  }
  return out;
}

/** A stretch of the gene, letter by letter. Illustrative: the letters are not the real sequence. */
function strand(m: Mutation): HTMLElement {
  let s = 0;
  for (const ch of m.id + m.gene) s = (s * 31 + ch.charCodeAt(0)) >>> 0;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32);
  const base = () => 'ACGT'[Math.floor(rnd() * 4)]!;
  const seq = Array.from({ length: 30 }, () => ({ b: base(), c: '' }));
  const at = 11;
  switch (m.kind) {
    case 'point': seq[at]!.c = 'new'; seq[at]!.b = base(); break;
    case 'duplication': for (let i = 0; i < 7; i++) { seq[at + i] = { b: seq[at - 7 + i]!.b, c: 'new' }; seq[at - 7 + i]!.c = 'src'; } break;
    case 'regulatory': for (let i = 1; i < 6; i++) seq[i]!.c = 'new'; break;
    case 'loss': for (let i = 0; i < 9; i++) seq[at + i]!.c = 'cut'; break;
    case 'transfer': case 'symbiosis': for (let i = 0; i < 13; i++) seq[at + i - 2]!.c = 'new'; break;
    case 'genome': for (let i = 0; i < 15; i++) seq[15 + i] = { b: seq[i]!.b, c: 'new' }; break;
  }
  return h('div', { class: 'strand', 'aria-hidden': 'true' }, seq.map((q, i) => h('i', { class: `${q.b} ${q.c}`, style: { '--i': String(i) } }, q.b)));
}

export interface EvolveHooks {
  /** Show this genome on the body behind the panel. */
  preview(genome: readonly string[]): void;
  choose(id: string | null): void;
  tick(): void;
}

/** The mutation tree. Between generations it is where you choose; from the pause menu it is a map. */
export class EvolveScreen {
  readonly el: HTMLElement;
  private readonly map = h('div', { class: 'map', tabindex: '-1' });
  private readonly side = h('section', { class: 'side' });
  private readonly roads = h('div', { class: 'roads' });
  private picked: string | null = null;
  private run!: Run;
  private base!: Traits;
  private choosing = true;
  private gap = 0;
  private pheno!: (g: readonly string[]) => Traits;

  constructor(private readonly hooks: EvolveHooks) {
    this.el = h('div', { class: 'evolve', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Mutations' }, h('section', { class: 'tree' }, this.roads, this.map), this.side);
  }

  open(run: Run, phenotype: (g: readonly string[]) => Traits, choosing: boolean): void {
    this.run = run;
    this.pheno = phenotype;
    this.base = phenotype(run.genome);
    this.choosing = choosing;
    this.picked = null;
    this.drawRoads();
    this.drawSide();
    requestAnimationFrame(() => {
      this.drawTree();
      this.hooks.preview(run.genome);
      // Start at the root, and bring the mutations on offer into view.
      this.map.scrollTop = this.map.scrollHeight;
      const first = this.map.querySelector<HTMLElement>('.node.offer');
      first?.scrollIntoView({ block: 'nearest', inline: 'center' });
      (first ?? this.map).focus({ preventScroll: true });
    });
  }

  /** Lays the tree out again after the window changed size. */
  fit(): void {
    if (this.el.isConnected) this.drawTree();
  }

  private state(tree: Tree, m: Mutation): string {
    const g = this.run.genome;
    if (g.includes(m.id)) return 'have';
    if (isClosed(tree, g, m)) return 'closed';
    if (this.choosing && this.run.offered?.includes(m.id)) return 'offer';
    if ((m.needs ?? []).every((n) => g.includes(n))) return 'near';
    return 'far';
  }

  private drawRoads(): void {
    const L = LINEAGES[this.run.lineage];
    const open = openRoads(this.run);
    const losing = this.picked ? roadsClosedBy(this.run, this.picked) : [];
    const has = (id: string) => this.run.genome.includes(id) || this.picked === id;
    fill(this.roads, h('h2', {}, `Where this line can go`), L.transitions.map((t: Transition) => {
      const shut = !open.includes(t), risk = losing.includes(t);
      return h('div', { class: `goalroad ${shut ? 'shut' : ''} ${risk ? 'risk' : ''}` },
        h('b', {}, t.name),
        shut ? h('span', {}, 'Closed for this line') : risk ? h('span', {}, 'This choice closes it') :
          h('span', {}, t.needs.map((n) => h('em', { class: has(n) ? 'done' : '' }, mutation(this.run.lineage, n).name))));
    }));
  }

  private drawTree(): void {
    const tree: Tree = TREES[this.run.lineage];
    const room = this.map.clientWidth || (innerWidth * 0.6) / uiScale();
    const { spots, width, height, heads, box } = arrange(tree, room);
    // On a wide screen the body stands between the tree and the details, otherwise above the details.
    this.gap = (room - width) * uiScale();
    this.el.classList.toggle('wide', this.gap > 300);
    this.el.style.setProperty('--tree', `${width * uiScale()}px`);
    const at = (id: string) => spots.find((s) => s.m.id === id)!;
    const lines = svg('svg', { width, height, viewBox: `0 0 ${width} ${height}`, 'aria-hidden': 'true' });
    for (const s of spots)
      for (const n of s.m.needs ?? []) {
        const a = at(n);
        const lit = this.run.genome.includes(n) && (this.run.genome.includes(s.m.id) || this.state(tree, s.m) === 'offer');
        if (Math.abs(s.y - a.y) < 2) {
          lines.append(svg('path', { d: `M${a.x} ${a.y - TALL / 2} q${(s.x - a.x) / 2} -30 ${s.x - a.x} 0`, class: `need ${lit ? 'lit' : ''} ${this.state(tree, s.m)}` }));
          continue;
        }
        const up = s.y < a.y ? 1 : -1;
        const y0 = a.y - (up * TALL) / 2, y1 = s.y + (up * TALL) / 2, mid = (y0 + y1) / 2;
        lines.append(svg('path', { d: `M${a.x} ${y0} C${a.x} ${mid} ${s.x} ${mid} ${s.x} ${y1}`, class: `need ${lit ? 'lit' : ''} ${this.state(tree, s.m)}` }));
      }
    const seen = new Set<string>();
    for (const s of spots)
      for (const x of s.m.excludes ?? []) {
        const key = [s.m.id, x].sort().join();
        if (seen.has(key)) continue;
        seen.add(key);
        const a = at(x);
        // Either one or the other: neighbours are joined by a bar, distant rivals only while one of them is selected.
        const near = Math.abs(a.y - s.y) < 2 && Math.abs(a.x - s.x) < box * 1.25;
        const [l, r] = a.x < s.x ? [a, s] : [s, a];
        lines.append(svg('path', {
          d: near ? `M${l.x + box / 2} ${l.y} H${r.x - box / 2}` : `M${l.x} ${l.y - TALL / 2} Q${(l.x + r.x) / 2} ${Math.min(l.y, r.y) - TALL} ${r.x} ${r.y - TALL / 2}`,
          class: `or ${near ? '' : 'far'}`, 'data-ends': `${s.m.id} ${x}`,
        }));
      }
    const label: Record<string, string> = { have: 'in your genome', closed: 'closed', offer: 'on offer now', near: 'did not occur this time', far: 'needs earlier mutations' };
    const nodes = spots.map((s) => {
      const st = this.state(tree, s.m);
      return h('button', {
        type: 'button', class: `node ${st} ${this.picked === s.m.id ? 'picked' : ''}`, 'data-id': s.m.id, 'aria-label': `${s.m.name}, ${label[st]}`, 'aria-pressed': this.picked === s.m.id ? 'true' : 'false',
        style: { left: `${s.x - box / 2}px`, top: `${s.y - TALL / 2}px`, width: `${box}px`, height: `${TALL}px` }, onclick: () => this.pick(s.m.id),
      }, s.m.name);
    });
    fill(this.map, h('div', { class: `sheet ${box < 101 ? 'tight' : ''}`, style: { width: `${width}px`, height: `${height}px` } }, lines, nodes,
      heads.map((b) => h('span', { class: 'branch', style: { left: `${b.x}px`, width: `${b.w}px`, top: `${b.y}px` } }, b.name))));
  }

  private pick(id: string): void {
    this.hooks.tick();
    this.picked = id;
    this.drawRoads();
    for (const l of Array.from(this.map.querySelectorAll('.or'))) l.classList.toggle('on', l.getAttribute('data-ends')!.split(' ').includes(id));
    for (const n of Array.from(this.map.querySelectorAll<HTMLElement>('.node'))) {
      const on = n.dataset.id === id;
      n.classList.toggle('picked', on);
      n.setAttribute('aria-pressed', String(on));
    }
    this.drawSide();
    const st = this.state(TREES[this.run.lineage], mutation(this.run.lineage, id));
    this.hooks.preview(st === 'offer' ? [...this.run.genome, id] : this.run.genome);
  }

  private drawSide(): void {
    const tree: Tree = TREES[this.run.lineage], run = this.run;
    const n = run.offered?.length ?? 0;
    if (!this.picked) {
      fill(this.side,
        this.choosing
          ? [h('h1', {}, 'Your offspring are not all alike'),
            h('p', {}, `Copying DNA is never perfect. Among ${this.crowd()} daughters, ${n} ${n === 1 ? 'mutation' : 'mutations'} turned up that ${n === 1 ? 'does' : 'do'} something useful. Pick the one your line will carry.`),
            h('p', { class: 'dim' }, 'Every choice has a price, and some rule out others for good.')]
          : [h('h1', {}, 'Your genome so far'), h('p', {}, run.genome.length ? `${run.genome.length} ${run.genome.length === 1 ? 'mutation' : 'mutations'} in this lineage. Select any of them to read what it does.` : 'No mutations in this lineage yet. The first choice comes when you reproduce.')],
        this.choosing ? h('button', { type: 'button', class: 'quiet', onclick: () => this.hooks.choose(null) }, 'Pass on an unchanged genome') : h('button', { type: 'button', class: 'go', onclick: () => this.hooks.choose(null) }, 'Back'));
      return;
    }
    const m = mutation(run.lineage, this.picked);
    const st = this.state(tree, m);
    const after = st === 'have' ? this.base : this.pheno([...run.genome, m.id]);
    const before = st === 'have' ? this.pheno(run.genome.filter((g) => g !== m.id)) : this.base;
    const closes = st === 'have' || st === 'closed' ? [] : roadsClosedBy(run, m.id);
    const rivals = st === 'have' || st === 'closed' ? [] : tree.nodes.filter((x) => (m.excludes?.includes(x.id) || x.excludes?.includes(m.id)) && !isClosed(tree, run.genome, x));
    const blocker = blockedBy(tree, run.genome, m) ?? isClosed(tree, run.genome, m);
    const able = ABILITIES[run.lineage].find((a) => a.id === m.id);
    const missing = (m.needs ?? []).filter((x) => !run.genome.includes(x)).map((x) => mutation(run.lineage, x).name);
    fill(this.side,
      h('h1', {}, m.name),
      h('p', { class: 'gene' }, `${KIND[m.kind]} in ${m.gene}`), strand(m),
      h('p', { class: 'gain' }, m.gain), h('p', { class: 'cost' }, m.cost),
      able ? h('p', { class: 'able' }, icon(able.icon), h('span', {}, h('b', {}, `${st === 'have' ? 'Action' : 'New action'}: ${able.label}`), able.text, ' ', h('span', {}, price(able)))) : null,
      h('ul', { class: 'traits' }, changes(before, after).map((c) => h('li', { class: c.good ? 'good' : 'bad' }, h('span', {}, c.label), h('b', {}, c.text)))),
      closes.length || rivals.length || m.closes ? h('div', { class: 'closing' },
        m.closes ? h('p', {}, m.closes) : null,
        rivals.length ? h('p', {}, `You can never take: ${rivals.map((r) => r.name).join(', ')}.`) : null,
        closes.map((t) => h('p', { class: 'shutting' }, `Closes a road: ${t.name}.`)),
        m.becomes && !openRoads({ lineage: run.lineage, genome: [...run.genome, m.id] }).length ? h('p', {}, `If you stop here, your descendants are ${m.becomes}.`) : null) : null,
      h('p', { class: 'evidence' }, m.evidence),
      st === 'offer' ? h('button', { type: 'button', class: 'go', onclick: () => this.hooks.choose(m.id) }, 'Take this mutation')
        : h('p', { class: 'why' }, st === 'have' ? 'Already in your genome.' : st === 'closed' ? `Closed: your line has ${blocker?.name.toLowerCase() ?? 'taken another road'}.` : missing.length ? `Needs ${missing.join(' and ')} first.` : this.choosing ? 'Possible, but it did not turn up this generation. A larger population finds more mutations.' : 'One step away. It may turn up when you next reproduce.'),
      this.choosing ? null : h('button', { type: 'button', class: 'quiet', onclick: () => this.hooks.choose(null) }, 'Back'));
    this.side.scrollTop = 0;
  }
  /** The part of the window left free for the living body, in pixels. */
  stage(): { x: number; y: number; w: number; h: number } {
    const r = this.side.getBoundingClientRect();
    if (this.gap > 300) return { x: r.left - this.gap, y: 0, w: this.gap, h: innerHeight };
    return { x: r.left, y: 0, w: r.width, h: Math.max(120, r.top) };
  }
  private crowd(): string {
    return (Math.round((this.run.population / 100) * 90 + 10) * 1e6).toLocaleString('en-US');
  }
}

