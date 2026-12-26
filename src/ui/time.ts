/** The stratigraphic column, in the colours geologists use (International Chronostratigraphic Chart). */
import { date, num, say, told } from '../lang';
import { h } from './dom';

export interface Era { name: string; from: number; to: number; color: string }

export const ERAS: readonly Era[] = ([
  { name: 'Hadean', from: 4400, to: 4031, color: '#ae027e' },
  { name: 'Archean', from: 4031, to: 2500, color: '#f0047f' },
  { name: 'Paleoproterozoic', from: 2500, to: 1600, color: '#f74370' },
  { name: 'Mesoproterozoic', from: 1600, to: 1000, color: '#fdb462' },
  { name: 'Tonian', from: 1000, to: 720, color: '#febf4e' },
  { name: 'Cryogenian', from: 720, to: 635, color: '#fecc5c' },
  { name: 'Ediacaran', from: 635, to: 538.8, color: '#fed96a' },
  { name: 'Cambrian', from: 538.8, to: 486.9, color: '#7fa056' },
  { name: 'Ordovician', from: 486.9, to: 443.1, color: '#009270' },
  { name: 'Silurian', from: 443.1, to: 419.6, color: '#b3e1b6' },
  { name: 'Devonian', from: 419.6, to: 358.9, color: '#cb8c37' },
  { name: 'Carboniferous', from: 358.9, to: 298.9, color: '#67a599' },
  { name: 'Permian', from: 298.9, to: 251.9, color: '#f04028' },
  { name: 'Triassic', from: 251.9, to: 201.4, color: '#812b92' },
  { name: 'Jurassic', from: 201.4, to: 143.1, color: '#34b2c9' },
  { name: 'Cretaceous', from: 143.1, to: 66, color: '#7fc64e' },
  { name: 'Paleogene', from: 66, to: 23, color: '#fd9a52' },
  { name: 'Neogene', from: 23, to: 2.6, color: '#ffe619' },
  { name: 'Quaternary', from: 2.6, to: 0, color: '#f9f97f' },
] satisfies Era[]).map((e) => told(e, 'name'));

export const eraAt = (ma: number): Era => ERAS.find((e) => ma <= e.from && ma >= e.to) ?? ERAS[0]!;
const TOTAL = ERAS[0]!.from;
export const ago = (ma: number): string => say('{n} million years ago', { n: num(Math.round(ma >= 1000 ? Math.round(ma / 10) * 10 : ma)) });

/** A moment in the life of the player: "Today, 14:05". */
export function moment(at: number, now = Date.now()): string {
  const day = (t: number) => new Date(t).setHours(0, 0, 0, 0), days = Math.round((day(now) - day(at)) / 864e5), time = date(at, { hour: 'numeric', minute: '2-digit' });
  if (days === 0 || days === 1) return say(days ? 'Yesterday, {time}' : 'Today, {time}', { time });
  return `${date(at, { day: 'numeric', month: 'long', ...(new Date(at).getFullYear() !== new Date(now).getFullYear() && { year: 'numeric' }) })}, ${time}`;
}

/** Where a year is in the column, percent from the bottom. */
export const heightOf = (ma: number): number => (1 - ma / TOTAL) * 100;

/** All of Earth's time with life in it, drawn to scale. Oldest at the bottom, as in the rock. */
export class Column {
  readonly el: HTMLElement;
  private readonly mark: HTMLElement;
  constructor() {
    this.mark = h('i', { class: 'now' });
    this.el = h('div', { class: 'column', 'aria-hidden': 'true' },
      [...ERAS].reverse().map((e) => h('b', { title: e.name, style: { flex: String(e.from - e.to), background: e.color } })), this.mark);
  }
  set(ma: number): void {
    this.mark.style.bottom = `${heightOf(ma)}%`;
  }
}

/** The colour of the current age becomes the accent, with whichever ink reads on it. */
export function tintEra(ma: number): void {
  const { color } = eraAt(ma);
  const [r, g, b] = [1, 3, 5].map((i) => (parseInt(color.slice(i, i + 2), 16) / 255) ** 2.2) as [number, number, number];
  const root = document.documentElement.style;
  root.setProperty('--era', color);
  root.setProperty('--on-era', 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.22 ? '#0d2227' : '#fff');
}
