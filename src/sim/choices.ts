/** What a thing is to you, and what you can do about it. The menus only show what comes from here. */
import type { Ability, AbilityIcon } from './abilities';
import { aim, type Behaviour, type Doing, type Order } from './behaviour';
import type { Conditions } from './conditions';
import { blankSpot, nextStop } from './explore';
import type { Happening } from './happenings';
import { type Plume, type Rock } from './layout';
import type { Particle } from './lineages';
import { NOTES } from './notes';
import { PART } from './sites';
import { TREES } from './trees';
import type { Creature, Find, Grain, Player, World } from './world';

export type Thing =
  | { kind: 'creature'; c: Creature; id: number }
  | { kind: 'grain'; grain: Grain; what: Particle }
  | { kind: 'rock'; rock: Rock }
  | { kind: 'plume'; plume: Plume; x: number; y: number; z: number }
  | { kind: 'find'; find: Find; id: number }
  | { kind: 'place'; x: number; y: number; z: number; ground: boolean }
  | { kind: 'kin'; p: Player }
  | { kind: 'self' };

export type Icon =
  | 'go' | 'hurry' | 'eat' | 'bite' | 'join' | 'follow' | 'away' | 'hide' | 'rest' | 'feed' | 'air' | 'divide' | 'genome' | 'about' | 'down' | 'up' | 'stay' | 'wait' | 'deed' | 'instinct' | 'swap' | 'explore' | 'map' | AbilityIcon;

export interface Choice {
  id: string;
  label: string;
  icon: Icon;
  order?: Order;
  /** Something the game does rather than the body. */
  act?: 'genome' | 'about' | 'lead';
  /** Why it cannot be done now. */
  why?: string;
  /** Comes from a mutation. */
  ability?: Ability;
}

export type Tone = 'food' | 'danger' | 'deed' | 'gene' | 'plain';
export interface Label { name: string; latin: boolean; text: string; tone: Tone }

const low = (s: string) => s[0]!.toLowerCase() + s.slice(1);
export const speciesName = (w: World, id: string): string => {
  const sp = w.creatures.find((c) => c.sp.id === id)?.sp;
  return sp ? (sp.latin ? sp.name : low(sp.name)) : 'animal';
};
const percent = (v: number) => `${Math.round(v * 100)}%`;
export const geneName = (w: World, id: string): string => TREES[w.lineage.id].nodes.find((n) => n.id === id)?.name ?? id;

/** Seconds between two bites of one mouth, and the share of the family that has room to bite at the same time. */
const CHEW = 0.62, ROOM = 0.6;
/** Can it be swallowed or bitten to death, how many bites would that take, and how many seconds with all of you at it? */
export function prey(w: World, c: Creature): { whole: boolean; bites: number; secs: number } | null {
  if (c.sp.energy <= 0) return null;
  if (w.fits(c)) return { whole: true, bites: 0, secs: 0 };
  const dmg = w.traits.bite * (1 - w.armour(c)), bites = dmg > 0 ? Math.ceil(c.health / dmg) : Infinity;
  return { whole: false, bites, secs: (bites * CHEW) / Math.max(1, w.family.length * ROOM) };
}
/** What bringing it down takes, in words. */
const effort = (w: World, p: { bites: number; secs: number }): string => (p.bites < 2 ? 'one bite' : w.family.length < 2 ? `${p.bites} bites` : `${p.bites} bites, about ${Math.max(1, Math.round(p.secs))} s for all of you`);
/** How one of you is doing. */
function state(w: World, p: Player): { text: string; tone: Tone } {
  if (p.virus > 0) return { text: 'Ill: a virus is copying itself inside', tone: 'danger' };
  if (p.health < w.body.maxHealth * 0.4) return { text: 'Badly hurt', tone: 'danger' };
  if (p.energy < w.body.storage * 0.18) return { text: 'Starving', tone: 'danger' };
  return { text: p.biomass > 0.85 ? (w.stage.micro ? 'About to divide' : 'About to have young') : `Grown ${percent(p.biomass)}`, tone: 'plain' };
}
const isPartner = (w: World, c: Creature) => w.partnerDeed() === c.sp.id;
const swallower = (w: World, c: Creature) => w.deeds.some((d) => d.progress < 1 && d.t.deed.kind === 'swallowed' && d.t.deed.species === c.sp.id);
const hunts = (c: Creature) => !!c.sp.hunts?.includes('you');
const wants = (w: World, c: Creature) => w.deeds.some((d) => d.progress < 1 && d.t.deed.kind === 'hunt' && c.size >= d.t.deed.ratio * w.traits.size);

export function labelOf(w: World, thing: Thing): Label {
  switch (thing.kind) {
    case 'self': return { name: 'You', latin: false, ...state(w, w.you) };
    case 'kin': return { name: w.stage.micro ? 'Your sister' : 'One of your family', latin: false, ...state(w, thing.p) };
    case 'grain': return { name: thing.what.name, latin: false, text: thing.what.energy > 0 ? 'Food' : 'You need these to grow', tone: 'food' };
    case 'rock': {
      const kind = rockKind(w, thing.rock.kind);
      return { name: ROCK[kind] ?? PART[kind]?.name ?? 'Rock', latin: kind === 'column' || kind === 'rope' || kind === 'stalk', text: NOTES[kind]?.role ?? PART[kind]?.role ?? '', tone: 'plain' };
    }
    case 'find': {
      const f = thing.find;
      return { name: f.kind === 'dna' ? 'Loose DNA' : 'A stranger of your kind', latin: false, text: `Carries a gene you lack: ${geneName(w, f.gene)}`, tone: 'gene' };
    }
    case 'plume': return { name: 'Warm plume', latin: false, text: NOTES['plume']!.role, tone: 'food' };
    case 'place': {
      const c = conditions(w, w.at(thing.x, thing.y, thing.z), thing.x, thing.z);
      return { name: '', latin: false, text: c?.text ?? '', tone: c?.bad ? 'danger' : 'plain' };
    }
    case 'creature': {
      const { c } = thing, name = c.sp.name, latin = !!c.sp.latin;
      const say = (text: string, tone: Tone): Label => ({ name, latin, text, tone });
      if (c.state === 'dead') return say('Dead, and a meal for others', 'food');
      const q = w.rivals?.of(c);
      if (q) {
        const n = q.all.length, m = w.family.length, k = n / m;
        return say(`${n} of them, ${m} of you. ${k > 1.12 ? 'They would win' : k > 0.85 ? 'It could go either way' : 'You would win'}`, k > 1.12 ? 'danger' : 'food');
      }
      if (isPartner(w, c)) return say('Take it in, and it can live inside you', 'deed');
      if (swallower(w, c)) return say('Let it swallow you', 'deed');
      const p = prey(w, c);
      if (hunts(c)) {
        if (c.state === 'hunt' && c.target === -1) return say('It is after you', 'danger');
        const mob = p && p.bites < Infinity ? `. ${wants(w, c) ? 'Counts for your next step' : 'Can be brought down'}: ${effort(w, p)}` : '';
        return say(`${c.full > 1 ? 'A hunter, busy with its last meal' : `It hunts ${w.stage.micro ? 'cells' : 'animals'} like you`}${mob}`, 'danger');
      }
      if (c.sp.id === 'phage') return say(NOTES['phage']!.role, 'danger');
      if (p) {
        const spiny = c.sp.sting ? ', with spines' : c.soft > 0 ? ', its new shell still soft' : '';
        if (p.whole) return say(`Food, small enough to swallow whole${spiny}`, 'food');
        if (p.bites < Infinity) return say(`${wants(w, c) ? 'Counts for your next step' : 'Prey'}, ${effort(w, p)}${spiny}`, wants(w, c) ? 'deed' : 'food');
        return say('Too big for your mouth', 'plain');
      }
      if (c.sp.sting) return say(NOTES[c.sp.id]?.role ?? 'It stings', 'danger');
      return say(NOTES[c.sp.id]?.role ?? '', 'plain');
    }
  }
}
/** Forty million years before the first trees, what stood tall on land was something else. */
export const rockKind = (w: World, kind: string) => (kind === 'trunk' && w.lineage.id === 'arachnid' ? 'column' : kind);
const ROCK: Record<string, string> = {
  grain: 'Grain of sand', rock: 'Rock', sponge: 'Sponge', tube: 'Worm tube', dome: 'Tabulate coral', stromatoporoid: 'Stromatoporoid', horn: 'Horn coral', crinoid: 'Sea lily', boulder: 'Boulder', log: 'Fallen trunk', trunk: 'Tree', column: 'Prototaxites',
};

/** What matters about the water at a point, for this body. */
export function conditions(w: World, c: Conditions, x: number, z: number): { text: string; bad: boolean } | null {
  const t = w.traits, L = w.lineage;
  if (w.stage.id === 'vent') {
    const hot = c.temperature > t.heat;
    return { text: `${Math.round(c.temperature)} °C${hot ? ', too hot for you' : c.fuel > 0.04 ? `, hydrogen ${percent(c.fuel)}` : ', hardly any hydrogen'}`, bad: hot };
  }
  if (L.oxygen === 'poison') return { text: `Oxygen ${percent(c.oxygen)}${c.oxygen > t.oxygen ? ', too much for you' : ''}`, bad: c.oxygen > t.oxygen };
  if (L.light) {
    const burns = Math.max(0, c.uv * 15 - 1.4) * (1 - t.shade) > 0.4;
    return { text: `Light ${percent(c.light)}${burns ? ', ultraviolet that burns you' : ''}`, bad: burns };
  }
  if (L.graze) {
    const m = w.mat[w.matCell(x, z)]!;
    return { text: m > 0.6 ? 'Fresh mat' : m > 0.25 ? 'Thin mat' : 'Grazed bare', bad: false };
  }
  if (w.stage.id === 'reef' && c.oxygen < 0.55) return { text: `Stale water, oxygen ${percent(c.oxygen)}`, bad: c.oxygen < 0.4 };
  if (w.stage.id === 'delta' && !c.water) return { text: 'Dry land', bad: false };
  return null;
}

/** Everything that can be done with a thing, the obvious first. */
export function choices(w: World, thing: Thing): Choice[] {
  const t = w.traits, out: Choice[] = [];
  const about: Choice = { id: 'about', label: 'What is it?', icon: 'about', act: 'about' };
  switch (thing.kind) {
    case 'kin': return [{ id: 'lead', label: 'Go on as this one', icon: 'join', act: 'lead' }];
    case 'self': return [...skills(w).slice(0, 5), ...actions(w).filter((a) => a.id !== 'feed' && a.id !== 'avoid')].filter((a) => !a.why);
    case 'grain': return [{ id: 'take', label: 'Collect it', icon: 'eat', order: { kind: 'take', grain: thing.grain } }];
    case 'find': return [{ id: 'gather', label: thing.find.kind === 'dna' ? 'Take it up' : 'Mate with it', icon: 'swap', order: { kind: 'gather', id: thing.id } }, about];
    case 'plume': return [
      { id: 'feed', label: 'Feed in it', icon: 'feed', order: { kind: 'feed' } },
      { id: 'go', label: 'Go here', icon: 'go', order: { kind: 'go', x: thing.x, y: thing.y, z: thing.z } }, about];
    case 'rock':
      out.push({ id: 'go', label: t.swim >= 0.3 && !w.you.onLand ? 'Swim there' : 'Go there', icon: 'go', order: { kind: 'go', x: thing.rock.x, y: thing.rock.y + thing.rock.r * 1.4 + t.size, z: thing.rock.z } });
      if (thing.rock.r >= t.size * 0.3) out.push({ id: 'hide', label: 'Hide behind it', icon: 'hide', order: { kind: 'hide', rock: thing.rock } });
      out.push(about);
      return out;
    case 'place': {
      const { x, y, z } = thing, floor = w.layout.field.height(x, z) + w.clearance();
      const swims = t.swim >= 0.3 && !w.you.onLand;
      out.push({ id: 'go', label: swims ? 'Swim here' : 'Go here', icon: 'go', order: { kind: 'go', x, y, z } });
      out.push({ id: 'hurry', label: 'Hurry here', icon: 'hurry', order: { kind: 'go', x, y, z, hurry: true } });
      if (swims && y > floor + t.size) out.push({ id: 'down', label: 'Down to the bottom', icon: 'down', order: { kind: 'go', x, y: floor, z } });
      return out;
    }
    case 'creature': {
      const { c, id } = thing, p = prey(w, c), shoal = !!c.sp.shoal, clan = w.rivals?.of(c);
      if (clan) return [{ id: 'raid', label: w.family.length > 1 ? 'Attack them together' : 'Attack them', icon: 'bite', order: { kind: 'raid', clan: clan.id } }, { id: 'avoid', label: 'Keep away from them', icon: 'away', order: { kind: 'avoid', id } }, about];
      if (c.state === 'dead') {
        const h = w.happenings?.now.find((q) => q.body === c);
        return h ? [{ id: 'visit', label: 'Feed around it', icon: 'feed', order: { kind: 'visit', id: h.id } }, about] : [about];
      }
      const strikes = (): void => {
        for (const a of w.abilities) {
          const kind = a.strike?.kind;
          if (kind !== 'stun' && kind !== 'pull') continue;
          if (isPartner(w, c) || (kind === 'pull' && !(p && (p.whole || p.bites < Infinity)))) continue;
          const no = w.refusal(a);
          out.push({ id: a.id, label: a.label, icon: a.icon, ability: a, order: { kind: 'use', ability: a, id }, ...(no ? { why: no } : {}) });
        }
      };
      const eat = (): void => {
        if (!p) return;
        if (p.whole) out.push({ id: 'eat', label: 'Eat it', icon: 'eat', order: { kind: 'eat', id } });
        else if (p.bites < Infinity) out.push({ id: 'eat', label: w.family.length > 1 ? 'Attack it together' : 'Attack it', icon: 'bite', order: { kind: 'eat', id } });
        else out.push({ id: 'eat', label: 'Eat it', icon: 'eat', why: t.gape < 0.15 ? 'You have no mouth' : 'Too big to swallow, and you cannot bite' });
      };
      if (isPartner(w, c)) out.push({ id: 'meet', label: 'Take it in', icon: 'join', order: { kind: 'meet', id } });
      if (swallower(w, c)) out.push({ id: 'meet', label: 'Let it swallow you', icon: 'join', order: { kind: 'meet', id } });
      if (hunts(c)) {
        out.push({ id: 'avoid', label: 'Get away from it', icon: 'away', order: { kind: 'avoid', id } }, { id: 'hide', label: 'Hide', icon: 'hide', order: { kind: 'hide' } });
        strikes();
        eat();
      } else {
        if (!isPartner(w, c)) eat();
        if (p || c.sp.sting) strikes();
        if (w.shares(c)) out.push({ id: 'swap', label: 'Swap genes', icon: 'swap', order: { kind: 'swap', id }, ...(w.mixedWith(c) ? { why: 'You already have what it can give' } : {}) });
        if (c.sp.speed > 0.3 && c.sp.id !== 'phage') out.push({ id: 'follow', label: shoal ? 'Swim with them' : 'Follow it', icon: 'follow', order: { kind: 'follow', id } });
        if (c.sp.sting || c.sp.id === 'phage') out.push({ id: 'avoid', label: 'Keep away from it', icon: 'away', order: { kind: 'avoid', id } });
      }
      out.push(about);
      return out;
    }
  }
}

/** What a plain click does with something, if there is only one thing anybody would want of it. */
export function obvious(w: World, thing: Thing): Choice | null {
  const clan = thing.kind === 'creature' && w.rivals?.of(thing.c);
  // Against the odds it takes a second thought.
  if (clan) return w.rivals!.odds(clan) < 1 ? choices(w, thing)[0]! : null;
  const [first] = thing.kind === 'grain' || thing.kind === 'find' ? choices(w, thing) : thing.kind === 'creature' && !hunts(thing.c) ? choices(w, thing).filter((c) => ['eat', 'meet', 'visit'].includes(c.id)) : [];
  return first && !first.why ? first : null;
}

/** What the mutations of this body make possible. */
export function skills(w: World): Choice[] {
  return w.abilities.map((a) => {
    const s = a.strike, aimed = s?.kind === 'stun' || s?.kind === 'pull';
    let why = w.refusal(a);
    if (!why && aimed && !aim(w, a)) why = s.kind === 'pull' ? 'No prey near you' : 'Nothing near you to aim at';
    if (!why && a.shoal && !w.creatures.some((c) => c.sp.id === a.shoal && c.state !== 'dead')) why = 'None of your kind around';
    return { id: a.id, label: a.label, icon: a.icon, ability: a, order: { kind: 'use', ability: a }, ...(why ? { why } : {}) };
  });
}

/** The bar of things that need no target. */
export function actions(w: World, b?: Behaviour): Choice[] {
  const t = w.traits, out: Choice[] = [];
  const danger = b ? b.threat(w) : null;
  const near = danger ?? nearest(w);
  out.push({ id: 'feed', label: w.lineage.light ? 'Find light' : 'Feed', icon: 'feed', order: { kind: 'feed' } });
  out.push(explore(w));
  out.push({ id: 'hide', label: 'Hide', icon: 'hide', order: { kind: 'hide' } });
  out.push({ id: 'rest', label: 'Rest', icon: 'rest', order: { kind: 'rest' } });
  out.push(near ? { id: 'avoid', label: 'Get away', icon: 'away', order: { kind: 'avoid', id: near.id } } : { id: 'avoid', label: 'Get away', icon: 'away', why: 'Nothing dangerous near you' });
  if (t.lungs > 0.15 && (w.stage.id === 'reef' || w.stage.id === 'delta')) out.push({ id: 'breathe', label: 'Get air', icon: 'air', order: { kind: 'breathe' }, ...(w.here.water ? {} : { why: 'You are breathing air' }) });
  out.push({ id: 'genome', label: 'Web of DNA', icon: 'genome', act: 'genome' });
  return out;
}
/** Sets out for whatever is nearest that this line has not seen yet. */
export function explore(w: World): Choice {
  const base = { id: 'explore', label: 'Explore', icon: 'explore' } as const, s = nextStop(w);
  if (s && !s.hard) return { ...base, order: 'find' in s ? { kind: 'gather', id: s.find.id } : { kind: 'travel', x: s.site.x, z: s.site.z, site: s.site.id } };
  const b = blankSpot(w);
  if (b) return { ...base, order: { kind: 'travel', ...b } };
  return { ...base, why: !s ? 'Your line knows every corner of this place' : w.traits.gills < 0.3 ? 'What is left lies in deep water, too deep for this body' : 'What is left lies on dry land. This body cannot live there yet' };
}
/** What there is to do about something that happens. Null for the weather. */
export function answer(w: World, h: Happening): Choice | null {
  const { kind, find } = h, base = { id: 'answer' } as const;
  if (kind.hunters) {
    const c = h.who[0]!;
    return c.state === 'hunt' && c.target === -1 ? { ...base, label: 'Get away', icon: 'away', order: { kind: 'avoid', id: c.id } } : { ...base, label: w.stage.id === 'delta' && !c.sp.land && w.traits.swim > 0.5 ? 'Into the shallows' : 'Hide', icon: 'hide', order: { kind: 'hide' } };
  }
  if (kind.turn === 'dead') return w.traits.swim >= 0.3 ? { ...base, label: 'Swim up', icon: 'up', order: { kind: 'level', y: h.y } } : null;
  if (kind.everywhere) return null;
  if (kind.gene === 'must' && find) return { ...base, label: 'Go to it', icon: 'swap', order: { kind: 'gather', id: find.id } };
  return { ...base, label: h.met ? 'Feed there' : 'Go there', icon: h.met ? 'feed' : 'go', order: { kind: 'visit', id: h.id } };
}
/** Where the next step in evolution is waiting, if that is a place and you are not there yet. */
export function wayOn(w: World): { x: number; y: number; z: number } | null {
  const d = w.deeds.find((q) => q.progress < 1), p = w.you, t = w.traits, F = w.layout.field;
  if (!d) return null;
  const floor = F.height(p.x, p.z), here = (y: number) => ({ x: p.x, y, z: p.z }), k = d.t.deed;
  switch (k.kind) {
    case 'rise': return p.y < k.height ? here(k.height + 2) : null;
    case 'strand': return p.y < w.stage.ceiling - 1.7 ? here(w.stage.ceiling - 0.8) : null;
    case 'float': return p.y < floor + t.size * 3 ? here(floor + t.size * 4.5) : null;
    case 'settle': return p.y > floor + t.size * 2.4 + 0.5 ? here(floor + w.clearance()) : null;
    case 'gulp': return w.here.water && p.oxygen < 0.9 ? here(w.stage.id === 'delta' ? 0 : w.stage.ceiling) : null;
    case 'walk': {
      if (w.stage.id !== 'delta' || !w.here.water) return null;
      for (let r = 5; r <= 60; r += 5)
        for (let i = 0; i < 16; i++) {
          const x = p.x + Math.cos(i * 0.3927) * r, z = p.z + Math.sin(i * 0.3927) * r, y = F.height(x, z);
          if (y > 0.5 && y < 5) return { x, y: y + w.clearance(), z };
        }
      return null;
    }
    case 'engulf': case 'swallowed': case 'hunt': {
      const s = w.scents.filter((q) => q.kind === 'deed').sort((a, b) => b.strength - a.strength)[0];
      return s ? { x: s.x, y: s.y, z: s.z } : null;
    }
    default: return null;
  }
}

/** The closest hunter or stinger you can perceive. */
function nearest(w: World): Creature | null {
  const far = Math.max(w.traits.sense, w.traits.vision);
  let best: Creature | null = null, near = far;
  for (const c of w.creatures) {
    if (!hunts(c) && !c.sp.sting) continue;
    const d = w.dist(c, w.you) - w.radius(c);
    if (d < near) [near, best] = [d, c];
  }
  return best;
}

/** One line about what the body is doing. */
export function doingText(w: World, d: Doing): string {
  const of = d.of ? `the ${speciesName(w, d.of)}` : '';
  switch (d.what) {
    case 'go': return w.traits.swim < 0.3 || w.you.onLand ? 'Walking there' : 'Swimming there';
    case 'steer': return 'Following your hand';
    case 'stay': return 'Staying here, eating what comes close';
    case 'level': return 'Changing depth';
    case 'eat': return w.quarry ? `All of you attack ${of}` : `Hunting ${of}`;
    case 'raid': return 'All of you attack the rivals';
    case 'take': return 'Collecting food';
    case 'meet': return `Approaching ${of}`;
    case 'follow': return `Following ${of}`;
    case 'avoid': return `Keeping away from ${of}`;
    case 'feed': return d.by === 'order' ? 'Feeding' : 'Feeding by instinct';
    case 'hide': return 'Hiding';
    case 'rest': return d.by === 'order' ? 'Resting' : 'Catching its breath';
    case 'breathe': return 'Going up for air';
    case 'deed': return 'Working on the next step';
    case 'travel': return 'Exploring';
    case 'visit': return `On the way: ${low(w.happenings?.now.find((h) => !h.kind.everywhere)?.name ?? 'nothing')}`;
    case 'gather': return w.finds.some((f) => f.part > 0 && w.reaches(f)) ? (w.stage.micro ? 'Taking up DNA' : 'Mating') : w.stage.micro ? 'On the way to loose DNA' : 'On the way to a stranger';
    case 'use': return d.ability!.doing;
    case 'swap': return w.linked > 0 ? `Swapping genes with ${of}` : `Approaching ${of}`;
    case 'flee': return `Fleeing from ${of}`;
    case 'leave': return 'Leaving harmful water';
    case 'soak': return 'Back to the water before it dries out';
    case 'digest': return `Digesting ${of}`;
    case 'wait': return d.by === 'instinct' ? 'Resting between meals' : 'Waiting for you';
  }
}
export function orderText(w: World, o: Order): { text: string; icon: Icon } {
  const who = 'id' in o && typeof o.id === 'number' ? speciesName(w, w.creatures.find((c) => c.id === o.id)?.sp.id ?? '') : '';
  switch (o.kind) {
    case 'go': return { text: 'Go there', icon: o.hurry ? 'hurry' : 'go' };
    case 'level': return { text: 'Change depth', icon: o.y > w.you.y ? 'up' : 'down' };
    case 'eat': return { text: `Eat ${who}`, icon: 'eat' };
    case 'raid': return { text: 'Attack the rivals', icon: 'bite' };
    case 'take': return { text: 'Collect', icon: 'eat' };
    case 'meet': return { text: `Meet ${who}`, icon: 'join' };
    case 'follow': return { text: `Follow ${who}`, icon: 'follow' };
    case 'avoid': return { text: `Avoid ${who}`, icon: 'away' };
    case 'feed': return { text: 'Feed', icon: 'feed' };
    case 'hide': return { text: 'Hide', icon: 'hide' };
    case 'rest': return { text: 'Rest', icon: 'rest' };
    case 'breathe': return { text: 'Get air', icon: 'air' };
    case 'use': return { text: o.ability.label, icon: o.ability.icon };
    case 'travel': return { text: 'Explore', icon: 'explore' };
    case 'gather': return { text: w.stage.micro ? 'Take up DNA' : 'Mate', icon: 'swap' };
    case 'visit': return { text: 'Go there and feed', icon: 'feed' };
    case 'swap': return { text: `Swap genes with ${who}`, icon: 'swap' };
    case 'deed': return { text: 'Next step', icon: 'deed' };
  }
}
