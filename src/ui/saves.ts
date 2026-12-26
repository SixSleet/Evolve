/** The saved games of the PC version: on with one of them, into a file, or away with it. */
import { MOST, type Entry, type Label } from '../game/shelf';
import { list, many, say } from '../lang';
import { kinById } from '../sim/branches';
import { familyOf } from '../sim/heritage';
import { LINEAGES } from '../sim/lineages';
import { STAGES } from '../sim/stages';
import { fill, h, type Child } from './dom';
import { endGlyph, glyph } from './glyphs';
import { HUE } from './line';
import { inkOf } from './match';
import { ago, eraAt, ERAS, moment } from './time';
import './saves.css';

type Line = Extract<Label, { kind: 'line' }>;
type Match = Extract<Label, { kind: 'match' }>;
const button = (text: string, onclick: () => void, cls = 'quiet') => h('button', { type: 'button', class: cls, onclick }, text);
/** The people you played with. Nobody, if it was only the computer. */
const others = (l: Match): string => list(l.names.filter((n, i) => n && i !== l.me));

/** On the title: the match that the program was closed in. */
export const backTo = (l: Label): string => (l.kind === 'match' && others(l) ? say('Back to the match with {names}', { names: others(l) }) : say('Back to your match'));

/** How much of the time that there has been life on Earth lies behind a line, drawn to scale. */
const timeline = (year: number) => h('i', { class: 'ages', 'aria-hidden': 'true' }, ERAS.map((e) => {
  const lived = Math.min(1, Math.max(0, (e.from - year) / (e.from - e.to)));
  return lived ? h('i', { style: { flex: String((e.from - e.to) * lived), background: e.color } }) : null;
}), h('i', { class: 'rest', style: { flex: String(year) } }));

function ofLine(l: Line): { mark: Child; name: string; facts: Child[]; go: string } {
  const L = LINEAGES[l.lineage], kin = kinById(l.kin), { color } = eraAt(l.year);
  return {
    mark: h('i', { class: 'mark', style: { '--f': l.sign ? HUE[familyOf(l.lineage, l.sign)] : color } }, kin ? endGlyph(kin.ending) : glyph(l.lineage, l.sign ?? '')),
    name: kin ? kin.kin.name : L.name,
    facts: [h('p', {}, l.over ? say('This is what became of the line after {mutations}.', { mutations: many(l.changes, 'mutation') }) : say('{when}, {mutations} since the first cell', { when: ago(l.year), mutations: many(l.changes, 'mutation') })), timeline(l.over ? 0 : l.year)],
    go: say(l.over ? 'See how it ended' : 'Go on'),
  };
}
function ofMatch(l: Match): { mark: Child; name: string; facts: Child[]; go: string } {
  const who = others(l);
  return {
    mark: h('i', { class: 'crew' }, l.names.map((n, i) => h('i', { class: n ? '' : 'bot', style: { '--f': inkOf(i) } }))),
    name: who ? say('Match with {names}', { names: who }) : say('Match against the computer'),
    facts: [
      h('p', {}, say('Habitat {n} of {all}: {place}', { n: l.leg + 1, all: l.length, place: STAGES[l.stage].place })),
      h('ul', { class: 'sums' }, l.names.map((n, i) => h('li', { style: { '--f': inkOf(i) } }, i === l.me ? say('You') : n || say('Computer'), ' ', h('b', {}, l.points[i]!)))),
    ],
    go: say('Go on'),
  };
}

/** Nothing can be saved, and the line that is here would be lost. */
export function lastCopy(o: { go: () => void; saves: () => void; back: () => void }): HTMLElement {
  return h('div', { class: 'sheetpage' }, h('div', { class: 'card' },
    h('h1', {}, say('Your line could not be saved')),
    h('p', {}, say('It was to be put with your saved games, to make room for a new one. Perhaps the disk is full: then delete a few of the games. If you start a new life all the same, the line that you have now is gone.')),
    h('div', { class: 'choices' }, button(say('Back'), o.back, 'go'), button(say('Saved games'), o.saves), button(say('Start all the same'), o.go))));
}

export interface Shown { entries: Entry[]; broken: boolean }
export interface Saves {
  list: () => Promise<Shown>;
  /** Each of these gives back what went wrong, if anything did. */
  go: (e: Entry) => Promise<string | null>;
  drop: (e: Entry) => Promise<string | null>;
  file: (e: Entry) => Promise<string | null>;
  /** A game out of a file. */
  bring: (text: string) => Promise<Entry | string>;
  back: () => void;
  /** The line of the player is on the map right now, behind this page. */
  playing: boolean;
  /** Only matches: whoever comes here wants to play with others. */
  matches: boolean;
}

export function savesPage(o: Saves): HTMLElement {
  const rows = h('ul', { class: 'saves' }), note = h('p', { class: 'cost', role: 'status' });
  const tell = (text: string | null) => {
    note.textContent = text ?? '';
    if (text) note.scrollIntoView({ block: 'nearest' });
  };
  /** Whatever takes a moment is asked for once. */
  let busy = false;
  const once = async (f: () => Promise<string | null>) => {
    if (busy) return;
    busy = true;
    rows.classList.add('busy');
    tell(null);
    tell(await f().catch((e: unknown) => {
      console.error(e);
      return say('That did not work. Is the disk full?');
    }));
    rows.classList.remove('busy');
    busy = false;
  };
  const keep = async (e: Entry) => {
    const text = await o.file(e);
    if (!text) return say('This saved game cannot be read any more.');
    const link = h('a', { href: URL.createObjectURL(new Blob([text], { type: 'application/json' })), download: `evolve-${new Date(e.at || Date.now()).toISOString().slice(0, 16).replace(/\D/g, '')}.json` });
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 60000);
    return null;
  };
  const row = (e: Entry): HTMLElement => {
    const { mark, name, facts, go } = e.label.kind === 'line' ? ofLine(e.label) : ofMatch(e.label), on = !e.id && o.playing;
    const when = e.at ? moment(e.at) : '', how = say(on ? 'You are playing this line right now.' : !e.id ? 'The line you played last.' : e.hand ? 'Saved by you.' : 'Saved by the game.');
    const acts = h('div', { class: 'choices' }), el = h('li', { 'data-id': e.id }, mark, h('div', {}, h('b', {}, name), facts, h('small', {}, when && `${when}. `, how)), acts);
    const usual = () => fill(acts, button(on ? say('Back to the map') : go, () => void once(() => o.go(e)), 'go'), button(say('Save to a file'), () => void once(() => keep(e))), on ? null : button(say('Delete'), sure));
    const sure = () => {
      fill(acts, h('p', {}, say('Delete it for good?')), button(say('Delete'), () => void once(async () => (await o.drop(e)) ?? (await draw(), null)), 'quiet bad'), button(say('Keep it'), () => {
        usual();
        acts.querySelector<HTMLElement>('button:last-child')!.focus();
      }));
      acts.querySelector<HTMLElement>('button:last-child')!.focus();
    };
    usual();
    return el;
  };
  const file = h('input', { type: 'file', accept: '.json,application/json', hidden: true, onchange: () => {
    const [f] = file.files ?? [];
    file.value = '';
    if (f) void once(async () => {
      const got = await o.bring(await f.text());
      if (typeof got === 'string') return got;
      await draw();
      const el = rows.querySelector<HTMLElement>(`[data-id="${got.id}"]`);
      el?.classList.add('new');
      el?.scrollIntoView({ block: 'nearest' });
      el?.querySelector('button')?.focus();
      return null;
    });
  } });
  async function draw(): Promise<void> {
    const { entries, broken } = await o.list(), shown = entries.filter((e) => !o.matches || e.label.kind === 'match');
    fill(rows, shown.map(row));
    if (!shown.length) rows.append(h('li', { class: 'none' }, say(o.matches ? 'There is no saved match yet. Every match that you leave before it is over ends up here.' : 'Nothing is saved yet. As soon as you play, the game saves by itself.')));
    if (broken) tell(say('The saved games cannot be read right now. Close the program and start it again.'));
  }
  void draw();
  return h('div', { class: 'sheetpage' }, h('div', { class: 'card wide shelf' },
    h('h1', {}, say(o.matches ? 'Saved matches' : 'Saved games')),
    h('p', { class: 'dim' }, say(o.matches ? 'When you go on with one, its room opens again. Everybody gets their own colony, and the computer plays for whoever is missing.' : 'The game saves by itself, and keeps the last {n} games that you have left. What you save yourself, in the menu or with F5, stays here until you delete it.', { n: MOST })),
    // The list can be long, and nobody should have to go to its end to get out.
    h('div', { class: 'choices' }, button(say('Back'), o.back), button(say('Load from a file'), () => file.click())), file, note, rows));
}
