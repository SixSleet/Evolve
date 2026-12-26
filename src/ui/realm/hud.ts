/** Everything around the map: genes to choose from, where the line is heading, what goes on, and the clock. */
import { many, say, small, the } from '../../lang';
import type { Orders, Share } from '../../game/orders';
import { classOf, classTo } from '../../sim/classes';
import { pathTo } from '../../sim/genome';
import { familyOf } from '../../sim/heritage';
import type { Transition } from '../../sim/lineages';
import { goalAhead, offers, type Offer } from '../../sim/offers';
import { aimOf, mutation, openRoads, readyRoads, type Run } from '../../sim/run';
import { LAWS, type Law } from '../../sim/realm/laws';
import { PERK } from '../../sim/realm/places';
import { GATE, type Realm } from '../../sim/realm/realm';
import { SPECIES, sprouts, whose, whyNot, type Sprout } from '../../sim/realm/split';
import { has, NEED, type Need } from '../../sim/realm/stats';
import type { Turn } from '../../sim/realm/turns';
import { TREES } from '../../sim/trees';
import type { MapCamera } from '../../view/realm/map-camera';
import { sideOf } from '../../view/realm/sides';
import { fill, h, type Child } from '../dom';
import { glyph, picture } from '../glyphs';
import { icon, type Sign } from '../icons';
import { HUE } from '../line';
import { Column, eraAt, tintEra } from '../time';
import { nameOf } from '../web/screen';
import { WEB } from '../../sim/web/rules';
import { Chronicle } from './chronicle';
import { MiniMap } from './minimap';
import { omenInk, PERK_SIGN, TURN_SIGN } from './overlay';
import { worthOf, type Worth } from './words';
import './realm.css';

export interface HudHooks {
  rate(r: number): void;
  menu(): void;
  web(): void;
  /** Takes the gene on a card. */
  card(o: Offer): void;
  /** The pointer is on a card: these places would open up. */
  light(places: readonly number[]): void;
  power(i: number): void;
  share(s: Share): void;
  fly(x: number, z: number, near?: boolean): void;
  /** Starts a great step. */
  step(t: Transition): void;
  /** Stops evolving: no way on is left. */
  end(): void;
  /** Another species of yours is the one to look at. */
  follow(c: number): void;
  /** Some of yours are to go their own way. Without a place: ask for one. */
  part(): void;
  /** They do, with this gene. */
  branch(place: number, s: Sprout): void;
  tree(): void;
}
export const POWER_KEYS = ['Q', 'W', 'E', 'R'];
const SHARES: [Share, string, string][] = [[0.25, '¼', 'Z'], [0.5, '½', 'X'], [1, say('All'), 'C']];
const RATES: [number, Sign, string][] = [[0, 'pause', say('Stop time')], [1, 'play', say('Normal speed')], [2, 'fast', say('Twice as fast')], [4, 'faster', say('Four times as fast')]];
const kbd = (k: string) => h('kbd', {}, k);

export class RealmHud {
  readonly el: HTMLElement;
  readonly column = new Column();
  readonly chronicle: Chronicle;
  readonly mini: MiniMap;
  /** How often the cards were dealt anew. */
  private turn = 0;
  private seen: readonly string[] = [];
  cards: { o: Offer; w: Worth }[] = [];
  /** Those who are about to go their own way, and what could set them apart. */
  parting: { place: number; list: { s: Sprout; w: Worth }[] } | null = null;
  private readonly kinds = h('div', { class: 'm-kinds', role: 'group', 'aria-label': say('Your species') });
  private readonly split = h('button', { type: 'button', class: 'm-split', title: say('Those who live in one place become a species of their own (S)') }, icon('fork'), h('span', {}, say('Split off')), kbd('S'));
  private readonly purse = h('div', { class: 'm-purse' });
  private readonly ring = h('i', { class: 'm-ring' }, h('b'));
  private readonly purseText = h('span');
  private readonly deck = h('div', { class: 'm-cards' });
  private readonly quest = h('section', { class: 'm-quest' });
  /** Room for whatever a match has to show. */
  readonly aside = h('div');
  private readonly law = h('div', { class: 'm-law', role: 'status' });
  private readonly spot = h('section', { class: 'm-spotcard' });
  private readonly powers = h('div', { class: 'm-powers', role: 'toolbar', 'aria-label': say('Powers') });
  private readonly shares = h('div', { class: 'm-shares', role: 'group', 'aria-label': say('How many go') });
  private readonly clock = h('div', { class: 'm-clock', role: 'group', 'aria-label': say('Speed of time') });
  private readonly alarms = h('div', { class: 'm-alarms' });
  private readonly wire = h('div', { class: 'm-wire', role: 'status' });
  private readonly cheer = h('div', { class: 'm-praise', role: 'status' });
  readonly coach = h('div', { class: 'm-coachline', role: 'status' });
  private readonly keys = new Map<string, string>();
  private wait = 0;
  private cheerLeft = 0;
  private lawLeft = 0;
  private lines: { el: HTMLElement; left: number; alarm?: true }[] = [];
  private r!: Realm;

  constructor(private readonly hooks: HudHooks) {
    this.chronicle = new Chronicle((t) => this.go(t));
    this.mini = new MiniMap((x, z) => hooks.fly(x, z));
    this.purse.append(this.ring, this.purseText);
    this.split.addEventListener('click', () => hooks.part());
    for (const [s, text, key] of SHARES) this.shares.append(h('button', { type: 'button', 'data-share': s, title: s === 1 ? say('Everybody goes when you send them ({key})', { key }) : say('{n}% go when you send them ({key})', { n: s * 100, key }), onclick: () => hooks.share(s) }, text));
    for (const [n, sign, text] of RATES) this.clock.append(h('button', { type: 'button', 'data-rate': n, 'aria-label': text, title: n ? text : say('{text} (Space). You can still give orders.', { text }), onclick: () => hooks.rate(n) }, icon(sign)));
    this.clock.append(h('button', { type: 'button', 'aria-label': say('Menu'), title: say('Menu (Esc)'), onclick: () => hooks.menu() }, icon('menu')));
    this.el = h('div', { class: 'rh' },
      h('div', { class: 'm-left' }, this.quest, this.aside, this.law),
      h('div', { class: 'm-mid' }, h('div', { class: 'm-top' }, this.chronicle.el, this.alarms, this.wire)),
      h('section', { class: 'm-deck' }, this.kinds, this.purse, this.deck,
        h('div', { class: 'm-row m-more' }, h('button', { type: 'button', class: 'plainlink', onclick: () => this.others() }, say('Other genes')), h('button', { type: 'button', class: 'plainlink', onclick: () => hooks.web() }, say('Web'), kbd('G')), h('button', { type: 'button', class: 'plainlink', onclick: () => hooks.tree() }, say('Tree'), kbd('T')))),
      h('div', { class: 'm-low' }, this.mini.el, this.spot),
      h('div', { class: 'm-tools' }, this.cheer, this.coach, h('div', { class: 'm-row' }, this.split, this.powers, this.shares)),
      this.clock);
  }

  begin(r: Realm): void {
    this.r = r;
    this.keys.clear();
    this.wait = 0;
    this.parting = null;
    const { year } = r;
    tintEra(year);
    this.column.set(year);
    this.chronicle.begin();
    this.chronicle.set(year);
    this.mini.begin(r, eraAt(year).color);
    this.lines = [];
    fill(this.wire);
    fill(this.alarms);
    this.hush();
    this.deal();
  }
  /** A mutation has turned up. */
  bump(): void {
    this.purse.classList.remove('bump');
    void this.purse.offsetWidth;
    this.purse.classList.add('bump');
  }
  /** Runs `draw` only when what it shows has changed: otherwise nobody could click on it. */
  private once(name: string, key: string, draw: () => void): void {
    if (this.keys.get(name) === key) return;
    this.keys.set(name, key);
    draw();
  }
  private go(t: Turn): void {
    this.hooks.fly(t.x, t.z, true);
  }

  // ── Genes ──────────────────────────────────────────────────────────────

  others(): void {
    if (this.parting) return this.stay();
    this.redeal(this.cards.map((q) => q.o.id));
  }
  /** Another hand of cards. `seen`: those that make room for them. */
  redeal(seen: readonly string[] = []): void {
    this.turn++;
    this.seen = seen;
    this.deal();
  }
  /** Those who live there choose what sets them apart. */
  part(place: number): void {
    const { r } = this, c = whose(r, place)!;
    this.parting = { place, list: sprouts(r, place).map((s) => ({ s, w: worthOf(r, c, s.id, s.run) })) };
    this.keys.delete('deck');
    this.hooks.light([]);
  }
  /** They stay what they are. */
  stay(): void {
    if (!this.parting) return;
    this.parting = null;
    this.keys.delete('deck');
    this.hooks.light([]);
  }
  /** The cards for how things are now. */
  deal(): void {
    const { r } = this, c = r.you;
    this.parting = null;
    this.cards = offers(c.run, this.turn, 3, this.seen).map((o) => ({ o, w: worthOf(r, c, o.id) }));
    this.keys.delete('deck');
    this.keys.delete('quest');
    this.hooks.light([]);
  }
  private drawParting(): void {
    const { r } = this, { place, list } = this.parting!, c = whose(r, place) ?? r.you, l = c.lineage, { points } = c.run;
    fill(this.deck,
      h('div', { class: 'm-part' }, h('h2', {}, say('What sets them apart?')), h('p', {}, say('The {n} in {place} become a species of their own, and you lead both.', { n: r.n[c.i]![place]!, place: the(r.places[place]!.name) }))),
      list.map(({ s, w }, i) => {
        const m = mutation(l, s.id), n = s.steps.length, can = points >= n, k = classOf(l, [s.id]);
        return h('button', {
          type: 'button', class: can ? 'm-gene can' : 'm-gene', style: { '--f': HUE[familyOf(l, s.id)] }, 'data-sprout': s.id, title: m.gain,
          onclick: () => this.hooks.branch(place, s), onpointerenter: () => this.hooks.light(w.opens), onpointerleave: () => this.hooks.light([]),
        },
          h('i', { class: 'm-bead' }, glyph(l, s.id)),
          h('span', { class: 'm-what' },
            h('b', {}, m.name),
            h('span', { class: 'm-fx' }, w.list.map((e) => h('em', { class: e.good ? 'good' : 'bad' }, e.text)), w.power ? h('em', { class: 'new' }, say('Power: {name}', { name: small(w.power) })) : null),
            w.opens.length ? h('small', {}, say('Opens {places}', { places: many(w.opens.length, 'more place') })) : null,
            k ? h('small', {}, say('Leads to: {what}', { what: small(k.becomes) })) : null,
            s.drops.length ? h('small', { class: 'cost' }, say(s.drops.length > 3 ? 'They give up: {genes} and {n} more' : 'They give up: {genes}', { genes: s.drops.slice(0, 3).map((g) => small(mutation(l, g).name)).join(', '), n: s.drops.length - 3 })) : null),
          price(n, points, can ? i + 1 : 0));
      }),
      h('button', { type: 'button', class: 'plainlink m-stay', onclick: () => this.stay() }, say('Stay one species'), kbd('Esc')));
  }
  private drawDeck(): void {
    this.deck.classList.toggle('m-parting', !!this.parting);
    if (this.parting) return this.drawParting();
    const { r, cards } = this, { run } = r.you, l = run.lineage, goal = goalAhead(run) ? WEB.spots.get(run.aim!)! : null, way = (t: Transition) => classTo(l, t.id)?.name ?? t.name;
    fill(this.deck, cards.map(({ o, w }, i) => {
      const m = mutation(l, o.id), can = run.points >= o.steps, ends = goal && !o.goal && !goalAhead({ ...run, genome: [...run.genome, o.id] });
      return h('button', {
        type: 'button', class: can ? 'm-gene can' : 'm-gene', style: { '--f': HUE[familyOf(l, o.id)] }, 'data-gene': o.id, title: m.gain,
        onclick: () => this.hooks.card(o), onpointerenter: () => this.hooks.light(w.opens), onpointerleave: () => this.hooks.light([]),
      },
        h('i', { class: 'm-bead' }, glyph(l, o.id)),
        h('span', { class: 'm-what' },
          h('b', {}, m.name),
          h('span', { class: 'm-fx' }, w.list.map((e) => h('em', { class: e.good ? 'good' : 'bad' }, e.text)), w.power ? h('em', { class: 'new' }, say('Power: {name}', { name: small(w.power) })) : null),
          w.opens.length ? h('small', {}, say('Opens {places}', { places: many(w.opens.length, 'more place') })) : null,
          w.later ? h('small', {}, say('{what}: no use here yet', { what: w.later })) : null,
          o.goal ? h('small', { class: 'goal' }, o.key === run.aim ? say('Your goal') : say('On the way to your goal: {goal}', { goal: nameOf(goal!) })) : null,
          o.to ? h('small', {}, say('Towards: {step}', { step: way(o.to) })) : null,
          ends ? h('small', { class: 'cost' }, say('Rules out your goal')) : null,
          o.closes.length ? h('small', { class: 'cost' }, say('Rules out: {steps}', { steps: o.closes.map(way).join(', ') })) : null),
        price(o.steps, run.points, can ? i + 1 : 0));
    }));
    if (!cards.length) fill(this.deck, h('p', { class: 'dim' }, say('Nothing left to take here. The next great step is what counts now.')));
  }

  // ── The way on ─────────────────────────────────────────────────────────

  private drawQuest(): void {
    const { r } = this, { run } = r.you, l = run.lineage, aim = aimOf(run), ready = readyRoads(run), g = r.gate;
    const bead = (id: string, done: boolean) => h('i', { class: done ? 'm-bead done' : 'm-bead', style: { '--f': HUE[familyOf(l, id)] }, title: mutation(l, id).name }, glyph(l, id));
    if (r.seat.done) {
      fill(this.quest, h('h2', {}, say('Your great step is done')), h('p', {}, say('Now the others have to take theirs. Until this habitat closes you can look around and spend your mutations.')),
        h('button', { type: 'button', class: 'go', onclick: () => this.hooks.web() }, say('Open the web of DNA')));
      return;
    }
    if (g) {
      const p = r.places[g.place]!;
      fill(this.quest, h('h2', {}, g.road.name),
        h('p', {}, say('Hold {place} with {n} of you, and nobody else there, for {secs} seconds in all.', { place: the(p.name), n: GATE.n, secs: GATE.secs })),
        h('div', { class: 'm-hold' }, h('span', {}, h('b', { class: 'm-count' }), ' ', say('of {n}', { n: GATE.n })), h('div', { class: 'track' }, h('i')), h('b', { class: 'm-secs' })),
        h('button', { type: 'button', class: 'quiet', onclick: () => this.hooks.fly(p.x, p.z, true) }, say('Show me')));
      return;
    }
    if (ready.length) {
      fill(this.quest, h('h2', {}, ready.length > 1 ? say('You can take a great step') : ready[0]!.name),
        h('p', {}, ready[0]!.how), ready.map((t) => h('button', { type: 'button', class: 'go', onclick: () => this.hooks.step(t) }, ready.length > 1 ? t.name : say('Begin'))));
      return;
    }
    if (!openRoads(run).length && !r.alone) {
      fill(this.quest, h('h2', {}, say('No great step is left')), h('p', {}, say('The genes of this species have ruled out all of them. When this habitat closes, you go on with relatives who have taken one.')));
      return;
    }
    if (!openRoads(run).length) {
      fill(this.quest, h('h2', {}, say('Your line stays what it is')), h('p', {}, say('Its genes have ruled out every great step. It can still live on for billions of years.')),
        h('button', { type: 'button', class: 'go', onclick: () => this.hooks.end() }, say('See what became of it')));
      return;
    }
    const roads = aim.road ? [aim.road] : [...openRoads(run)].sort((a, b) => Number(!!b.to) - Number(!!a.to)).slice(0, 3), cls = classOf(l, run.genome);
    fill(this.quest, h('h2', {}, aim.road ? aim.road.name : say('Where will your line go?')),
      h('p', {}, aim.road ? `${cls ? `${cls.name}: ${cls.text} ` : ''}${say('Genes for the next great step:')}` : say('Your genes decide. Each road needs its own:')),
      roads.map((t) => {
        const road = aimOf({ ...run }).road?.id === t.id ? aim.needs : needsOf(run, t);
        return h('div', { class: 'm-road' }, aim.road ? null : h('b', {}, classTo(l, t.id)?.name ?? t.name), h('span', { class: 'm-beads2' }, road.map((n) => bead(n.id, n.done))));
      }));
  }

  // ── A place ────────────────────────────────────────────────────────────

  private drawSpot(o: Orders): void {
    const { r } = this, i = o.over.place >= 0 ? o.over.place : o.places.size === 1 ? [...o.places][0]! : -1, p = r.places[i];
    if (!p || !r.known[i]) return this.once('spot', '', () => fill(this.spot));
    const me = whose(r, i) ?? r.you, n = r.clades.map((c) => r.n[c.i]![i]!), ours = r.our[i]!, load = Math.round(r.load(me.i, i)), room = Math.round(r.room[me.i]![i]!), several = r.line.length > 1, asks = Object.entries(r.asks(p)) as [Need, number][], turns = r.turns.list.filter((t) => t.places.includes(i) && t.state !== 'over');
    const key = [i, me.i, several, r.seen[i], r.told[i], ...n.map((k, c) => (r.seen[i] || r.mine(c) ? k : 0)), room, load, ...asks.map(([k, v]) => `${k}${v.toFixed(2)}${has(me.traits, k).toFixed(2)}`), ...turns.map((t) => t.id + t.state), r.you.run.places.length].join();
    this.once('spot', key, () => {
      const who: Child[] = r.clades.filter((c) => n[c.i] && (r.seen[i] || r.mine(c.i))).map((c) => h('b', { style: { color: sideOf(r, c.i).css } }, `${r.mine(c.i) && !several ? say('You') : c.name} ${n[c.i]}`));
      const full = say(room >= 1 ? (several ? 'Feeds {n} of the {name}' : 'Feeds {n} of you') : several ? 'Would not feed the {name}' : 'Would not feed you', { n: room, name: me.name });
      fill(this.spot,
        h('h2', {}, p.name),
        h('p', { class: 'm-whos' }, who.length ? who : r.seen[i] ? say('Nobody lives here') : r.other(r.told[i]!) ? say(r.clades[r.told[i]!]!.seat < 0 ? '{name} lived here when you last looked' : '{name} was here when you last looked', { name: r.clades[r.told[i]!]!.name }) : say('You cannot see it from where you are')),
        h('p', {}, ours && load > room + 1 ? h('span', { class: 'bad' }, say('{feeds}: {n} too many', { feeds: full, n: load - room })) : full),
        asks.filter(([k, v]) => v > 0.02 && (k !== 'heat' || v > 45)).map(([k, v]) => {
          const have = has(me.traits, k), ok = have >= v;
          return h('p', { class: ok ? 'good' : 'bad' }, say(several ? '{what}: needs {need}, they have {have}' : '{what}: needs {need}, you have {have}', { what: NEED[k].name, need: NEED[k].show(v), have: NEED[k].show(have) }));
        }),
        p.perk ? h('p', { class: 'm-perk' }, icon(PERK_SIGN[p.perk]), `${PERK[p.perk].name}. ${PERK[p.perk].text}`) : null,
        p.site && !r.you.run.places.includes(p.id) ? h('p', { class: 'm-gift' }, say('A landmark: settle here for 2 mutations')) : null,
        turns.map((t) => h('p', { style: { color: omenInk(t) } }, t.kind.name)),
        p.site ? h('p', { class: 'm-lore' }, p.site) : null);
    });
  }

  // ── News ───────────────────────────────────────────────────────────────

  /** One line of news. */
  note(text: string, ink = 'var(--soft)', secs = 5, act?: { label: string; run: () => void }): void {
    const el = h('div', { class: 'm-line', style: { '--f': ink } }, h('span', {}, text), act ? h('button', { type: 'button', onclick: act.run }, act.label) : null);
    this.wire.prepend(el);
    this.lines.unshift({ el, left: secs });
    // Never at the cost of a warning.
    for (const l of this.lines.filter((l) => !l.alarm).slice(3)) {
      l.el.remove();
      this.lines.splice(this.lines.indexOf(l), 1);
    }
  }
  /** Something the Earth is about to do. */
  alarm(t: Turn): void {
    const el = h('button', { type: 'button', class: 'm-alarm', style: { '--f': omenInk(t) }, 'data-turn': t.id, title: t.kind.note, onclick: () => this.go(t) },
      h('i', {}, icon(TURN_SIGN[t.kind.id] ?? 'about')), h('span', {}, h('b', {}, t.kind.name), h('small', {}, t.kind.text)));
    this.alarms.prepend(el);
    [...this.alarms.children].slice(2).forEach((e) => e.remove());
    this.lines.push({ el, left: 9, alarm: true });
  }
  /** A moment worth remembering. */
  celebrate(o: { sign: Node; name: string; text: string; ink: string }, secs = 4): void {
    fill(this.cheer, h('i', { style: { '--f': o.ink } }, o.sign), h('h2', {}, o.name), h('p', {}, o.text));
    this.cheer.classList.remove('on');
    void this.cheer.offsetWidth;
    this.cheer.classList.add('on');
    this.cheerLeft = secs;
  }
  /** Puts the card away. While the pointer rests on it, it would wait for ever otherwise. */
  private dismiss(): void {
    this.lawLeft = 0;
    this.law.replaceChildren();
  }
  /** Something has just happened to you that biologists have a name for. `n`: how many of them this line has seen. */
  explain(l: Law, n: number): void {
    fill(this.law, h('button', { type: 'button', title: say('Close'), onclick: () => this.dismiss() },
      h('i', {}, picture(l.sign)), h('span', {}, h('b', {}, l.name), h('em', {}, l.how)), h('p', {}, l.text), h('small', {}, say('One mutation for you. You have seen {n} of {all}, and the menu lists the others.', { n, all: LAWS.length }))));
    this.lawLeft = 9 + l.text.length / 16;
  }
  /** Still something to read there. */
  get explaining(): boolean {
    return this.lawLeft > 0;
  }
  hush(): void {
    this.cheerLeft = 0;
    this.cheer.classList.remove('on');
  }
  /** What to try next. Empty: nothing. */
  teach(text: string): void {
    this.once('coach', text, () => fill(this.coach, text ? h('p', {}, text) : null));
  }

  // ── Every picture ──────────────────────────────────────────────────────

  update(o: Orders, cam: MapCamera, time: number, real: number, s: { rate: number; share: Share }): void {
    const { r } = this, c = r.you;
    this.lines = this.lines.filter((l) => {
      if ((l.left -= real) > 0) return true;
      l.el.remove();
      return false;
    });
    if (this.cheerLeft > 0 && (this.cheerLeft -= real) <= 0) this.cheer.classList.remove('on');
    if (this.lawLeft > 0 && !this.law.matches(':hover') && (this.lawLeft -= real) <= 0) this.law.replaceChildren();
    this.ring.style.setProperty('--k', Math.min(1, c.due).toFixed(3));
    if ((this.wait -= real) > 0) return;
    this.wait = 0.08;
    this.chronicle.draw(r, time);
    this.mini.draw(r, cam, o, time);
    this.once('purse', String(c.run.points), () => {
      this.ring.querySelector('b')!.textContent = String(c.run.points);
      fill(this.purseText, say(c.run.points === 1 ? 'mutation to use' : 'mutations to use'));
      this.purse.classList.toggle('some', c.run.points > 0);
      // A gene that has just come within reach lights up.
      this.keys.delete('deck');
    });
    const { parting: q } = this;
    this.once('deck', q ? `${q.place}:${whose(r, q.place)?.run.points}:${r.our[q.place]}` : '1', () => this.drawDeck());
    this.drawKinds();
    const g = r.gate;
    this.once('quest', `${r.lead}:${c.run.genome.length}:${g?.place}:${g?.road.id}:${!!r.seat.done}`, () => this.drawQuest());
    if (g) {
      const n = r.n[r.lead]![g.place]!, q = this.quest;
      this.once('gate', `${r.lead}:${n}:${Math.floor(g.held * 10)}`, () => {
        q.querySelector('.m-count')!.textContent = String(Math.min(n, GATE.n));
        (q.querySelector('.track i') as HTMLElement).style.transform = `scaleX(${Math.min(1, g.held / GATE.secs)})`;
        q.querySelector('.m-secs')!.textContent = `${Math.ceil(GATE.secs - g.held)} s`;
      });
    }
    this.once('rate', String(s.rate), () => this.clock.querySelectorAll<HTMLElement>('[data-rate]').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.rate) === s.rate))));
    this.once('share', String(s.share), () => this.shares.querySelectorAll<HTMLElement>('button').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.share) === s.share))));
    // Some may live in a second place long before it is yours.
    const some = r.places.some((p) => !whyNot(r, p.i)), offer = some || (r.ours > 1 && r.line.length < SPECIES);
    this.once('split', `${offer}:${some}:${o.aiming?.id === 'split'}`, () => {
      this.split.hidden = !offer;
      this.split.classList.toggle('some', some);
      this.split.classList.toggle('aiming', o.aiming?.id === 'split');
    });
    this.once('powers', c.powers.map((p) => p.id).join(), () => fill(this.powers, c.powers.slice(0, 4).map((p, i) =>
      h('button', { type: 'button', 'data-power': p.id, title: p.text, onclick: () => this.hooks.power(i) }, h('i', { class: 'm-cool' }), icon(p.icon as Sign), h('span', {}, p.label), kbd(POWER_KEYS[i]!)))));
    c.powers.slice(0, 4).forEach((p, i) => {
      const b = this.powers.children[i] as HTMLElement | undefined, left = Math.max(0, (c.ready.get(p.id) ?? 0) - r.time);
      if (!b) return;
      b.style.setProperty('--k', (left / p.wait).toFixed(3));
      b.classList.toggle('wait', left > 0);
      b.classList.toggle('aiming', o.aiming?.id === p.id);
    });
    this.drawSpot(o);
  }
  /** Your species side by side, once there is more than one. */
  private drawKinds(): void {
    const { r } = this, list = r.line, n = list.map((c) => r.total(c.i));
    this.once('kinds', list.length > 1 ? list.map((c, k) => `${c.i}${c.name}${n[k]}${c.run.points}`).join() + r.lead : '', () => fill(this.kinds, list.length < 2 ? null : list.map((c, k) =>
      h('button', { type: 'button', 'data-kind': c.i, style: { '--f': sideOf(r, c.i).css }, 'aria-pressed': String(c.i === r.lead), title: say('{name}: {n} of them, {mutations} to use', { name: c.name, n: n[k]!, mutations: many(c.run.points, 'mutation') }), onclick: () => this.hooks.follow(c.i) },
        h('span', {}, c.name), h('b', {}, n[k]), c.run.points && c.i !== r.lead ? h('i', {}, c.run.points) : null))));
  }
  /** The genes have changed: the year moves on. */
  aged(): void {
    const { year } = this.r;
    this.column.set(year);
    this.chronicle.set(year);
    tintEra(year);
  }
}

/** What a gene costs, and which of it you have. */
const price = (n: number, has: number, key: number): HTMLElement =>
  h('span', { class: 'm-price', 'aria-label': many(n, 'mutation') }, key ? kbd(String(key)) : null, h('span', { class: 'm-pips', style: { '--row': String(n > 4 ? Math.ceil(Math.min(8, n) / 2) : 4) } }, Array.from({ length: Math.min(8, n) }, (_, k) => h('i', { class: k < has ? 'on' : '' }))));
const needsOf = (run: Run, t: Transition): { id: string; done: boolean }[] => pathTo(TREES[run.lineage], t.needs).map((id) => ({ id, done: run.genome.includes(id) }));
