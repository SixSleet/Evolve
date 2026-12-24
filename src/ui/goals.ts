/**
 * What to evolve next, in the corner of the screen: a few goals to choose from, then the way to the one that was
 * chosen, filling up with every birth. As soon as the genome has all it takes, the next great step comes on top.
 */
import { ABILITIES } from '../sim/abilities';
import { PACK } from '../sim/bot';
import { CLASSES, classTo } from '../sim/classes';
import { familyOf, forecast } from '../sim/heritage';
import { LINEAGES, type Transition } from '../sim/lineages';
import { offers, type Offer } from '../sim/offers';
import { births, legacyOf, lettersOf, mutation, type Run } from '../sim/run';
import { applyFx, type Traits } from '../sim/traits';
import type { Spot } from '../sim/web/build';
import { holds, isLetter, journey, keyOf, lengthOf, WEB } from '../sim/web/rules';
import type { World } from '../sim/world';
import { fill, h, type Child } from './dom';
import { glyph } from './glyphs';
import { HUE } from './line';
import { metres } from './text';
import { nameOf } from './web/screen';
import { changes, inline, many, upper } from './web/words';

export interface GoalHands {
  /** This spot in the web is the goal now. Null: none. */
  aim(key: string | null): void;
  /** Open the whole web. */
  web(): void;
  /** Take the next great step by itself. */
  deed(t: Transition): void;
}

/** Beads that fit in one row. */
const ROW = 9;

/** Progress of the next step in the words of the task itself. */
export function howFar(w: World, k: Transition['deed'], done: number): string {
  const m = (v: number) => metres(Math.max(0, v) * w.lineage.unit), left = (s: number) => `${Math.ceil((1 - done) * s)} s to go`, n = w.family.length;
  switch (k.kind) {
    case 'rise': return w.you.y < k.height ? `${m(k.height - w.you.y)} below the open water` : 'Stay up here';
    case 'cells': return n < k.count ? `${n} of ${k.count} cells` : 'Hold Space until they no longer let go';
    case 'hunt':
      if (k.ratio > 1 && n < PACK) return `Wait until there are ${PACK} of you`;
      return k.count > 1 ? `${Math.floor(done * k.count + 1e-6)} of ${k.count}` : 'Click one, and all of you attack it';
    case 'gulp': return `${Math.floor(done * k.count + 1e-6)} of ${k.count}`;
    case 'walk': return `${Math.floor(done * k.distance)} of ${k.distance} body lengths`;
    case 'settle': case 'float': case 'evade': case 'strand': return left(k.seconds);
    default: return done > 0 ? `${Math.round(done * 100)}%` : '';
  }
}

export class Goals {
  readonly el = h('section', { class: 'aim', 'aria-label': 'What to evolve next' });
  /** What becomes of the line if it goes on like this. */
  readonly course = h('p', { class: 'course', hidden: true });
  private readonly gone = h('i');
  private readonly reads = h('span');
  private readonly next = h('p', { class: 'next' });
  private run: Run | null = null;
  private w: World | null = null;
  /** How often the player asked for other goals. */
  private turn = 0;
  /** Goals are on show although the way on is open. */
  private more = false;
  private goal = '';
  /** Steps to the goal in this body plan, those already taken included. */
  private strand: string[] = [];
  /** The one that is filling. */
  private bead: HTMLElement | null = null;
  private level = '';
  private fate = '';

  constructor(private readonly hands: GoalHands) {}

  /** Something about the genes or the goal has changed. */
  show(run: Run, w: World): void {
    if (this.w !== w) this.turn = 0;
    Object.assign(this, { run, w, bead: null, level: '' });
    const deed = w.deeds.find((d) => d.progress < 1)?.t, spot = run.aim ? WEB.spots.get(run.aim) : undefined, way = spot ? journey(run, spot.key) : null;
    this.el.classList.toggle('ready', !!deed);
    if (!spot || !way || !lengthOf(way.laps)) this.goal = '';
    fill(this.el, deed ? this.step(deed) : null, spot && way && lengthOf(way.laps) ? this.path(run, spot, way.laps) : deed && !this.more ? this.link(run) : this.cards(run, w));
    this.foresee(run);
    this.update();
  }

  private step(t: Transition): Child {
    return h('div', { class: 'deedstep' }, h('h2', {}, `Next step: ${t.name.replace(/^./, (c) => c.toLowerCase())}`), h('p', {}, t.how),
      h('div', { class: 'gone' }, h('div', { class: 'track' }, this.gone), this.reads),
      h('button', { type: 'button', class: 'go', onclick: () => this.hands.deed(t) }, 'Do it for me'));
  }
  private link(run: Run): Child {
    return h('button', { type: 'button', class: 'plainlink', onclick: () => {
      this.more = true;
      this.show(this.run!, this.w!);
    } }, run.points ? `${many(run.points, 'mutation is', 'mutations are')} waiting: choose a goal` : 'Or stay a while: choose another goal');
  }

  private cards(run: Run, w: World): Child {
    const list = offers(run, this.turn), fresh = run.genome.length === run.born && !run.letters.length;
    if (!list.length) return w.deeds.length ? null : h('p', {}, 'There is nothing new left to gain in this body.');
    return [h('h2', {}, fresh ? 'Choose what to become' : 'Choose the next goal'),
      run.points ? h('p', {}, `${many(run.points, 'mutation is', 'mutations are')} waiting for it.`) : null,
      h('div', { class: 'offers' }, list.map((o) => this.card(run, o, this.body(run)))),
      h('p', { class: 'row' }, h('button', { type: 'button', class: 'plainlink', onclick: () => {
        this.turn++;
        this.show(this.run!, this.w!);
      } }, 'Show me others'), h('button', { type: 'button', class: 'plainlink', onclick: () => this.hands.web() }, 'All of them (G)'))];
  }
  /** The body as it is now, without what it has grown so far. */
  private body(run: Run): Traits {
    return applyFx(LINEAGES[run.lineage].base, [...run.genome.map((id) => mutation(run.lineage, id).fx), ...lettersOf(run), ...legacyOf(run)]);
  }
  private card(run: Run, o: Offer, body: Traits): HTMLElement {
    const l = run.lineage, m = mutation(l, o.id), able = ABILITIES[l].find((a) => a.id === o.id), to = (t: Transition) => inline(classTo(l, t.id)!.becomes);
    const does = changes(body, applyFx(body, [m.fx])).filter((c) => c.good).slice(0, 2).map((c) => `${c.label} ${c.text}`), sign = CLASSES[l]!.some((c) => c.sign === o.id);
    return h('button', { type: 'button', class: 'offer', 'data-id': o.id, title: `${m.gain} ${m.cost}`, style: { '--f': HUE[familyOf(l, o.id)] }, onclick: () => this.hands.aim(o.key) },
      h('i', { class: 'bead' }, glyph(l, o.id)),
      h('span', {}, h('b', {}, m.name), h('em', {}, many(o.steps, 'mutation')),
        h('small', {}, upper([able ? `new action: ${able.label.toLowerCase()}` : '', ...does].filter(Boolean).join(', ')) || m.gain),
        o.to ? h('small', { class: 'good' }, `Leads to ${to(o.to)}`) : o.closes.length && !sign ? h('small', { class: 'bad' }, `Rules out ${o.closes.map(to).join(' and ')}`) : null));
  }

  private path(run: Run, spot: Spot, laps: NonNullable<ReturnType<typeof journey>>['laps']): Child {
    const l = run.lineage, steps = laps[0]!.lineage === l ? laps[0]!.steps : [], here = spot.lineage === l, all = lengthOf(laps);
    if (this.goal !== spot.key) [this.goal, this.strand] = [spot.key, []];
    const had = this.strand.filter((id) => holds(run, id));
    this.strand = [...had, ...steps];
    const from = Math.max(0, Math.min(had.length - 2, this.strand.length - ROW)), shown = this.strand.slice(from, from + ROW), rest = all + had.length - from - shown.length;
    const gene = spot.tier === 'gene' || spot.tier === 'class' ? mutation(spot.lineage, spot.id) : null;
    return h('div', { class: 'towards' },
      h('div', { class: 'to', style: { '--f': spot.family ? HUE[spot.family] : 'var(--good)' } }, gene ? h('i', { class: 'bead' }, glyph(spot.lineage, spot.id)) : null, h('h2', {}, nameOf(spot)),
        h('button', { type: 'button', class: 'plainlink', onclick: () => this.hands.aim(null) }, 'Change')),
      gene ? h('p', {}, gene.gain) : null,
      shown.length ? h('ol', { class: 'beads', 'aria-label': `${many(all, 'mutation')} to go` }, shown.map((id, i) => {
        const at = from + i, done = at < had.length, s = isLetter(id) ? WEB.spots.get(keyOf(l, id)) : undefined;
        const el = h('li', { class: `${isLetter(id) ? 'letter' : 'bead'} ${done ? 'done' : at === had.length ? 'filling' : ''}`, style: { '--f': HUE[s?.family ?? familyOf(l, id)] }, title: isLetter(id) ? 'One letter' : mutation(l, id).name }, isLetter(id) ? null : glyph(l, id));
        if (at === had.length) this.bead = el;
        return el;
      }), rest > 0 ? h('li', { class: 'rest' }, `+${rest}`) : null) : null,
      steps.length ? this.next : h('p', { class: 'next' }, run.points ? `${many(run.points, 'mutation is', 'mutations are')} saved up for the body plan after this one.` : 'Everything it takes from here is done. The rest comes in the next body plan.'),
      here || laps.length < 2 ? null : h('p', { class: 'dim' }, `${many(laps.length - 1, 'body plan')} from here.`));
  }
  /** Every choice can change what becomes of the line. */
  private foresee(run: Run): void {
    const kin = forecast(run)?.kin, was = this.fate, el = this.course;
    this.fate = kin?.name ?? '';
    el.hidden = !kin;
    if (!kin || was === kin.name) return;
    el.title = `${kin.text} Every mutation can still change this.`;
    fill(el, 'On course to become ', h('b', {}, kin.name));
    el.classList.remove('new');
    void el.offsetWidth;
    if (was) el.classList.add('new');
  }

  /** Once per picture. */
  update(): void {
    const { run, w } = this;
    if (!run || !w) return;
    const need = births(run), left = Math.max(1, Math.ceil(need - run.births)), k = Math.min(1, run.births / need).toFixed(3);
    if (k !== this.level) {
      this.level = k;
      this.bead?.style.setProperty('--k', k);
      const text = run.points ? `${many(run.points, 'mutation')} on the way` : `Next mutation after ${left} more ${left === 1 ? 'birth' : 'births'}`;
      if (this.next.textContent !== text) this.next.textContent = text;
    }
    const d = w.deeds.find((q) => q.progress < 1);
    if (!d) return;
    this.gone.style.transform = `scaleX(${Math.min(1, d.progress).toFixed(3)})`;
    const reads = howFar(w, d.t.deed, d.progress);
    if (this.reads.textContent !== reads) this.reads.textContent = reads;
  }
}
