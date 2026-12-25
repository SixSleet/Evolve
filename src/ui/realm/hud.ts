/** Everything around the map: genes to choose from, where the line is heading, what goes on, and the clock. */
import type { Orders, Share } from '../../game/orders';
import { classOf, classTo } from '../../sim/classes';
import { pathTo } from '../../sim/genome';
import { familyOf } from '../../sim/heritage';
import type { Transition } from '../../sim/lineages';
import { goalAhead, offers, type Offer } from '../../sim/offers';
import { aimOf, mutation, openRoads, readyRoads, yearOf, type Run } from '../../sim/run';
import { inText, PERK } from '../../sim/realm/places';
import { GATE, type Realm } from '../../sim/realm/realm';
import { has, NEED, type Need } from '../../sim/realm/stats';
import type { Turn } from '../../sim/realm/turns';
import { TREES } from '../../sim/trees';
import type { MapCamera } from '../../view/realm/map-camera';
import { SIDES } from '../../view/realm/sides';
import { fill, h, type Child } from '../dom';
import { glyph } from '../glyphs';
import { icon, type Sign } from '../icons';
import { HUE } from '../line';
import { Column, eraAt, tintEra } from '../time';
import { nameOf } from '../web/screen';
import { many } from '../web/words';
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
}
export const POWER_KEYS = ['Q', 'W', 'E', 'R'];
const SHARES: [Share, string, string][] = [[0.25, '¼', 'Z'], [0.5, '½', 'X'], [1, 'All', 'C']];
const RATES: [number, Sign, string][] = [[0, 'pause', 'Stop time'], [1, 'play', 'Normal speed'], [2, 'fast', 'Twice as fast'], [4, 'faster', 'Four times as fast']];
const kbd = (k: string) => h('kbd', {}, k);

export class RealmHud {
  readonly el: HTMLElement;
  readonly column = new Column();
  readonly chronicle: Chronicle;
  readonly mini: MiniMap;
  /** How often the cards were dealt anew. */
  turn = 0;
  cards: { o: Offer; w: Worth }[] = [];
  private readonly purse = h('div', { class: 'm-purse' });
  private readonly ring = h('i', { class: 'm-ring' }, h('b'));
  private readonly purseText = h('span');
  private readonly deck = h('div', { class: 'm-cards' });
  private readonly quest = h('section', { class: 'm-quest' });
  private readonly spot = h('section', { class: 'm-spotcard' });
  private readonly powers = h('div', { class: 'm-powers', role: 'toolbar', 'aria-label': 'Powers' });
  private readonly shares = h('div', { class: 'm-shares', role: 'group', 'aria-label': 'How many go' });
  private readonly clock = h('div', { class: 'm-clock', role: 'group', 'aria-label': 'Speed of time' });
  private readonly alarms = h('div', { class: 'm-alarms' });
  private readonly wire = h('div', { class: 'm-wire', role: 'status' });
  private readonly cheer = h('div', { class: 'm-praise', role: 'status' });
  readonly coach = h('div', { class: 'm-coachline', role: 'status' });
  private readonly keys = new Map<string, string>();
  private wait = 0;
  private cheerLeft = 0;
  private lines: { el: HTMLElement; left: number; alarm?: true }[] = [];
  private r!: Realm;

  constructor(private readonly hooks: HudHooks) {
    this.chronicle = new Chronicle((t) => this.go(t));
    this.mini = new MiniMap((x, z) => hooks.fly(x, z));
    this.purse.append(this.ring, this.purseText);
    for (const [s, text, key] of SHARES) this.shares.append(h('button', { type: 'button', 'data-share': s, title: `${s === 1 ? 'Everybody goes' : `${s * 100}% go`} when you send them (${key})`, onclick: () => hooks.share(s) }, text));
    for (const [n, sign, text] of RATES) this.clock.append(h('button', { type: 'button', 'data-rate': n, 'aria-label': text, title: n ? text : `${text} (Space). You can still give orders.`, onclick: () => hooks.rate(n) }, icon(sign)));
    this.clock.append(h('button', { type: 'button', 'aria-label': 'Menu', title: 'Menu (Esc)', onclick: () => hooks.menu() }, icon('menu')));
    this.el = h('div', { class: 'rh' },
      h('div', { class: 'm-left' }, this.quest),
      h('div', { class: 'm-mid' }, h('div', { class: 'm-top' }, this.chronicle.el, this.alarms, this.wire), this.cheer),
      h('section', { class: 'm-deck' }, this.purse, this.deck,
        h('div', { class: 'm-row' }, h('button', { type: 'button', class: 'plainlink', onclick: () => this.others() }, 'Other genes'), h('button', { type: 'button', class: 'plainlink', onclick: () => hooks.web() }, 'Whole web', kbd('G')))),
      h('div', { class: 'm-low' }, this.mini.el, this.spot),
      h('div', { class: 'm-tools' }, this.coach, h('div', { class: 'm-row' }, this.powers, this.shares)),
      this.clock);
  }

  begin(r: Realm): void {
    this.r = r;
    this.keys.clear();
    this.wait = 0;
    const year = yearOf(r.you.run);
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
    this.turn++;
    this.deal();
  }
  /** New cards: after a mutation, or when the player wants others. */
  deal(): void {
    const { r } = this, c = r.you;
    this.cards = offers(c.run, this.turn).map((o) => ({ o, w: worthOf(r, c, o.id) }));
    this.keys.delete('deck');
    this.keys.delete('quest');
    this.hooks.light([]);
  }
  private drawDeck(): void {
    const { r, cards } = this, { run } = r.you, l = run.lineage, goal = goalAhead(run) ? WEB.spots.get(run.aim!)! : null;
    fill(this.deck, cards.map(({ o, w }, i) => {
      const m = mutation(l, o.id), can = run.points >= o.steps, ends = goal && !o.goal && !goalAhead({ ...run, genome: [...run.genome, o.id] });
      return h('button', {
        type: 'button', class: can ? 'm-gene can' : 'm-gene', style: { '--f': HUE[familyOf(l, o.id)] }, 'data-gene': o.id, title: m.gain,
        onclick: () => this.hooks.card(o), onpointerenter: () => this.hooks.light(w.opens), onpointerleave: () => this.hooks.light([]),
      },
        h('i', { class: 'm-bead' }, glyph(l, o.id)),
        h('span', { class: 'm-what' },
          h('b', {}, m.name),
          h('span', { class: 'm-fx' }, w.list.map((e) => h('em', { class: e.good ? 'good' : 'bad' }, e.text)), w.power ? h('em', { class: 'new' }, `Power: ${w.power.toLowerCase()}`) : null),
          w.opens.length ? h('small', {}, `Opens ${many(w.opens.length, 'more place')}`) : null,
          w.later ? h('small', {}, `${w.later}: no use here yet`) : null,
          o.goal ? h('small', { class: 'goal' }, o.key === run.aim ? 'Your goal' : `On the way to your goal: ${nameOf(goal!)}`) : null,
          o.to ? h('small', {}, `Towards: ${o.to.name.toLowerCase()}`) : null,
          ends ? h('small', { class: 'cost' }, 'Rules out your goal') : null,
          o.closes.length ? h('small', { class: 'cost' }, `Rules out: ${o.closes.map((t) => t.name.toLowerCase()).join(', ')}`) : null),
        h('span', { class: 'm-price', 'aria-label': many(o.steps, 'mutation') }, can ? kbd(String(i + 1)) : null, h('span', { class: 'm-pips', style: { '--row': String(o.steps > 4 ? Math.ceil(Math.min(8, o.steps) / 2) : 4) } }, Array.from({ length: Math.min(8, o.steps) }, (_, k) => h('i', { class: k < run.points ? 'on' : '' })))));
    }));
    if (!cards.length) fill(this.deck, h('p', { class: 'dim' }, 'Nothing left to take here. The next great step is what counts now.'));
  }

  // ── The way on ─────────────────────────────────────────────────────────

  private drawQuest(): void {
    const { r } = this, { run } = r.you, l = run.lineage, aim = aimOf(run), ready = readyRoads(run), g = r.gate;
    const bead = (id: string, done: boolean) => h('i', { class: done ? 'm-bead done' : 'm-bead', style: { '--f': HUE[familyOf(l, id)] }, title: mutation(l, id).name }, glyph(l, id));
    if (g) {
      const p = r.places[g.place]!;
      fill(this.quest, h('h2', {}, g.road.name),
        h('p', {}, `Hold ${inText(p.name)} with ${GATE.n} of you, and nobody else there, for ${GATE.secs} seconds in all.`),
        h('div', { class: 'm-hold' }, h('span', {}, h('b', { class: 'm-count' }), ` of ${GATE.n}`), h('div', { class: 'track' }, h('i')), h('b', { class: 'm-secs' })),
        h('button', { type: 'button', class: 'quiet', onclick: () => this.hooks.fly(p.x, p.z, true) }, 'Show me'));
      return;
    }
    if (ready.length) {
      fill(this.quest, h('h2', {}, ready.length > 1 ? 'You can take a great step' : ready[0]!.name),
        h('p', {}, ready[0]!.how), ready.map((t) => h('button', { type: 'button', class: 'go', onclick: () => this.hooks.step(t) }, ready.length > 1 ? t.name : 'Begin')));
      return;
    }
    if (!openRoads(run).length) {
      fill(this.quest, h('h2', {}, 'Your line stays what it is'), h('p', {}, 'Its genes have ruled out every great step. It can still live on for billions of years.'),
        h('button', { type: 'button', class: 'go', onclick: () => this.hooks.end() }, 'See what became of it'));
      return;
    }
    const roads = aim.road ? [aim.road] : [...openRoads(run)].sort((a, b) => Number(!!b.to) - Number(!!a.to)).slice(0, 3), cls = classOf(l, run.genome);
    fill(this.quest, h('h2', {}, aim.road ? aim.road.name : 'Where will your line go?'),
      h('p', {}, aim.road ? `${cls ? `${cls.name}: ${cls.text} ` : ''}Genes for the next great step:` : 'Your genes decide. Each road needs its own:'),
      roads.map((t) => {
        const road = aimOf({ ...run }).road?.id === t.id ? aim.needs : needsOf(run, t);
        return h('div', { class: 'm-road' }, aim.road ? null : h('b', {}, classTo(l, t.id)?.name ?? t.name), h('span', { class: 'm-beads2' }, road.map((n) => bead(n.id, n.done))));
      }));
  }

  // ── A place ────────────────────────────────────────────────────────────

  private drawSpot(o: Orders): void {
    const { r } = this, i = o.over.place >= 0 ? o.over.place : o.places.size === 1 ? [...o.places][0]! : -1, p = r.places[i];
    if (!p || !r.known[i]) return this.once('spot', '', () => fill(this.spot));
    const n = r.clades.map((c) => r.n[c.i]![i]!), room = Math.round(r.room[0]![i]!), asks = Object.entries(r.asks(p)) as [Need, number][], turns = r.turns.list.filter((t) => t.places.includes(i) && t.state !== 'over');
    const key = [i, r.seen[i], r.told[i], ...(r.seen[i] ? n : [n[0]]), room, ...asks.map(([k, v]) => `${k}${v.toFixed(2)}${has(r.you.traits, k).toFixed(2)}`), ...turns.map((t) => t.id + t.state), r.you.run.places.length].join();
    this.once('spot', key, () => {
      const who: Child[] = r.clades.filter((c) => n[c.i] && (r.seen[i] || !c.i)).map((c) => h('b', { style: { color: SIDES[c.i]!.css } }, c.i ? `${c.name} ${n[c.i]}` : `You ${n[0]}`));
      const mine = !!n[0], full = room >= 1 ? `Feeds ${room} of you` : 'Would not feed you';
      fill(this.spot,
        h('h2', {}, p.name),
        h('p', { class: 'm-whos' }, who.length ? who : r.seen[i] ? 'Nobody lives here' : r.told[i]! > 0 ? `${r.clades[r.told[i]!]!.name} lived here when you last looked` : 'You cannot see it from where you are'),
        h('p', {}, mine && n[0]! > room + 1 ? h('span', { class: 'bad' }, `${full}: ${n[0]! - room} too many`) : full),
        asks.filter(([k, v]) => v > 0.02 && (k !== 'heat' || v > 45)).map(([k, v]) => {
          const have = has(r.you.traits, k), ok = have >= v;
          return h('p', { class: ok ? 'good' : 'bad' }, `${NEED[k].name}: needs ${NEED[k].show(v)}, you have ${NEED[k].show(have)}`);
        }),
        p.perk ? h('p', { class: 'm-perk' }, icon(PERK_SIGN[p.perk]), `${PERK[p.perk].name}. ${PERK[p.perk].text}`) : null,
        p.site && !r.you.run.places.includes(p.id) ? h('p', { class: 'm-gift' }, 'A landmark: 2 mutations for you if you settle here first') : null,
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
    this.ring.style.setProperty('--k', Math.min(1, c.due).toFixed(3));
    if ((this.wait -= real) > 0) return;
    this.wait = 0.08;
    this.chronicle.draw(r, time);
    this.mini.draw(r, cam, o, time);
    this.once('purse', String(c.run.points), () => {
      this.ring.querySelector('b')!.textContent = String(c.run.points);
      fill(this.purseText, c.run.points === 1 ? 'mutation to use' : 'mutations to use');
      this.purse.classList.toggle('some', c.run.points > 0);
      // A gene that has just come within reach lights up.
      this.keys.delete('deck');
    });
    this.once('deck', '1', () => this.drawDeck());
    const g = r.gate;
    this.once('quest', `${c.run.genome.length}:${g?.place}:${g?.road.id}`, () => this.drawQuest());
    if (g) {
      const n = r.n[0]![g.place]!, q = this.quest;
      this.once('gate', `${n}:${Math.floor(g.held * 10)}`, () => {
        q.querySelector('.m-count')!.textContent = String(Math.min(n, GATE.n));
        (q.querySelector('.track i') as HTMLElement).style.transform = `scaleX(${Math.min(1, g.held / GATE.secs)})`;
        q.querySelector('.m-secs')!.textContent = `${Math.ceil(GATE.secs - g.held)} s`;
      });
    }
    this.once('rate', String(s.rate), () => this.clock.querySelectorAll<HTMLElement>('[data-rate]').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.rate) === s.rate))));
    this.once('share', String(s.share), () => this.shares.querySelectorAll<HTMLElement>('button').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.share) === s.share))));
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
  /** The genes have changed: the year moves on. */
  aged(): void {
    const year = yearOf(this.r.you.run);
    this.column.set(year);
    this.chronicle.set(year);
    tintEra(year);
  }
}

const needsOf = (run: Run, t: Transition): { id: string; done: boolean }[] => pathTo(TREES[run.lineage], t.needs).map((id) => ({ id, done: run.genome.includes(id) }));
