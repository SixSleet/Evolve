/** The pages for playing with others: the way in, the room, what a habitat was worth, and how it ended. */
import { connects, DESKTOP, PC_PAGE } from '../desktop';
import type { End, Room, Settings, Status } from '../game/party';
import { later, list, many, say, small } from '../lang';
import type { Failed, Knock } from '../net/meet';
import { readCode, showCode } from '../net/room';
import { kinById } from '../sim/branches';
import { LINEAGES } from '../sim/lineages';
import { GRACE, LENGTHS, LIMIT, WORTH, type Deed, type Match } from '../sim/match';
import type { Mode } from '../sim/realm/realm';
import { COLOURS, SEATS } from '../sim/realm/seat';
import { STAGES } from '../sim/stages';
import { SIDES } from '../view/realm/sides';
import { fill, h, type Child } from './dom';
import { endGlyph } from './glyphs';
import { controlList, fullScreen, saveButton } from './screens';
import './match.css';

const button = (text: string, onclick: () => void, cls = 'quiet') => h('button', { type: 'button', class: cls, onclick }, text);
export const inkOf = (seat: number): string => SIDES[COLOURS[seat]![0]]!.css;
/** The players of a match as they are called. A colony that nobody has led yet belongs to the computer. */
export function namesOf(m: Pick<Match, 'players'>): string[] {
  const free = m.players.filter((p) => !p.name).length;
  let n = 0;
  return m.players.map((p) => p.name || (free > 1 ? say('Computer {n}', { n: ++n }) : say('Computer')));
}

/** A page that is kept up to date while it is open. */
export interface Live<T> { el: HTMLElement; update(now: T): void }

// ── The way in ───────────────────────────────────────────────────────────

/** Whoever does not type in a name goes by that of a small creature. They are the same in every language, and none of them lives on the maps. */
const CALLED = ['Euglena', 'Noctiluca', 'Triops', 'Limulus', 'Pandorina', 'Synura', 'Arcella', 'Euplotes', 'Daphnia', 'Anabaena', 'Navicula', 'Marrella', 'Spirogyra', 'Nautilus', 'Ceratium', 'Dileptus'];

/** `saved`: to the matches that were saved here. `last`: a room that somebody will open again, because they have saved the match. */
export function lobby(o: { name: string; code: string; open: (name: string) => void; join: (name: string, code: string) => void; back: () => void; saved: (() => void) | null; last: { code: string; by: string } | null }): HTMLElement {
  const called = CALLED[Math.floor(Math.random() * CALLED.length)]!, name = h('input', { class: 'field', type: 'text', maxlength: 16, value: o.name, placeholder: called, autocomplete: 'off', spellcheck: 'false' }), me = () => name.value.trim() || called;
  const code = h('input', { class: 'field code', type: 'text', maxlength: 200, value: o.code && showCode(o.code), placeholder: 'ABCD-EFGH', autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false', 'aria-label': say('Code of the room') });
  const wrong = h('p', { class: 'cost', role: 'status' });
  const join = (e: Event) => {
    e.preventDefault();
    const c = readCode(code.value);
    if (c) return o.join(me(), c);
    wrong.textContent = say(code.value.trim() ? 'That is not a code. It has eight letters or digits, for example K7QM-3XRT.' : 'Type in the code that you were given, or paste the link.');
    code.focus();
  };
  const open = h('section', {}, h('h2', {}, say('Open a room')), h('p', { class: 'dim' }, say('You get a link for the others and choose how to play.')), button(say('Open a room'), () => o.open(me()), o.code ? 'quiet' : 'go'));
  const enter = h('form', { class: 'joinrow', onsubmit: join }, h('h2', {}, say('Join a room')), h('p', { class: 'dim' }, say('With the code or the link that you were given.')), h('div', { class: 'choices' }, code, h('button', { type: 'submit', class: o.code ? 'go' : 'quiet' }, say('Join'))), wrong,
    o.last && !o.code ? button(say('Back to the match of {name}', { name: o.last.by }), () => o.join(me(), o.last!.code)) : null);
  const saved = o.saved && h('section', {}, h('h2', {}, say('Go on with a match')), h('p', { class: 'dim' }, say('You open its room again, and everybody gets back to their own colony.')), button(say('Saved matches'), o.saved));
  return h('div', { class: 'sheetpage' }, h('div', { class: 'card party' },
    h('h1', {}, say('Play together')),
    h('p', {}, say('Up to four players on one map, each with a colony, genes and powers of their own. Whoever takes the great step first gets the most points. Then everybody moves on to the next habitat.')),
    connects() ? [h('label', { class: 'named' }, h('span', {}, say('Your name')), name), h('div', { class: 'ways2' }, o.code ? [enter, open] : [open, enter], saved)]
      : h('p', { class: 'cost' }, say('Your program is too old to connect to other players. Download the new one and install it over the old one. Everything you have saved stays: '), h('a', { href: PC_PAGE, target: '_blank', rel: 'noopener' }, say('to the download')), '.'),
    h('details', {}, h('summary', {}, say('How the computers find each other')), h('p', { class: 'dim' }, say('This game has no server of its own, so it stays free. The computers of the players are connected directly, as in a call over the internet: whoever opens the room and whoever joins it learn each other\'s IP address. A few public servers help them to find each other. Like any website they see your IP address, but what passes through them is encrypted, and once the players are connected they are not needed any more.'))),
    h('div', { class: 'choices' }, button(say('Back'), o.back))));
}

const ON_THE_WAY: Record<Knock, string> = later({
  relays: 'Looking for the room.', waiting: 'Knocking. The room has to be open for this, so check the code if it takes long.', connecting: 'There it is. The two computers are being connected.',
});
const REFUSED: Record<Failed, string> = later({
  offline: 'None of the public servers that bring players together can be reached. Check your connection. Some networks, for example in companies and schools, do not let the game through.',
  blocked: 'The two computers cannot reach each other directly. Some networks do not allow that. Let somebody else open the room, or try another network, for example that of a phone.',
  full: 'Every colony there has a player already. You can join before a match starts, or take over for somebody who leaves.',
  version: 'The others have another version of the game. Load the page anew on both computers, or start the program again, so that everybody has the newest one.',
});
/** `own`: the match was saved here too, so whoever is on the way there can open the room as well. */
export function joining(code: string, stop: () => void, again: () => void, own?: { by: string; open: () => void }): { el: HTMLElement; tell: (s: Knock) => void; fail: (why: Failed) => void } {
  const open = () => own && button(say('Open the room yourself'), own.open), hint = own && h('p', { class: 'dim' }, say('{name} opened this room. If {name} is not there, you can open one for this match yourself: it is saved here as well. The others then need your link.', { name: own.by }));
  const text = h('p', { role: 'status' }, say(ON_THE_WAY.relays)), row = h('div', { class: 'choices' }, open(), button(say('Stop'), stop)), title = h('h1', {}, say('On the way to {room}', { room: showCode(code) }));
  return {
    el: h('div', { class: 'sheetpage' }, h('div', { class: 'card party' }, title, text, hint, row)),
    tell: (s) => void (text.textContent = say(ON_THE_WAY[s])),
    fail(why) {
      title.textContent = say('That did not work');
      text.textContent = say(REFUSED[why]);
      fill(row, button(say('Try again'), again, 'go'), open(), button(say('Back'), stop));
      row.querySelector('button')!.focus();
    },
  };
}

// ── The room ─────────────────────────────────────────────────────────────

const LENGTH: Record<number, string> = later({ 1: '1 habitat', 3: '3 habitats', 7: 'All 7' });
const CLEVER: [Mode, string][] = [['calm', later('Low')], ['normal', later('Medium')], ['hard', later('High')]];
export interface InRoom { room: Room; me: number; relays: number }

/** `saved`: a match that was saved goes on here. Until then everybody can still change their colony. */
export function room(o: { host: boolean; code: string; link: string; saved: boolean; arrange: (s: Partial<Settings>) => void; start: () => void; sit: (seat: number) => void; leave: () => void }): Live<InRoom> {
  const cells = h('ul', { class: 'cells', 'aria-label': say('Players') }), rules = h('div', { class: 'rules' }), state = h('p', { class: 'dim', role: 'status' }), title = h('h1');
  const copied = (b: HTMLButtonElement, text: string) => {
    const was = b.textContent;
    void navigator.clipboard?.writeText(text).then(() => {
      b.textContent = say('Copied');
      setTimeout(() => (b.textContent = was), 1800);
    }, () => {
      // Not allowed here: then by hand.
      getSelection()?.selectAllChildren(shown);
    });
  };
  const shown = h('output', { class: 'roomcode' }, showCode(o.code)), link = button(say('Copy the link'), () => copied(link, o.link), 'go'), bare = button(say('Copy the code'), () => copied(bare, showCode(o.code)));
  const start = button(say('Start'), o.start, 'go start');
  const seg = <T>(name: string, now: T, of: readonly (readonly [T, string])[], set: (v: T) => void) => h('div', { class: 'rivalry' }, h('span', {}, name),
    h('div', { class: 'seg', role: 'group', 'aria-label': name }, of.map(([v, text]) => h('button', { type: 'button', 'aria-pressed': String(v === now), onclick: () => set(v) }, text))));
  let drawn = '';
  const draw = (r: Room) => {
    if (r.saved) return fill(rules, h('p', {}, say('Habitat {n} of {all}. Strength of the computer: {how}.', { n: r.saved.leg + 1, all: r.length, how: small(say(CLEVER.find(([m]) => m === r.mode)![1])) })));
    const key = [r.length, r.rivals, r.mode, r.fill].join();
    if (key === drawn) return;
    drawn = key;
    const at = [...rules.querySelectorAll('button')].indexOf(document.activeElement as HTMLButtonElement);
    if (o.host) fill(rules,
      seg(say('Habitats'), r.length, LENGTHS.map((n) => [n, say(LENGTH[n]!)] as const), (length) => o.arrange({ length })),
      seg(say('Clans of the computer'), r.rivals, [0, 1, 2, 3].map((n) => [n, n ? String(n) : say('None')] as const), (rivals) => o.arrange({ rivals })),
      seg(say('Free colonies'), r.fill, [[false, say('Stay empty')], [true, say('Computer')]], (fill) => o.arrange({ fill })),
      seg(say('Strength of the computer'), r.mode, CLEVER.map(([m, name]) => [m, say(name)] as const), (mode) => o.arrange({ mode })));
    else fill(rules, h('p', {}, say('{habitats}, {clans}. Strength of the computer: {how}.', { habitats: say(LENGTH[r.length]!), clans: r.rivals ? many(r.rivals, 'clan of the computer', 'clans of the computer') : say('no clans of the computer'), how: small(say(CLEVER.find(([m]) => m === r.mode)![1])) })));
    rules.append(h('p', { class: 'dim' }, say('A habitat takes {n} minutes at most.', { n: Math.ceil((LIMIT + GRACE) / 60) })));
    if (at >= 0) rules.querySelectorAll('button')[at]?.focus();
  };
  // Relays answer within a second or two. If none does, there is something in the way.
  let late = false, last: InRoom | null = null;
  setTimeout(() => {
    late = true;
    if (last) page.update(last);
  }, 10000);
  const page: Live<InRoom> = {
    el: h('div', { class: 'sheetpage' }, h('div', { class: 'card party' }, title,
      o.host ? h('p', {}, say('Send the others the link, or read them the code. They can play in the browser or with the PC version.'), o.saved ? ` ${say('Whoever has played before gets their own colony back.')}` : null) : null,
      h('div', { class: 'invite' }, shown, o.host ? h('div', { class: 'choices' }, link, bare) : null),
      cells, state, rules, h('div', { class: 'choices' }, o.host ? start : null, button(say(o.host ? 'Close the room' : 'Leave the room'), o.leave)))),
    update(now) {
      const { room: r, me, relays } = (last = now), { saved: s } = r, n = r.players.filter(Boolean).length, lead = r.players[r.lead] ?? '';
      title.textContent = s ? (o.host ? say('Your saved match') : say('The saved match of {name}', { name: lead })) : o.host ? say('Your room') : say('The room of {name}', { name: lead });
      const role = (i: number) => (i === me ? h('small', {}, say('You')) : i === r.lead ? h('small', {}, say('opened the room')) : null);
      if (s) fill(cells, s.names.map((was, i) => {
        const here = r.players[i];
        return h('li', { class: here ? 'cell in' : 'cell bot', style: { '--f': inkOf(i) } }, h('i', {}), h('span', {}, h('b', {}, here || was || say('Computer')), here ? role(i) : was ? h('small', {}, say('not here yet')) : null, h('small', {}, many(s.points[i]!, 'point'))),
          // Alone there is no reason to trade places with the computer.
          here || (!was && n < 2) ? null : button(say('Take this one'), () => o.sit(i)));
      }));
      else fill(cells, Array.from({ length: SEATS }, (_, i) => {
        const name = r.players[i], bot = !name && (r.fill || (i === 1 && n < 2));
        return h('li', { class: name ? 'cell in' : bot ? 'cell bot' : 'cell', style: { '--f': inkOf(i) } }, h('i', {}), h('span', {}, h('b', {}, name ?? say(bot ? 'Computer' : 'Free')), role(i)));
      }));
      draw(r);
      const out = s?.names.filter((was, i) => was && !r.players[i]) ?? [];
      state.textContent = o.host ? (relays ? (s ? (out.length ? say('The computer plays for {names} until they come. They can also join later, in the middle of the match.', { names: list(out) }) : say('Everybody is here.')) : say(n > 1 ? 'Everybody here? Then start.' : 'The room is open. Nobody else is here yet.')) : say(late ? REFUSED.offline : 'Opening the room. It takes a connection to the internet.')) : say(s ? 'It goes on as soon as {name} starts it.' : 'It begins as soon as {name} starts.', { name: lead });
      start.textContent = say(s ? (n > 1 ? 'Go on' : 'Go on against the computer') : n > 1 ? 'Start' : 'Start against the computer');
    },
  };
  return page;
}

/** While the first map is being made, or the next one if there was no time for it before. */
export function loading(place: string): { el: HTMLElement; fail: (again: () => void) => void } {
  const row = h('div', { class: 'choices' });
  return {
    el: h('div', { class: 'sheetpage' }, h('div', { class: 'card' }, h('h1', {}, place), h('p', { role: 'status' }, say('The map is being made.')), row)),
    fail(again) {
      fill(row, h('p', {}, say('The next place could not be loaded. Check your connection.')), button(say('Try again'), () => {
        fill(row);
        again();
      }, 'go'));
    },
  };
}
/** Whoever the others are waiting for. `own`: what to say when it is this computer. */
export function waitsFor(s: Status, me: string, own: string): string {
  const others = s.waiting.filter((n) => n !== me);
  return others.length ? say('Waiting for {names}.', { names: list(others) }) : s.waiting.length ? own : '';
}

// ── What came of it ──────────────────────────────────────────────────────

const HOW: Record<Deed['how'], string> = later({ first: 'took the great step first', time: 'took the great step in time', late: 'was carried along' });
const cellOf = (seat: number, ...inside: Child[]) => h('i', { class: 'mark', style: { '--f': inkOf(seat) } }, ...inside);
const died = (n: number) => (n ? (n > 1 ? say('died out {n} times', { n }) : say('died out once')) : '');

export interface InRest { m: Match; status: Status }
/** Between two habitats. */
export function results(m: Match, o: { next: () => void; tree: () => void }): Live<InRest> {
  const names = namesOf(m), deeds = m.log[m.leg]!, there = STAGES[LINEAGES[m.next[m.me]!.lineage].stage], mine = deeds[m.me]!, state = h('p', { class: 'dim', role: 'status' });
  const on = button(say('Continue'), () => {
    on.disabled = true;
    o.next();
  }, 'go');
  const rows = m.order.map((i) => {
    const d = deeds[i]!, k = kinById(d.kin);
    return h('tr', { class: i === m.me ? 'you' : '' }, h('td', {}, cellOf(i)), h('th', { scope: 'row' }, names[i]!), h('td', {}, say(HOW[d.how]), d.lost ? h('small', {}, died(d.lost)) : null),
      h('td', {}, LINEAGES[m.next[i]!.lineage].name, k ? h('small', {}, say('still alive today: {name}', { name: k.kin.name })) : null), h('td', { class: 'n' }, d.points ? `+${d.points}` : '0'), h('td', { class: 'n all' }, m.total(i)));
  });
  return {
    el: h('div', { class: 'sheetpage' }, h('div', { class: 'card wide party' },
      h('h1', {}, mine.how === 'first' ? say('You were the first') : say('Everybody moves on')),
      h('p', {}, say(mine.how === 'first' ? '{points} for you. Habitat {n} of {all} is over.' : mine.how === 'time' ? 'You took the great step in time: {points}. Habitat {n} of {all} is over.' : 'You were carried along, and close relatives lent you the genes that were missing: {points}. Habitat {n} of {all} is over.', { points: many(mine.points, 'point'), n: m.leg + 1, all: m.rules.length })),
      h('table', { class: 'score' }, h('thead', {}, h('tr', {}, h('th', { colspan: 2, scope: 'col' }, say('Player')), h('th', { scope: 'col' }, say('This habitat')), h('th', { scope: 'col' }, say('Goes on as')), h('th', { class: 'n', scope: 'col' }, say('Points')), h('th', { class: 'n', scope: 'col' }, say('In all')))), h('tbody', {}, rows)),
      h('h2', {}, say('Next: {place}', { place: small(there.place) })), h('p', {}, there.crisis),
      h('div', { class: 'choices' }, on, button(say('Your tree of life'), o.tree)), state)),
    update: ({ m: now, status }) => {
      if (now.ready[now.me]) on.disabled = true;
      state.textContent = on.disabled ? waitsFor(status, names[m.me]!, say('The next map is being made.')) : say('It goes on when everybody has clicked, or after a minute.');
    },
  };
}

/** The end of a match: who has won, and what is alive today of everybody's first cell. */
export function finish(m: Match, o: { host: boolean; alone: boolean; lead: number; first: boolean; again: () => void; tree: () => void; leave: () => void }): { el: HTMLElement; closed: () => void } {
  const names = namesOf(m), [best] = m.order, state = h('p', { class: 'dim', role: 'status' }, o.host || o.alone ? '' : say('It can go on with another match when {name} goes back to the room.', { name: names[o.lead]! }));
  const back = o.host ? button(say('Back to the room'), o.again, 'go') : null;
  return {
    el: h('div', { class: 'sheetpage' }, h('div', { class: 'card wide party' },
      h('h1', {}, best === m.me ? say('You have won') : say('{name} has won', { name: names[best!]! })),
      h('ol', { class: 'podium' }, m.order.map((i) => {
        const d = m.log.map((l) => l[i]!), k = kinById(d[d.length - 1]!.kin);
        return h('li', { class: i === m.me ? 'you' : '' }, cellOf(i, k ? endGlyph(k.ending) : null),
          h('div', {}, h('b', {}, names[i]!), h('p', {}, k ? say('is alive today as {name}', { name: k.kin.name }) : LINEAGES[m.next[i]!.lineage].name), k ? h('small', {}, k.kin.text) : null),
          h('div', { class: 'sum' }, h('b', {}, many(m.total(i), 'point')), h('small', {}, d.length > 1 ? d.map((x) => x.points).join(' + ') : say(HOW[d[0]!.how])), h('small', {}, many(m.taken(i), 'mutation'))));
      })),
      o.first ? h('p', {}, say('This species is new to your collection.')) : null,
      h('div', { class: 'choices' }, back, button(say('Your tree of life'), o.tree, back ? 'quiet' : 'go'), button(say('To the title'), o.leave)), state)),
    closed: () => void (state.textContent = say('{name} has closed the room.', { name: names[o.lead]! })),
  };
}

/** How it is counted. */
const counting = () => h('details', {}, h('summary', {}, say('How points are counted')),
  h('dl', { class: 'worth' }, h('dt', {}, WORTH.first), h('dd', {}, say('for whoever takes the great step first')), h('dt', {}, WORTH.time), h('dd', {}, say('for everybody who takes it within the next {n} seconds', { n: GRACE })), h('dt', {}, WORTH.late), h('dd', {}, say('for those who are carried along')), h('dt', {}, '−1'), h('dd', {}, say('each time that your colony dies out'))),
  h('p', { class: 'dim' }, say('With the same points, more mutations win.')));

/** `save`: keeps this moment. Only the PC version can, and it keeps the match by itself when somebody leaves it. */
export function menu(o: { settings: () => void; resume: () => void; genome: () => void; tree: () => void; leave: () => void; code: string; host: boolean; alone: boolean; save: (() => Promise<boolean>) | null }): HTMLElement {
  const leaving = say(o.save
    ? (o.alone ? 'The match is put with your saved games.' : o.host ? 'The match is put with your saved games, and the room is closed. When you open it again, the same link brings the others back to their colonies.' : 'The computer plays on for you, and with the same link you can come back while the room is open. The match is put with your saved games too, so that you can open a room for it yourself later.')
    : o.alone ? 'The match ends there. It is not saved.' : o.host ? 'You opened the room, so it ends for the others as well. Each of them can go on alone against the computer.' : 'The computer plays on for you.');
  return h('div', { class: 'sheetpage' }, h('div', { class: 'card party' },
    h('h1', {}, say('The match goes on')),
    h('p', {}, say(o.alone ? 'Reading this does not stop the time. The space bar does.' : 'Reading this does not stop the time. The space bar does, for everybody.')),
    h('div', { class: 'choices' }, button(say('Back to the map'), o.resume, 'go'), saveButton(o.save), button(say('Open the web of DNA'), o.genome), button(say('Your tree of life'), o.tree), button(say('Settings'), o.settings), fullScreen()),
    counting(), controlList(),
    o.code ? h('p', { class: 'dim' }, say('Code of the room: {code}. With it somebody can take over a colony that the computer plays, or come back after losing the connection.', { code: showCode(o.code) })) : null,
    h('details', {}, h('summary', {}, say('Leave the match')), h('p', {}, leaving), h('div', { class: 'choices' }, button(say(o.save ? 'Save and leave' : 'Leave the match'), o.leave), o.save && DESKTOP ? button(say('Save and quit'), () => DESKTOP!.quit()) : null))));
}

/** Whoever opened the room is gone. `own`: the room can be opened from here. `again`: they may be back, or will be another day. */
export function ended(o: { name: string; why: End; alone: (() => void) | null; own: (() => void) | null; again: (() => void) | null; leave: () => void }): HTMLElement {
  const { name, why, alone, own, again } = o, first = why === 'kept' ? again : (own ?? alone ?? again);
  const text = why === 'kept' ? [say('The room is closed for now. When {name} opens it again, the same link brings you back to your colony.', { name }), alone && say('You can also play it to the end by yourself: the computer takes over for all the others.')]
    : [say(alone ? 'The room was theirs, so the match cannot go on with everybody. You can play it to the end alone: the computer takes over for all the others.' : 'The room was theirs, so it is closed now.'), own && say('Or open a room for it yourself, and send the others your link.')];
  const way = (text: string, go: (() => void) | null) => go && button(text, go, go === first ? 'go' : 'quiet');
  return h('div', { class: 'sheetpage' }, h('div', { class: 'card party' },
    h('h1', {}, say(why === 'kept' ? '{name} has saved the match' : why === 'left' ? '{name} has left' : 'The connection to {name} is lost', { name })),
    text.map((t) => t && h('p', {}, t)),
    h('div', { class: 'choices' }, why === 'kept' ? way(say('Wait for the room'), again) : null, way(say('Open the room yourself'), own), way(say('Go on against the computer'), alone), why === 'lost' ? way(say('Look for it again'), again) : null, button(say('To the title'), o.leave, first ? 'quiet' : 'go'))));
}

/** A saved match that this version of the game cannot go on with. */
export function stale(back: () => void): HTMLElement {
  return h('div', { class: 'sheetpage' }, h('div', { class: 'card party' }, h('h1', {}, say('This match cannot go on')), h('p', {}, say('It was saved by another version of the game, with other rules or other maps, or it is damaged.')), h('div', { class: 'choices' }, button(say('To the title'), back, 'go'))));
}
