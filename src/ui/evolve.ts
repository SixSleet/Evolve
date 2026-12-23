import { ABILITIES } from '../sim/abilities';
import { CLASSES, classOf, classTo } from '../sim/classes';
import { blockedBy, isClosed, type Mutation, type Tree } from '../sim/genome';
import { LINEAGES, type Transition } from '../sim/lineages';
import { aimOf, mutation, openRoads, roadsClosedBy, type Run } from '../sim/run';
import { TRAIT_LABEL, type Traits, type TraitKey } from '../sim/traits';
import { TREES } from '../sim/trees';
import { fill, h, uiScale } from './dom';
import { glyph } from './glyphs';
import { coil, paint, type Helix } from './helix';
import { icon } from './icons';
import { price } from './skills';

const KIND: Record<Mutation['kind'], string> = {
  point: 'Point mutation', duplication: 'Gene duplication', regulatory: 'Change in a gene switch', loss: 'Gene loss', transfer: 'Gene picked up from a neighbour', symbiosis: 'Living partner taken in', genome: 'Whole genome copied',
};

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
  /** Take the next step now instead of having offspring. */
  leave(): void;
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
      // Start at the top, and bring the mutations on offer into view.
      this.map.scrollTop = 0;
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

  /** The three classes: what each becomes, how far you are, and what a choice does to them. */
  private drawRoads(): void {
    const { lineage, genome } = this.run, L = LINEAGES[lineage], mine = classOf(lineage, genome);
    const open = openRoads(this.run);
    const losing = this.picked ? roadsClosedBy(this.run, this.picked) : [];
    const has = (id: string) => genome.includes(id) || this.picked === id;
    fill(this.roads, h('h2', {}, mine ? `Your class: ${mine.name}` : 'Three classes, and you can only be one'), L.transitions.map((t: Transition) => {
      const c = classTo(lineage, t.id)!, shut = !open.includes(t), risk = losing.includes(t);
      return h('button', { type: 'button', class: `class ${shut ? 'shut' : ''} ${risk ? 'risk' : ''} ${mine === c ? 'mine' : ''}`, 'data-class': c.road, 'aria-label': `${c.name}, becomes ${c.becomes}${shut ? ', closed' : ''}`, onclick: () => this.pick(c.sign, true) },
        h('i', { class: 'bead' }, glyph(lineage, c.sign)),
        h('span', {}, h('b', {}, c.name), h('span', { class: 'into' }, c.becomes),
          shut ? h('small', {}, 'Closed for this line') : risk ? h('small', {}, 'This choice closes it') :
            h('small', {}, 'Needs ', t.needs.map((n) => h('em', { class: has(n) ? 'done' : '' }, mutation(lineage, n).name)))));
    }));
  }

  private drawTree(): void {
    const tree: Tree = TREES[this.run.lineage], { lineage, genome } = this.run;
    const room = this.map.clientWidth || (innerWidth * 0.6) / uiScale(), tall = this.map.clientHeight || (innerHeight * 0.85) / uiScale();
    const q = coil(tree, room - 4, tall - 4);
    // On a wide screen the body stands between the tree and the details, otherwise above the details.
    this.gap = (room - q.width) * uiScale();
    this.el.classList.toggle('wide', this.gap > 300);
    this.el.style.setProperty('--tree', `${q.width * uiScale()}px`);
    const label: Record<string, string> = { have: 'in your genome', closed: 'closed', offer: 'on offer now', near: 'did not occur this time', far: 'needs earlier mutations' };
    const nodes = q.seats.map((s) => {
      const st = this.state(tree, s.m), left = s.side < 0;
      const wants = st === 'far' ? (s.m.needs ?? []).filter((n) => !genome.includes(n)).map((n) => mutation(lineage, n).name) : [];
      return h('button', {
        type: 'button', class: `node ${st} ${left ? 'left' : ''} ${this.picked === s.m.id ? 'picked' : ''}`, 'data-id': s.m.id, 'aria-label': `${s.m.name}, ${label[st]}`, 'aria-pressed': this.picked === s.m.id ? 'true' : 'false',
        style: { top: `${s.y}px`, [left ? 'right' : 'left']: `${(left ? q.width - s.x : s.x) - q.r}px` }, onclick: () => this.pick(s.m.id),
      }, h('i', { class: 'bead' }, glyph(lineage, s.m.id)), h('span', {}, s.m.name, wants.length ? h('small', {}, `needs ${wants.join(' and ')}`) : null));
    });
    const canvas = h('canvas', { 'aria-hidden': 'true', style: { width: `${q.width}px`, height: `${q.height}px` } });
    // The strands run in opposite directions, so each end has one 5′ and one 3′.
    const ends = ['5′', '3′', ...(q.turns.length % 2 ? ['3′', '5′'] : ['5′', '3′'])].map((t, i) =>
      h('span', { class: 'end', style: { left: `${q.axis + (i % 2 ? 44 : -44)}px`, top: `${i < 2 ? 1 : q.height - 19}px` } }, t));
    fill(this.map, h('div', { class: `sheet ${q.label < 120 || q.row < 44 ? 'tight' : ''}`, style: { width: `${q.width}px`, height: `${q.height}px`, '--r': `${q.r}px`, '--label': `${q.label}px` } }, canvas,
      q.turns.flatMap((u) => {
        const c = classTo(lineage, u.id), mine = classOf(lineage, genome), look = !c ? '' : mine === c ? 'mine' : mine || isClosed(tree, genome, mutation(lineage, c.sign)) ? 'shut' : '';
        const top = `${u.top + q.row * 0.06}px`;
        return [h('span', { class: `branch ${look}`, style: { right: `${q.width - q.axis + 62}px`, top } }, u.name), c ? h('span', { class: `branch into ${look}`, style: { left: `${q.axis + 56}px`, top } }, c.becomes) : null];
      }), nodes, ends));
    this.animate(canvas, q, tree);
  }

  /** Repaints the helix while it is on screen. */
  private animate(canvas: HTMLCanvasElement, q: Helix, tree: Tree): void {
    const c = canvas.getContext('2d')!, k = Math.min(3, (devicePixelRatio || 1) * uiScale()), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    canvas.width = Math.round(q.width * k);
    canvas.height = Math.round(q.height * k);
    let last = -1e9, lost = 0, own: [number, number, number] | null = null, shown: string | null = null;
    const draw = (now: number) => {
      // Gone from the page, not only waiting to be put there.
      if (!canvas.isConnected && ++lost > 90) return;
      requestAnimationFrame(draw);
      if (!canvas.isConnected || now - last < (still && shown === this.picked ? Infinity : 30)) return;
      last = now;
      shown = this.picked;
      own ??= (getComputedStyle(canvas).color.match(/[\d.]+/g) ?? ['154', '220', '174']).slice(0, 3).map(Number) as [number, number, number];
      c.setTransform(k, 0, 0, k, 0, 0);
      paint(c, q, { state: (m) => this.state(tree, m), picked: this.picked, own }, still ? 0 : now / 1000);
    };
    requestAnimationFrame(draw);
  }

  private pick(id: string, show = false): void {
    this.hooks.tick();
    this.picked = id;
    this.drawRoads();
    for (const n of Array.from(this.map.querySelectorAll<HTMLElement>('.node'))) {
      const on = n.dataset.id === id;
      n.classList.toggle('picked', on);
      n.setAttribute('aria-pressed', String(on));
      if (on && show) n.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
    this.drawSide();
    const st = this.state(TREES[this.run.lineage], mutation(this.run.lineage, id));
    this.hooks.preview(st === 'offer' ? [...this.run.genome, id] : this.run.genome);
  }

  private drawSide(): void {
    const tree: Tree = TREES[this.run.lineage], run = this.run;
    const n = run.offered?.length ?? 0, { road, ready } = aimOf(run);
    if (!this.picked) {
      const go = ready && road ? h('button', { type: 'button', class: 'go', onclick: () => this.hooks.leave() }, `${road.name} now`) : null;
      const onward = ready && road ? h('div', { class: 'decides' }, h('b', {}, `The way on is open: ${road.name.toLowerCase()}`), h('p', {}, road.how)) : null;
      const same = (cls: string, text: string) => h('button', { type: 'button', class: cls, onclick: () => this.hooks.choose(null) }, text);
      fill(this.side,
        !this.choosing ? [h('h1', {}, 'Your genome so far'), onward, h('p', {}, run.genome.length ? `${run.genome.length} ${run.genome.length === 1 ? 'mutation' : 'mutations'} in this lineage. Select any of them to read what it does.` : 'No mutations in this lineage yet. The first choice comes when you reproduce.')]
          : !n ? [h('h1', {}, 'Your line has learned all there is to learn here'), onward, h('p', {}, 'None of your daughters differs in a way that would help.')]
            : [h('h1', {}, 'Your offspring are not all alike'),
              h('p', {}, `Copying DNA is never perfect. Among ${this.crowd()} daughters, ${n} ${n === 1 ? 'mutation' : 'mutations'} turned up that ${n === 1 ? 'does' : 'do'} something useful. Pick the one your line will carry.`), onward,
              onward ? null : h('p', {}, classOf(run.lineage, run.genome) ? 'Your class decides what your line becomes. Its own mutations are on its part of the helix.' : `Three of them decide your class, and with it what you become: ${CLASSES[run.lineage]!.map((c) => c.name.toLowerCase()).join(', ')}. Taking one closes the other two.`),
              h('p', { class: 'dim' }, onward ? 'You can also stay a while and take more mutations first.' : 'Every choice has a price, and some rule out others for good.')],
        !this.choosing ? h('div', { class: 'acts' }, h('button', { type: 'button', class: 'go', onclick: () => this.hooks.choose(null) }, 'Back'), go && h('button', { type: 'button', class: 'quiet', onclick: () => this.hooks.leave() }, `${road!.name} now`))
          : h('div', { class: 'acts' }, go, same('quiet', n || !go ? 'Pass on an unchanged genome' : 'Divide without a change')));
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
    const decides = CLASSES[run.lineage]!.find((c) => c.sign === m.id), signs = CLASSES[run.lineage]!.map((c) => c.sign);
    const missing = (m.needs ?? []).filter((x) => !run.genome.includes(x)).map((x) => mutation(run.lineage, x).name);
    fill(this.side,
      h('div', { class: `mutant ${st}` }, h('i', { class: 'bead' }, glyph(run.lineage, m.id)), h('h1', {}, m.name)),
      h('p', { class: 'gene' }, `${KIND[m.kind]} in ${m.gene}`), strand(m),
      decides ? h('div', { class: 'decides' }, h('b', {}, `${st === 'have' ? 'Your class' : 'Decides your class'}: ${decides.name}`), h('p', {}, decides.text), h('p', {}, `You evolve into: ${decides.becomes}.`)) : null,
      h('p', { class: 'gain' }, m.gain), h('p', { class: 'cost' }, m.cost),
      able ? h('p', { class: 'able' }, icon(able.icon), h('span', {}, h('b', {}, `${st === 'have' ? 'Action' : 'New action'}: ${able.label}`), able.text, ' ', h('span', {}, price(able)))) : null,
      h('ul', { class: 'traits' }, changes(before, after).map((c) => h('li', { class: c.good ? 'good' : 'bad' }, h('span', {}, c.label), h('b', {}, c.text)))),
      closes.length || rivals.length || m.closes ? h('div', { class: 'closing' },
        m.closes ? h('p', {}, m.closes) : null,
        ((r) => (r.length ? h('p', {}, `You can never take: ${r.map((x) => x.name).join(', ')}.`) : null))(rivals.filter((x) => !(decides && signs.includes(x.id)))),
        closes.length ? h('p', { class: 'shutting' }, `Closes for good: ${closes.map((t) => classTo(run.lineage, t.id)!.name).join(' and ')}.`) : null,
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

