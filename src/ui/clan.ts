/** Your family in the corner of the screen: one capsule each, filling up until the next birth. A click goes on as that one. */
import { births, type Run } from '../sim/run';
import type { Player, World } from '../sim/world';
import { h } from './dom';
import { many } from './web/words';

type State = 'ill' | 'hurt' | 'hungry' | 'ripe' | '';
interface Pip { el: HTMLButtonElement; fill: HTMLElement; key: string; grown: string }

const SAYS: Record<State, string> = { ill: 'ill, a virus is copying itself inside', hurt: 'badly hurt', hungry: 'starving', ripe: 'about to have young', '': 'well' };
function state(w: World, p: Player): State {
  return p.virus > 0 ? 'ill' : p.health < w.body.maxHealth * 0.4 ? 'hurt' : p.energy < w.body.storage * 0.18 ? 'hungry' : p.biomass > 0.88 ? 'ripe' : '';
}

export class Clan {
  readonly el: HTMLElement;
  private readonly row = h('div', { class: 'pips' });
  private readonly count = h('b');
  private readonly says = h('span');
  private readonly pips = new Map<number, Pip>();
  private heat = '';

  constructor(private readonly lead: (id: number) => void) {
    this.el = h('div', { class: 'clan', role: 'group', 'aria-label': 'Your family' }, this.row, h('p', {}, this.count, ' ', this.says));
  }
  begin(): void {
    this.pips.clear();
    this.row.replaceChildren();
  }
  private add(p: Player): Pip {
    const fill = h('i'), pip = { fill, el: h('button', { type: 'button', class: 'pip', onclick: () => this.lead(p.id) }, fill), key: '-', grown: '' };
    this.row.append(pip.el);
    this.pips.set(p.id, pip);
    return pip;
  }

  update(w: World, run: Run): void {
    const { family } = w;
    for (const [id, pip] of this.pips) if (!family.some((p) => p.id === id)) {
      this.pips.delete(id);
      pip.el.className = 'pip lost';
      pip.el.tabIndex = -1;
      setTimeout(() => pip.el.remove(), 700);
    }
    for (const p of family) {
      const pip = this.pips.get(p.id) ?? this.add(p), s = state(w, p), led = p === w.you, key = s + led, grown = p.biomass.toFixed(2);
      if (pip.grown !== grown) pip.fill.style.transform = `scaleY(${(pip.grown = grown)})`;
      if (pip.key === key) continue;
      pip.key = key;
      pip.el.className = `pip ${s} ${led ? 'led' : ''}`;
      pip.el.title = led ? `This is the one you lead, ${SAYS[s]}` : `Go on as this one, ${SAYS[s]}`;
      pip.el.setAttribute('aria-label', pip.el.title);
    }
    const heat = w.frenzy.toFixed(1);
    if (heat !== this.heat) this.el.style.setProperty('--heat', (this.heat = heat));
    const n = family.length, left = Math.max(1, Math.ceil(births(run) - run.births));
    const count = n < 2 ? 'You are alone.' : `${n} of you${w.full ? ', as many as can live here together' : ''}.`, says = w.frenzy > 0.55 ? 'Feeding frenzy: all of you grow faster.' : run.points && !run.aim ? 'Mutations are waiting for a goal.' : `Next mutation after ${many(left, 'more birth')}.`;
    if (this.count.textContent !== count) this.count.textContent = count;
    if (this.says.textContent !== says) this.says.textContent = says;
  }
}
