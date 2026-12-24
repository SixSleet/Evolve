import { describe, expect, it } from 'vitest';
import { wrap } from '../../src/sim/layout';
import { LINEAGE_LIST, LINEAGES } from '../../src/sim/lineages';
import { bot, play } from '../../src/sim/realm/bot';
import { chances, SPOTS, STEP_AT } from '../../src/sim/realm/places';
import { DOUBLING, GATE, MOST, PACE, SPLIT } from '../../src/sim/realm/realm';
import { FIND } from '../../src/sim/run';
import { PLACES } from '../../src/sim/sites';
import type { LineageId } from '../../src/sim/trees';
import { count, home, live, make, next, put, STEP } from './realm';

const IDS = LINEAGE_LIST.map((l) => l.id);

describe.each(IDS)('the map for %s', (id) => {
  const maps = Array.from({ length: 12 }, (_, k) => make(id, { seed: k + 1 }));

  it('has as many places as it should, with names of their own and room between them', () => {
    for (const r of maps) {
      expect(r.places).toHaveLength(SPOTS);
      expect(new Set(r.places.map((p) => p.name)).size).toBe(SPOTS);
      for (const a of r.places) for (const b of r.places) if (a !== b) expect(r.apart(a, b), `${a.name}, ${b.name}`).toBeGreaterThan(a.r + b.r + 8);
    }
  });
  it('has every landmark of its time, with its story', () => {
    for (const r of maps) {
      const sites = r.places.filter((p) => p.site);
      expect(sites.map((p) => p.id).sort()).toEqual(PLACES[r.stage.id].map((p) => p.id).sort());
      for (const s of sites) expect(s.site!.length, s.name).toBeGreaterThan(60);
    }
  });
  it('gives you a good start: a home that feeds you, and two places next to it to go to', () => {
    for (const r of maps) {
      const p = r.places[home(r)]!;
      expect(chances(p, r.places, r.you.traits, r.you.green, r.size), `${p.name} in ${r.you.run.seed}`).toBe(1);
      expect(r.known.filter(Boolean).length).toBeGreaterThanOrEqual(2);
      expect(count(r, 0, p.i)).toBe(14);
    }
  });
  it('keeps the others at a distance', () => {
    for (const r of maps) for (const c of r.clades) if (c.side === 'rival') {
      const p = r.places[home(r, c.i)]!;
      expect(r.apart(p, r.places[home(r)]!), c.name).toBeGreaterThan(36);
      expect(r.fits[c.i]![p.i]!, c.name).toBeGreaterThan(0.5);
    }
  });
  it('has nothing standing about where somebody lives', () => {
    for (const r of maps) for (const q of r.layout.rocks) for (const p of r.places) {
      if (p.site || r.layout.sites.some((s) => r.apart(s, q) < s.r)) continue;
      expect(r.apart(p, q), `${q.kind} in ${p.name}`).toBeGreaterThan(p.r - 0.01);
    }
  });
  it('is the same one again for the same line', () => {
    const [a, b] = [make(id, { seed: 3 }), make(id, { seed: 3 })];
    expect(b.places).toEqual(a.places);
    // Whatever it has learnt since: a saved habitat is built anew from the line.
    const later = make(id, { seed: 3, run: { points: 9, genome: [LINEAGES[id].transitions[0]!.needs[0]!], born: 0 } });
    expect(later.places).toEqual(a.places);
  });
});

it('the grove is another one before there were trees', () => {
  const name = (l: LineageId) => make(l).places.find((p) => p.id === 'grove')!.name;
  expect(name('arachnid')).toBe('The Prototaxites grove');
  expect(name('tetrapod')).toBe('The old grove');
});

describe('a species', () => {
  it('doubles in the time it says while there is room', () => {
    const r = make('luca', { quiet: true }), at = home(r);
    r.room[0]![at] = 5000;
    put(r, at, 0, 40);
    live(r, DOUBLING);
    expect(r.total(0)).toBeGreaterThan(74);
    expect(r.total(0)).toBeLessThan(86);
  });
  it('stops growing when its place is full, and starves back to that when there are too many', () => {
    const r = make('luca', { quiet: true }), at = home(r), room = r.room[0]![at]!;
    live(r, 60);
    expect(Math.abs(r.total(0) - room)).toBeLessThan(2);
    put(r, at, 0, 60);
    const seen = live(r, 60);
    expect(seen.filter((n) => n.t === 'starved').length).toBeGreaterThan(20);
    expect(Math.abs(r.total(0) - room)).toBeLessThan(3);
  });
  it('sends as many as it is told to, and the weak stay', () => {
    const r = make('luca', { quiet: true }), at = home(r), to = next(r, at);
    for (const [share, went] of [[0.25, 5], [0.5, 10], [1, 20]] as const) {
      const all = put(r, at, 0, 20);
      all.forEach((u, i) => (u.hp = 0.2 + i * 0.04));
      expect(r.send(0, { places: [at] }, to, share)).toBe(went);
      expect(Math.min(...r.units.filter((u) => u.go).map((u) => u.hp))).toBeGreaterThanOrEqual(Math.max(0, ...all.filter((u) => !u.go).map((u) => u.hp)));
      r.units.splice(0, Infinity, ...r.units.filter((u) => !u.go));
    }
    // One alone goes, whatever the share.
    put(r, at, 0, 1);
    expect(r.send(0, { places: [at] }, to, 0.25)).toBe(1);
  });
  it('gets there in good time and takes what nobody holds', () => {
    const r = make('luca', { quiet: true }), at = home(r), to = next(r, at, (i) => r.fits[0]![i]! > 0.9);
    r.units.splice(0, Infinity, ...r.units.filter((u) => u.at !== to));
    r.owner[to] = -1;
    r.send(0, { places: [at] }, to, 0.5);
    const way = r.apart(r.places[at]!, r.places[to]!) / PACE, seen = live(r, way + 4);
    expect(r.owner[to]).toBe(0);
    expect(seen).toContainEqual(expect.objectContaining({ t: 'took', place: to, by: 0 }));
    expect(count(r, 0, to)).toBeGreaterThanOrEqual(6);
  });
  it('camps in the open where it is sent, and does not last there', () => {
    const r = make('luca', { quiet: true }), at = home(r), p = r.places[at]!;
    const n = r.send(0, { places: [at] }, { x: p.x + 21, z: p.z }, 0.5);
    live(r, 12);
    const out = r.units.filter((u) => u.at < 0);
    expect(out).toHaveLength(n);
    for (const u of out) expect(Math.abs(wrap(u.x - p.x - 21, r.size))).toBeLessThan(6);
    live(r, 90);
    expect(r.units.filter((u) => u.at < 0)).toHaveLength(0);
  });
  it('dies where it cannot live, and says how well a place suits it', () => {
    const r = make('luca', { quiet: true }), hot = r.places.reduce((a, b) => ((b.asks.heat ?? 0) > (a.asks.heat ?? 0) ? b : a)).i;
    expect(r.fits[0]![hot]!).toBeLessThan(0);
    put(r, hot, 0, 20);
    live(r, 25);
    expect(count(r, 0, hot)).toBe(0);
  });
  it('gets two mutations for the first landmark of its kind it settles, but only once', () => {
    const r = make('luca', { quiet: true }), site = r.places.find((p) => p.site)!, points = () => r.you.run.points;
    const take = () => {
      r.owner[site.i] = -1;
      put(r, site.i, 0, 10);
      r.owner[site.i] = -1;
      return live(r, 3).filter((n) => n.t === 'point' && n.why === 'landmark');
    };
    const before = points();
    expect(take()).toHaveLength(1);
    expect(points()).toBeGreaterThanOrEqual(before + FIND);
    expect(r.you.run.places).toContain(site.id);
    expect(take()).toHaveLength(0);
  });
  it('gets more mutations the more there are of it, and from loose DNA', () => {
    const earned = (n: number, dna: boolean) => {
      const r = make('luca', { quiet: true }), at = home(r), spot = r.places.find((p) => p.perk === 'dna')!;
      r.room[0]![at] = n;
      put(r, at, 0, n);
      if (dna) r.owner[spot.i] = 0;
      return live(r, 100).filter((e) => e.t === 'point' && e.why === 'births').length;
    };
    const few = earned(20, false), many = earned(80, false);
    expect(few).toBeGreaterThanOrEqual(5);
    expect(many).toBeGreaterThan(few * 1.6);
    // One every 25 seconds.
    expect(earned(20, true) - few).toBeGreaterThanOrEqual(3);
    expect(earned(20, true) - few).toBeLessThanOrEqual(5);
  });
  it('changes as a whole when it takes a gene, and pays for every step', () => {
    const r = make('luca', { quiet: true, run: { points: 40 } }), hot = r.places.filter((p) => p.plume).at(-1)!.i, was = { ...r.you.traits }, fit = r.fits[0]![hot]!;
    expect(r.mutate(r.you, 'gyrase')).toContain('gyrase');
    expect(r.you.traits.heat).toBeGreaterThan(was.heat);
    expect(r.fits[0]![hot]!).toBeGreaterThan(fit);
    expect(r.you.run.points).toBe(40 - r.you.run.genome.length - r.you.run.letters.length);
    expect(r.news.at(-1)).toMatchObject({ t: 'mutated', c: 0 });
    r.you.run.points = 0;
    const genome = [...r.you.run.genome];
    expect(r.mutate(r.you, 'pili')).toBeNull();
    expect(r.you.run.genome).toEqual(genome);
  });
  it('never fills the picture beyond what a computer can draw', () => {
    const r = make('luca', { quiet: true });
    for (const p of r.places) {
      r.room[0]![p.i] = 900;
      put(r, p.i, 0, 34);
    }
    live(r, 40);
    expect(r.units.length).toBeLessThan(MOST + 40);
  });
});

describe('a fight', () => {
  /** How many of ten fights those who come win, and how many of them are left. */
  const fight = (come: number, there: number, o: { home?: boolean; cover?: boolean } = {}) => {
    let won = 0, left = 0;
    for (let seed = 1; seed <= 10; seed++) {
      const r = make('chordate', { seed, quiet: true, rivals: 1 }), at = r.places.find((p) => (o.cover ? p.perk === 'cover' : !p.perk) && r.fits[0]![p.i]! > 0.8)!.i;
      r.level = { ...r.level, wits: 1e9, vigour: 1 };
      for (const l of [r.room[0]!, r.room[2]!]) l[at] = 60;
      r.units.length = 0;
      put(r, at, 2, there);
      put(r, at, 0, come, false);
      r.owner[at] = o.home === false ? -1 : 2;
      for (let k = 0; k < 90 / STEP && count(r, 0, at) && count(r, 2, at); k++) r.step(STEP);
      if (count(r, 0, at)) [won, left] = [won + 1, left + count(r, 0, at)];
    }
    return { won, left: left / Math.max(1, won) };
  };
  it('is won by those who are twice as many, and most of them live', () => {
    const { won, left } = fight(24, 12);
    expect(won).toBeGreaterThanOrEqual(9);
    expect(left).toBeGreaterThan(14);
  });
  it('is lost by those who are half as many', () => expect(fight(12, 24).won).toBeLessThanOrEqual(1));
  it('goes to those who are at home there when both are equal, and more so where there is cover', () => {
    const open = fight(18, 18).won, cover = fight(18, 18, { cover: true }).won;
    expect(open).toBeLessThanOrEqual(6);
    expect(cover).toBeLessThanOrEqual(open);
    expect(cover).toBeLessThanOrEqual(3);
  });
});

describe('the way on', () => {
  it('opens at a landmark where your body can live, or as near to that as there is one', () => {
    for (const id of IDS) for (const road of LINEAGES[id].transitions) for (const seed of [1, 2, 3]) {
      const r = make(id, { seed }), g = r.open(road), p = r.places[g.place]!;
      expect(p.site, `${id} ${road.id}`).toBeTruthy();
      expect(r.known[p.i]).toBe(true);
      if (r.places.some((q) => STEP_AT[road.id]?.includes(q.id) && r.fits[0]![q.i]! > 0.5)) expect(STEP_AT[road.id]).toContain(p.id);
    }
  });
  it('is taken by a crowd that holds it for as long as it says', () => {
    const r = make('luca', { quiet: true }), g = r.open(LINEAGES.luca.transitions[0]!);
    r.room[0]![g.place] = 40;
    put(r, g.place, 0, GATE.n - 4);
    live(r, 2);
    expect(g.held).toBe(0);
    put(r, g.place, 0, GATE.n + 6);
    const seen = live(r, GATE.secs + 2);
    expect(r.over).toBe('leap');
    expect(seen.at(-1)).toMatchObject({ t: 'leap', road: { id: LINEAGES.luca.transitions[0]!.id } });
    expect(Math.abs(g.held - GATE.secs)).toBeLessThan(0.1);
  });
  it('stands still while somebody else is there or too few are left, but what they have learnt stays', () => {
    const r = make('luca', { quiet: true, rivals: 1 }), g = r.open(LINEAGES.luca.transitions[0]!);
    r.level = { ...r.level, wits: 1e9 };
    r.room[0]![g.place] = r.room[2]![g.place] = 40;
    put(r, g.place, 0, 30);
    live(r, 8);
    const held = g.held;
    expect(held).toBeGreaterThan(7);
    // They cannot be hurt, and hurt nobody.
    for (const u of put(r, g.place, 2, 5, false)) u.shut = Infinity;
    live(r, 5);
    expect(g.held).toBeCloseTo(held, 0);
    put(r, g.place, 0, 4);
    live(r, 4);
    expect(g.held).toBeCloseTo(held, 0);
  });
});

describe('the end', () => {
  it('of a rival gives you mutations and frees its places', () => {
    const r = make('luca', { quiet: true, rivals: 1 }), at = home(r, 2), before = r.you.run.points;
    r.units.splice(0, Infinity, ...r.units.filter((u) => u.c !== 2));
    const seen = live(r, 1);
    expect(seen).toContainEqual(expect.objectContaining({ t: 'gone', c: 2 }));
    expect(r.clades[2]!.gone).toBe(true);
    expect(r.owner[at]).toBe(-1);
    expect(r.you.run.points).toBe(before + 3);
    expect(r.over).toBeNull();
  });
  it('comes when nobody of yours is left', () => {
    const r = make('luca', { quiet: true });
    r.units.splice(0, Infinity, ...r.units.filter((u) => u.c !== 0));
    expect(live(r, 1).at(-1)).toMatchObject({ t: 'over' });
    expect(r.over).toBe('lost');
  });
  it('does not have to be watched when there is no hope', () => {
    const r = make('luca', { quiet: true, rivals: 1 }), at = home(r);
    r.level = { ...r.level, wits: 1e9 };
    for (const p of r.places) if (p.i !== at) put(r, p.i, 2, 3);
    r.room[0]![at] = 5;
    put(r, at, 0, 5);
    live(r, 15);
    expect(r.over).toBeNull();
    live(r, 10);
    expect(r.over).toBe('lost');
  });
  it('is not called as long as the largest rival can still fall apart', () => {
    const r = make('luca', { quiet: true, rivals: 2 }), at = home(r);
    r.level = { ...r.level, wits: 1e9 };
    for (const p of r.places) if (p.i !== at) put(r, p.i, 2, 3);
    r.clades[3]!.gone = true;
    r.room[0]![at] = 5;
    put(r, at, 0, 5);
    live(r, SPLIT.secs + 5);
    expect(r.over).toBeNull();
    expect(r.held(3)).toBeGreaterThan(3);
  });
});

describe('a rival that lives almost everywhere', () => {
  const vast = (rivals: number) => {
    const r = make('fish', { quiet: true, rivals }), at = home(r), all = r.places.filter((p) => p.i !== at);
    r.level = { ...r.level, wits: 1e9 };
    r.units.splice(0, Infinity, ...r.units.filter((u) => u.c === 0));
    for (const p of all) {
      r.room[2]![p.i] = 12;
      put(r, p.i, 2, 6);
    }
    r.clades[2]!.run.genome.push('jaws');
    return { r, at, all };
  };
  it('becomes two species that fight each other, with the genes both had', () => {
    const { r, all } = vast(2);
    // The other one has died out before.
    r.clades[3]!.gone = true;
    const seen = live(r, SPLIT.secs + 1), k = seen.find((n) => n.t === 'split');
    expect(k).toMatchObject({ c: 2, into: 3 });
    expect(r.clades[3]!.gone).toBe(false);
    expect(r.clades[3]!.run.genome).toEqual(r.clades[2]!.run.genome);
    expect(r.clades[3]!.run.genome).not.toBe(r.clades[2]!.run.genome);
    for (const c of [2, 3]) expect(r.held(c), r.clades[c]!.name).toBeGreaterThan(all.length * 0.25);
    // Everybody lives where their own species does.
    for (const u of r.units) if (!u.go) expect(r.owner[u.at]).toBe(u.c);
    expect(r.over).toBeNull();
  });
  it('stays one as long as there are others to keep it in check', () => {
    const { r } = vast(3);
    put(r, home(r), 3, 1, false);
    put(r, home(r), 4, 1, false);
    for (const u of r.units) if (u.c > 2) u.shut = Infinity;
    expect(live(r, SPLIT.secs + 2).some((n) => n.t === 'split')).toBe(false);
  });
});

it('nobody attacks you before you have found your feet', () => {
  for (const id of ['luca', 'fish', 'arachnid'] as const) for (const seed of [1, 2, 3, 4]) {
    const r = make(id, { seed });
    live(r, r.level.peace - 1, () => {
      for (const u of r.units) if (u.go && u.c > 1) expect(r.owner[u.at], `${id} ${seed}`).not.toBe(0);
    });
  }
});

describe('sight', () => {
  it('reaches from where you live to the places around it, and no further', () => {
    const r = make('luca'), at = r.places[home(r)]!;
    for (const p of r.places) {
      const d = r.apart(p, at);
      if (d < 50) expect(r.seen[p.i], p.name).toBe(true);
      if (d > 70) expect(r.seen[p.i], p.name).toBe(false);
      expect(r.sees(p.x, p.z)).toBe(r.seen[p.i]);
    }
  });
  it('is far better from a lookout', () => {
    const r = make('luca', { quiet: true }), p = r.places.find((q) => q.perk === 'lookout')!, seen = () => r.seen.filter(Boolean).length;
    live(r, 0.5);
    const before = seen();
    put(r, p.i, 0, 10);
    live(r, 1);
    expect(seen()).toBeGreaterThan(before + 3);
  });
  it('remembers who lived there when it last looked', () => {
    const r = make('luca', { quiet: true }), at = home(r), to = next(r, at, (i) => !r.seen[i]);
    r.send(0, { places: [at] }, to, 0.5);
    live(r, 12);
    expect(r.known[to]).toBe(true);
    const told = r.told[to];
    r.units.splice(0, Infinity, ...r.units.filter((u) => u.c !== 0 || u.at === at));
    live(r, 1);
    r.owner[to] = 1;
    live(r, 1);
    expect(r.seen[to]).toBe(false);
    expect(r.told[to]).toBe(told);
  });
});

it('the same seed and the same orders give the same story', () => {
  const story = () => {
    const r = make('protist', { seed: 9 }), b = bot(3);
    live(r, 70, () => play(r, b, STEP));
    return [r.owner, r.units.length, r.you.run.genome, r.clades.map((c) => c.births)];
  };
  expect(story()).toEqual(story());
});
