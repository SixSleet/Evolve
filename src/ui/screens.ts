import { ENDINGS, LINEAGES, type Transition } from '../sim/lineages';
import { mutation, stayedAs, yearOf, type Loss, type Run } from '../sim/run';
import { STAGES } from '../sim/stages';
import { h } from './dom';
import { ago, eraAt } from './time';

export interface Settings {
  quality: 'auto' | 'low' | 'medium' | 'high' | 'ultra';
  volume: number;
  /** How fast the camera turns with the mouse. */
  sensitivity: number;
  gentle: boolean;
  /** Without orders, the body looks after itself. */
  instinct: boolean;
  /** The camera stays where it is put instead of following. */
  free: boolean;
  /** While following, the camera turns with the body. */
  behind: boolean;
}
export const DEFAULTS: Settings = { quality: 'auto', volume: 0.7, sensitivity: 1, gentle: false, instinct: true, free: false, behind: false };

const button = (text: string, onclick: () => void, cls = '') => h('button', { type: 'button', class: cls, onclick }, text);

const CONTROLS: [string, string][] = [
  ['Click in the water', 'go there, double-click to hurry'], ['Click on something', 'choose what to do with it, double-click for the obvious'], ['Right-click', 'more choices, for any place'], ['Shift and click', 'do it after everything else'],
  ['Hold right button', 'turn the camera'], ['Wheel', 'closer or further away'], ['V', 'the camera follows you, or is free'], ['Arrows, middle button', 'move a free camera'], ['Space, 1, 2, 3', 'stop time, or let it run faster'],
  ['F, H, R, X, B', 'feed, hide, rest, get away, get air'], ['E', 'divide or reproduce'], ['G', 'look at your genome'], ['I', 'instinct on or off'], ['P or Esc', 'menu'],
];
const controlList = () => h('details', {}, h('summary', {}, 'Controls'), h('dl', {}, CONTROLS.map(([k, v]) => [h('dt', {}, k), h('dd', {}, v)])));

function fullScreen(): HTMLElement | null {
  if (!document.fullscreenEnabled) return null;
  const text = () => (document.fullscreenElement ? 'Leave full screen' : 'Full screen');
  const b = button(text(), () => void (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).then(() => (b.textContent = text()), () => {}), 'quiet');
  return b;
}

function settingsForm(s: Settings, changed: () => void): HTMLElement {
  const pick = h('select', { onchange: (e: Event) => { s.quality = (e.target as HTMLSelectElement).value as Settings['quality']; changed(); } },
    ([['auto', 'Automatic'], ['low', 'Low'], ['medium', 'Medium'], ['high', 'High'], ['ultra', 'Ultra']] as const).map(([v, t]) => h('option', { value: v, selected: s.quality === v }, t)));
  const range = (v: number, max: number, set: (v: number) => void) => h('input', { type: 'range', min: 0, max, step: 0.05, value: v, oninput: (e: Event) => { set(Number((e.target as HTMLInputElement).value)); changed(); } });
  return h('form', { class: 'settings', onsubmit: (e: Event) => e.preventDefault() },
    h('label', {}, h('span', {}, 'Graphics'), pick),
    h('label', {}, h('span', {}, 'Sound'), range(s.volume, 1, (v) => (s.volume = v))),
    h('label', {}, h('span', {}, 'Camera speed'), range(s.sensitivity, 2.5, (v) => (s.sensitivity = Math.max(0.1, v)))),
    h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: s.gentle, onchange: (e: Event) => { s.gentle = (e.target as HTMLInputElement).checked; changed(); } }), h('span', {}, 'Gentler world: half the damage')));
}

export function title(o: { saved: Run | null; settings: Settings; play: () => void; fresh: () => void; changed: () => void }): HTMLElement {
  const s = o.saved;
  return h('div', { class: 'title' },
    h('div', { class: 'lead' },
      h('h1', {}, 'Evolve'),
      h('p', {}, 'You begin as one cell, 4.2 billion years ago. Your DNA copies itself, and never perfectly. You decide which mistakes to keep, and live with what they cost.'),
      h('div', { class: 'choices' },
        s ? button(s.ending ? 'See where your line ended' : `Continue as ${LINEAGES[s.lineage].name}`, o.play, 'go') : button('Begin', o.fresh, 'go'),
        s ? button('Start a new life', o.fresh, 'quiet') : null, fullScreen()),
      s && !s.ending ? h('p', { class: 'dim' }, `${ago(yearOf(s))}, ${s.genome.length} ${s.genome.length === 1 ? 'mutation' : 'mutations'} in this lineage`) : null,
      controlList(),
      h('details', {}, h('summary', {}, 'Settings'), settingsForm(o.settings, o.changed))));
}

export function paused(o: { run: Run; settings: Settings; resume: () => void; genome: () => void; quit: () => void; stay: () => void; changed: () => void }): HTMLElement {
  const L = LINEAGES[o.run.lineage], st = STAGES[L.stage];
  return h('div', { class: 'sheetpage' },
    h('div', { class: 'card' },
      h('h1', {}, 'Paused'),
      h('p', {}, L.what), h('p', { class: 'dim' }, `${st.place}, ${ago(yearOf(o.run))}. ${st.crisis}`),
      h('div', { class: 'choices' }, button('Resume', o.resume, 'go'), button('Look at your genome', o.genome, 'quiet'), fullScreen()),
      controlList(),
      h('details', {}, h('summary', {}, 'Settings'), settingsForm(o.settings, o.changed)),
      h('details', {}, h('summary', {}, 'Stop evolving here'), h('p', {}, 'Your line stays as it is, for good, and you see what became of it.'), button('Stay as you are', o.stay, 'quiet')),
      button('Save and go to the title', o.quit, 'quiet')));
}

export function dead(o: { title: string; why: string; helps: string[]; run: Run; loss: Loss; again: () => void }): HTMLElement {
  const { loss, run } = o;
  return h('div', { class: 'sheetpage' },
    h('div', { class: 'card' },
      h('h1', {}, o.title), h('p', {}, o.why),
      loss.extinct
        ? [h('p', {}, 'You were one of the last of your kind, and now your line has died out. A cousin that split off earlier carries on.'),
          loss.lost.length ? h('p', { class: 'cost' }, `Mutations lost with you: ${loss.lost.map((m) => mutation(run.lineage, m).name).join(', ')}.`) : null]
        : h('p', {}, `You leave no offspring, but your siblings share your genome. ${Math.round(run.population)}% of the population is left. The smaller it gets, the fewer mutations turn up.`),
      o.helps.length ? h('p', { class: 'dim' }, `Mutations that would have helped: ${o.helps.join(', ')}.`) : null,
      h('div', { class: 'choices' }, button(loss.extinct ? 'Carry on as a cousin' : 'Carry on as a sibling', o.again, 'go'))));
}

export function story(t: Transition, from: number, go: () => void): HTMLElement & { ready: (ok: boolean) => void } {
  const L = LINEAGES[t.to!], st = STAGES[L.stage];
  const start = button('The world is forming', go, 'go');
  start.disabled = true;
  const el = h('div', { class: 'sheetpage story' },
    h('div', { class: 'card' },
      h('h1', {}, t.name), h('p', {}, t.story),
      h('p', { class: 'jump' }, h('b', { style: { color: eraAt(from).color } }, ago(from)), ' to ', h('b', { style: { color: eraAt(st.from).color } }, ago(st.from))),
      h('h2', {}, L.name), h('p', {}, L.what), h('p', { class: 'dim' }, st.crisis),
      h('div', { class: 'choices' }, start)));
  return Object.assign(el, {
    ready: (ok: boolean) => {
      start.disabled = !ok;
      start.textContent = `Live as ${L.name}`;
      if (ok) start.focus();
    },
  });
}

function lineageTrail(run: Run): HTMLElement {
  return h('ol', { class: 'trail' }, run.path.map((c) => {
    const L = LINEAGES[c.lineage], st = STAGES[L.stage];
    return h('li', { style: { '--c': eraAt(st.from).color } }, h('b', {}, L.name), h('span', {}, c.genome.map((g) => mutation(c.lineage, g).name).join(', ') || 'no mutations'));
  }));
}

export function ending(run: Run, o: { rewind: (chapter: number) => void; fresh: () => void }): HTMLElement {
  const last = run.path[run.path.length - 1]!;
  const e = run.ending && run.ending !== 'stayed' ? ENDINGS[run.ending] : null;
  return h('div', { class: 'sheetpage' },
    h('div', { class: 'card wide' },
      h('h1', {}, e ? e.title : 'Your line stopped here, and lived'),
      h('p', {}, e ? e.text : `Not everything has to become something else. Your descendants are ${stayedAs(last.lineage, last.genome)}.`),
      e ? h('p', {}, h('b', {}, 'Alive today: '), e.living) : null,
      h('h2', {}, 'How you got here'), lineageTrail(run),
      h('h2', {}, 'Take another road'),
      h('div', { class: 'choices' }, run.path.map((c, i) => button(`From ${LINEAGES[c.lineage].name}`, () => o.rewind(i), 'quiet')), button('Start a new life', o.fresh, 'go'))));
}

export function unfinished(run: Run, o: { rewind: (chapter: number) => void; title: () => void }): HTMLElement {
  const L = LINEAGES[run.lineage];
  return h('div', { class: 'sheetpage' },
    h('div', { class: 'card' },
      h('h1', {}, 'The rest of this world is still being built'),
      h('p', {}, `You have become: ${L.name}. ${L.what}`),
      h('p', {}, 'This test version ends at the water’s edge. Your line is saved, and the next version picks it up from here.'),
      h('div', { class: 'choices' }, run.path.map((c, i) => button(`Try another road from ${LINEAGES[c.lineage].name}`, () => o.rewind(i), 'quiet')), button('Go to the title', o.title, 'go'))));
}
