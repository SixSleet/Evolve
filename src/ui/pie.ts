/** The menu that opens around whatever was clicked: its choices branch off it like a small family tree. */
import type { Choice, Label } from '../sim/choices';
import { fill, h, svg, uiScale } from './dom';
import { icon } from './icons';

/** Clicks this close to the middle take the first choice. */
export const CENTRE = 22;

export class Pie {
  readonly el = h('div', { class: 'pie', role: 'menu', hidden: true });
  private readonly lines = svg('svg', { 'aria-hidden': 'true' });
  private readonly tags = h('div');
  private readonly head = h('div', { class: 'head' });
  private list: Choice[] = [];
  private pick: (c: Choice, later: boolean) => void = () => {};
  x = 0;
  y = 0;

  constructor() {
    this.el.append(this.lines, this.head, this.tags);
    this.el.addEventListener('keydown', (e) => {
      const all = Array.from(this.tags.querySelectorAll<HTMLButtonElement>('button'));
      const i = all.indexOf(document.activeElement as HTMLButtonElement);
      const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (!step) return;
      e.preventDefault();
      all[(i + step + all.length) % all.length]?.focus();
    });
  }

  get open(): boolean {
    return !this.el.hidden;
  }
  /** What a second click in the middle does. */
  get first(): Choice | null {
    return this.list.find((c) => !c.why) ?? null;
  }

  show(x: number, y: number, label: Label, list: Choice[], pick: (c: Choice, later: boolean) => void): void {
    this.list = list;
    this.pick = pick;
    fill(this.head, h('b', { class: label.latin ? 'latin' : '' }, label.name), label.text ? h('span', { class: label.tone }, label.text) : null);
    // The first choice sits at the top, the rest alternate to either side. The name hangs below.
    const n = list.length, spread = Math.min(4.1, 1.12 * (n - 1));
    const slots = Array.from({ length: n }, (_, i) => -Math.PI / 2 - spread / 2 + (n > 1 ? (i * spread) / (n - 1) : spread / 2))
      .sort((a, b) => Math.abs(a + Math.PI / 2) - Math.abs(b + Math.PI / 2) || b - a);
    const places = list.map((_, i) => ({ dx: Math.cos(slots[i]!) * 104, dy: Math.sin(slots[i]!) * 78 }));
    fill(this.tags, list.map((c, i) => {
      const { dx, dy } = places[i]!, side = dx > 24 ? 'right' : dx < -24 ? 'left' : 'mid';
      return h('button', {
        type: 'button', role: 'menuitem', class: `${side}${c.why ? ' no' : ''}`, 'data-id': c.id, 'aria-disabled': c.why ? 'true' : undefined,
        style: { left: `${dx.toFixed(0)}px`, top: `${dy.toFixed(0)}px`, '--i': String(i) },
        onclick: (e: MouseEvent) => {
          if (!c.why) this.pick(c, e.shiftKey);
        },
      }, icon(c.icon), h('span', {}, c.label, c.why ? h('small', {}, c.why) : null));
    }));
    fill(this.lines, places.map(({ dx, dy }) => svg('path', { d: `M0 0Q${(dx * 0.18).toFixed(1)} ${dy.toFixed(1)} ${dx.toFixed(1)} ${dy.toFixed(1)}` })), svg('circle', { r: 5 }));
    this.el.hidden = false;
    this.move(x, y);
    // Pulls the whole menu inwards when a tag would leave the window.
    const box = this.tags.getBoundingClientRect();
    void box;
    let l = 0, r = 0, t = 0, b = 0;
    for (const el of this.tags.children) {
      const q = el.getBoundingClientRect();
      l = Math.max(l, 22 - q.left);
      r = Math.max(r, q.right - innerWidth + 34);
      t = Math.max(t, 10 - q.top);
      b = Math.max(b, q.bottom - innerHeight + 130 * uiScale());
    }
    this.shift = [l - r, t - b];
    this.move(x, y);
    this.tags.querySelector<HTMLButtonElement>('button:not(.no)')?.focus({ preventScroll: true });
  }
  private shift: [number, number] = [0, 0];

  /** Keeps the menu on something that moves. */
  move(x: number, y: number): void {
    this.x = x;
    this.y = y;
    this.el.style.transform = `translate(${(x + this.shift[0]).toFixed(1)}px, ${(y + this.shift[1]).toFixed(1)}px)`;
  }

  hide(): void {
    if (this.el.hidden) return;
    this.el.hidden = true;
    this.shift = [0, 0];
    if (this.el.contains(document.activeElement)) (document.activeElement as HTMLElement).blur();
  }
}
