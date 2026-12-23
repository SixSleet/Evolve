import { ABILITIES } from '../sim/abilities';
import { CLASSES, classOf, classTo } from '../sim/classes';
import { blockedBy, isClosed, pathTo, type Mutation, type Tree } from '../sim/genome';
import { LINEAGES } from '../sim/lineages';
import { FAMILIES, familyOf, included, inherited, ROOTS, stageNo, treeOf, type Line } from '../sim/heritage';
import { aimOf, mutation, openRoads, roadsClosedBy, type Run } from '../sim/run';
import { STAGES } from '../sim/stages';
import { TRAIT_LABEL, type Traits, type TraitKey } from '../sim/traits';
import type { LineageId } from '../sim/trees';
import { fill, h, uiScale, type Child } from './dom';
import { glyph } from './glyphs';
import { coil, paint, type Helix } from './helix';
import { icon } from './icons';
import { bequest, chip, DnaLine, laterOn, lineAt } from './line';
import { price } from './skills';
import { ago } from './time';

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

/** Your genome: the stage you are in as a helix of mutations, and above it the whole line it belongs to. Between generations it is where you choose. */
export class EvolveScreen {
  readonly el: HTMLElement;
  private readonly map = h('div', { class: 'map', tabindex: '-1' });
  private readonly side = h('section', { class: 'side' });
  private readonly line = new DnaLine((l) => this.look(l));
  private picked: string | null = null;
  private run!: Run;
  private base!: Traits;
  private choosing = true;
  private gained: readonly string[] = [];
  private taken = 0;
  private pheno!: (g: readonly string[]) => Traits;
  /** The stage on show, as this line finds it, and its mutations. */
  private at!: Line;
  private tree!: Tree;
  /** What the roads of this stage take. */
  private keys = new Set<string>();

  constructor(private readonly hooks: EvolveHooks) {
    this.el = h('div', { class: 'evolve', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Your genome' }, h('section', { class: 'tree' }, this.map), this.line.el, this.side);
  }

  /** `gained`: what the parent picked up in its life. `taken`: how many mutations this brood has been given already. */
  open(run: Run, phenotype: (g: readonly string[]) => Traits, choosing: boolean, o: { gained: readonly string[]; taken: number } = { gained: [], taken: 0 }): void {
    this.run = run;
    this.gained = o.gained;
    this.taken = o.taken;
    this.pheno = phenotype;
    this.base = phenotype(run.genome);
    this.choosing = choosing;
    this.picked = null;
    this.set(run.lineage);
    this.drawSide();
    requestAnimationFrame(() => {
      this.drawLine();
      this.drawTree();
      this.hooks.preview(run.genome);
      // Start at the top, and bring the mutations on offer into view.
      this.map.scrollTop = 0;
      const first = this.map.querySelector<HTMLElement>('.node.offer');
      first?.scrollIntoView({ block: 'nearest', inline: 'center' });
      (first ?? this.map).focus({ preventScroll: true });
    });
  }

  /** Lays everything out again after the window changed size. */
  fit(): void {
    if (!this.el.isConnected) return;
    this.drawLine();
    this.drawTree();
  }

  /** Is the stage on show the one you live in? */
  private get here(): boolean {
    return this.at.lineage === this.run.lineage;
  }
  private set(l: LineageId): void {
    this.at = lineAt(this.run, l);
    this.tree = treeOf(this.at);
    const mine = classOf(l, this.at.genome)?.road;
    this.keys = new Set(LINEAGES[l].transitions.filter((t) => (mine ? t.id === mine : openRoads(this.at).includes(t))).flatMap((t) => pathTo(this.tree, t.needs)));
  }
  /** Opens another stage of the line: one you have lived, or one that lies ahead. */
  private look(l: LineageId): void {
    this.hooks.tick();
    this.picked = null;
    this.set(l);
    this.drawLine();
    this.drawTree();
    this.drawSide();
    this.map.scrollTop = 0;
    this.hooks.preview(this.run.genome);
  }

  private state(m: Mutation): string {
    const g = this.at.genome;
    if (g.includes(m.id)) return 'have';
    if (isClosed(this.tree, g, m)) return 'closed';
    if (this.here && this.choosing && this.run.offered?.includes(m.id)) return 'offer';
    if ((m.needs ?? []).every((n) => g.includes(n))) return 'near';
    return 'far';
  }

  private drawLine(): void {
    this.line.draw({ line: this.run, view: this.at.lineage, picked: this.here && this.picked && !this.run.genome.includes(this.picked) && this.state(mutation(this.run.lineage, this.picked)) !== 'closed' ? this.picked : null });
  }

  /** The heading of a class on its part of the helix: what it is called, what it becomes, and how it stands. */
  private heading(road: string, tight: boolean): { cls: string; name: string; into: string; note: string } {
    const { lineage, genome } = this.at, c = classTo(lineage, road)!, mine = classOf(lineage, genome), o = inherited(this.at);
    const shut = !openRoads(this.at).some((t) => t.id === road), risk = this.here && !!this.picked && roadsClosedBy(this.run, this.picked).some((t) => t.id === road);
    const note = mine === c ? 'your class' : shut ? (o.closed === road && !mine ? 'closed by your past' : 'closed') : risk ? 'this choice closes it' : o.favoured === road ? 'comes easily to your line' : '';
    return { cls: mine === c ? 'mine' : shut ? 'shut' : risk ? 'risk' : o.favoured === road ? 'easy' : '', name: c.name, into: c.becomes, note: tight ? '' : note };
  }

  private drawTree(): void {
    const { lineage, genome } = this.at, tree = this.tree;
    const room = this.map.clientWidth || (innerWidth * 0.34) / uiScale(), tall = this.map.clientHeight || (innerHeight * 0.95) / uiScale();
    const q = coil(tree, room - 4, tall - 4), tight = q.label < 120 || q.row < 44;
    const label: Record<string, string> = { have: 'in your genome', closed: 'closed', offer: 'on offer now', near: this.here ? 'did not occur this time' : 'within reach', far: 'needs earlier mutations' };
    const nodes = q.seats.map((s) => {
      const st = this.state(s.m), left = s.side < 0, born = genome.slice(0, this.at.born ?? 0).includes(s.m.id), key = this.keys.has(s.m.id);
      // Everything on a class's own part needs the mutation that decides it: no need to say so each time.
      const sign = classTo(lineage, s.m.branch)?.sign, wants = st === 'far' ? (s.m.needs ?? []).filter((n) => !genome.includes(n) && n !== sign).map((n) => mutation(lineage, n).name) : [];
      return h('button', {
        type: 'button', class: `node ${st} ${left ? 'left' : ''} ${key ? 'key' : ''} ${born ? 'born' : ''} ${this.picked === s.m.id ? 'picked' : ''}`, 'data-id': s.m.id, 'aria-label': `${s.m.name}, ${label[st]}${key ? ', needed for the way on' : ''}`, 'aria-pressed': this.picked === s.m.id ? 'true' : 'false',
        style: { top: `${s.y}px`, [left ? 'right' : 'left']: `${(left ? q.width - s.x : s.x) - q.r}px` }, onclick: () => this.pick(s.m.id),
      }, h('i', { class: 'bead' }, glyph(lineage, s.m.id)), h('span', {}, s.m.name, born ? h('small', {}, 'born with it') : wants.length ? h('small', {}, `needs ${wants.join(' and ')}`) : null));
    });
    const canvas = h('canvas', { 'aria-hidden': 'true', style: { width: `${q.width}px`, height: `${q.height}px` } });
    // The strands run in opposite directions, so each end has one 5′ and one 3′.
    const ends = ['5′', '3′', ...(q.turns.length % 2 ? ['3′', '5′'] : ['5′', '3′'])].map((t, i) =>
      h('span', { class: 'end', style: { left: `${q.axis + (i % 2 ? 44 : -44)}px`, top: `${i < 2 ? 1 : q.height - 19}px` } }, t));
    fill(this.map, h('div', { class: `sheet ${tight ? 'tight' : ''}`, style: { width: `${q.width}px`, height: `${q.height}px`, '--r': `${q.r}px`, '--label': `${q.label}px` } }, canvas,
      q.turns.flatMap((u) => {
        const top = `${u.top + q.row * 0.06}px`, c = classTo(lineage, u.id);
        if (!c) return h('span', { class: 'branch', style: { right: `${q.width - q.axis + 62}px`, top } }, u.name);
        const k = this.heading(u.id, tight);
        return [h('button', { type: 'button', class: `branch class ${k.cls}`, 'data-class': c.road, 'aria-label': `${k.name}, becomes ${k.into}${k.note ? `, ${k.note}` : ''}`, style: { right: `${q.width - q.axis + 62}px`, top }, onclick: () => this.pick(c.sign, true) }, k.name),
          h('span', { class: `branch into ${k.cls}`, style: { left: `${q.axis + 56}px`, top } }, k.into, k.note ? h('small', {}, k.note) : null)];
      }), nodes, ends));
    this.animate(canvas, q);
  }

  /** Repaints the helix and the line while they are on screen. */
  private animate(canvas: HTMLCanvasElement, q: Helix): void {
    const c = canvas.getContext('2d')!, k = Math.min(3, (devicePixelRatio || 1) * uiScale()), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    canvas.width = Math.round(q.width * k);
    canvas.height = Math.round(q.height * k);
    let last = -1e9, lost = 0, own: [number, number, number] | null = null, shown: string | null | undefined;
    const draw = (now: number) => {
      // Gone from the page, not only waiting to be put there.
      if (!canvas.isConnected && ++lost > 90) return;
      requestAnimationFrame(draw);
      if (!canvas.isConnected || now - last < (still && shown === this.picked ? Infinity : 30)) return;
      last = now;
      shown = this.picked;
      own ??= (getComputedStyle(canvas).color.match(/[\d.]+/g) ?? ['154', '220', '174']).slice(0, 3).map(Number) as [number, number, number];
      c.setTransform(k, 0, 0, k, 0, 0);
      paint(c, q, { state: (m) => this.state(m), picked: this.picked, own }, still ? 0 : now / 1000);
      this.line.paint(still ? 0 : now / 1000);
    };
    requestAnimationFrame(draw);
  }

  private pick(id: string, show = false): void {
    this.hooks.tick();
    this.picked = id;
    for (const n of Array.from(this.map.querySelectorAll<HTMLElement>('.node'))) {
      const on = n.dataset.id === id;
      n.classList.toggle('picked', on);
      n.setAttribute('aria-pressed', String(on));
      if (on && show) n.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
    for (const b of Array.from(this.map.querySelectorAll<HTMLElement>('.class'))) {
      const { cls } = this.heading(b.dataset.class!, true);
      for (const x of [b, b.nextElementSibling]) for (const y of ['mine', 'shut', 'risk', 'easy']) x?.classList.toggle(y, y === cls);
    }
    this.drawLine();
    this.drawSide();
    const st = this.state(mutation(this.at.lineage, id));
    this.hooks.preview(st === 'offer' ? [...this.run.genome, id] : this.run.genome);
  }

  private drawSide(): void {
    if (!this.here) this.drawOther();
    else if (this.picked) this.drawMutation(this.picked);
    else this.drawNow();
  }
  /** The text scrolls, what can be done stays in sight. */
  private tell(text: Child, foot: (HTMLElement | null)[]): void {
    fill(this.side, h('div', { class: 'text' }, text), foot.some(Boolean) ? h('div', { class: 'acts' }, foot) : null);
  }

  /** What there is to decide. */
  private drawNow(): void {
    const run = this.run, n = run.offered?.length ?? 0, { road, ready } = aimOf(run);
    const go = ready && road ? h('button', { type: 'button', class: 'go', onclick: () => this.hooks.leave() }, `${road.name} now`) : null;
    const onward = ready && road ? h('div', { class: 'decides' }, h('b', {}, `The way on is open: ${road.name.toLowerCase()}`), h('p', {}, road.how)) : null;
    const same = (cls: string, text: string) => h('button', { type: 'button', class: cls, onclick: () => this.hooks.choose(null) }, text);
    const past = run.genome.length === run.born ? bequest(run) : null;
    this.tell([
      !this.choosing ? [h('h1', {}, 'Your genome so far'), onward, h('p', {}, run.genome.length ? 'Select a mutation to read what it does, or a stage of the line above to see what lies behind you and what is still to come.' : 'No mutations in this lineage yet. The first choice comes when you reproduce.')]
        : !n ? [h('h1', {}, 'Your line has learned all there is to learn here'), onward, h('p', {}, 'None of your daughters differs in a way that would help.')]
          : [h('h1', {}, this.taken ? 'Take another mutation' : 'Your offspring are not all alike'),
            this.gained.length && !this.taken ? h('p', { class: 'gain' }, `Picked up on the way, and yours from now on: ${this.gained.map((id) => mutation(run.lineage, id).name.toLowerCase()).join(' and ')}.`) : null,
            run.extra ? h('p', { class: 'gain' }, this.taken ? `You can still take ${run.extra + 1}, this one included.` : `Your line has found new places, so there are far more daughters than usual. You can take ${run.extra + 1} mutations, one after the other.`) : null,
            this.taken ? null : h('p', {}, `Among ${this.crowd()} daughters, ${n} ${n === 1 ? 'mutation' : 'mutations'} turned up that ${n === 1 ? 'does' : 'do'} something useful. Pick the one your line will carry, for good: it also decides what your line can become later on.`), onward,
            onward ? null : h('p', {}, classOf(run.lineage, run.genome) ? 'Your class decides what your line becomes. Its own mutations are on its part of the helix.' : `Some of them decide your class: ${CLASSES[run.lineage]!.filter((c) => openRoads(run).some((t) => t.id === c.road)).map((c) => c.name.toLowerCase()).join(', ')}. Taking one closes the others.`)],
      past], !this.choosing ? [h('button', { type: 'button', class: 'go', onclick: () => this.hooks.choose(null) }, 'Back'), go && h('button', { type: 'button', class: 'quiet', onclick: () => this.hooks.leave() }, `${road!.name} now`)]
      : [go, same('quiet', n || !go ? 'Pass on an unchanged genome' : 'Divide without a change')]);
  }

  /** A stage behind you, or one that lies ahead. */
  private drawOther(): void {
    const { lineage } = this.at, L = LINEAGES[lineage], st = STAGES[L.stage], was = stageNo(lineage) < stageNo(this.run.lineage), now = LINEAGES[this.run.lineage].name;
    const m = this.picked ? mutation(lineage, this.picked) : null, cls = classOf(lineage, this.at.genome), own = this.at.genome.slice(this.at.born ?? 0);
    this.tell(
      m ? this.describe(m) : [h('h1', {}, L.name), h('p', { class: 'gene' }, `${st.title}, ${ago(st.from)}`), h('p', {}, L.what),
        was ? h('p', {}, `You took ${own.length} ${own.length === 1 ? 'mutation' : 'mutations'} here${cls ? ` and became ${/^[aeiou]/i.test(cls.name) ? 'an' : 'a'} ${cls.name.toLowerCase()}` : ''}. Every one of them still counts.`) : null,
        bequest(this.at, was) ?? h('p', {}, was ? 'This is where your line began. Nothing came before it.' : 'With no mutations yet, your line has nothing to hand on.'),
        was ? null : h('p', { class: 'dim' }, 'This is how it would begin with the genes you have now. Every mutation you still take can change it.')],
      [h('button', { type: 'button', class: 'go', onclick: () => this.look(this.run.lineage) }, `Back to ${now}`)]);
  }

  /** What a mutation is, wherever it stands. */
  private describe(m: Mutation): (HTMLElement | null)[] {
    const { lineage, genome } = this.at, st = this.state(m), f = familyOf(lineage, m.id);
    const decides = CLASSES[lineage]!.find((c) => c.sign === m.id), able = ABILITIES[lineage].find((a) => a.id === m.id);
    const road = this.keys.has(m.id) ? openRoads(this.at).filter((t) => pathTo(this.tree, t.needs).includes(m.id)).map((t) => t.name.toLowerCase()) : [];
    const more = st === 'closed' || st === 'have' ? null : included(this.at, m.id);
    return [
      h('div', { class: `mutant ${st}` }, h('i', { class: 'bead' }, glyph(lineage, m.id)), h('h1', {}, m.name)),
      h('p', { class: 'gene' }, chip(f), h('span', {}, `${KIND[m.kind]} in ${m.gene}. Family: ${FAMILIES[f].name}.`)), strand(m),
      decides ? h('div', { class: 'decides' }, h('b', {}, `${st === 'have' ? 'Your class' : 'Decides your class'}: ${decides.name}`), h('p', {}, decides.text), h('p', {}, `You evolve into: ${decides.becomes}.`), more ? h('p', { class: 'gain' }, `It runs in your family: ${mutation(lineage, more).name} comes with it.`) : null) : null,
      road.length && st !== 'have' ? h('p', { class: 'needed' }, `Needed to ${road.join(' or ')}.`) : null,
      h('p', { class: 'gain' }, m.gain), h('p', { class: 'cost' }, m.cost),
      able ? h('p', { class: 'able' }, icon(able.icon), h('span', {}, h('b', {}, `${genome.includes(m.id) ? 'Action' : 'New action'}: ${able.label}`), able.text, ' ', h('span', {}, price(able)))) : null,
    ];
  }

  private drawMutation(id: string): void {
    const tree = this.tree, run = this.run, m = mutation(run.lineage, id), st = this.state(m);
    const after = st === 'have' ? this.base : this.pheno([...run.genome, m.id]);
    const before = st === 'have' ? this.pheno(run.genome.filter((g) => g !== m.id)) : this.base;
    const free = st !== 'have' && st !== 'closed', closes = free ? roadsClosedBy(run, m.id) : [];
    const rivals = free ? tree.nodes.filter((x) => (m.excludes?.includes(x.id) || x.excludes?.includes(m.id)) && !isClosed(tree, run.genome, x)) : [];
    const blocker = blockedBy(tree, run.genome, m) ?? isClosed(tree, run.genome, m);
    const decides = CLASSES[run.lineage]!.find((c) => c.sign === m.id), signs = CLASSES[run.lineage]!.map((c) => c.sign);
    const missing = (m.needs ?? []).filter((x) => !run.genome.includes(x)).map((x) => mutation(run.lineage, x).name);
    const born = run.genome.slice(0, run.born).includes(m.id);
    const why = st === 'offer' ? null : h('p', { class: 'why' }, born ? 'Your line was born with it.' : st === 'have' ? 'Already in your genome.' : st === 'closed' ? this.shut(blocker) : missing.length ? `Needs ${missing.join(' and ')} first.` : this.choosing ? 'Possible, but it did not turn up this generation. A larger population finds more mutations.' : 'One step away. It may turn up when you next reproduce.');
    this.tell([this.describe(m),
      h('ul', { class: 'traits' }, changes(before, after).map((c) => h('li', { class: c.good ? 'good' : 'bad' }, h('span', {}, c.label), h('b', {}, c.text)))),
      closes.length || rivals.length || m.closes ? h('div', { class: 'closing' },
        m.closes ? h('p', {}, m.closes) : null,
        ((r) => (r.length ? h('p', {}, `You can never take: ${r.map((x) => x.name).join(', ')}.`) : null))(rivals.filter((x) => !(decides && signs.includes(x.id)))),
        closes.length ? h('p', { class: 'shutting' }, `Closes for good: ${closes.map((t) => classTo(run.lineage, t.id)!.name).join(' and ')}.`) : null,
        m.becomes && !openRoads({ ...run, genome: [...run.genome, m.id] }).length ? h('p', {}, `If you stop here, your descendants are ${m.becomes}.`) : null) : null,
      free ? laterOn(run, m.id) : null,
      h('p', { class: 'evidence' }, m.evidence)],
    [why, st === 'offer' ? h('button', { type: 'button', class: 'go', onclick: () => this.hooks.choose(m.id) }, 'Take this mutation') : null, this.choosing ? null : h('button', { type: 'button', class: 'quiet', onclick: () => this.hooks.choose(null) }, 'Back')]);
  }
  /** Why something can no longer be had. */
  private shut(by: Mutation | null): string {
    const c = by?.barred ? CLASSES[this.at.lineage]!.find((k) => k.sign === by.id) : null;
    if (c) return `Closed by your past: your line has too little ${ROOTS[this.at.lineage][c.road]!.map((f) => FAMILIES[f].name).join(' and ')} for it.`;
    return `Closed: your line has ${by?.name.toLowerCase() ?? 'taken another road'}.`;
  }

  /** The part of the window left free for the living body, in pixels. */
  stage(): { x: number; y: number; w: number; h: number } {
    const a = this.map.getBoundingClientRect(), b = this.side.getBoundingClientRect(), top = this.line.el.getBoundingClientRect().bottom;
    return { x: a.right, y: top, w: Math.max(120, b.left - a.right), h: Math.max(120, innerHeight - top) };
  }
  private crowd(): string {
    return (Math.round((this.run.population / 100) * 90 + 10) * 1e6).toLocaleString('en-US');
  }
}
