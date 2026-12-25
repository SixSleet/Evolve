/** What a rival species does next. It plays by the same rules as you, and it attacks whoever is weakest, not you in particular. */
import type { Clade } from './clade';
import type { Realm } from './realm';

export interface Memory {
  /** Seconds until it thinks again. */
  wait: number;
  /** The gene it saves up for. */
  wish: string | null;
}

/** Enemies that live in a place or are on their way there, as strength. */
export function threat(r: Realm, c: number, p: number, there = true): number {
  let s = 0;
  for (const o of r.clades) if (r.foes(o.i, c) && !o.gone) s += r.might(o.i, (there ? r.n[o.i]![p]! : 0) + (o.side === 'wild' ? 0 : r.coming[o.i]![p]!));
  return s;
}

export function think(r: Realm, c: Clade, _m: Memory): void {
  const { boldness } = r.level, own = r.places.filter((p) => r.n[c.i]![p.i]! > 0), one = r.might(c.i, 1);
  if (!own.length) return;
  const n = (p: number) => r.n[c.i]![p]!, room = (p: number) => r.room[c.i]![p]!;
  const danger = own.map((p) => threat(r, c.i, p.i) / one);
  const doom = (p: number) => {
    const t = r.turns.threatens(p);
    return !!t && (!!t.kind.harm || !!t.kind.virus) && t.at - r.time < 9;
  };

  // Help where it is needed, or leave while there is time.
  own.forEach((p, k) => {
    // Some see a disaster coming, some do not.
    if (doom(p.i) && r.rng.chance(0.3 + 0.3 * boldness)) {
      const safe = r.places.filter((q) => q !== p && !doom(q.i) && r.owner[q.i] === c.i).sort((a, b) => r.apart(a, p) - r.apart(b, p))[0];
      if (safe) r.send(c.i, { places: [p.i] }, safe.i, 0.8);
      return;
    }
    if (danger[k]! <= n(p.i) * 1.1 || r.coming[c.i]![p.i]! > danger[k]!) return;
    const near = own.filter((q, j) => q !== p && danger[j]! < n(q.i) * 0.5).sort((a, b) => r.apart(a, p) - r.apart(b, p))[0];
    if (near && r.apart(near, p) < 80 && n(near.i) * 0.6 + n(p.i) > danger[k]!) r.send(c.i, { places: [near.i] }, p.i, 0.6);
    else if (near && danger[k]! > n(p.i) * 2.4 && r.rng.chance(0.5)) r.send(c.i, { places: [p.i] }, near.i, 1);
  });

  // Powers, where they do most.
  for (const w of c.powers) {
    if ((c.ready.get(w.id) ?? 0) > r.time) continue;
    const hard = own.find((p, k) => n(p.i) > 5 && danger[k]! > n(p.i) * 0.6 && r.clades.some((o) => r.foes(o.i, c.i) && r.n[o.i]![p.i]! > 3));
    if (w.kind === 'poison' || w.kind === 'strike' || w.kind === 'hold') {
      const doomed = w.kind === 'hold' ? own.find((p) => r.turns.threatens(p.i)?.state === 'on' && r.turns.threatens(p.i)!.kind.harm) : undefined;
      if (hard || doomed) r.use(c, w.id, (doomed ?? hard)!.i);
    } else if (w.kind === 'feed') r.use(c, w.id, [...own].sort((a, b) => room(b.i) - n(b.i) - room(a.i) + n(a.i))[0]!.i);
    else if (w.kind === 'rush') {
      if (r.units.some((u) => u.c === c.i && u.go && u.at >= 0 && r.owner[u.at] !== c.i)) r.use(c, w.id);
    } else if (w.kind === 'shoal' && hard) r.use(c, w.id);
  }

  // Those who can be spared.
  const spare = own.map((p, k) => ({ p, n: Math.max(0, n(p.i) - Math.max(3, danger[k]! * 1.2, room(p.i) * (c.temper === 'hoarder' ? 0.45 : 0.28))) })).filter((s) => s.n >= 3);
  if (!spare.length) return;
  // Your own great step, and those that others are about to take.
  const hubs = [...r.gates].filter(([o]) => o === c.i || r.foes(o, c.i)).map(([, g]) => g.place);
  // Whoever holds almost everything makes enemies.
  const wide = (o: Clade) => (o.seat < 0 ? r.held(o.i) : r.oursOf(o.seat)), big = r.clades.filter((o) => o.side !== 'wild' && r.foes(o.i, c.i) && wide(o) > r.places.length * 0.42).map((o) => o.i);
  let best: { q: number; from: typeof spare; need: number } | null = null, top = 0;
  for (const q of r.places) {
    if (r.owner[q.i] === c.i && n(q.i) > 0) continue;
    if (r.coming[c.i]![q.i]! > 0 && r.n[c.i]![q.i]! + r.coming[c.i]![q.i]! > threat(r, c.i, q.i) / one) continue;
    if (r.time < r.level.peace && r.clades[r.owner[q.i]!]?.side === 'player') continue;
    // Species of the same player leave each other's places alone.
    if (r.owner[q.i]! >= 0 && r.owner[q.i] !== c.i && !r.foes(r.owner[q.i]!, c.i)) continue;
    const gain = room(q.i) * (q.perk ? 1.35 : 1);
    if ((gain < 5 && !hubs.includes(q.i)) || doom(q.i)) continue;
    const foe = r.owner[q.i]!, there = threat(r, c.i, q.i) / one;
    const from = spare.slice().sort((a, b) => r.apart(a.p, q) - r.apart(b.p, q)).filter((s) => r.apart(s.p, q) < 115);
    // They keep multiplying while you are on your way.
    const need = there * (foe >= 0 ? 1.55 / Math.sqrt(boldness) : 1.35) + 3;
    let sum = 0;
    const team = from.filter((s) => (sum < need ? ((sum += s.n), true) : false));
    if (sum < need || !team.length) continue;
    const way = r.apart(team[0]!.p, q), raid = foe < 0 ? (c.temper === 'raider' ? 0.8 : 1.25) : (c.temper === 'raider' ? 1.5 : 0.85) * boldness;
    const score = ((gain * raid) / (need + 7) / (1 + way / 60)) * (hubs.includes(q.i) ? 3 : 1) * (big.includes(foe) ? 1.35 : 1) * r.rng.range(0.8, 1.2);
    if (score > top) [top, best] = [score, { q: q.i, from: team, need }];
  }
  if (best && top > 0.18) {
    for (const s of best.from) r.send(c.i, { places: [s.p.i] }, best.q, Math.min(1, s.n / n(s.p.i)));
    return;
  }
  // Nothing to win right now: fill up what is half empty.
  const full = spare.filter((s) => n(s.p.i) > room(s.p.i) * 0.7).sort((a, b) => b.n - a.n)[0];
  const thin = own.filter((p) => n(p.i) + r.coming[c.i]![p.i]! < room(p.i) * 0.45).sort((a, b) => room(b.i) - room(a.i))[0];
  if (full && thin && full.p !== thin) r.send(c.i, { places: [full.p.i] }, thin.i, Math.min(1, full.n / n(full.p.i)) * 0.7);
}
