/** What a species can do at a moment of your choice. Every power comes from one gene and stands for something living relatives do. */
import { say, told } from '../../lang';
import type { LineageId } from '../trees';
import type { Clade } from './clade';
import type { Realm } from './realm';

export type PowerKind = 'rush' | 'poison' | 'strike' | 'hold' | 'feed' | 'sense' | 'shoal';
export type PowerIcon = 'reel' | 'sense' | 'shut' | 'float' | 'cloud' | 'dart' | 'curl' | 'strain' | 'dash' | 'dig' | 'shoal' | 'grab' | 'tail' | 'freeze';
export interface Power {
  /** The gene it comes from. */
  id: string;
  kind: PowerKind;
  label: string;
  icon: PowerIcon;
  text: string;
  /** Seconds until it can be used again. */
  wait: number;
  /** Used on a place, or on everyone at once. */
  on: 'place' | 'all';
}

const KIND: Record<PowerKind, { on: Power['on']; wait: number; text: string }> = {
  rush: { on: 'all', wait: 30, text: 'Everybody who is on the way moves more than twice as fast for 6 seconds.' },
  poison: { on: 'place', wait: 34, text: 'Everyone else in one of your places loses almost half of their health, and hunters leave.' },
  strike: { on: 'place', wait: 26, text: 'All of you in one place strike at once. Each hits one enemy hard.' },
  hold: { on: 'place', wait: 40, text: 'Those in one place shut themselves in for 9 seconds. Nothing gets through, and they do not multiply.' },
  feed: { on: 'place', wait: 38, text: 'One place feeds half as many again for 20 seconds, and young are born three times as fast.' },
  sense: { on: 'all', wait: 45, text: 'You see the whole map for 15 seconds.' },
  shoal: { on: 'all', wait: 40, text: 'Moving close together, everybody takes half the harm for 10 seconds.' },
};

type Entry = [gene: string, kind: PowerKind, icon: PowerIcon, label: string];
/** Which gene brings which. */
const POWERS: Record<LineageId, Entry[]> = {
  luca: [['pili', 'feed', 'reel', 'Reel in'], ['chemo', 'sense', 'sense', 'Taste the water']],
  archaeon: [['arms', 'feed', 'reel', 'Reach out'], ['slow', 'hold', 'shut', 'Go dormant'], ['aerophobe', 'sense', 'sense', 'Feel for oxygen']],
  cyano: [['vesicles', 'feed', 'float', 'Float up'], ['toxin', 'poison', 'cloud', 'Release poison']],
  protist: [['harpoons', 'strike', 'dart', 'Fire harpoons'], ['cyst', 'hold', 'shut', 'Form a cyst'], ['shell', 'hold', 'curl', 'Withdraw'], ['collar', 'feed', 'strain', 'Sit and strain'], ['signals', 'sense', 'sense', 'Listen in'], ['cilia', 'rush', 'dash', 'Sprint']],
  alga: [['bitter', 'poison', 'cloud', 'Release bitters'], ['zygote', 'hold', 'shut', 'Armour up'], ['twin', 'rush', 'dash', 'Shock stroke']],
  animal: [['stingers', 'strike', 'dart', 'Sting'], ['burrow', 'hold', 'dig', 'Dig in'], ['muscle', 'rush', 'dash', 'Dash'], ['nerves', 'sense', 'sense', 'Feel around']],
  chordate: [['filter', 'feed', 'strain', 'Bury and filter'], ['mucus', 'poison', 'cloud', 'Slime'], ['shoal', 'shoal', 'shoal', 'Join a shoal'], ['tailfin', 'rush', 'dash', 'Fast start'], ['ear', 'sense', 'sense', 'Listen']],
  arthropod: [['enroll', 'hold', 'curl', 'Roll up'], ['plough', 'hold', 'dig', 'Dig in'], ['graspers', 'strike', 'grab', 'Grab'], ['antennae', 'sense', 'sense', 'Taste the water']],
  fish: [['suction', 'strike', 'grab', 'Suck in'], ['electro', 'sense', 'sense', 'Feel for nerves'], ['myelin', 'rush', 'dash', 'Fast start']],
  scorpion: [['pincers', 'strike', 'grab', 'Grab'], ['telson', 'strike', 'tail', 'Swing the tail'], ['mottled', 'hold', 'freeze', 'Freeze'], ['slits', 'sense', 'sense', 'Feel the ground']],
  tetrapod: [['hips', 'rush', 'dash', 'Kick off'], ['neck', 'strike', 'grab', 'Snap'], ['stapes', 'sense', 'sense', 'Listen']],
  arachnid: [['silk', 'hold', 'dig', 'Spin a retreat'], ['stinger', 'strike', 'tail', 'Sting'], ['hydraulic', 'rush', 'dash', 'Dash'], ['hairs', 'sense', 'sense', 'Feel the air']],
};

/** What a gene lets its species do, if it does. */
export function powerOf(lineage: LineageId, gene: string): Power | null {
  const e = POWERS[lineage].find(([id]) => id === gene);
  return e ? { id: e[0], kind: e[1], icon: e[2], label: say(e[3]), ...told(KIND[e[1]], 'text') } : null;
}
/** Everything a species can do, in the order in which its genes came. */
export function powersOf(lineage: LineageId, genome: readonly string[]): Power[] {
  const out: Power[] = [];
  for (const g of genome) {
    const p = powerOf(lineage, g), had = out.find((q) => q.kind === p?.kind);
    if (!p) continue;
    // Two that do the same: once more, sooner.
    if (had) had.wait = Math.round(had.wait * 0.62);
    else out.push(p);
  }
  return out;
}

/** Whether a power would do anything there. */
export function works(r: Realm, c: Clade, p: Power, place = -1): boolean {
  const there = r.units.filter((u) => u.at === place && !u.go && !u.dead), mine = there.some((u) => u.c === c.i);
  switch (p.kind) {
    case 'rush': return r.units.some((u) => u.c === c.i && !u.dead && u.go);
    case 'poison': case 'strike': return mine && (there.some((u) => r.foes(u.c, c.i)) || r.hunters.list.some((h) => h.at === place && h.state === 'hunt'));
    case 'hold': case 'feed': return mine;
    default: return true;
  }
}
/** Uses a power. Returns false where it would do nothing. */
export function use(r: Realm, c: Clade, p: Power, place = -1): boolean {
  if (!works(r, c, p, place)) return false;
  const mine = r.units.filter((u) => u.c === c.i && !u.dead), there = mine.filter((u) => u.at === place && !u.go), foes = r.units.filter((u) => r.foes(u.c, c.i) && u.at === place && !u.go && !u.dead);
  const beast = r.hunters.list.find((h) => h.at === place && h.state === 'hunt');
  switch (p.kind) {
    case 'rush':
      c.rush = r.time + 6;
      return true;
    case 'poison':
      for (const u of foes) Object.assign(u, { hp: u.hp - 0.45 / Math.sqrt(r.clades[u.c]!.stats.defence), hit: r.time });
      if (beast) Object.assign(beast, { state: 'leave', timer: 9 });
      return true;
    case 'strike': {
      foes.sort((a, b) => a.hp - b.hp);
      const harm = 0.85 * c.stats.attack;
      if (beast) beast.hp -= (there.length * harm * 0.4) / beast.kind.health;
      there.forEach((_, i) => {
        const u = foes[i % Math.max(1, foes.length)];
        if (u) Object.assign(u, { hp: u.hp - harm / r.clades[u.c]!.stats.defence, hit: r.time });
      });
      return true;
    }
    case 'hold':
      for (const u of there) u.shut = r.time + 9;
      return true;
    case 'feed':
      r.feast(place, 1.5, 20, 3);
      return true;
    case 'sense':
      if (r.seats[c.seat]) r.seats[c.seat]!.open360 = r.time + 15;
      return true;
    case 'shoal':
      c.tight = r.time + 10;
      return true;
  }
}
