/** Plays your side, for tests: how long a habitat takes, how often it is lost, how much there is to decide. */
import { offers } from '../offers';
import { aimOf, readyRoads } from '../run';
import { think, threat, type Memory } from './mind';
import type { Realm } from './realm';

export interface Bot { m: Memory; wits: number; turn: number; cards: number; orders: number }
export const bot = (wits = 3): Bot => ({ m: { wait: 1, wish: null }, wits, turn: 0, cards: 0, orders: 0 });

/** One moment of its attention. It looks at the map every `wits` seconds. */
export function play(r: Realm, b: Bot, dt: number): void {
  if (r.over || (b.m.wait -= dt) > 0) return;
  b.m.wait = b.wits;
  const c = r.you, before = r.units.reduce((n, u) => n + Number(u.c === 0 && u.go), 0);
  think(r, c, b.m);
  if (r.units.reduce((n, u) => n + Number(u.c === 0 && u.go), 0) > before) b.orders++;
  // A card towards the way on when there is one, otherwise the cheapest.
  const road = aimOf(c.run).road, ready = readyRoads(c.run).find((t) => t.to) ?? readyRoads(c.run)[0];
  if (ready && !r.gate && r.held(0) >= 5 && r.total(0) >= 60) r.open(ready);
  const list = offers(c.run, b.turn), want = list.find((o) => o.to && (o.to.to || road)) ?? list[0];
  const pick = want && want.steps <= c.run.points ? want : want && want.steps > 5 ? list.find((o) => o.steps <= c.run.points && o.steps <= 2) : null;
  if (pick && r.mutate(c, pick.id)) {
    b.cards++;
    b.turn++;
  }
  if (r.gate && r.n[0]![r.gate.place]! + r.coming[0]![r.gate.place]! < 26) {
    // Those who are needed at home stay there.
    const one = r.might(0, 1), g = r.places[r.gate.place]!, near = r.places.filter((p) => p !== g && r.n[0]![p.i]! > 7 + (1.3 * threat(r, 0, p.i)) / one).sort((x, y) => r.apart(x, g) - r.apart(y, g)).slice(0, 2);
    if (near.reduce((n, p) => n + r.n[0]![p.i]! * 0.55, 0) > (1.3 * threat(r, 0, g.i)) / one) for (const p of near) r.send(0, { places: [p.i] }, g.i, 0.55);
  }
}
