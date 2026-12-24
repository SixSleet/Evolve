import { FAMILIES, strands, whole, type Line } from '../sim/heritage';
import { ALL_KIN, type Kin } from '../sim/kin';
import { ENDINGS, LINEAGES } from '../sim/lineages';
import { mutation, stayedAs, yearOf, type Loss, type Run } from '../sim/run';
import { STAGES } from '../sim/stages';
import { h } from './dom';
import { chip, DnaLine, list, oldest } from './line';
import { ago, eraAt, heightOf } from './time';
import { many } from './web/words';

/** Everything the line has changed itself, letters included, from the first cell until now. */
const changesOf = (line: Line) => whole(line).reduce((n, p) => n + p.genome.length - (p.born ?? 0) + (p.letters?.length ?? 0), 0);
const button = (text: string, onclick: () => void, cls = '') => h('button', { type: 'button', class: cls, onclick }, text);

const CONTROLS: [string, string][] = [
  ['Hold left button', 'swim after the pointer, or after whoever is under it'], ['Hold Space', 'all of you draw close, and shoot apart when you let go'], ['Click in the water', 'go there, double-click to hurry'], ['Click on prey', 'all of you go for it'], ['Click on something else', 'choose what to do with it'], ['Right-click', 'every choice there is, for anything and any place'], ['Shift and click', 'do it after everything else'],
  ['Tab', 'go on as another one of you'],
  ['Hold right button', 'turn the camera'], ['Wheel', 'closer or further away'], ['V', 'the camera follows you, or is free'], ['Arrows, middle button', 'move a free camera'], ['P, 1, 2, 3', 'stop time, or let it run faster'],
  ['N', 'explore: go to the nearest place you have not seen'], ['M', 'the whole map, and what you have found'], ['Click on the round map', 'go there'],
  ['F, H, R, X, B', 'feed, hide, rest, get away, get air'], ['Q, W, T, A, S, D', 'what your mutations let you do'], ['G or E', 'open the web of DNA'], ['O', 'settings'], ['I', 'instinct on or off'], ['Esc', 'menu'],
];
const controlList = () => h('details', {}, h('summary', {}, 'Controls'), h('dl', {}, CONTROLS.map(([k, v]) => [h('dt', {}, k), h('dd', {}, v)])));

function fullScreen(): HTMLElement | null {
  if (!document.fullscreenEnabled) return null;
  const text = () => (document.fullscreenElement ? 'Leave full screen' : 'Full screen');
  const b = button(text(), () => void (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).then(() => (b.textContent = text()), () => {}), 'quiet');
  return b;
}

const link = (text: string, href: string) => h('a', { href, target: '_blank', rel: 'noopener' }, text);

/** The living things your lines have turned into so far. */
const collection = (ids: readonly string[]) => (!ids.length ? null : h('details', {}, h('summary', {}, `Species you became: ${ids.length} of ${ALL_KIN.length}`),
  h('dl', {}, ALL_KIN.filter((x) => ids.includes(x.kin.id)).map(({ kin }) => [h('dt', {}, kin.name), h('dd', {}, kin.text)]))));

export function title(o: { saved: Run | null; found: readonly string[]; settings: () => void; play: () => void; fresh: () => void; warning: string | null }): HTMLElement {
  const s = o.saved;
  return h('div', { class: 'title' },
    h('div', { class: 'lead' },
      h('h1', {}, 'Evolve'),
      h('p', {}, 'You begin as one cell, 4.2 billion years ago. Your DNA copies itself, and never perfectly. You decide which mistakes to keep, and every one of them changes what your line can become, billions of years later.'),
      h('div', { class: 'choices' },
        s ? button(s.ending ? 'See where your line ended' : `Continue as ${LINEAGES[s.lineage].name}`, o.play, 'go') : button('Begin', o.fresh, 'go'),
        s ? button('Start a new life', o.fresh, 'quiet') : null, button('Settings', o.settings, 'quiet'), fullScreen()),
      s && !s.ending ? h('p', { class: 'dim' }, `${ago(yearOf(s))}, ${many(changesOf(s), 'mutation')} since the first cell`) : null,
      o.warning ? h('p', { class: 'cost' }, o.warning) : null,
      collection(o.found), controlList(),
      h('details', {}, h('summary', {}, 'Credits'), h('p', { class: 'dim' }, 'Pictures of the mutations: Lorc, Delapouite and others at ', link('game-icons.net', 'https://game-icons.net'), ', ', link('CC BY 3.0', 'https://creativecommons.org/licenses/by/3.0/'),
        '. Surface scans and rocks: ', link('Poly Haven', 'https://polyhaven.com'), '. Typeface: ', link('Archivo', 'https://github.com/Omnibus-Type/Archivo'), '. Rendering: ', link('Three.js', 'https://threejs.org'), '.'))));
}

export function paused(o: { run: Run; settings: () => void; resume: () => void; genome: () => void; quit: () => void; stay: () => void }): HTMLElement {
  const L = LINEAGES[o.run.lineage], st = STAGES[L.stage];
  return h('div', { class: 'sheetpage' },
    h('div', { class: 'card' },
      h('h1', {}, 'Paused'),
      h('p', {}, L.what), h('p', { class: 'dim' }, `${st.place}, ${ago(yearOf(o.run))}. ${st.crisis}`),
      h('div', { class: 'choices' }, button('Resume', o.resume, 'go'), button('Open the web of DNA', o.genome, 'quiet'), button('Settings', o.settings, 'quiet'), fullScreen()),
      controlList(),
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
          loss.lost.length || loss.letters ? h('p', { class: 'cost' }, `Lost with you: ${list([...loss.lost.map((m) => mutation(run.lineage, m).name), ...(loss.letters ? [many(loss.letters, 'changed letter')] : [])])}.`) : null]
        : h('p', {}, `You were the last one here, but relatives of yours live elsewhere and share your genes. ${Math.round(run.population)}% of them are left. When those are gone too, your line dies out.`),
      o.helps.length ? h('p', { class: 'dim' }, `Mutations that would have helped: ${o.helps.join(', ')}.`) : null,
      h('div', { class: 'choices' }, button(loss.extinct ? 'Carry on as a cousin' : 'Carry on with them', o.again, 'go'))));
}

/** The years while they run. They climb the column of time at the edge of the screen. `clear` lets them fade. */
export function passage(): { el: HTMLElement; set: (ma: number, clear?: number) => void; fail: (again: () => void) => void } {
  const years = h('b'), age = h('span', { class: 'age' }), el = h('div', { class: 'passage' }, h('p', {}, years, ' million years ago'), age);
  return {
    el,
    set(ma, clear = 1) {
      const { name, color } = eraAt(ma), text = Math.round(ma).toLocaleString('en-US');
      if (years.textContent !== text) years.textContent = text;
      if (age.textContent !== name) {
        age.textContent = name;
        el.style.setProperty('--c', color);
      }
      el.style.bottom = `${Math.min(86, Math.max(12, heightOf(ma))).toFixed(2)}%`;
      el.style.opacity = clear.toFixed(3);
    },
    fail(again) {
      const note = h('div', { class: 'choices' }, h('p', {}, 'The next place could not be loaded. Check your connection.'), button('Try again', () => { note.remove(); again(); }, 'go'));
      el.append(note);
    },
  };
}

function lineageTrail(run: Run): HTMLElement {
  return h('ol', { class: 'trail' }, run.path.map((c) => {
    const L = LINEAGES[c.lineage], st = STAGES[L.stage];
    return h('li', { style: { '--c': eraAt(st.from).color } }, h('b', {}, L.name), h('span', {}, c.genome.map((g) => mutation(c.lineage, g).name).join(', ') || 'no mutations'));
  }));
}

export function ending(run: Run, o: { kin: Kin | null; first: boolean; found: readonly string[]; rewind: (chapter: number) => void; fresh: () => void }): HTMLElement {
  const last = run.path[run.path.length - 1]!, { kin } = o;
  const e = run.ending && run.ending !== 'stayed' ? ENDINGS[run.ending] : null;
  const line: Line = { ...last, path: run.path.slice(0, -1) }, all = strands(whole(line), 7);
  const owes = kin ? kin.by.map((f) => all.find((s) => s.family === f)!).filter((s) => s.genes.length) : [];
  return h('div', { class: 'sheetpage' },
    h('div', { class: 'card wide' },
      h('h1', {}, kin ? kin.name : 'Your line stopped here, and lived'),
      kin ? h('p', { class: 'jump' }, 'This is what became of your line: ', h('i', {}, kin.latin), '. ', kin.text) : h('p', {}, `Not everything has to become something else. Your descendants are ${stayedAs(last.lineage, last.genome)}.`),
      owes.length ? h('div', { class: 'bequest' }, owes.map((s) => h('p', {}, chip(s.family), h('span', {}, h('b', {}, FAMILIES[s.family].name), h('small', {}, `It goes back to ${oldest(s)}.`))))) : null,
      new DnaLine(null).live({ line, view: line.lineage, picked: null, end: kin }).el,
      e ? [h('h2', {}, e.title), h('p', {}, e.text), h('p', { class: 'dim' }, h('b', {}, 'Alive today: '), e.living.replace(/^None\. But/, 'none, but').replace(/^None\./, 'none.'))] : null,
      kin ? h('p', {}, `${o.first ? 'New to your collection.' : 'You have been here before.'} You have found ${o.found.length} of ${ALL_KIN.length} species. Another gene at the very beginning leads to another one at the end.`) : null,
      h('details', {}, h('summary', {}, 'Every mutation you took'), lineageTrail(run)), collection(o.found),
      h('h2', {}, 'Take another road'),
      h('div', { class: 'choices' }, run.path.map((c, i) => button(`From ${LINEAGES[c.lineage].name}`, () => o.rewind(i), 'quiet')), button('Start a new life', o.fresh, 'go'))));
}
