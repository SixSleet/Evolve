import { canFill, DESKTOP, filled, onFull, outdated, PC_PAGE, turnFull } from '../desktop';
import { LANG, LANGS, later, many, num, say, speak, type Lang } from '../lang';
import { FAMILIES, strands, whole, type Line } from '../sim/heritage';
import { kinById, named } from '../sim/branches';
import { ALL_KIN, type Kin } from '../sim/kin';
import { ENDINGS, LINEAGES } from '../sim/lineages';
import { mutation, stayedAs, yearOf, type Run } from '../sim/run';
import { LAWS } from '../sim/realm/laws';
import type { Fate } from '../sim/realm/legacy';
import type { Mode } from '../sim/realm/realm';
import { STAGES } from '../sim/stages';
import { SIDES } from '../view/realm/sides';
import { h } from './dom';
import { endGlyph, picture } from './glyphs';
import { changesOf, chip, DnaLine, oldest } from './line';
import { ago, eraAt, heightOf } from './time';

const button = (text: string, onclick: () => void, cls = '') => h('button', { type: 'button', class: cls, onclick }, text);

const CONTROLS: [string, string][] = later([
  ['Drag from your place', 'send some of them there: to another place, or to a spot in the open'], ['Shift, Ctrl while you drag', 'everybody goes, or a quarter'], ['Click', 'pick a place or a group, with Shift one more'],
  ['Drag on empty ground', 'pick everything inside the frame'], ['Right click', 'send what you picked there'], ['Hold right button, arrows', 'move the map'], ['Wheel', 'closer or further away'], ['Middle button', 'turn the map'],
  ['1, 2, 3', 'take the gene on that card'], ['Q, W, E, R', 'use a power'], ['Z, X, C', 'send a quarter, half or all of them'], ['A', 'pick everybody'], ['Tab', 'the next of your places'], ['H', 'back to your largest place'], ['S', 'whoever lives in the place you picked becomes a species of their own'],
  ['Space', 'stop time, you can still give orders'], ['+ and −', 'faster or slower'], ['G', 'the web of DNA'], ['T', 'your tree of life'], ['O', 'settings'], ['F5', 'save the game'], ['Esc', 'menu'],
]);
export const controlList = () => h('details', {}, h('summary', {}, say('Controls')), h('dl', {}, CONTROLS.filter(([k]) => DESKTOP || k !== 'F5').map(([k, v]) => [h('dt', {}, say(k)), h('dd', {}, say(v))])));

export function fullScreen(): HTMLElement | null {
  if (!canFill()) return null;
  const text = () => say(filled() ? 'Leave full screen' : 'Full screen'), b = button(text(), () => void turnFull(), 'quiet');
  onFull(b, () => (b.textContent = text()));
  return b;
}

/** Keeps this moment, and says so. Only the PC version has it. */
export function saveButton(save: (() => Promise<boolean>) | null): HTMLElement | null {
  if (!save) return null;
  const b = button(say('Save'), () => {
    b.disabled = true;
    void save().then((ok) => {
      b.textContent = say(ok ? 'Saved' : 'Not saved. Is the disk full?');
      setTimeout(() => {
        b.disabled = false;
        b.textContent = say('Save');
      }, ok ? 1500 : 4000);
    });
  }, 'quiet');
  return b;
}

const link = (text: string, href: string) => h('a', { href, target: '_blank', rel: 'noopener' }, text);

/** The languages of the game, each in its own words. */
const languages = () => h('div', { class: 'langs', role: 'group', 'aria-label': say('Language') }, (Object.keys(LANGS) as Lang[]).map((l) =>
  h('button', { type: 'button', lang: l, 'aria-pressed': String(l === LANG), onclick: () => l !== LANG && speak(l) }, LANGS[l])));

/** The living things your lines have turned into so far. */
const collection = (ids: readonly string[]) => (!ids.length ? null : h('details', {}, h('summary', {}, say('Species you became: {n} of {all}', { n: ids.length, all: ALL_KIN.length })),
  h('dl', {}, ALL_KIN.filter((x) => ids.includes(x.kin.id)).map(({ kin }) => [h('dt', {}, kin.name), h('dd', {}, kin.text)]))));

const RIVALS: [Mode, string, string][] = [
  ['calm', later('Calm'), later('They take their time, and leave you yours.')], ['normal', later('Normal'), later('They spread, evolve and fight back.')], ['hard', later('Hard'), later('They come early, and decide as fast as you do.')],
];
/** How the other species play. It can be changed at any time. */
function rivalry(now: Mode, set: (m: Mode) => void): HTMLElement {
  const note = h('p', { class: 'dim' }), row = h('div', { class: 'seg', role: 'group', 'aria-label': say('Other species') });
  const show = (m: Mode) => {
    row.replaceChildren(...RIVALS.map(([k, name]) => h('button', { type: 'button', 'data-rivals': k, 'aria-pressed': String(k === m), onclick: () => { set(k); show(k); row.querySelector<HTMLElement>(`[data-rivals="${k}"]`)!.focus(); } }, say(name))));
    note.textContent = say(RIVALS.find(([k]) => k === m)![2]);
  };
  show(now);
  return h('div', { class: 'rivalry' }, h('span', {}, say('Other species')), row, note);
}

/** How evolution works: what has been lived through, and what to do to see the others. */
const lawList = (seen: readonly string[], own: boolean) => h('details', { class: 'laws' }, h('summary', {}, say(own ? 'How evolution works: your line has seen {n} of {all}' : 'How evolution works: you have seen {n} of {all}', { n: seen.length, all: LAWS.length })),
  h('p', { class: 'dim' }, say('All of this happens to living things, over and over. The first time that it happens to your line, you get a mutation for it.')),
  h('ul', {}, LAWS.map((l) => h('li', { class: seen.includes(l.id) ? 'seen' : '' }, h('i', {}, picture(l.sign)), h('span', {}, h('b', {}, l.name), h('small', {}, seen.includes(l.id) ? l.text : l.how))))));

/** `saves` and `match` are for the PC version: the saved games, and the match that the program was closed in. */
export function title(o: { saved: Run | null; found: readonly string[]; laws: readonly string[]; settings: () => void; play: () => void; fresh: () => void; tree: () => void; together: () => void; saves: (() => void) | null; match: { text: string; go: () => void } | null; warning: string | null; rivals: Mode; rival: (m: Mode) => void }): HTMLElement {
  const s = o.saved, first = o.match ? 'quiet' : 'go';
  return h('div', { class: 'title' }, languages(),
    h('div', { class: 'lead' },
      h('h1', {}, 'Evolve'),
      h('p', {}, say('You begin as a handful of cells, 4.2 billion years ago. Lead your species from place to place, choose its mutations, and outlive everyone who wants the same food. Whatever you take changes what you can become, billions of years later.')),
      h('div', { class: 'choices' },
        o.match ? button(o.match.text, o.match.go, 'go') : null,
        s ? button(s.ending ? say('See where your line ended') : say('Continue as {name}', { name: LINEAGES[s.lineage].name }), o.play, first) : button(say('Begin'), o.fresh, first),
        s ? button(say('Start a new life'), o.fresh, 'quiet') : null, o.saves ? button(say('Saved games'), o.saves, 'quiet') : null, button(say('Play together'), o.together, 'quiet'), s && s.tree.length > 1 ? button(say('Your tree of life'), o.tree, 'quiet') : null, button(say('Settings'), o.settings, 'quiet'), fullScreen(), DESKTOP ? button(say('Quit'), () => DESKTOP!.quit(), 'quiet') : null),
      outdated() ? h('p', {}, say('There is a newer version of the program: '), h('a', { href: PC_PAGE, target: '_blank', rel: 'noopener' }, say('to the download')), '.') : null,
      s && !s.ending ? h('p', { class: 'dim' }, say('{when}, {mutations} since the first cell', { when: ago(yearOf(s)), mutations: many(changesOf(s), 'mutation') })) : null,
      s?.ending ? null : rivalry(o.rivals, o.rival),
      DESKTOP ? null : h('p', { class: 'dim' }, link(say('Download the PC version'), PC_PAGE)),
      o.warning ? h('p', { class: 'cost' }, o.warning) : null,
      collection(o.found), o.laws.length ? lawList(o.laws, false) : null, controlList(),
      h('details', {}, h('summary', {}, say('Credits')), h('p', { class: 'dim' }, say('Pictures of the mutations: Lorc, Delapouite and others at '), link('game-icons.net', 'https://game-icons.net'), ', ', link('CC BY 3.0', 'https://creativecommons.org/licenses/by/3.0/'),
        say('. Surface scans and rocks: '), link('Poly Haven', 'https://polyhaven.com'), say('. Typeface: '), link('Archivo', 'https://github.com/Omnibus-Type/Archivo'), say('. Rendering: '), link('Three.js', 'https://threejs.org'), '.'))));
}

export function paused(o: { run: Run; settings: () => void; resume: () => void; genome: () => void; tree: () => void; quit: () => void; stay: () => void; again: () => void; save: (() => Promise<boolean>) | null; saves: (() => void) | null }): HTMLElement {
  const L = LINEAGES[o.run.lineage], st = STAGES[L.stage];
  return h('div', { class: 'sheetpage' },
    h('div', { class: 'card' },
      h('h1', {}, say('Paused')),
      h('p', {}, L.what), h('p', { class: 'dim' }, `${st.place}, ${ago(yearOf(o.run))}. ${st.crisis}`),
      h('div', { class: 'choices' }, button(say('Resume'), o.resume, 'go'), button(say('Open the web of DNA'), o.genome, 'quiet'), button(say('Your tree of life'), o.tree, 'quiet'), saveButton(o.save), o.saves ? button(say('Saved games'), o.saves, 'quiet') : null, button(say('Settings'), o.settings, 'quiet'), fullScreen()),
      lawList(o.run.laws, true), controlList(),
      h('details', {}, h('summary', {}, say('Begin this habitat again')), h('p', {}, say('Your genes stay as they are. The map and the other species start over.')), button(say('Begin it again'), o.again, 'quiet')),
      h('details', {}, h('summary', {}, say('Stop evolving here')), h('p', {}, say('Your line stays as it is, for good, and you see what became of it.')), button(say('Stay as you are'), o.stay, 'quiet')),
      h('div', { class: 'choices' }, button(say('Save and go to the title'), o.quit, 'quiet'), DESKTOP ? button(say('Save and quit'), () => DESKTOP!.quit(), 'quiet') : null)));
}

/** Nobody of yours is left on the map. */
export function lost(o: { run: Run; by: string; gift: number; times: number; easier: (() => void) | null; again: () => void; web: () => void }): HTMLElement {
  return h('div', { class: 'sheetpage' },
    h('div', { class: 'card' },
      h('h1', {}, say('Your species is gone from here')), h('p', {}, o.by),
      h('p', {}, say('A few of you had drifted off in time. They carry all of your genes, and {mutations} on top. They begin anew, in the same waters.', { mutations: many(o.gift, 'new mutation') })),
      o.easier ? h('p', { class: 'dim' }, say('The other species are strong here. You can let them take their time.')) : null,
      h('div', { class: 'choices' }, button(say('Go on with them'), o.again, 'go'), button(say('Look at your genes first'), o.web, 'quiet'), o.easier ? button(say('Go on against calmer species'), o.easier, 'quiet') : null)));
}

/** Those who stay behind at a great step, and what they are today. */
const leftBehind = (fates: readonly Fate[]) => (!fates.length ? null : h('div', { class: 'fates' }, h('p', {}, say('Whoever stays behind is alive today as')),
  h('ul', {}, fates.map((f) => h('li', { style: { '--f': SIDES[f.look]!.css } }, endGlyph(kinById(f.kin.id)!.ending), h('span', {}, h('strong', {}, f.kin.name), h('small', {}, say(f.twig.own ? 'your {name}' : 'the {name}', { name: named(f.twig.name) }))))))));

/** The years while they run, and what happens in them. They climb the column of time at the edge of the screen. `clear` lets them fade. */
export function passage(story: string, fates: readonly Fate[] = []): { el: HTMLElement; set: (ma: number, clear?: number) => void; fail: (again: () => void) => void } {
  const years = h('b'), age = h('span', { class: 'age' }), count = h('div', { class: 'years' }, h('p', {}, years, ' ', say('million years ago')), age), el = h('div', { class: 'passage' }, count, h('div', { class: 'story' }, h('p', {}, story), leftBehind(fates)));
  return {
    el,
    set(ma, clear = 1) {
      const { name, color } = eraAt(ma), text = num(Math.round(ma));
      if (years.textContent !== text) years.textContent = text;
      if (age.textContent !== name) {
        age.textContent = name;
        count.style.setProperty('--c', color);
      }
      count.style.bottom = `${Math.min(86, Math.max(12, heightOf(ma))).toFixed(2)}%`;
      el.style.opacity = clear.toFixed(3);
    },
    fail(again) {
      const note = h('div', { class: 'choices' }, h('p', {}, say('The next place could not be loaded. Check your connection.')), button(say('Try again'), () => { note.remove(); again(); }, 'go'));
      count.append(note);
    },
  };
}

function lineageTrail(run: Run): HTMLElement {
  return h('ol', { class: 'trail' }, run.path.map((c) => {
    const L = LINEAGES[c.lineage], st = STAGES[L.stage];
    return h('li', { style: { '--c': eraAt(st.from).color } }, h('b', {}, L.name), h('span', {}, c.genome.map((g) => mutation(c.lineage, g).name).join(', ') || say('no mutations')));
  }));
}

export function ending(run: Run, o: { kin: Kin | null; first: boolean; found: readonly string[]; rewind: (chapter: number) => void; fresh: () => void; tree: () => void }): HTMLElement {
  const last = run.path[run.path.length - 1]!, { kin } = o;
  const e = run.ending && run.ending !== 'stayed' ? ENDINGS[run.ending] : null;
  const line: Line = { ...last, path: run.path.slice(0, -1) }, all = strands(whole(line), 7);
  const owes = kin ? kin.by.map((f) => all.find((s) => s.family === f)!).filter((s) => s.genes.length) : [];
  return h('div', { class: 'sheetpage' },
    h('div', { class: 'card wide' },
      h('h1', {}, kin ? kin.name : say('Your line stopped here, and lived')),
      kin ? h('p', { class: 'jump' }, say('This is what became of your line: '), h('i', {}, kin.latin), '. ', kin.text) : h('p', {}, say('Not everything has to become something else. Your descendants are {what}.', { what: stayedAs(last.lineage, last.genome) })),
      owes.length ? h('div', { class: 'bequest' }, owes.map((s) => h('p', {}, chip(s.family), h('span', {}, h('b', {}, FAMILIES[s.family].name), h('small', {}, say('It goes back to {what}.', { what: oldest(s) })))))) : null,
      new DnaLine(null).live({ line, view: line.lineage, picked: null, end: kin }).el,
      h('div', { class: 'choices' }, button(say('See your tree of life'), o.tree, 'go'), h('p', { class: 'dim' }, say('{species} grew out of your first cell, and {n} of them live today.', { species: many(run.tree.length, 'species', 'species'), n: run.tree.filter((t) => t.till === 0).length }))),
      e ? [h('h2', {}, e.title), h('p', {}, e.text), h('p', { class: 'dim' }, h('b', {}, say('Alive today: ')), e.living.replace(/^None\. But/, 'none, but').replace(/^None\./, 'none.'))] : null,
      kin ? h('p', {}, `${say(o.first ? 'New to your collection.' : 'You have been here before.')} ${say('You have found {n} of {all} species. Another gene at the very beginning leads to another one at the end.', { n: o.found.length, all: ALL_KIN.length })}`) : null,
      h('details', {}, h('summary', {}, say('Every mutation you took')), lineageTrail(run)), lawList(run.laws, true), collection(o.found),
      h('h2', {}, say('Take another road')),
      h('div', { class: 'choices' }, run.path.map((c, i) => button(say('From {name}', { name: LINEAGES[c.lineage].name }), () => o.rewind(i), 'quiet')), button(say('Start a new life'), o.fresh, 'quiet'))));
}
