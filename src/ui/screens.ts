import { FAMILIES, strands, whole, type Line } from '../sim/heritage';
import { kinById } from '../sim/branches';
import { ALL_KIN, type Kin } from '../sim/kin';
import { ENDINGS, LINEAGES } from '../sim/lineages';
import { mutation, stayedAs, yearOf, type Run } from '../sim/run';
import type { Fate } from '../sim/realm/legacy';
import { STAGES } from '../sim/stages';
import { SIDES } from '../view/realm/sides';
import { h } from './dom';
import { endGlyph } from './glyphs';
import { changesOf, chip, DnaLine, oldest } from './line';
import { ago, eraAt, heightOf } from './time';
import { many } from './web/words';

const button = (text: string, onclick: () => void, cls = '') => h('button', { type: 'button', class: cls, onclick }, text);

const CONTROLS: [string, string][] = [
  ['Drag from your place', 'send some of them there: to another place, or to a spot in the open'], ['Shift, Ctrl while you drag', 'everybody goes, or a quarter'], ['Click', 'pick a place or a group, with Shift one more'],
  ['Drag on empty ground', 'pick everything inside the frame'], ['Right click', 'send what you picked there'], ['Hold right button, arrows', 'move the map'], ['Wheel', 'closer or further away'], ['Middle button', 'turn the map'],
  ['1, 2, 3', 'take the gene on that card'], ['Q, W, E, R', 'use a power'], ['Z, X, C', 'send a quarter, half or all of them'], ['A', 'pick everybody'], ['Tab', 'the next of your places'], ['H', 'back to your largest place'], ['S', 'whoever lives in the place you picked becomes a species of their own'],
  ['Space', 'stop time, you can still give orders'], ['+ and −', 'faster or slower'], ['G', 'the web of DNA'], ['T', 'your tree of life'], ['O', 'settings'], ['Esc', 'menu'],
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

export function title(o: { saved: Run | null; found: readonly string[]; settings: () => void; play: () => void; fresh: () => void; tree: () => void; warning: string | null }): HTMLElement {
  const s = o.saved;
  return h('div', { class: 'title' },
    h('div', { class: 'lead' },
      h('h1', {}, 'Evolve'),
      h('p', {}, 'You begin as a handful of cells, 4.2 billion years ago. Lead your species from place to place, choose its mutations, and outlive everyone who wants the same food. Whatever you take changes what you can become, billions of years later.'),
      h('div', { class: 'choices' },
        s ? button(s.ending ? 'See where your line ended' : `Continue as ${LINEAGES[s.lineage].name}`, o.play, 'go') : button('Begin', o.fresh, 'go'),
        s ? button('Start a new life', o.fresh, 'quiet') : null, s && s.tree.length > 1 ? button('Your tree of life', o.tree, 'quiet') : null, button('Settings', o.settings, 'quiet'), fullScreen()),
      s && !s.ending ? h('p', { class: 'dim' }, `${ago(yearOf(s))}, ${many(changesOf(s), 'mutation')} since the first cell`) : null,
      o.warning ? h('p', { class: 'cost' }, o.warning) : null,
      collection(o.found), controlList(),
      h('details', {}, h('summary', {}, 'Credits'), h('p', { class: 'dim' }, 'Pictures of the mutations: Lorc, Delapouite and others at ', link('game-icons.net', 'https://game-icons.net'), ', ', link('CC BY 3.0', 'https://creativecommons.org/licenses/by/3.0/'),
        '. Surface scans and rocks: ', link('Poly Haven', 'https://polyhaven.com'), '. Typeface: ', link('Archivo', 'https://github.com/Omnibus-Type/Archivo'), '. Rendering: ', link('Three.js', 'https://threejs.org'), '.'))));
}

export function paused(o: { run: Run; settings: () => void; resume: () => void; genome: () => void; tree: () => void; quit: () => void; stay: () => void; again: () => void }): HTMLElement {
  const L = LINEAGES[o.run.lineage], st = STAGES[L.stage];
  return h('div', { class: 'sheetpage' },
    h('div', { class: 'card' },
      h('h1', {}, 'Paused'),
      h('p', {}, L.what), h('p', { class: 'dim' }, `${st.place}, ${ago(yearOf(o.run))}. ${st.crisis}`),
      h('div', { class: 'choices' }, button('Resume', o.resume, 'go'), button('Open the web of DNA', o.genome, 'quiet'), button('Your tree of life', o.tree, 'quiet'), button('Settings', o.settings, 'quiet'), fullScreen()),
      controlList(),
      h('details', {}, h('summary', {}, 'Begin this habitat again'), h('p', {}, 'Your genes stay as they are. The map and the other species start over.'), button('Begin it again', o.again, 'quiet')),
      h('details', {}, h('summary', {}, 'Stop evolving here'), h('p', {}, 'Your line stays as it is, for good, and you see what became of it.'), button('Stay as you are', o.stay, 'quiet')),
      h('div', { class: 'choices' }, button('Save and go to the title', o.quit, 'quiet'))));
}

/** Nobody of yours is left on the map. */
export function lost(o: { run: Run; by: string; gift: number; times: number; easier: (() => void) | null; again: () => void; web: () => void }): HTMLElement {
  return h('div', { class: 'sheetpage' },
    h('div', { class: 'card' },
      h('h1', {}, 'Your species is gone from here'), h('p', {}, o.by),
      h('p', {}, `A few of you had drifted off in time. They carry all of your genes, and ${many(o.gift, 'new mutation')} on top. They begin anew, in the same waters.`),
      o.easier ? h('p', { class: 'dim' }, 'The other species are strong here. You can let them take their time.') : null,
      h('div', { class: 'choices' }, button('Go on with them', o.again, 'go'), button('Look at your genes first', o.web, 'quiet'), o.easier ? button('Go on against calmer species', o.easier, 'quiet') : null)));
}

/** Those who stay behind at a great step, and what they are today. */
const leftBehind = (fates: readonly Fate[]) => (!fates.length ? null : h('div', { class: 'fates' }, h('p', {}, 'Whoever stays behind is alive today as'),
  h('ul', {}, fates.map((f) => h('li', { style: { '--f': SIDES[f.look]!.css } }, endGlyph(kinById(f.kin.id)!.ending), h('span', {}, h('strong', {}, f.kin.name), h('small', {}, f.twig.own ? `your ${f.twig.name}` : `the ${f.twig.name}`)))))));

/** The years while they run, and what happens in them. They climb the column of time at the edge of the screen. `clear` lets them fade. */
export function passage(story: string, fates: readonly Fate[] = []): { el: HTMLElement; set: (ma: number, clear?: number) => void; fail: (again: () => void) => void } {
  const years = h('b'), age = h('span', { class: 'age' }), count = h('div', { class: 'years' }, h('p', {}, years, ' million years ago'), age), el = h('div', { class: 'passage' }, count, h('div', { class: 'story' }, h('p', {}, story), leftBehind(fates)));
  return {
    el,
    set(ma, clear = 1) {
      const { name, color } = eraAt(ma), text = Math.round(ma).toLocaleString('en-US');
      if (years.textContent !== text) years.textContent = text;
      if (age.textContent !== name) {
        age.textContent = name;
        count.style.setProperty('--c', color);
      }
      count.style.bottom = `${Math.min(86, Math.max(12, heightOf(ma))).toFixed(2)}%`;
      el.style.opacity = clear.toFixed(3);
    },
    fail(again) {
      const note = h('div', { class: 'choices' }, h('p', {}, 'The next place could not be loaded. Check your connection.'), button('Try again', () => { note.remove(); again(); }, 'go'));
      count.append(note);
    },
  };
}

function lineageTrail(run: Run): HTMLElement {
  return h('ol', { class: 'trail' }, run.path.map((c) => {
    const L = LINEAGES[c.lineage], st = STAGES[L.stage];
    return h('li', { style: { '--c': eraAt(st.from).color } }, h('b', {}, L.name), h('span', {}, c.genome.map((g) => mutation(c.lineage, g).name).join(', ') || 'no mutations'));
  }));
}

export function ending(run: Run, o: { kin: Kin | null; first: boolean; found: readonly string[]; rewind: (chapter: number) => void; fresh: () => void; tree: () => void }): HTMLElement {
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
      h('div', { class: 'choices' }, button('See your tree of life', o.tree, 'go'), h('p', { class: 'dim' }, `${many(run.tree.length, 'species', 'species')} grew out of your first cell, and ${run.tree.filter((t) => t.till === 0).length} of them live today.`)),
      e ? [h('h2', {}, e.title), h('p', {}, e.text), h('p', { class: 'dim' }, h('b', {}, 'Alive today: '), e.living.replace(/^None\. But/, 'none, but').replace(/^None\./, 'none.'))] : null,
      kin ? h('p', {}, `${o.first ? 'New to your collection.' : 'You have been here before.'} You have found ${o.found.length} of ${ALL_KIN.length} species. Another gene at the very beginning leads to another one at the end.`) : null,
      h('details', {}, h('summary', {}, 'Every mutation you took'), lineageTrail(run)), collection(o.found),
      h('h2', {}, 'Take another road'),
      h('div', { class: 'choices' }, run.path.map((c, i) => button(`From ${LINEAGES[c.lineage].name}`, () => o.rewind(i), 'quiet')), button('Start a new life', o.fresh, 'quiet'))));
}
