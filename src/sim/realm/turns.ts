/**
 * What the Earth does while you are busy. Every turn is announced, so there is time to leave, to dig in or to be ready
 * for what comes afterwards. Which ones there are follows from the place and its time.
 */
import { hypot } from '../../core/exact';
import { told } from '../../lang';
import { wrap } from '../layout';
import type { StageId } from '../stages';
import type { Spot } from './places';
import type { Realm } from './realm';
import type { Asks } from './stats';

export interface TurnKind {
  id: string;
  name: string;
  /** What it does, in one or two short sentences, with what helps against it. */
  text: string;
  /** What lies behind it. */
  note: string;
  omen: 'good' | 'bad' | 'mixed';
  /** Seconds between the news and the beginning, and how long it lasts. */
  warn: number;
  life: number;
  /** Which places it strikes. */
  where: 'all' | 'low' | 'high' | 'crowd' | 'vents' | 'vent' | 'near';
  /** Added to what the places ask of a body. */
  asks?: Asks;
  /** Food and light, as shares of the usual. */
  food?: number;
  light?: number;
  /** Share of a full health that everyone there loses each second. */
  harm?: number;
  /** Cover, armour and what keeps heat out help against the harm. */
  against?: 'heat' | 'body';
  /** Passes from one to the next. The number says how much their defences are worth against it: 1 all, 0 nothing. */
  virus?: number;
  /** What comes after it: so many times the food, for so long. */
  after?: { food: number; life: number };
}

const plague: TurnKind = {
  id: 'plague', name: 'A virus is spreading', where: 'crowd', omen: 'bad', warn: 14, life: 26, virus: 1,
  text: 'It strikes whoever is most common, where they live closest together. Spread out, or let the sick stay behind.',
  note: 'In the sea of today viruses kill about a fifth of all microbes every day. Whoever is most common most likely suffers most, which would keep any one kind from taking over. A few are always born safe from it, and it is their young who fill the gaps.',
};
/** The same thing for animals. */
const sickness = (note: string): TurnKind => ({ ...plague, name: 'A sickness is spreading', virus: 0.6, text: 'It strikes whoever is most common, where they live closest together. Spread out, or let the sick stay behind.', note });
const bloom = (name: string, text: string, note: string): TurnKind => ({ id: 'bloom', name, text, note, where: 'near', omen: 'good', warn: 12, life: 34, food: 2.2, light: 1.6 });

const ALL: Record<StageId, TurnKind[]> = {
  vent: [
    {
      id: 'eruption', name: 'A vent is about to erupt', where: 'vent', omen: 'bad', warn: 16, life: 4, harm: 0.75, against: 'heat', after: { food: 2.4, life: 32 },
      text: 'Whoever is still there gets boiled. Afterwards it is the richest place around.',
      note: 'Pressure builds up under the crust until it gives way. The burst brings up hydrogen, metals and sulfur that would otherwise have seeped out over years.',
    },
    {
      id: 'surge', name: 'The vents run hotter', where: 'vents', omen: 'mixed', warn: 14, life: 26, asks: { heat: 12 }, food: 1.35,
      text: 'All vents gain 12 °C and give more food. Heat lovers thrive, the others die there.',
      note: 'Tides load and unload the sea floor and squeeze the rock like a sponge, so vents run stronger and weaker with them. The Moon was closer back then and pulled harder.',
    },
    plague,
    {
      id: 'fade', name: 'A vent is dying down', where: 'vent', omen: 'mixed', warn: 14, life: 40, asks: { heat: -40 }, food: 0.45,
      text: 'It feeds only half as many, but it is cool enough for anyone.',
      note: 'Minerals clog the channels of every vent sooner or later. The fluid finds another way out, and whoever lived there has to move.',
    },
  ],
  mat: [
    {
      id: 'oxygen', name: 'Oxygen is rising', where: 'high', omen: 'bad', warn: 16, life: 28, asks: { oxygen: 0.3 },
      text: 'It poisons whoever cannot stand it. The dark hollows stay safe.',
      note: 'On sunny days the mat gave off so much oxygen that it bubbled. For most life of that time it was poison: the first great poisoning in history was made by living things.',
    },
    {
      id: 'mud', name: 'Mud slides over the mat', where: 'near', omen: 'mixed', warn: 14, life: 32, asks: { oxygen: -1 }, food: 1.5, light: 0.15,
      text: 'No light and no oxygen where it lies. Light eaters starve there, others feast.',
      note: 'In the dark the cyanobacteria under the mud stop making oxygen, and what is left is used up within minutes. Those that die feed whoever can live without air.',
    },
    plague,
    bloom('Volcanic ash rains down', 'It gives off iron and phosphate. Everything grows faster where it falls.', 'Ash gives off iron and phosphate as soon as it gets wet. In the sea of today blooms follow ash falls as well.'),
  ],
  sand: [
    {
      id: 'storm', name: 'A storm churns the sand', where: 'high', omen: 'bad', warn: 15, life: 7, harm: 0.11, against: 'body',
      text: 'Grains roll and crush whoever lives high up. Go deeper, or have a hard shell.',
      note: 'Storm waves reach the sea floor many metres down and turn over the top of the sand. What lives between the grains survives by sinking deeper.',
    },
    {
      id: 'ice', name: 'The ice is coming', where: 'all', omen: 'bad', warn: 22, life: 34, food: 0.5, light: 0.4,
      text: 'Food for only half as many, everywhere. Take what you can before it starts.',
      note: 'About 720 million years ago ice reached the equator, and stayed for tens of millions of years. Life held on under thin ice, in cracks and around hot springs.',
    },
    plague,
    bloom('Algae are blooming', 'Twice the food in the places around it.', 'After the ice melted, rivers washed huge amounts of phosphate into the sea. Algae took over from bacteria, and suddenly there was enough food for larger cells, and for animals.'),
  ],
  seafloor: [
    {
      id: 'stale', name: 'The water goes stale', where: 'low', omen: 'bad', warn: 16, life: 28, asks: { gills: 0.4 },
      text: 'Oxygen runs out in the hollows. Go up, or breathe better.',
      note: 'The deep sea of that time held hardly any oxygen. Whenever the currents changed, that water spilled over the shallows.',
    },
    {
      id: 'ash', name: 'Ash is falling', where: 'near', omen: 'bad', warn: 15, life: 9, harm: 0.09, against: 'body', after: { food: 1.9, life: 30 },
      text: 'It buries whoever stays. Afterwards the mat grows back thicker.',
      note: 'At Mistaken Point in Newfoundland volcanic ash buried whole gardens of the first animals. They lie there today just as they stood.',
    },
    bloom('The mat is thriving', 'Twice the food in the places around it.', 'Microbial mats covered the sea floor before animals began to dig. For the first animals they were ground, food and air supply in one.'),
    {
      id: 'ice', name: 'The ice is coming', where: 'all', omen: 'bad', warn: 22, life: 30, food: 0.55, light: 0.5,
      text: 'Food for only half as many, everywhere. Take what you can before it starts.',
      note: 'The Gaskiers ice age, 580 million years ago, was short: a few hundred thousand years. The oldest large animals known appear soon after it.',
    },
    sickness('No illness this old has been found in rock. But every animal alive today has viruses and microbes that make it sick, from sponges to people, so the first ones most likely had them too.'),
  ],
  cambrian: [
    {
      id: 'slide', name: 'A mudslide is coming down', where: 'near', omen: 'bad', warn: 14, life: 5, harm: 0.4, against: 'body', after: { food: 1.7, life: 30 },
      text: 'It buries whoever is in the way. Leave now, come back later.',
      note: 'Slides like this buried whole communities within minutes, out of reach of rot. That is why we know the soft animals of Chengjiang and the Burgess Shale so well.',
    },
    {
      id: 'stale', name: 'The water goes stale', where: 'low', omen: 'bad', warn: 16, life: 28, asks: { gills: 0.5 },
      text: 'Oxygen runs out in the channels. Go up, or breathe better.',
      note: 'Oxygen in the sea rose and fell all through the Cambrian. Each drop ended many kinds of animals, and each rise was followed by new ones.',
    },
    bloom('Plankton drifts in', 'Twice the food in the places around it.', 'Algae and the first tiny swimmers fed the sea floor below. With more food at the bottom, there was room for hunters at the top.'),
    sickness('Parasites are as old as this. Lampshells from Yunnan, 512 million years old, carry the tubes of animals that stole their food, and those that carried them stayed lighter.'),
  ],
  reef: [
    {
      id: 'dead', name: 'Dead water is rising', where: 'low', omen: 'bad', warn: 20, life: 34, asks: { gills: 0.75 },
      text: 'There is no oxygen in it. Go to high ground, or breathe air.',
      note: 'Algae died in masses, and rotting used up all the oxygen below. The black shales it left behind belong to one of the five great extinctions.',
    },
    {
      id: 'storm', name: 'A storm hits the reef', where: 'high', omen: 'bad', warn: 15, life: 8, harm: 0.1, against: 'body',
      text: 'Waves break corals and bodies high up. Go deeper, or have armour.',
      note: 'Broken corals lie in thick layers in Devonian rock, each one the work of a single storm.',
    },
    bloom('Plankton drifts in', 'Twice the food in the places around it.', 'The first forests on land sent more nutrients down the rivers than the sea had ever seen. At first that was a feast.'),
    sickness('Armoured fish from Latvia, about 380 million years old, still have the hooks of parasitic flatworms on them. Whoever lives in crowds passes such guests on.'),
  ],
  delta: [
    {
      id: 'drought', name: 'The water is falling', where: 'low', omen: 'bad', warn: 20, life: 36, asks: { lungs: 0.35, gills: 0.3 }, food: 0.6,
      text: 'What is left of the river is warm, crowded and short of oxygen. Go ashore, or breathe air.',
      note: 'The seasons here were like a monsoon: months of rain, then months of drought. Whoever could breathe air and cross a mudflat was still alive when the rain came back.',
    },
    {
      id: 'rain', name: 'The rain is coming', where: 'high', omen: 'good', warn: 12, life: 40, asks: { skin: -0.4 }, food: 1.4,
      text: 'Skin stays wet on land, and small animals come out of the litter. A good time to go ashore.',
      note: 'Skin that lets water through dries out in the sun. While it rains, even a fish with strong fins can stay out for a long time.',
    },
    {
      id: 'flood', name: 'A flood is coming down the river', where: 'low', omen: 'bad', warn: 15, life: 7, harm: 0.1, against: 'body', after: { food: 1.8, life: 30 },
      text: 'It sweeps away whoever is in the channel. Afterwards the mud is full of food.',
      note: 'Floods built this delta layer by layer. Many of the best fossils of the time are animals that a flood buried.',
    },
    sickness('Where rivers stop flowing today, fish crowd together in the last pools, and parasites pass from one to the next more easily.'),
  ],
};

export const TURNS = Object.fromEntries(Object.entries(ALL).map(([id, list]) => [id, list.map((t) => told(t, 'name', 'text', 'note'))])) as Record<StageId, TurnKind[]>;

/** So many of any species are safe from a virus from birth. */
const BORN_SAFE = 0.17;

/** One that is on its way, or going on. */
export interface Turn {
  id: number;
  kind: TurnKind;
  /** When it was announced and when it begins. */
  told: number;
  at: number;
  places: number[];
  /** Its middle. */
  x: number;
  z: number;
  state: 'warn' | 'on' | 'after' | 'over';
  /** Which players had somebody there when it began. */
  felt: number[];
  /** The species that a virus lives on. It leaves all others alone. */
  host: number;
}

export class Turns {
  readonly list: Turn[] = [];
  /** When the next one is announced. */
  next: number;
  private last: string[] = [];
  private id = 1;

  constructor(private readonly r: Realm) {
    this.next = r.rng.range(46, 58);
  }

  /** Those that change what a place asks or feeds right now. */
  at(p: number): Turn[] {
    return this.list.filter((t) => (t.state === 'on' || t.state === 'after') && t.places.includes(p));
  }
  /** About to strike a place or striking it, for whoever thinks of moving there. */
  threatens(p: number): Turn | undefined {
    return this.list.find((t) => t.kind.omen !== 'good' && (t.state === 'warn' || t.state === 'on') && t.places.includes(p));
  }

  step(dt: number): void {
    const { r } = this;
    if (r.time >= this.next) {
      this.tell();
      this.next = r.time + r.rng.range(38, 54);
    }
    for (const t of this.list) {
      const { kind } = t, on = r.time - t.at;
      const state: Turn['state'] = on < 0 ? 'warn' : on < kind.life ? 'on' : kind.after && on < kind.life + kind.after.life ? 'after' : 'over';
      if (state !== t.state) {
        t.state = state;
        if (state === 'on') {
          t.felt = r.seats.filter((s) => t.places.some((p) => s.our[p]! > 0)).map((s) => s.i);
          if (kind.virus) this.infect(t);
        }
        r.news.push({ t: 'turn', turn: t, state });
        r.resuit();
      }
      if (state === 'on' && kind.harm) this.harm(t, dt);
      if (state === 'on' && kind.virus) this.spread(t, dt);
    }
    for (let i = this.list.length - 1; i >= 0; i--) if (this.list[i]!.state === 'over') this.list.splice(i, 1);
  }

  freeze(): { next: number; list: { kind: string; told: number; at: number; places: number[]; state: Turn['state']; felt: boolean; host?: number }[] } {
    return { next: this.next, list: this.list.map((t) => ({ kind: t.kind.id, told: t.told, at: t.at, places: t.places, state: t.state, felt: t.felt.length > 0, host: t.host })) };
  }
  thaw(f: ReturnType<Turns['freeze']>): void {
    this.next = f.next;
    this.list.length = 0;
    for (const t of f.list) {
      const kind = TURNS[this.r.stage.id].find((k) => k.id === t.kind), mid = this.r.places[t.places[0]!];
      if (kind && mid) this.list.push({ id: this.id++, kind, told: t.told, at: t.at, places: t.places, x: mid.x, z: mid.z, state: t.state, felt: t.felt ? [0] : [], host: t.host ?? 0 });
    }
  }

  /** The same to the last digit, for another computer. */
  copy() {
    return { next: this.next, last: this.last, id: this.id, list: this.list.map((t) => ({ ...t, kind: t.kind.id })) };
  }
  become(d: ReturnType<Turns['copy']>): void {
    [this.next, this.last, this.id] = [d.next ?? Infinity, d.last, d.id];
    this.list.splice(0, Infinity, ...d.list.map((t) => ({ ...t, kind: TURNS[this.r.stage.id].find((k) => k.id === t.kind)! })));
  }

  /** Announces the next one. `id`: a particular one. */
  tell(id?: string): Turn {
    const { r } = this, all = TURNS[r.stage.id], fresh = all.filter((k) => (id ? k.id === id : !this.last.includes(k.id) && !this.list.some((t) => t.kind.id === k.id)));
    // Nothing spreads as well as a virus among many of the same kind: whoever takes over gets one sooner or later.
    const sick = !id && this.top().share > 0.42 && r.rng.chance(0.55) ? fresh.find((k) => k.virus) : undefined, kind = sick ?? r.rng.pick(fresh.length ? fresh : all);
    this.last = [...this.last, kind.id].slice(-Math.min(2, all.length - 1));
    const host = this.top().c, places = this.pick(kind), mid = r.places[places[0]!]!;
    const t: Turn = { id: this.id++, kind, told: r.time, at: r.time + kind.warn, places: places.length ? places : [0], x: mid.x, z: mid.z, state: 'warn', felt: [], host };
    this.list.push(t);
    r.news.push({ t: 'turn', turn: t, state: 'warn' });
    return t;
  }
  /** The species that holds most places, and which part of them. */
  private top(): { c: number; share: number } {
    const { r } = this, best = r.clades.filter((c) => c.side !== 'wild').sort((a, b) => r.held(b.i) - r.held(a.i))[0]!;
    return { c: best.i, share: r.held(best.i) / r.places.length };
  }
  private pick(kind: TurnKind): number[] {
    const { r } = this, all = r.places, by = (f: (p: Spot) => number) => [...all].sort((a, b) => f(b) - f(a));
    const people = (p: Spot) => r.clades.reduce((n, c) => n + (c.side === 'wild' ? 0 : r.n[c.i]![p.i]!), 0);
    switch (kind.where) {
      case 'all': return all.map((p) => p.i);
      case 'low': return by((p) => -p.y).slice(0, Math.round(all.length * 0.45)).map((p) => p.i);
      case 'high': return by((p) => p.y).slice(0, Math.round(all.length * (kind.id === 'rain' ? 0.6 : 0.45))).map((p) => p.i);
      case 'vents': return all.filter((p) => p.plume).map((p) => p.i);
      // Often one that somebody cares about.
      case 'vent': return [r.rng.pick(by(people).filter((p) => p.plume).slice(0, 4)).i];
      case 'crowd': {
        const { c, share } = this.top(), n = r.n[c]!;
        return by((p) => n[p.i]!).filter((p, k) => !k || n[p.i]! > 7).slice(0, 1 + Math.floor(share * 6)).map((p) => p.i);
      }
      case 'near': {
        const mid = r.rng.pick(by(people).slice(0, 7));
        return [...all].sort((a, b) => r.apart(a, mid) - r.apart(b, mid)).slice(0, 3).map((p) => p.i);
      }
    }
  }
  private harm(t: Turn, dt: number): void {
    const { r } = this, { kind } = t;
    for (const u of r.units) {
      if (u.at < 0 || u.dead || !t.places.includes(u.at) || u.shut > r.time) continue;
      const p = r.places[u.at]!;
      if (u.go && hypot(wrap(u.x - p.x, r.size), wrap(u.z - p.z, r.size)) > p.r) continue;
      const c = r.clades[u.c]!, tough = kind.against === 'heat' ? Math.max(0.25, 1.5 - Math.max(0, c.traits.heat - 74) / 34) : 1 / c.stats.defence;
      u.hp -= kind.harm! * dt * tough * (p.perk === 'cover' ? 0.6 : 1) * (0.7 + 0.6 * u.seed);
      u.hit = r.time;
    }
  }
  private infect(t: Turn): void {
    // Being over the last one does not help against this one.
    for (const u of this.r.units) u.ill = 0;
    for (const p of t.places) {
      const list = this.r.units.filter((u) => u.at === p && u.c === t.host && !u.go && !u.dead);
      for (let i = 0; i < Math.min(4, list.length); i++) this.sicken(t, this.r.rng.pick(list));
    }
  }
  private sicken(t: Turn, u: { ill: number; c: number; seed: number }): void {
    if (u.ill) return;
    // A few have a change that keeps it out. They had it before it came, and their young have it too.
    if (u.seed > 1 - BORN_SAFE) u.ill = -1;
    else if (!this.r.rng.chance(this.r.clades[u.c]!.stats.immunity * t.kind.virus!)) u.ill = this.r.time + 9;
  }
  /** Whoever is ill gives it to others close by, until it is over one way or the other. */
  private spread(t: Turn, dt: number): void {
    const { r } = this, late = r.time - t.at > t.kind.life * 0.6;
    for (const u of r.units) {
      if (!u.ill || u.dead) continue;
      if (r.time > u.ill) {
        // Over it, and safe from now on.
        u.ill = -1;
        continue;
      }
      if (u.ill < 0) continue;
      // Of those in full health one in three gets over it.
      u.hp -= (0.078 + 0.1 * u.seed) * dt;
      u.hit = r.time;
      if (late || u.go || u.at < 0 || !r.rng.chance(dt * 0.62)) continue;
      const near = r.units.filter((o) => o !== u && o.c === t.host && o.at === u.at && !o.go && !o.dead && !o.ill && hypot(wrap(o.x - u.x, r.size), wrap(o.z - u.z, r.size)) < 7);
      if (near.length) this.sicken(t, r.rng.pick(near));
    }
  }
}
