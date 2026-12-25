/** Shows a newcomer the ropes, one thing at a time, and never the same thing twice. */
import { later, say } from '../lang';
import type { Realm } from '../sim/realm/realm';
import { whyNot } from '../sim/realm/split';
import type { Store } from '../sim/run';

const KEY = 'evolve.taught.v3';
/** What the player has done so far. */
export interface Deeds { sent: number; cards: number; panned: number; zoomed: number; powers: number; paused: number; all: number; parted: number }
export const NOTHING_DONE = (): Deeds => ({ sent: 0, cards: 0, panned: 0, zoomed: 0, powers: 0, paused: 0, all: 0, parted: 0 });

interface Seen { r: Realm; d: Deeds; can: boolean }
interface Lesson {
  id: string;
  text: string;
  /** It is worth saying now. When that is over before it was understood, it is kept for later. */
  when(s: Seen): boolean;
  /** It has been understood. Otherwise it goes away after a while. */
  done(s: Seen): boolean;
  secs?: number;
  /** Shows on the map where to draw. */
  hint?: true;
}
const threat = ({ r }: Seen) => r.turns.list.some((t) => t.kind.omen === 'bad' && t.state === 'warn' && t.places.some((p) => r.our[p]! > 0) && t.places.length < 9);

const LESSONS: Lesson[] = [
  { id: 'send', text: later('The blue ones are yours. Hold the left button on them, drag to the next place and let go.'), when: ({ r }) => r.alone, done: ({ d }) => d.sent > 0, hint: true, secs: 60 },
  { id: 'yours', text: later('Yours have the colour next to your name. Hold the left button on them, drag to the next place and let go.'), when: ({ r }) => !r.alone, done: ({ d }) => d.sent > 0, hint: true, secs: 60 },
  { id: 'card', text: later('You have a mutation. Click a gene on the right that is lit up: it changes every one of you at once.'), when: ({ can, d }) => can && !d.cards, done: ({ d }) => d.cards > 0, secs: 40 },
  { id: 'flee', text: later('Something bad is coming to one of your places. Hold Shift while you drag, and everybody leaves.'), when: threat, done: (s) => s.d.all > 0 || !threat(s), secs: 16 },
  { id: 'spread', text: later('A full ring means a full place. Send some on: the more places you hold, the more of you there are.'), when: ({ d }) => d.sent > 0, done: ({ r }) => r.ours >= 3, secs: 45 },
  { id: 'look', text: later('Hold the right button to move the map, and use the wheel to get closer.'), when: ({ d }) => d.sent > 1, done: ({ d }) => d.panned > 0 && d.zoomed > 0, secs: 30 },
  { id: 'fight', text: later('Grey ones were here first. Bring more than there are of them: the arrow tells you how it would end.'), when: ({ r }) => r.ours >= 2, done: ({ r }) => r.ours >= 4, secs: 40 },
  {
    id: 'split', text: later('You can lead more than one species. Click one of your places, then press S: whoever lives there goes its own way, with a gene of its own.'),
    when: ({ r, d }) => !d.parted && r.time > 45 && r.ours >= 3 && r.you.run.points >= 3 && r.places.some((p) => !whyNot(r, p.i)), done: ({ d }) => d.parted > 0, secs: 26,
  },
  { id: 'power', text: later('Your genes gave you a power. Its button is at the bottom, and Q uses it.'), when: ({ r, d }) => r.you.powers.length > 0 && !d.powers, done: ({ d }) => d.powers > 0, secs: 25 },
  { id: 'hunter', text: later('A hunter takes one of you after the other. Go somewhere else until it leaves, or bring many: enough of you can bring it down.'), when: ({ r }) => r.hunters.list.some((h) => (h.state === 'come' || h.state === 'hunt') && h.at >= 0 && r.our[h.at]! > 0), done: () => false, secs: 14 },
  { id: 'rival', text: later('Another species wants the same places. Take all of theirs and it dies out.'), when: ({ r }) => r.places.some((p) => r.seen[p.i] && r.other(r.owner[p.i]!)), done: () => false, secs: 12 },
  { id: 'pause', text: later('Space stops time. You can look around and give orders while it stands still.'), when: ({ r }) => r.alone && r.time > 70, done: ({ d }) => d.paused > 0, secs: 14 },
];

export class Coach {
  private readonly learnt: Set<string>;
  private now: { l: Lesson; t: number } | null = null;
  private rest = 1.5;

  constructor(private readonly store: Store) {
    this.learnt = new Set((store.getItem(KEY) ?? '').split(',').filter(Boolean));
  }
  /** Nobody wants to be taught any more. */
  stop(): void {
    for (const l of LESSONS) this.learnt.add(l.id);
    this.keep();
  }
  get hint(): boolean {
    return !!this.now?.l.hint;
  }
  private keep(): void {
    this.store.setItem(KEY, [...this.learnt].join());
  }
  /** What to say now, or nothing. */
  step(s: Seen, real: number): string {
    const { now } = this;
    if (now) {
      now.t += real;
      const done = now.l.done(s);
      if (!done && !now.l.when(s)) {
        this.now = null;
        this.rest = 1;
        return '';
      }
      if (!done && now.t < (now.l.secs ?? 20)) {
        // A mutation, or a danger, comes before everything else.
        const first = LESSONS.find((l) => (l.id === 'card' || l.id === 'flee' || l.id === 'hunter') && l !== now.l && !now.l.hint && !this.learnt.has(l.id) && l.when(s) && !l.done(s));
        if (first) this.now = { l: first, t: 0 };
        return say((this.now ?? now).l.text);
      }
      this.learnt.add(now.l.id);
      this.keep();
      this.now = null;
      this.rest = done ? 1.6 : 5;
      return '';
    }
    if ((this.rest -= real) > 0) return '';
    for (const l of LESSONS) {
      if (this.learnt.has(l.id) || !l.when(s)) continue;
      if (l.done(s)) {
        this.learnt.add(l.id);
        continue;
      }
      this.now = { l, t: 0 };
      return say(l.text);
    }
    return '';
  }
}
