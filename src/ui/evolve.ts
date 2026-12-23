import { blockedBy, isClosed, type Mutation, type Tree } from '../sim/genome';
import { LINEAGES, type Transition } from '../sim/lineages';
import { mutation, openRoads, roadsClosedBy, type Run } from '../sim/run';
import { TRAIT_LABEL, type Traits, type TraitKey } from '../sim/traits';
import { TREES } from '../sim/trees';
import { fill, h, svg } from './dom';

const KIND: Record<Mutation['kind'], string> = {
  point: 'Point mutation', duplication: 'Gene duplication', regulatory: 'Change in a gene switch', loss: 'Gene loss', transfer: 'Gene picked up from a neighbour', symbiosis: 'Living partner taken in', genome: 'Whole genome copied',
};

interface Spot { m: Mutation; x: number; y: number }
interface Plan { spots: Spot[]; width: number; height: number; heads: { name: string; x: number; w: number }[]; box: number }
const ROW = 72, GAP = 20, TALL = 46;

/**
 * Branches side by side, growing upwards. Within a branch every chain keeps its own columns, so
 * lines never pass behind a mutation they have nothing to do with. Lone mutations share a column.
 */
function arrange(tree: Tree, room: number): Plan {
  const node = new Map(tree.nodes.map((n) => [n.id, n]));
  const cells: { m: Mutation; col: number; row: number }[] = [];
  const heads: { name: string; from: number; cols: number }[] = [];
  let start = 0, top = 0;
  for (const b of tree.branches) {
    const mine = tree.nodes.filter((n) => n.branch === b.id);
    const parent = (m: Mutation) => m.needs?.find((id) => node.get(id)?.branch === b.id);
    const kids = (id: string) => mine.filter((m) => parent(m) === id);
    let col = start;
    const place = (m: Mutation, row: number): number => {
      top = Math.max(top, row);
      const below = kids(m.id);
      if (!below.length) {
        cells.push({ m, col, row });
        return col++;
      }
      const at = below.map((k) => place(k, row + 1));
      const mid = (at[0]! + at[at.length - 1]!) / 2;
      cells.push({ m, col: mid, row });
      return mid;
    };
    const roots = mine.filter((m) => !parent(m));
    for (const r of roots.filter((m) => kids(m.id).length)) place(r, 0);
    const single = roots.filter((m) => !kids(m.id).length);
    const stack = Math.max(2, Math.ceil(single.length / Math.max(1, Math.round(single.length / 3.4))));
    single.forEach((m, i) => {
      const row = i % stack;
      top = Math.max(top, row);
      cells.push({ m, col: col + Math.floor(i / stack), row });
    });
    col += Math.ceil(single.length / stack);
    heads.push({ name: b.name, from: start, cols: col - start });
    start = col;
  }
  const gaps = GAP * (tree.branches.length - 1);
  const w = Math.min(158, Math.max(innerWidth > 900 ? 97 : 112, (room - gaps - 8) / start));
  const x = (c: number) => (c + 0.5) * w + GAP * heads.findIndex((q) => c >= q.from - 0.01 && c < q.from + q.cols - 0.01) + 4;
  const height = (top + 1) * ROW + 14;
  return {
    spots: cells.map((c) => ({ m: c.m, x: x(c.col), y: height - c.row * ROW - TALL / 2 - 6 })),
    width: start * w + gaps + 8, height, box: w - 9,
    heads: heads.map((q, i) => ({ name: q.name, x: q.from * w + i * GAP + 4, w: q.cols * w })),
  };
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
    this.hooks.preview(run.genome);
    requestAnimationFrame(() => {
      this.drawTree();
      // Start at the root, and bring the mutations on offer into view.
      this.map.scrollTop = this.map.scrollHeight;
      const first = this.map.querySelector<HTMLElement>('.node.offer');
      first?.scrollIntoView({ block: 'nearest', inline: 'center' });
      (first ?? this.map).focus({ preventScroll: true });
    });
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
    const { spots, width, height, heads, box } = arrange(tree, this.map.clientWidth || innerWidth * 0.6);
    const at = (id: string) => spots.find((s) => s.m.id === id)!;
    const lines = svg('svg', { width, height, viewBox: `0 0 ${width} ${height}`, 'aria-hidden': 'true' });
    for (const s of spots)
      for (const n of s.m.needs ?? []) {
        const a = at(n);
        const lit = this.run.genome.includes(n) && (this.run.genome.includes(s.m.id) || this.state(tree, s.m) === 'offer');
        const y0 = a.y - TALL / 2, y1 = s.y + TALL / 2, mid = (y0 + y1) / 2;
        lines.append(svg('path', { d: `M${a.x} ${y0} C${a.x} ${mid} ${s.x} ${mid} ${s.x} ${y1}`, class: `need ${lit ? 'lit' : ''} ${this.state(tree, s.m)}` }));
      }
    const seen = new Set<string>();
    for (const s of spots)
      for (const x of s.m.excludes ?? []) {
        const key = [s.m.id, x].sort().join();
        if (seen.has(key)) continue;
        seen.add(key);
        const a = at(x);
        // Either one or the other: joined by a bar.
        if (Math.abs(a.y - s.y) < 2) {
          const [l, r] = a.x < s.x ? [a, s] : [s, a];
          lines.append(svg('path', { d: r.x - l.x < box * 1.25 ? `M${l.x + box / 2} ${l.y} H${r.x - box / 2}` : `M${l.x} ${l.y - TALL / 2} q${(r.x - l.x) / 2} -26 ${r.x - l.x} 0`, class: 'or' }));
        } else lines.append(svg('path', { d: `M${a.x + 40} ${a.y} Q${(a.x + s.x) / 2 + 60} ${(a.y + s.y) / 2} ${s.x + 40} ${s.y}`, class: 'or' }));
      }
    const label: Record<string, string> = { have: 'in your genome', closed: 'closed', offer: 'on offer now', near: 'did not occur this time', far: 'needs earlier mutations' };
    const nodes = spots.map((s) => {
      const st = this.state(tree, s.m);
      return h('button', {
        type: 'button', class: `node ${st} ${this.picked === s.m.id ? 'picked' : ''}`, 'data-id': s.m.id, 'aria-label': `${s.m.name}, ${label[st]}`, 'aria-pressed': this.picked === s.m.id ? 'true' : 'false',
        style: { left: `${s.x - box / 2}px`, top: `${s.y - TALL / 2}px`, width: `${box}px`, height: `${TALL}px` }, onclick: () => this.pick(s.m.id),
      }, s.m.name);
    });
    fill(this.map, h('div', { class: `sheet ${box < 101 ? 'tight' : ''}`, style: { width: `${width}px`, height: `${height + 26}px` } }, lines, nodes,
      heads.map((b) => h('span', { class: 'branch', style: { left: `${b.x}px`, width: `${b.w}px`, top: `${height}px` } }, b.name))));
  }

  private pick(id: string): void {
    this.hooks.tick();
    this.picked = id;
    this.drawRoads();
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
    const missing = (m.needs ?? []).filter((x) => !run.genome.includes(x)).map((x) => mutation(run.lineage, x).name);
    fill(this.side,
      h('h1', {}, m.name),
      h('p', { class: 'gene' }, `${KIND[m.kind]} in ${m.gene}`), strand(m),
      h('p', { class: 'gain' }, m.gain), h('p', { class: 'cost' }, m.cost),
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
  /** Bottom edge of the free space above the details, in pixels. */
  get clear(): number {
    return this.side.getBoundingClientRect().top;
  }
  get panel(): number {
    return this.side.getBoundingClientRect().width;
  }
  private crowd(): string {
    return (Math.round((this.run.population / 100) * 90 + 10) * 1e6).toLocaleString('en-US');
  }
}

