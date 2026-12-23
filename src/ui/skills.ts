/** What your mutations let you do: a row of buttons above the tray, one per gene, in the order in which you got them. */
import type { Ability } from '../sim/abilities';
import { same, type Behaviour } from '../sim/behaviour';
import { skills, type Choice } from '../sim/choices';
import type { World } from '../sim/world';
import { fill, h } from './dom';
import { icon } from './icons';

/** By what is printed on the key. */
export const SKILL_KEYS = ['Q', 'W', 'T', 'A', 'S', 'D'];

interface Button { a: Ability; el: HTMLButtonElement; level: HTMLElement; why: string }

const seconds = (n: number) => `${n % 1 ? n.toFixed(1) : n} ${n === 1 ? 'second' : 'seconds'}`;
/** The price, in one line. */
export function price(a: Ability): string {
  const s = a.strike, u = a.posture;
  if (s) return `Costs ${s.energy} energy and is ready again after ${seconds(s.wait)}.`;
  if (u && u.time >= 1) return `Takes ${seconds(u.time)} to start, and as long to stop.`;
  return '';
}

export class Skills {
  readonly el = h('div', { class: 'skills', role: 'group', 'aria-label': 'What your mutations let you do', hidden: true });
  private readonly row = h('div', { class: 'row' });
  private readonly says = h('p', { class: 'says', hidden: true });
  private list: Button[] = [];
  private now: Choice[] = [];

  constructor(private readonly choose: (c: Choice, later: boolean) => void, private readonly refuse: (why: string) => void) {
    this.el.append(this.says, this.row);
  }

  begin(w: World): void {
    this.says.hidden = true;
    this.list = w.abilities.slice(0, SKILL_KEYS.length).map((a, i) => {
      const level = h('i');
      const el = h('button', { type: 'button', 'data-id': a.id, 'aria-pressed': 'false', 'aria-keyshortcuts': SKILL_KEYS[i]!, onclick: (e: MouseEvent) => this.press(i, e.shiftKey) },
        h('span', { class: 'gene' }, level, icon(a.icon)), h('span', {}, a.label), h('kbd', {}, SKILL_KEYS[i]!));
      const b: Button = { a, el, level, why: '-' };
      const on = () => this.explain(b), off = () => this.explain(null);
      el.addEventListener('pointerenter', on);
      el.addEventListener('pointerleave', off);
      el.addEventListener('focus', () => el.matches(':focus-visible') && on());
      el.addEventListener('blur', off);
      return b;
    });
    fill(this.row, this.list.map((b) => b.el));
    this.el.hidden = !this.list.length;
  }

  /** Does what button `i` stands for, if there is one. */
  press(i: number, later = false): void {
    const c = this.now[i];
    if (!c || i >= this.list.length) return;
    if (c.why) this.refuse(`${c.label}: ${c.why.toLowerCase()}.`);
    else this.choose(c, later);
  }

  private explain(b: Button | null): void {
    this.says.hidden = !b;
    if (b) fill(this.says, b.a.text, ' ', h('span', {}, price(b.a)));
  }

  update(w: World, b: Behaviour): void {
    if (!this.list.length) return;
    this.now = skills(w);
    this.list.forEach((q, i) => {
      const c = this.now[i]!, why = c.why ?? '', s = q.a.strike;
      // Fills up again while it recovers. A posture shows how far the body has got into it.
      const k = s ? 1 - (w.cool.get(q.a.id) ?? 0) / s.wait : w.posture === q.a ? w.fold : 1;
      q.level.style.transform = `scaleY(${k.toFixed(3)})`;
      const on = same(b.order, c.order) || w.posture === q.a;
      if ((q.el.getAttribute('aria-pressed') === 'true') !== on) q.el.setAttribute('aria-pressed', String(on));
      if (why === q.why) return;
      q.why = why;
      if (why) q.el.setAttribute('aria-disabled', 'true');
      else q.el.removeAttribute('aria-disabled');
    });
  }
}
