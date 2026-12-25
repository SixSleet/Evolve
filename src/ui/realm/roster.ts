/** Everybody in the match, how they are doing, and how much time is left. */
import type { Status } from '../../game/party';
import { say } from '../../lang';
import type { Match } from '../../sim/match';
import { fill, h } from '../dom';
import { inkOf, namesOf, waitsFor } from '../match';

/** 65 seconds are 1:05. */
export const clockOf = (secs: number): string => `${Math.floor(Math.max(0, secs) / 60)}:${String(Math.floor(Math.max(0, secs) % 60)).padStart(2, '0')}`;
export interface Shown { m: Match; status: Status; quiet: boolean; map: boolean }

export class Roster {
  readonly el = h('section', { class: 'm-roster' });
  /** Over the map: why the time stands still. Over other pages: how much of it is left. */
  readonly sign = h('div', { class: 'm-state', role: 'status' });
  private readonly keys = new Map<HTMLElement, string>();

  constructor(private readonly hooks: { fly: (seat: number) => void; go: () => void }) {}

  private once(el: HTMLElement, key: string, draw: () => void): void {
    if (this.keys.get(el) === key) return;
    this.keys.set(el, key);
    draw();
  }
  update({ m, status, quiet, map }: Shown): void {
    const r = m.realm, names = namesOf(m), left = m.ends === Infinity ? null : clockOf(m.ends - r.time), first = r.seats.filter((s) => s.done).sort((a, b) => a.done!.at - b.done!.at)[0];
    const rows = r.seats.map((s) => {
      const back = s.back ? Math.max(1, Math.ceil(s.back - r.time)) : 0;
      const what = back ? say('died out, back in {n} s', { n: back }) : s.done ? say(first === s ? 'took the step first' : 'took the step') : status.gone[s.i] ? say('played by the computer') : r.lineOf(s.i).some((c) => r.gates.has(c.i)) ? say('ready for the great step') : '';
      return { i: s.i, name: names[s.i]!, what, places: r.oursOf(s.i), points: m.total(s.i) };
    });
    this.once(this.el, JSON.stringify([m.leg, left, rows]), () => fill(this.el,
      h('div', { class: 'm-rhead' }, h('b', {}, say('Habitat {n} of {all}', { n: m.leg + 1, all: m.rules.length })), left ? h('b', { class: 'm-left-over' }, say('closes in {time}', { time: left })) : h('span', {}, say('Places')), left ? null : h('span', {}, say('Points'))),
      rows.map((q) => h('button', { type: 'button', class: q.i === m.me ? 'you' : '', 'data-seat': q.i, style: { '--f': inkOf(q.i) }, title: say('Show what you know of them'), onclick: () => this.hooks.fly(q.i) },
        h('span', {}, h('b', {}, q.name), q.what ? h('small', {}, q.what) : null), h('b', {}, q.places), h('b', {}, q.points)))));
    const paused = m.phase === 'play' && status.paused, wait = waitsFor(status, names[m.me]!, say('Your computer cannot keep up, so time goes slower for everybody.'));
    const text = quiet ? say('The connection is lost. Trying to get it back.') : paused ? say(status.paused === names[m.me] ? 'Time stands still for everybody.' : '{name} has stopped the time.', { name: paused }) : m.phase === 'play' && wait ? wait : !map && left && m.phase === 'play' ? say('This habitat closes in {time}', { time: left }) : '';
    this.once(this.sign, text, () => {
      this.sign.hidden = !text;
      fill(this.sign, h('p', {}, text), paused && !quiet ? h('button', { type: 'button', class: 'go', onclick: () => this.hooks.go() }, say('Go on')) : null);
    });
  }
}
