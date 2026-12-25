import { describe, expect, it } from 'vitest';
import { classOf, CLASSES } from '../../src/sim/classes';
import { blockedBy } from '../../src/sim/genome';
import { LINEAGE_LIST, LINEAGES } from '../../src/sim/lineages';
import { GATE, type Realm } from '../../src/sim/realm/realm';
import { keepRealm, restoreRealm } from '../../src/sim/realm/save';
import { SPECIES, SPLITTERS, sprouts, whyNot } from '../../src/sim/realm/split';
import { newRun, openRoads, save, load, type Store } from '../../src/sim/run';
import { TREES } from '../../src/sim/trees';
import { joined } from '../../src/sim/web/rules';
import { grow } from './grow';
import { count, home, live, make, next, put, STEP } from './realm';

const IDS = LINEAGE_LIST.map((l) => l.id);
const memory = (): Store => {
  const m = new Map<string, string>();
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => void m.set(k, v), removeItem: (k) => void m.delete(k) };
};
/** Two places of yours, one of them ready to go its own way. */
function pair(lineage: (typeof IDS)[number] = 'luca', points = 40, quiet = true) {
  const r = make(lineage, { quiet }), a = home(r), b = next(r, a, (i) => r.fits[0]![i]! > 0.8);
  r.you.run.points = points;
  put(r, a, 0, 16);
  put(r, b, 0, 14);
  live(r, STEP);
  return { r, a, b };
}
function parted(lineage: (typeof IDS)[number] = 'luca') {
  const p = pair(lineage), s = sprouts(p.r, p.b)[0]!, c = p.r.branch(p.b, s)!;
  p.r.news.length = 0;
  return { ...p, s, c };
}

describe('splitting off', () => {
  it('turns those in one place into a species of their own, for the price of the genes', () => {
    const { r, a, b } = pair(), s = sprouts(r, b)[0]!, before = r.you.run.points, c = r.branch(b, s)!;
    expect(c.side).toBe('player');
    expect(r.you.i).toBe(0);
    expect(r.you.run.points).toBe(before - s.steps.length);
    expect(c.run.points).toBe(0);
    expect(c.run.genome).toContain(s.id);
    expect(r.you.run.genome).not.toContain(s.id);
    expect([count(r, c.i, b), count(r, 0, b), count(r, 0, a)]).toEqual([14, 0, 16]);
    expect(r.owner[b]).toBe(c.i);
    expect(r.news.at(-1)).toMatchObject({ t: 'branched', c: 0, into: c.i, place: b, gene: s.id });
    expect(r.line).toHaveLength(2);
  });
  it('says why it is not possible', () => {
    const { r, a, b } = pair();
    expect(whyNot(r, b)).toBeNull();
    put(r, b, 0, SPLITTERS - 1);
    live(r, STEP);
    expect(whyNot(r, b)).toContain(String(SPLITTERS));
    put(r, b, 0, 0);
    live(r, STEP);
    expect(whyNot(r, b)).toContain('None of you');
    expect(whyNot(r, a)).toContain('second place');
  });
  it('is not possible without the mutations for it', () => {
    const { r, b } = pair('luca', 0);
    expect(r.branch(b, sprouts(r, b)[0]!)).toBeNull();
    expect(r.line).toHaveLength(1);
  });
  it('stops at three species, and makes room when one has died out', () => {
    const { r, b, c } = parted(), more = r.places.filter((p) => r.owner[p.i] === -1 && !p.guard).map((p) => p.i).concat(r.places.filter((p) => r.owner[p.i] === -1).map((p) => p.i));
    put(r, more[0]!, 0, 12);
    live(r, STEP);
    r.you.run.points = 40;
    const third = r.branch(more[0]!, sprouts(r, more[0]!)[0]!)!;
    expect(r.line).toHaveLength(SPECIES);
    expect(new Set(r.line.map((x) => x.look)).size).toBe(SPECIES);
    put(r, more[1]!, 0, 12);
    live(r, STEP);
    expect(whyNot(r, more[1]!)).toContain(String(SPECIES));
    for (const u of r.units) if (u.c === c.i) u.hp = -1;
    live(r, 0.5);
    expect(c.gone).toBe(true);
    expect(whyNot(r, more[1]!)).toBeNull();
    r.you.run.points = 40;
    const again = r.branch(more[1]!, sprouts(r, more[1]!)[0]!)!;
    expect(again.i).toBe(c.i);
    expect(again.i).not.toBe(third.i);
    expect(b).toBeGreaterThanOrEqual(0);
  });

  it.each(IDS)('offers genes in %s that lead somewhere and fit together', (id) => {
    for (const genes of [[], [CLASSES[id]![0]!.sign], CLASSES[id]![0]!.steps.slice(0, 3)]) {
      const { r, b } = pair(id);
      grow(r.you.run, ...genes);
      r.you.run.points = 40;
      r.refresh(r.you);
      const list = sprouts(r, b), mine = classOf(id, r.you.run.genome)?.road, tree = TREES[id];
      expect(list.length, genes.join()).toBeGreaterThanOrEqual(2);
      for (const s of list) {
        expect(openRoads(s.run).length, s.id).toBeGreaterThan(0);
        expect(s.run.genome.slice(0, s.run.born)).toEqual(r.you.run.genome.slice(0, r.you.run.born));
        for (const g of s.run.genome) {
          expect(blockedBy(tree, s.run.genome, tree.nodes.find((n) => n.id === g)!), `${s.id}: ${g}`).toBeNull();
          for (const n of tree.nodes.find((x) => x.id === g)!.needs ?? []) expect(s.run.genome, `${g} needs ${n}`).toContain(n);
        }
        expect(joined(s.run)).toEqual(s.run.letters);
        expect(new Set(s.run.genome).size).toBe(s.run.genome.length);
      }
      // A way that your own line has ruled out.
      if (mine) expect(list.some((s) => CLASSES[id]!.some((k) => k.sign === s.id && k.road !== mine)), genes.join()).toBe(true);
    }
  });
});

describe('two species of yours', () => {
  it('live in peace, and more of them fit into one place', () => {
    const { r, a, c } = parted();
    put(r, a, 0, 30);
    put(r, a, c.i, 30, false);
    const news = live(r, 60), n = count(r, 0, a) + count(r, c.i, a);
    expect(news.filter((x) => x.t === 'fell')).toHaveLength(0);
    expect(r.owner[a]).toBe(0);
    expect(n).toBeGreaterThan(r.room[0]![a]! * 1.12);
    expect(count(r, c.i, a)).toBeGreaterThan(5);
  });
  it('stand together against others', () => {
    const { r, b, c } = parted();
    put(r, b, r.wild.i, 9, false);
    put(r, b, 0, 9, false);
    live(r, 25);
    expect(count(r, r.wild.i, b)).toBe(0);
    expect(count(r, 0, b) + count(r, c.i, b)).toBeGreaterThan(14);
  });
  it('take over a place from each other once the first has left it', () => {
    const { r, b, c, a } = parted();
    put(r, b, 0, 8, false);
    r.send(c.i, { places: [b] }, a, 1);
    live(r, 8);
    expect(r.owner[b]).toBe(0);
  });
  it('see for each other', () => {
    const { r, b, c } = parted(), far = r.places.filter((p) => r.owner[p.i] === -1).sort((p, q) => r.apart(q, r.places[b]!) - r.apart(p, r.places[b]!))[0]!.i;
    put(r, far, c.i, 6);
    live(r, 0.5);
    expect(r.seen[far]).toBe(true);
  });
  it('do not catch the same virus', () => {
    const { r, a, b, c } = parted('animal');
    put(r, a, 0, 24);
    put(r, a, c.i, 24, false);
    put(r, b, 0, 24);
    r.owner.forEach((o, i) => { if (o === -1 && i !== a && i !== b) r.owner[i] = -1; });
    const t = r.turns.tell('plague');
    expect(t.host).toBe(0);
    t.places = [a];
    let ill = 0;
    live(r, t.kind.warn + 10, () => { ill += r.units.filter((u) => u.c === c.i && u.ill > 0).length; });
    expect(ill).toBe(0);
    expect(r.units.some((u) => u.c === 0 && u.ill)).toBe(true);
  });

  it('go on when the one you were guiding dies out', () => {
    const { r, c } = parted();
    for (const u of r.units) if (u.c === 0) u.hp = -1;
    const news = live(r, 0.6);
    expect(r.over).toBeNull();
    expect(r.you).toBe(c);
    expect(news.find((n) => n.t === 'gone')).toEqual({ t: 'gone', c: 0, lead: c.i });
    expect(r.you.run.tree.find((t) => t.id === 0)!.till).toBeGreaterThan(3000);
    for (const u of r.units) if (u.c === c.i) u.hp = -1;
    live(r, 0.6);
    expect(r.over).toBe('lost');
  });
  it('each have a great step of their own, and the first to hold its place takes it', () => {
    const { r, a, c } = parted(), [road, other] = LINEAGES.luca.transitions;
    r.open(road!);
    expect(r.follow(c.i)).toBe(true);
    expect(r.gate).toBeNull();
    const g = r.open(other!);
    expect(r.gates.get(0)!.place).not.toBe(g.place);
    r.follow(0);
    put(r, g.place, c.i, GATE.n + 8);
    put(r, a, 0, 20);
    const news = live(r, GATE.secs + 1, () => { for (const u of r.units) u.hp = 1; });
    expect(news.at(-1)).toMatchObject({ t: 'leap', c: c.i, road: other });
    expect(r.you).toBe(c);
  });

  it('are all there again when the game is continued', () => {
    const { r, b, c } = parted(), store = memory();
    r.open(LINEAGES.luca.transitions[0]!);
    r.follow(c.i);
    c.run.points = 7;
    r.you.run.aim = null;
    live(r, 3);
    save(r.you.run, store);
    keepRealm(r, store);
    const run = load(store)!, back: Realm = make('luca', { quiet: true, run });
    expect(restoreRealm(back, store)).toBe(true);
    expect(back.you.run).toEqual(run);
    expect(back.you.name).toBe(c.name);
    expect(back.lead).toBe(c.i);
    expect(back.line.map((x) => [x.name, x.look, x.run.genome.join(), x.run.points, x.twig])).toEqual(r.line.map((x) => [x.name, x.look, x.run.genome.join(), x.run.points, x.twig]));
    expect(count(back, c.i, b)).toBe(count(r, c.i, b));
    expect(back.gates.get(0)?.place).toBe(r.gates.get(0)!.place);
    // They still share what they have found, and one tree.
    expect(back.line[0]!.run.places).toBe(back.line[1]!.run.places);
    expect(back.line[0]!.run.tree).toBe(back.line[1]!.run.tree);
    live(back, 5);
    expect(back.over).toBeNull();
  });
  it('a habitat saved before there were several still opens', () => {
    const { r } = pair(), store = memory();
    keepRealm(r, store);
    const raw = JSON.parse(store.getItem('evolve.realm.v1')!) as { f: { lead?: number; gates?: unknown; clades: { own?: unknown; twig?: number }[] } };
    delete raw.f.lead;
    delete raw.f.gates;
    for (const k of raw.f.clades) {
      delete k.own;
      delete k.twig;
    }
    store.setItem('evolve.realm.v1', JSON.stringify(raw));
    const back = make('luca', { quiet: true, run: { ...newRun(5 * 7919) } });
    expect(restoreRealm(back, store)).toBe(true);
    expect(back.line).toHaveLength(1);
  });
});
