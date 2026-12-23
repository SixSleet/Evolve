/** What is going on around you: its name, what there is to get or to fear, how much time is left, and one button that does something about it. */
import { same, type Behaviour } from '../sim/behaviour';
import { answer, type Choice } from '../sim/choices';
import type { Happening } from '../sim/happenings';
import type { World } from '../sim/world';
import { fill, h, svg } from './dom';
import { icon } from './icons';
import { metres } from './text';

export const GOOD = '#ffc861', BAD = '#ff6a4a';
/** A star for what is worth the trip, a warning for what is not. */
export const STAR = 'M0-7V7M-7 0H7M-4.6-4.6 4.6 4.6M4.6-4.6-4.6 4.6', WARNING = 'M0-6.5V1.5M0 6v.4';
const R = 17;
/** How much of the time is left, 0..1. */
export const left = (e: Happening): number => Math.max(0, 1 - e.age / e.life);
/** The ring around the sign runs out with it. */
export const ring = (r: number, k: number): string => `${(2 * Math.PI * r * k).toFixed(1)} 999`;

/** What there is to do about something happens on one key, so the most pressing thing comes first. */
export const pressing = (w: World): Happening[] => (w.happenings?.now ?? []).slice().sort((a, b) => Number(b.kind.omen === 'bad') - Number(a.kind.omen === 'bad') || a.age - b.age);

class Item {
  readonly el: HTMLElement;
  private readonly rest = svg('circle', { class: 'rest', r: R });
  private readonly far = h('span', { class: 'far' });
  private readonly say = h('span');
  private readonly button = h('button', { type: 'button' });
  private key = '';

  constructor(readonly e: Happening, first: boolean, run: (e: Happening) => void) {
    const bad = e.kind.omen === 'bad';
    this.button.addEventListener('click', () => run(e));
    this.el = h('section', { class: `event ${bad ? 'bad' : 'good'}${first ? '' : ' second'}`, 'data-id': e.kind.id },
      svg('svg', { viewBox: '-20 -20 40 40', 'aria-hidden': 'true' }, svg('circle', { r: R }), this.rest, svg('path', { d: bad ? WARNING : STAR })),
      h('div', {}, h('h3', {}, e.name), h('p', {}, this.say, ' ', this.far)), this.button);
  }
  update(w: World, b: Behaviour, first: boolean): void {
    const { e } = this, a = answer(w, e);
    this.rest.style.strokeDasharray = ring(R, left(e));
    const there = e.met && !e.kind.hunters, say = there && e.kind.gene !== 'must' && !e.kind.everywhere ? (w.lineage.light ? 'You are there. Take up what you can.' : 'You are there. Eat while it lasts.') : e.kind.text;
    if (this.say.textContent !== say) this.say.textContent = say;
    const far = e.kind.everywhere || there ? '' : `${metres(w.dist(e, w.you) * w.lineage.unit)} away.`;
    if (this.far.textContent !== far) this.far.textContent = far;
    const on = !!a?.order && same(b.order, a.order), key = `${a?.label ?? ''}${on}${first}`;
    if (key === this.key) return;
    this.key = key;
    this.button.hidden = !a;
    if (!a) return;
    this.button.setAttribute('aria-pressed', String(on));
    this.button.title = a.label;
    fill(this.button, icon(a.icon), h('span', {}, a.label), first ? h('kbd', {}, 'C') : null);
  }
}

export class Bulletin {
  readonly el = h('div', { class: 'events', role: 'status', 'aria-live': 'polite' });
  private items: Item[] = [];

  constructor(private readonly choose: (c: Choice) => void) {}

  /** The answer to the most pressing one. Returns false when there is nothing to do. */
  act(w: World): boolean {
    for (const e of pressing(w)) if (this.run(w, e)) return true;
    return false;
  }
  private run(w: World, e: Happening): boolean {
    const a = answer(w, e);
    if (a) this.choose(a);
    return !!a;
  }
  /** Returns true when something was added or taken away. */
  update(w: World, b: Behaviour): boolean {
    const now = pressing(w).slice(0, 2), changed = now.length !== this.items.length || now.some((e, i) => this.items[i]!.e !== e);
    if (changed) {
      this.items = now.map((e, i) => this.items.find((q) => q.e === e && i === this.items.indexOf(q)) ?? new Item(e, !i, (x) => void this.run(w, x)));
      this.el.replaceChildren(...this.items.map((i) => i.el));
    }
    // The key belongs to the first one that has something to do.
    let free = true;
    for (const i of this.items) {
      const mine = free && !!answer(w, i.e);
      i.update(w, b, mine);
      if (mine) free = false;
    }
    return changed;
  }
}
