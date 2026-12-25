/** Plays a player's side: in tests, behind the title, and where somebody is missing. */
import { offers } from '../offers';
import { aimOf, readyRoads } from '../run';
import { bodyOf, type Clade } from './clade';
import { think, threat, type Memory } from './mind';
import type { Realm } from './realm';
import { SPECIES, sprouts, whyNot } from './split';
import { fit } from './stats';

export interface Bot { m: Memory[]; wits: number; turn: number; cards: number; orders: number; /** It also makes species of its own, this many. */ kinds: number; parted: number; /** When it thinks about the next one. */ again: number }
export const bot = (wits = 3, kinds = 1): Bot => ({ m: [], wits, turn: 0, cards: 0, orders: 0, kinds, parted: 0, again: 0 });

/** One moment of its attention. It looks at the map every `wits` seconds, once for each of its species. */
export function play(r: Realm, b: Bot, dt: number, seat = r.me): void {
  if (r.over || r.seats[seat]!.done) return;
  for (const c of r.lineOf(seat)) {
    const m = (b.m[c.i] ??= { wait: 1, wish: null });
    if ((m.wait -= dt) > 0) continue;
    m.wait = b.wits;
    lead(r, b, c, m);
    if (r.over) return;
  }
}
function lead(r: Realm, b: Bot, c: Clade, m: Memory): void {
  const i = c.i, going = () => r.units.reduce((n, u) => n + Number(u.c === i && u.go), 0), before = going();
  think(r, c, m);
  if (going() > before) b.orders++;
  // A card towards the way on when there is one, otherwise the cheapest.
  const road = aimOf(c.run).road, ready = readyRoads(c.run).find((t) => t.to) ?? readyRoads(c.run)[0], gate = r.gates.get(i);
  // Alone there is more ground to gather a crowd on.
  if (ready && !gate && r.held(i) >= (r.alone ? 5 : 2) && r.total(i) >= (r.alone ? 60 : 34)) r.open(ready, i);
  const list = offers(c.run, b.turn), want = list.find((o) => o.to && (o.to.to || road)) ?? list[0];
  const pick = want && want.steps <= c.run.points ? want : want && want.steps > 5 ? list.find((o) => o.steps <= c.run.points && o.steps <= 2) : null;
  if (pick && r.mutate(c, pick.id)) {
    b.cards++;
    b.turn++;
  }
  if (gate && r.n[i]![gate.place]! + r.coming[i]![gate.place]! < 26) {
    // Those who are needed at home stay there.
    const one = r.might(i, 1), g = r.places[gate.place]!, near = r.places.filter((p) => p !== g && r.n[i]![p.i]! > 7 + (1.3 * threat(r, i, p.i)) / one).sort((x, y) => r.apart(x, g) - r.apart(y, g)).slice(0, 2);
    if (near.reduce((n, p) => n + r.n[i]![p.i]! * 0.55, 0) > (1.3 * threat(r, i, g.i)) / one) for (const p of near) r.send(i, { places: [p.i] }, g.i, 0.55);
  }
  if (r.time >= b.again && r.lineOf(c.seat).length < Math.min(SPECIES, b.kinds) && r.held(i) >= 4) {
    // Those furthest from the rest go their own way, where nobody is after them and the new species can live.
    const at = r.places.filter((p) => r.n[i]![p.i] && !whyNot(r, p.i, c.seat) && r.might(i, r.n[i]![p.i]!) > threat(r, i, p.i)).sort((x, y) => r.n[i]![y.i]! - r.n[i]![x.i]!)[1] ?? null;
    const s = at && sprouts(r, at.i, 3, c.seat).find((q) => q.steps.length <= c.run.points && fit(r.asks(at), bodyOf(q.run)) > 0.6);
    b.again = r.time + (at && s && r.branch(at.i, s, c.seat) ? 60 : 10);
    if (b.again > r.time + 10) b.parted++;
  }
}
