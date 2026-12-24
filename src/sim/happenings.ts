/**
 * Things that happen while you live. Each has a place and is over after a while: food turns up
 * somewhere, a hunter comes through, the water changes. Nothing is made for it. What gathers there
 * lived out of sight before, and goes its own way again afterwards.
 */
import { Rng } from '../core/rng';
import { deadWater, type Turn } from './conditions';
import { wrap, type Plume } from './layout';
import type { LineageId } from './trees';
import type { Creature, Find, Grain, World } from './world';

/** One thing that can happen. */
export interface Kind {
  id: string;
  /** The news. For hunters it is made from the name of the one that comes. */
  name: string;
  /** What there is to get or to fear, in one short sentence. */
  text: string;
  /** What lies behind it. */
  note: string;
  omen: 'good' | 'bad';
  /** Seconds. */
  life: number;
  /** World units. */
  r: number;
  /** How far from you it begins. */
  away: [number, number];
  /** Height of its middle above the ground. */
  rise: number;
  /** Height of the ground it needs, on the delta. */
  ground?: [number, number];
  /** At a vent. */
  plume?: true;
  /** Happens to the whole place, so there is nowhere to go. */
  everywhere?: true;
  /** Moves past you, units a second. */
  pace?: number;
  /** Food particles that gather there. */
  grains?: number;
  /** Animals that turn up. `soft` ones have just shed their shell. */
  who?: { id: string; n: number; soft?: true }[];
  /** Who lies there dead, one of them. */
  corpse?: string[];
  /** Hunters that may come, one of them. */
  hunters?: string[];
  /** Something there carries a gene you lack: only if there is one, or the event is about nothing else. */
  gene?: 'may' | 'must';
  /** What it does to the water. */
  turn?: 'pulse' | 'lid' | 'dead' | 'rain';
  /** The mat is fresh again. */
  mat?: true;
  /** What drifts about there and shows the place from afar. */
  cloud?: Cloud;
  /** Whether it can happen to this body. */
  when?(w: World): boolean;
}
export type Cloud = 'sap' | 'ash' | 'bloom' | 'mud' | 'flesh';

/** One that is going on. */
export interface Happening {
  id: number;
  kind: Kind;
  name: string;
  x: number; y: number; z: number;
  vx: number; vz: number;
  r: number;
  age: number;
  life: number;
  /** You have been there, or the hunter has noticed you. */
  met: boolean;
  who: Creature[];
  body: Creature | null;
  find: Find | null;
  plume: Plume | null;
}

const FAR: Pick<Kind, 'away'> = { away: [48, 57] };
const NEAR: Pick<Kind, 'away'> = { away: [32, 43] };

const burst = (what: string): Kind => ({
  id: 'burst', name: 'A cell has burst', text: `${what}, loose DNA and viruses pour out.`, omen: 'good', life: 65, r: 6.5, ...NEAR, rise: 4, grains: 34, who: [{ id: 'phage', n: 4 }], gene: 'may', cloud: 'sap',
  note: 'Viruses multiplied inside it until it broke open. Everything it was made of is in the water now, and so are the viruses. In the sea of today about a fifth of all microbes end like this every day, and the rest live on what spills.',
});
const comes = (hunters: string[], text: string, note: string): Kind => ({ id: 'hunter', name: '', text, note, omen: 'bad', life: 48, r: 5, away: [50, 58], rise: 3, hunters });
const stranger: Kind = {
  id: 'stranger', name: 'A stranger passes through', text: 'It carries a gene you lack, and it will not stay.', omen: 'good', life: 80, r: 4, away: [40, 60], rise: 1, gene: 'must',
  note: 'It comes from another population, where other mutations have spread. Young that you have together get genes from both of you.',
};
const dead: Kind = {
  id: 'dead', name: 'Dead water is rising', text: 'There is no oxygen in it. Swim up.', omen: 'bad', life: 50, r: 0, ...NEAR, rise: 0, everywhere: true, turn: 'dead',
  note: 'Algae died in masses, and rotting used up all the oxygen below. Now that water wells up along the coast. The black shales it left behind belong to one of the great extinctions.',
  // Comes when it comes, see `deep`.
  when: () => false,
};
const rain: Kind = {
  id: 'rain', name: 'It rains', text: 'Your skin stays wet on land.', omen: 'good', life: 75, r: 0, ...NEAR, rise: 0, everywhere: true, turn: 'rain',
  note: 'Skin that lets water through dries out in the sun. While it rains you can stay ashore for as long as you like. The seasons here were like a monsoon: months of rain, then months of drought.',
  when: (w) => w.traits.support >= 0.3 || w.lineage.id === 'arachnid',
};
const hatch: Kind = {
  id: 'hatch', name: 'Millipedes come out of the litter', text: 'The damp brings them out, close to the water.', omen: 'good', life: 80, r: 8, away: [44, 66], rise: 0, ground: [0.4, 3.6], who: [{ id: 'millipede', n: 11 }],
  note: 'Millipedes are among the oldest land animals known. They lose water easily, so they come out when the ground is wet.',
  when: (w) => w.traits.support >= 0.3 || w.lineage.id === 'arachnid',
};
const shy = 'It follows what leaks into the water from you, but it only strikes at what it can make out. One that keeps still between the rocks often goes unnoticed.';

export const HAPPENINGS: Record<LineageId, Kind[]> = {
  luca: [
    burst('Building blocks'),
    {
      id: 'pulse', name: 'A vent surges', text: 'More hydrogen for a while, and a hotter core.', omen: 'good', life: 60, r: 9, away: [0, 70], rise: 5, plume: true, turn: 'pulse', grains: 30,
      note: 'The tide loads and unloads the sea floor and squeezes the rock like a sponge, so vents run stronger and weaker with it. The Moon was closer back then and pulled harder.',
    },
    {
      id: 'pores', name: 'A chimney wall has cracked', text: 'Building blocks that had gathered in its pores pour out.', omen: 'good', life: 60, r: 6, ...NEAR, rise: 4, grains: 38, cloud: 'mud',
      note: 'In porous rock that is warm on one side and cool on the other, large molecules pile up on the cool side, thousands of times over. When the wall breaks, all of it comes out at once.',
    },
  ],
  archaeon: [
    burst('Building blocks'),
    {
      id: 'lid', name: 'Mud has slid over the mat', text: 'No oxygen in there for a while, even by day.', omen: 'good', life: 75, r: 14, ...NEAR, rise: 2, turn: 'lid', grains: 30, cloud: 'mud',
      note: 'In the dark the cyanobacteria under the mud stop making oxygen, and what is left is used up within minutes. Those that die feed whoever can live without air.',
    },
  ],
  cyano: [
    {
      id: 'ash', name: 'Volcanic ash rains down', text: 'It gives off iron and phosphate.', omen: 'good', life: 70, r: 9, ...NEAR, rise: 9, grains: 52, cloud: 'ash',
      note: 'Ash from an eruption far away. It gives off iron and phosphate as soon as it gets wet. In the sea of today blooms follow ash falls as well.',
    },
    burst('Phosphate'),
    comes(['host'], 'It swallows cells whole. Hide, or keep still.', shy),
  ],
  protist: [
    {
      id: 'dying', name: 'A large cell is dying', text: 'Bacteria swarm to what leaks out of it.', omen: 'good', life: 65, r: 6, ...FAR, rise: 3, who: [{ id: 'bacterium', n: 34 }], corpse: ['ciliate', 'amoeba'], cloud: 'sap',
      note: 'Bacteria can taste which way the food is. Within a minute a dying cell has a crowd around it, many times as dense as in the water elsewhere, and whoever eats bacteria finds the table laid.',
    },
    {
      id: 'tide', name: 'The tide washes in green algae', text: 'Bacteria come with them, and the small algae fit into your mouth.', omen: 'good', life: 70, r: 7, ...FAR, rise: 7, who: [{ id: 'greenAlga', n: 8 }, { id: 'bacterium', n: 20 }], cloud: 'bloom',
      note: 'Every wave pumps sea water through the sand, and with it whatever drifts in the sea above.',
    },
    comes(['ciliate', 'amoeba', 'flagellate'], 'Hide, or keep still between the grains.', shy),
  ],
  alga: [
    {
      id: 'seep', name: 'Old water wells up', text: 'It brings ammonium and phosphate from deep in the sand.', omen: 'good', life: 70, r: 8, ...NEAR, rise: 8, grains: 54, cloud: 'mud',
      note: 'Waves and tides pump water through the sand. Far down the dead are taken apart again, and the water brings back what they were made of.',
    },
    burst('Phosphate'),
    comes(['ciliate', 'amoeba', 'flagellate'], 'Hide, or keep still between the grains.', shy),
  ],
  animal: [
    {
      id: 'fall', name: 'A dead bloom sinks to the sea floor', text: 'Fresh food covers the mat there.', omen: 'good', life: 90, r: 17, ...NEAR, rise: 1.5, mat: true, cloud: 'bloom',
      note: 'Algae bloomed at the surface, used up what they needed and died together. They clump and sink like snow. On the deep-sea floor of today most animals still wait for falls like this one.',
    },
    stranger,
    comes(['hunterWorm'], 'You are slow. Get out of its way early.', 'It crawls along the trail of slime that you leave behind. Shells and spines were an answer to hunters like this one.'),
  ],
  chordate: [
    {
      id: 'swarm', name: 'A cloud of plankton drifts in', text: 'Larvae and other tiny swimmers, more than you can swallow.', omen: 'good', life: 70, r: 9, ...NEAR, rise: 7, grains: 96,
      note: 'Currents pile plankton up into clouds many times as dense as the water around them. Everyone who filters, from lancelets to whales, lives by finding them.',
    },
    stranger,
    comes(['anomalocaris', 'opabinia'], 'Hide, or be gone before it gets here.', shy),
  ],
  arthropod: [
    {
      id: 'carcass', name: 'A carcass has sunk to the bottom', text: 'Shreds drift about, and worms gather.', omen: 'good', life: 80, r: 6, away: [41, 46], rise: 1.6, grains: 60, who: [{ id: 'worm', n: 6 }], corpse: ['anomalocaris'], cloud: 'flesh',
      note: 'Nothing goes to waste on the sea floor. Scavengers smell a dead body from far off, and soon there are more of them than there is meat.',
    },
    {
      id: 'moult', name: 'Trilobites are moulting', text: 'Their new shells are still soft enough to bite through.', omen: 'good', life: 85, r: 9, ...FAR, rise: 0, who: [{ id: 'trilobite', n: 9, soft: true }],
      note: 'To grow, an arthropod has to shed its armour, and the new one takes hours to harden. Trilobites did this in crowds, which was safer for each of them. Whole beds of cast-off shells show it.',
    },
    stranger,
    comes(['anomalocaris', 'opabinia'], 'Hide, or be gone before it gets here.', shy),
  ],
  fish: [
    {
      id: 'shoal', name: 'A shoal passes', text: 'Young fish, small enough to swallow whole.', omen: 'good', life: 70, r: 8, ...FAR, rise: 9, pace: 2.4, who: [{ id: 'rayfin', n: 26 }],
      note: 'In a shoal each fish is harder to single out. For someone who waits on its way it is the best meal of the day all the same.',
    },
    dead, stranger,
    comes(['dunkleosteus', 'cladoselache', 'eurypterid'], 'Hide in the reef, or stay out of its sight.', shy),
  ],
  scorpion: [
    {
      id: 'moult', name: 'Trilobites are moulting', text: 'Soft, slow, and many of them in one place.', omen: 'good', life: 80, r: 8, ...FAR, rise: 0, who: [{ id: 'trilobite', n: 11, soft: true }],
      note: 'To grow, an arthropod has to shed its armour, and the new one takes hours to harden. Trilobites did this in crowds, which was safer for each of them. Whole beds of cast-off shells show it. You know the problem yourself.',
    },
    {
      id: 'spawning', name: 'Ammonoids gather to spawn', text: 'They are slow, and there are many of them.', omen: 'good', life: 85, r: 8, ...FAR, rise: 6, who: [{ id: 'ammonoid', n: 9 }],
      note: 'Many squid and cuttlefish meet once in their life to spawn, and die. Ammonoids are their relatives, and rock packed with their shells may be what such a meeting leaves behind.',
    },
    dead, stranger,
    comes(['dunkleosteus', 'cladoselache'], 'Hide in the reef, or stay out of its sight.', shy),
  ],
  tetrapod: [
    {
      id: 'pool', name: 'Fish are trapped in the shallows', text: 'The water falls, and they cannot get out.', omen: 'good', life: 80, r: 7, ...FAR, rise: 0.8, ground: [-3.8, -2.3], who: [{ id: 'smallfish', n: 14 }],
      note: 'The rivers here swell in the wet season and shrink in the dry one. Fish that are caught in the last pools are easy prey for anyone who can get there.',
    },
    hatch, rain, stranger,
    comes(['hyneria'], 'It cannot follow you into the shallows.', 'Hyneria was as long as a small boat and hunted in the deep parts of the river. In water that hardly covers you it would strand. Being safe from hunters like this one may be why fish with strong fins moved up to the banks at all.'),
  ],
  arachnid: [
    {
      id: 'litter', name: 'Springtails swarm on the litter', text: 'One mouthful each, and easy to catch.', omen: 'good', life: 80, r: 6, ...FAR, rise: 0, ground: [0.5, 5], who: [{ id: 'mite', n: 20 }],
      note: 'Springtails graze on fungi and rot, and they gather where it is damp. The oldest fossils of them are over 400 million years old.',
    },
    hatch, rain, stranger,
    comes(['landScorpion'], 'Hide, or keep out of its reach.', 'It feels the ground tremble through its legs. One that does not move is hard to find.'),
  ],
};

/** Seconds before the first one in a life, and between two. */
const FIRST: [number, number] = [13, 24], GAP: [number, number] = [16, 32];
/** Animals are only moved from beyond this distance, and to beyond it. */
const UNSEEN = 45;
/** Below this visibility a hunter loses your trail. */
const HIDDEN = 0.35;
const cl = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const smooth = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };

export class Happenings {
  readonly now: Happening[] = [];
  /** What all of it does to the water at the moment. */
  readonly turn: Turn = {};
  private readonly rng: Rng;
  private genes: string[];
  private readonly recent: string[];
  private wait: number;
  private bag: Kind[] = [];
  private id = 1;
  /** Where a hunter believes you are. It goes there, and looks around. */
  private readonly trail = { x: 0, z: 0, r: 5 };
  private sniff = 0;

  /** You are at one of the places where there is plenty to eat. */
  get feast(): boolean {
    const { w } = this, p = w.you;
    return this.now.some((h) => h.kind.omen === 'good' && h.kind.gene !== 'must' && !h.kind.everywhere && Math.hypot(wrap(h.x - p.x, w.tile), wrap(h.z - p.z, w.tile)) < h.r * 1.5 + w.body.radius + 2);
  }

  /** `genes` are what strangers and burst cells can hand over, `recent` what happened last, so that it does not happen again at once. */
  constructor(private readonly w: World, seed: number, genes: readonly string[], recent: readonly string[]) {
    this.rng = new Rng(seed * 2654435 + 97);
    this.genes = genes.slice();
    this.recent = recent.slice();
    this.wait = this.rng.range(...FIRST);
  }

  /** A new generation, which lacks other genes than the last one. `away`: it lives somewhere else, out of reach of what goes on here. */
  inherit(genes: readonly string[], away = false): void {
    this.genes = genes.slice();
    if (!away) return;
    for (const h of this.now.slice()) if (!h.kind.everywhere) this.end(h);
    this.wait = this.rng.range(...FIRST);
  }

  /** One that has died there carried a gene you lack, if there is any left to find. */
  loose(at: { x: number; y: number; z: number }): Find | null {
    const gene = this.genes.shift();
    if (!gene) return null;
    const f = this.w.lay(gene, NEAR.away, at);
    this.w.finds.push(f);
    return f;
  }

  step(dt: number): void {
    const { w, turn } = this;
    delete turn.pulse;
    delete turn.lid;
    delete turn.rain;
    for (const h of this.now.slice()) this.run(h, dt);
    if (w.stage.id === 'reef') this.deep();
    if (this.now.some((h) => h.kind.turn !== 'dead')) return;
    if ((this.wait -= dt) > 0) return;
    this.wait = 4;
    const k = this.next();
    if (k && this.begin(k)) this.wait = this.rng.range(...GAP);
  }

  /** Every kind once before any comes again, and what happened last comes last. */
  private next(): Kind | null {
    const late = (k: Kind) => this.recent.lastIndexOf(k.id) + 1;
    if (!this.bag.length) this.bag = HAPPENINGS[this.w.lineage.id].map((k) => ({ k, s: this.rng.next() })).sort((a, b) => late(a.k) - late(b.k) || a.s - b.s).map((x) => x.k);
    const i = this.bag.findIndex((k) => this.fits(k));
    if (i >= 0) return this.bag.splice(i, 1)[0]!;
    this.bag = [];
    return null;
  }
  private fits(k: Kind): boolean {
    const { w } = this, p = w.you;
    if (k.when && !k.when(w)) return false;
    if (k.gene === 'must' && !this.genes.length) return false;
    // Nobody is hunted who is badly hurt already.
    if (k.hunters && (p.health < w.body.maxHealth * 0.6 || (w.stage.id === 'delta' && !w.here.water && !k.hunters.includes('landScorpion')))) return false;
    return true;
  }

  /** Lets it happen now. Returns null if there is no room for it, or nobody to take part. */
  begin(what: Kind | string): Happening | null {
    const { w, rng } = this, kind = typeof what === 'string' ? HAPPENINGS[w.lineage.id].find((k) => k.id === what)! : what;
    const h: Happening = { id: this.id++, kind, name: kind.name, x: w.you.x, y: w.you.y, z: w.you.z, vx: 0, vz: 0, r: kind.r, age: 0, life: kind.life, met: false, who: [], body: null, find: null, plume: null };
    if (kind.hunters) {
      const c = this.hunter(kind.hunters);
      if (!c) return null;
      const { name, latin } = c.sp;
      h.name = `${latin ? name : `${/^[AEIOU]/.test(name) ? 'An' : 'A'} ${name[0]!.toLowerCase()}${name.slice(1)}`} comes this way`;
      Object.assign(h, { who: [c], x: c.x, y: c.y, z: c.z });
      Object.assign(this.trail, { x: w.you.x, z: w.you.z });
      this.sniff = 6;
    } else if (kind.gene === 'must') {
      const f = w.lay(this.genes[0]!, kind.away);
      Object.assign(h, { find: f, x: f.x, y: f.y, z: f.z });
      w.finds.push(f);
      this.genes.shift();
    } else if (!kind.everywhere) {
      const at = kind.plume ? this.vent() : this.spot(kind);
      if (!at) return null;
      Object.assign(h, at);
      if (kind.pace) {
        // Past you, not through you.
        const a = Math.atan2(wrap(w.you.z - h.z, w.tile), wrap(w.you.x - h.x, w.tile)) + (rng.chance(0.5) ? 0.24 : -0.24);
        h.vx = Math.cos(a) * kind.pace;
        h.vz = Math.sin(a) * kind.pace;
      }
      for (const g of kind.who ?? []) {
        const small = g.id === 'phage', l = this.unseen(g.id, small ? 26 : UNSEEN).slice(0, g.n).filter((c) => this.put(c, h, small ? 24 : UNSEEN - 4));
        if (!small && !kind.grains && l.length < g.n * 0.45) {
          for (const c of [...l, ...h.who]) c.errand = null;
          return null;
        }
        if (g.soft) for (const c of l) c.soft = kind.life + 20;
        if (!small) h.who.push(...l);
      }
      const body = kind.corpse && w.creatures.filter((c) => kind.corpse!.includes(c.sp.id) && !c.errand && c.state !== 'hunt' && w.dist(c, w.you) > UNSEEN).sort((a, b) => b.size - a.size)[0];
      if (body) w.layOut((h.body = body), h.x, h.z);
      if (kind.grains) this.pour(h, kind.grains);
      if (kind.gene && this.genes.length) {
        const f = w.lay(this.genes.shift()!, kind.away, h);
        h.find = f;
        w.finds.push(f);
      }
      if (kind.mat) this.regrow(h, 1);
      if (kind.cloud) w.traces.push({ kind: 'spill', x: h.x, y: h.y, z: h.z, age: 0, life: kind.life, r: h.r, seed: rng.next(), of: kind.cloud });
    }
    this.now.push(h);
    this.recent.push(kind.id);
    w.events.push({ type: 'happen', id: h.id });
    return h;
  }

  private run(h: Happening, dt: number): void {
    const { w, rng, turn } = this, p = w.you, k = h.kind;
    h.age += dt;
    const force = smooth(0, 6, h.age) * smooth(h.life, h.life - 7, h.age);
    if (k.turn === 'pulse' && h.plume) turn.pulse = { plume: h.plume, k: force };
    if (k.turn === 'lid') turn.lid = { x: h.x, z: h.z, r: h.r, k: force };
    if (k.turn === 'rain') turn.rain = force;
    if (k.hunters) {
      const c = h.who[0]!;
      // Killed, or busy with something else it caught on the way.
      if (c.errand !== this.trail || (c.full > 8 && c.state !== 'hunt')) return this.end(h);
      Object.assign(h, { x: c.x, y: c.y, z: c.z });
      if (c.state === 'hunt' && c.target === -1) h.met = true;
      if ((this.sniff -= dt) <= 0) {
        this.sniff = rng.range(6, 9);
        // The less there is to see and to smell of you, the further off it looks. Behind a rock you are gone.
        const seen = w.visibility(), a = rng.range(0, 6.283), d = seen < HIDDEN ? rng.range(28, 44) : Math.abs(rng.gauss()) * (3 + 22 * Math.max(0, 1 - seen));
        Object.assign(this.trail, { x: wrap(p.x + Math.cos(a) * d, w.tile), z: wrap(p.z + Math.sin(a) * d, w.tile) });
      }
    } else if (k.turn === 'dead') Object.assign(h, { x: p.x, z: p.z });
    else {
      if (h.find) Object.assign(h, { x: h.find.x, y: h.find.y, z: h.find.z });
      else if (k.pace) {
        h.x = wrap(h.x + h.vx * dt, w.tile);
        h.z = wrap(h.z + h.vz * dt, w.tile);
        h.y += (w.layout.field.height(h.x, h.z) + k.rise - h.y) * Math.min(1, dt);
      }
      if (k.mat && Math.floor(h.age) !== Math.floor(h.age - dt)) this.regrow(h, 0.75);
      if (!h.met && !k.everywhere && p.alive && Math.hypot(wrap(h.x - p.x, w.tile), wrap(h.z - p.z, w.tile)) < h.r + w.body.radius + 2.5) {
        h.met = true;
        w.events.push({ type: 'arrive', id: k.id });
      }
      // The one it was about is gone: it has given what it had.
      if (k.gene === 'must' && h.find && !w.finds.includes(h.find)) return this.end(h);
    }
    if (h.age >= h.life) this.end(h);
  }

  private end(h: Happening): void {
    const { w } = this;
    this.now.splice(this.now.indexOf(h), 1);
    for (const c of h.who) {
      if (c.errand !== h && c.errand !== this.trail) continue;
      c.errand = null;
      // The hunter has seen enough of this place.
      if (h.kind.hunters && !(c.state === 'hunt' && c.target === -1)) c.full = Math.max(c.full, 35);
    }
    if (h.find && w.finds.includes(h.find)) h.find.going = 0;
    w.events.push({ type: 'over', id: h.kind.id, omen: h.kind.omen, met: h.met });
  }

  // --- where, and who ----------------------------------------------------------------

  /** Somewhere this body can get to and live in. */
  private spot(k: Kind): { x: number; y: number; z: number } | null {
    const { w, rng } = this, p = w.you, F = w.layout.field, delta = w.stage.id === 'delta', swims = w.traits.swim > 0.5;
    for (let i = 0; i < 160; i++) {
      // Where the right ground is rare it may be further away.
      const a = rng.range(0, 6.283), d = rng.range(...k.away) * (1 + 0.5 * Math.max(0, i / 80 - 1)), x = wrap(p.x + Math.cos(a) * d, w.tile), z = wrap(p.z + Math.sin(a) * d, w.tile), f = F.height(x, z);
      const [lo, hi] = k.ground ?? (delta ? (swims ? [-9, -2.4] : [0.2, 6]) : [-1e9, 1e9]);
      if (f < lo || f > hi) continue;
      const y = Math.min(w.stage.ceiling - 3, f + k.rise);
      if (!w.free(x, y, z, 1.5)) continue;
      const q = w.at(x, y, z);
      if (q.temperature > w.traits.heat - 4 || (k.turn !== 'lid' && w.lineage.oxygen === 'poison' && q.oxygen > w.traits.oxygen)) continue;
      return { x, y, z };
    }
    return null;
  }
  /** The nearest vent, or the next one if you are sitting on it already. */
  private vent(): Pick<Happening, 'x' | 'y' | 'z' | 'plume'> | null {
    const { w, rng } = this, p = w.you, l = w.layout.plumes.map((q) => ({ q, d: Math.hypot(wrap(q.x - p.x, w.tile), wrap(q.z - p.z, w.tile)) })).sort((a, b) => a.d - b.d).slice(0, 2);
    const at = l.length > 1 && rng.chance(0.6) && l[1]!.d < 90 ? l[1] : l[0];
    return at ? { x: at.q.x, y: w.layout.field.height(at.q.x, at.q.z) + 5, z: at.q.z, plume: at.q } : null;
  }

  /** Animals of a kind that are too far off to be watched, those that go down whole if there are any. Shoals stay together. */
  private unseen(id: string, beyond: number): Creature[] {
    const { w } = this, p = w.you, meal = w.creatures.some((c) => c.sp.id === id && w.edible(c) && w.fits(c));
    const l = w.creatures.filter((c) => c.sp.id === id && (!meal || w.fits(c)) && !c.errand && c.state !== 'dead' && c.state !== 'held' && !(c.state === 'hunt' && c.target === -1) && w.dist(c, p) > beyond).sort((a, b) => w.dist(b, p) - w.dist(a, p));
    if (!l[0]?.sp.shoal) return l;
    const size = (c: Creature) => l.reduce((n, o) => n + Number(o.shoal === c.shoal), 0);
    return l.sort((a, b) => size(b) - size(a) || a.shoal - b.shoal);
  }
  private put(c: Creature, h: Happening, beyond: number): boolean {
    const { w, rng } = this, F = w.layout.field, micro = w.stage.micro, { sp } = c;
    for (let k = 0; k < 16; k++) {
      const x = wrap(h.x + rng.gauss() * h.r * 0.5, w.tile), z = wrap(h.z + rng.gauss() * h.r * 0.5, w.tile), f = F.height(x, z);
      if (!w.suits(sp, f) || Math.hypot(wrap(x - w.you.x, w.tile), wrap(z - w.you.z, w.tile)) < beyond || !w.free(x, f + 1, z, w.radius(c))) continue;
      const crawls = sp.way === 'crawl', y = crawls ? f + (micro ? c.size * 0.72 : 0) : cl(h.y + rng.gauss() * h.r * 0.35, f + c.size + sp.band[0], f + c.size + sp.band[1]);
      Object.assign(c, { x, z, y: Math.min(y, w.stage.id === 'delta' && !sp.land ? -c.size * 0.15 : w.stage.ceiling - 1), vx: 0, vy: 0, vz: 0, state: 'roam', target: -2, timer: 0 });
      // Viruses have no will of their own.
      if (sp.id !== 'phage') c.errand = h;
      return true;
    }
    return false;
  }
  private hunter(ids: string[]): Creature | null {
    const { w, rng } = this, p = w.you, F = w.layout.field;
    const l = w.creatures.filter((c) => ids.includes(c.sp.id) && w.menaces(c) && !c.errand && c.state !== 'hunt' && c.state !== 'dead' && c.state !== 'held' && w.dist(c, p) > 38);
    if (!l.length) return null;
    const c = rng.pick(l);
    if (w.dist(c, p) > 60)
      for (let k = 0; k < 40; k++) {
        const a = rng.range(0, 6.283), d = rng.range(50, 58), x = wrap(p.x + Math.cos(a) * d, w.tile), z = wrap(p.z + Math.sin(a) * d, w.tile), f = F.height(x, z);
        if (!w.suits(c.sp, f) || !w.free(x, f + 1, z, w.radius(c))) continue;
        const y = c.sp.way === 'crawl' ? f + (w.stage.micro ? c.size * 0.72 : 0) : f + c.size * (w.stage.micro ? 1 : 0.2) + cl(p.y - f, c.sp.band[0], c.sp.band[1]);
        Object.assign(c, { x, z, y: Math.min(y, w.stage.id === 'delta' && !c.sp.land ? -c.size * 0.15 : w.stage.ceiling - 1), vx: 0, vy: 0, vz: 0 });
        break;
      }
    Object.assign(c, { state: 'roam', target: -2, timer: 0, full: 0, notice: 0, stamina: 1, errand: this.trail });
    return c;
  }

  // --- food ----------------------------------------------------------------------------

  /** Takes grains from far away and pours them out here. */
  private pour(h: Happening, n: number): void {
    const { w } = this, p = w.you;
    for (const { q } of w.particles.map((q) => ({ q, d: w.dist(q, p) })).filter((o) => o.d > 20).sort((a, b) => b.d - a.d).slice(0, n)) this.strew(q, h);
  }
  strew(q: Grain, h: Happening): void {
    const { w, rng } = this;
    q.x = wrap(h.x + rng.gauss() * h.r * 0.5, w.tile);
    q.z = wrap(h.z + rng.gauss() * h.r * 0.5, w.tile);
    q.y = cl(h.y + rng.gauss() * h.r * 0.4, w.layout.field.height(q.x, q.z) + 0.4, w.stage.ceiling - 1);
  }
  /** Where new food drifts in for now, if that is near enough to matter but not right beside you. */
  table(away: number): Happening | null {
    const { w } = this, p = w.you;
    return this.now.find((h) => {
      if (!h.kind.grains || h.age > h.life - 8) return false;
      const d = Math.hypot(wrap(h.x - p.x, w.tile), wrap(h.z - p.z, w.tile));
      return d > away * 0.4 && d < 54 - h.r;
    }) ?? null;
  }
  private regrow(h: Happening, to: number): void {
    const { w } = this, n = w.matRes, s = w.tile / n;
    for (let j = 0; j < n; j++)
      for (let i = 0; i < n; i++) {
        const x = (i + 0.5) * s, z = (j + 0.5) * s;
        if (Math.hypot(wrap(x - h.x, w.tile), wrap(z - h.z, w.tile)) > h.r) continue;
        const c = w.matCell(x, z);
        w.mat[c] = Math.max(w.mat[c]!, to);
      }
  }

  /** Dead water keeps its own time: this only tells that it is coming, and how high it will get. */
  private deep(): void {
    const { w } = this, { age } = w, now = deadWater(w.time, age);
    if (now.pulse < 0.05 || w.lineage.oxygen !== 'need' || this.now.some((h) => h.kind.turn === 'dead') || deadWater(w.time - 0.5, age).pulse >= now.pulse) return;
    let t = w.time, high = now.line;
    for (let q = now; q.pulse > 0.04 && t < w.time + 90; q = deadWater(t += 0.5, age)) high = Math.max(high, q.line);
    // Too little of it to matter.
    if (high < 9) return;
    const h = this.begin('dead');
    if (h) Object.assign(h, { life: t - w.time, y: Math.min(high + 7, w.stage.ceiling - 3) });
  }
}
