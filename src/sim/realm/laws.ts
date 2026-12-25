/**
 * How evolution works, to be lived through. Each of these happens to living things all the time, and biologists have a
 * name for it. The first time that it happens in a line pays a mutation, and what has been seen once stays in a list.
 */
import { told } from '../../lang';
import { classOf } from '../classes';
import type { Store } from '../run';
import type { News, Realm } from './realm';

export interface Law {
  id: string;
  /** Its picture, by the name that it has in the sheet of drawings. */
  sign: string;
  name: string;
  /** What to do to see it happen. */
  how: string;
  /** What it is, and where it has happened outside of this game. */
  text: string;
}
const EVERY = [
  { id: 'founders', sign: 'sprout', name: 'Founder effect', how: 'Take an empty place with four of you or fewer.', text: 'A few settlers bring only a few of the genes from home, and everyone after them descends from those few. Nearly all golden hamsters kept as pets go back to a single litter, dug up near Aleppo in 1930.' },
  { id: 'tradeoff', sign: 'scales', name: 'Trade-off', how: 'Take a gene that closes other ways for good.', text: 'Nothing is free. One copy of the gene for sickle cells protects people from malaria. Two copies make them seriously ill.' },
  { id: 'speciation', sign: 'duality', name: 'Speciation', how: 'Let some of yours become a species of their own.', text: 'Whoever lives apart for long enough no longer mixes with the rest. The two rims of the Grand Canyon have different squirrels, and the canyon lies between them.' },
  { id: 'innovation', sign: 'light-bulb', name: 'Key innovation', how: 'Take a gene that opens three more places at once.', text: 'One new part, and a whole world lies open. Fish with antifreeze in their blood moved into the icy sea around Antarctica. By weight, their descendants are nine tenths of all fish there.' },
  { id: 'overshoot', sign: 'stomach', name: 'Overshoot', how: 'Crowd a place with twice as many as it feeds.', text: 'In 1944, 29 reindeer were brought to St. Matthew Island in the Bering Sea. By 1963 there were 6,000, far more than it could feed. Then came a hard winter, and 42 were left.' },
  { id: 'migration', sign: 'feathered-wing', name: 'Migration', how: 'Get everybody out of a place before disaster strikes it.', text: 'Whoever leaves in time does not have to be tough. The Arctic tern flies from one end of the Earth to the other and back every year, and has two summers for it.' },
  { id: 'succession', sign: 'smoking-volcano', name: 'Succession', how: 'Be the first to settle where a disaster has just emptied the ground.', text: 'Afterwards the ground is empty and rich, and whoever comes first has it all. The island of Surtsey rose out of the sea near Iceland in 1963. The first plant was found on it two years later.' },
  { id: 'exclusion', sign: 'own-ciliate', name: 'Competitive exclusion', how: 'Drive another species out, until none of it is left.', text: 'Two species that live on exactly the same thing cannot share a place for ever. In 1934 Georgy Gause put two kinds of Paramecium into one glass. In the end there was always only one of them.' },
  { id: 'numbers', sign: 'three-friends', name: 'Safety in numbers', how: 'Bring down a large hunter together.', text: 'Alone each of you is a meal, together you are dangerous. Japanese honeybees crowd around a giant hornet by the hundred, and tremble until it dies of the heat.' },
  { id: 'resistance', sign: 'healing-shield', name: 'Resistance', how: 'Outlive a virus that came for your species.', text: 'It was not the virus that made them resistant. Some had been all along, and they are the ones who are left. Salvador Luria and Max Delbrück proved it with bacteria in 1943.' },
  { id: 'partition', sign: 'oak', name: 'Resource partitioning', how: 'Have two species of your own live in the same place.', text: 'Neighbours who live on different things leave each other room. Five kinds of warbler hunt for insects in the same spruce trees, each of them mostly in its own part of the tree.' },
  { id: 'queen', sign: 'snake-spiral', name: 'Red Queen', how: 'Take eight places from other species on one map.', text: 'You get better, and so do the others, so nobody stays ahead for long. Some newts carry enough poison to kill several people. The garter snakes next door eat them all the same.' },
  { id: 'radiation', sign: 'family-tree', name: 'Adaptive radiation', how: 'Lead three species of your own at once.', text: 'One species arrives where there are many ways to make a living, and soon there are many species. Eighteen kinds of Darwin’s finches go back to one that reached the Galápagos some two million years ago.' },
  { id: 'bottleneck', sign: 'hourglass', name: 'Bottleneck', how: 'Fall to five or fewer, and grow back to sixty.', text: 'The few who get through are the whole future of a species. About twenty northern elephant seals were left in the 1890s. Today there are more than 200,000, and their genes hardly differ.' },
  { id: 'everywhere', sign: 'footsteps', name: 'Cosmopolitan species', how: 'Hold twelve places at once.', text: 'Most species are bound to one kind of place, a few get along almost anywhere. The osprey catches its fish on every continent except Antarctica.' },
  { id: 'relict', sign: 'trilobite', name: 'Living fossil', how: 'Take a great step, and leave a species of your own behind.', text: 'The world moves on, and some stay much as they were. Coelacanths were thought to have died out with the dinosaurs, until a fishing boat brought one up off South Africa in 1938.' },
  { id: 'extinction', sign: 'broken-bone', name: 'Extinction', how: 'Die out on a map, and go on all the same.', text: 'It happens to nearly everyone. Of a hundred species that ever lived, more than 99 are gone. All life today goes back to the few that were left over.' },
] as const satisfies readonly Law[];
export type LawId = (typeof EVERY)[number]['id'];
export const LAWS: (Law & { id: LawId })[] = EVERY.map((l) => told(l as Law & { id: LawId }, 'name', 'how', 'text'));
export const lawOf = (id: LawId): Law => LAWS.find((l) => l.id === id)!;

/** What it takes, in numbers. */
const FEW = 4, OPENS = 3, CROWD = 10, FLED = 6, WON = 8, LOW = 5, HIGH = 60, WIDE = 12;

/** Watches one map for them, through the eyes of one player. */
export class Watch {
  /** Places taken from others. */
  private won = 0;
  /** For each of their species: how many places suit it, and how close it has come to its end. */
  private open: number[] = [];
  private low: number[] = [];
  /** How many of theirs lived where something bad was announced. */
  private there = new Map<number, number>();

  constructor(private readonly r: Realm, private readonly seat = r.me) {}

  private mine(c: number | undefined): boolean {
    return c !== undefined && this.r.clades[c]?.seat === this.seat;
  }
  private suits(c: number): number {
    const { r } = this, { known } = r.seats[this.seat]!;
    return r.places.filter((p) => known[p.i] && r.fits[c]![p.i]! >= 0.4).length;
  }
  private lives(places: readonly number[]): number {
    const { our } = this.r.seats[this.seat]!;
    return places.reduce((n, p) => n + our[p]!, 0);
  }
  /** What a piece of news shows. */
  tell(n: News): LawId[] {
    const { r } = this, out: LawId[] = [];
    switch (n.t) {
      case 'took': {
        if (!this.mine(n.by)) break;
        if (n.from < 0 && this.lives([n.place]) <= FEW) out.push('founders');
        if (n.from < 0 && r.turns.list.some((t) => t.state === 'after' && t.kind.omen === 'bad' && t.places.includes(n.place))) out.push('succession');
        if (n.from >= 0 && !this.mine(n.from) && ++this.won >= WON) out.push('queen');
        break;
      }
      case 'mutated': {
        if (!this.mine(n.c)) break;
        const { lineage, genome } = r.clades[n.c]!.run, k = classOf(lineage, genome);
        if (k && n.ids.includes(k.sign)) out.push('tradeoff');
        if (this.suits(n.c) - (this.open[n.c] ?? Infinity) >= OPENS) out.push('innovation');
        break;
      }
      case 'branched': return this.mine(n.into) ? ['speciation'] : [];
      // Alone it is always you who drove them out, one way or another.
      case 'gone': return !this.mine(n.c) && (r.alone || this.mine(r.clades[n.c]!.bane)) ? ['exclusion'] : [];
      case 'hunter': return n.what === 'felled' && this.mine(n.by) ? ['numbers'] : [];
      case 'turn': {
        const { turn: t } = n;
        if (n.state === 'warn' && t.kind.harm) this.there.set(t.id, this.lives(t.places));
        if (n.state === 'on' && (this.there.get(t.id) ?? 0) >= FLED && !this.lives(t.places)) out.push('migration');
        if (n.state === 'over' && t.kind.virus && this.mine(t.host) && r.total(t.host) >= FLED) out.push('resistance');
        break;
      }
      case 'leap': return this.mine(n.c) && r.lineOf(this.seat).length > 1 ? ['relict'] : [];
      case 'over': return ['extinction'];
      case 'out': return n.seat === this.seat ? ['extinction'] : [];
    }
    return out;
  }
  /** What the map shows, a few times a second. */
  look(): LawId[] {
    const { r } = this, out: LawId[] = [], own = r.lineOf(this.seat);
    for (const { i } of own) {
      this.open[i] = this.suits(i);
      const n = r.total(i);
      this.low[i] = Math.min(this.low[i] ?? Infinity, n);
      if (this.low[i]! <= LOW && n >= HIGH) out.push('bottleneck');
      if (r.places.some((p) => r.n[i]![p.i]! >= CROWD && r.room[i]![p.i]! >= LOW && r.load(i, p.i) >= 2 * r.room[i]![p.i]!)) out.push('overshoot');
    }
    if (own.length > 1 && r.places.some((p) => own.filter((c) => r.n[c.i]![p.i]! >= FEW).length > 1)) out.push('partition');
    if (own.length > 2) out.push('radiation');
    if (r.oursOf(this.seat) >= WIDE) out.push('everywhere');
    return out;
  }
  /** What it has seen so far, as plain data. */
  copy(): Watched {
    return { won: this.won, open: [...this.open], low: [...this.low], there: [...this.there] };
  }
  become(d: Watched): void {
    [this.won, this.open, this.low, this.there] = [d.won, [...d.open], [...d.low], new Map(d.there)];
  }
}
export interface Watched { won: number; open: number[]; low: number[]; there: [number, number][] }

const KEY = 'evolve.laws.v1';
/** Those that somebody has seen on this computer, in any line. */
export function seenLaws(store: Store): LawId[] {
  try {
    const list: unknown = JSON.parse(store.getItem(KEY) ?? '[]');
    return Array.isArray(list) ? LAWS.map((l) => l.id).filter((id) => list.includes(id)) : [];
  } catch {
    return [];
  }
}
export function keepLaw(store: Store, id: LawId): void {
  const list = seenLaws(store);
  if (list.includes(id)) return;
  try {
    store.setItem(KEY, JSON.stringify([...list, id]));
  } catch {
    /* Private mode: it counts for today. */
  }
}
