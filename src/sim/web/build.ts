/**
 * One web for the whole of evolution. In the middle is the first cell, around it lie the other body plans on a
 * honeycomb, and between them three sizes of change: single letters, whole genes, and the few that make something
 * new of you.
 *
 * Every body plan sits in a flower of rings. A ring is a circuit of six letters with genes around it. Between the
 * rings three arms lead away, one for each class: to the next body plan, or to something alive today.
 */
import { say } from '../../lang';
import { CLASSES, type Class } from '../classes';
import { familyOf, ROOTS, type Family } from '../families';
import { pathTo, type Mutation } from '../genome';
import { LINEAGES } from '../lineages';
import { TREES, type LineageId } from '../trees';
import { letter, type Letter } from './letters';

/** A letter, a gene, the gene that decides a class, a body plan, or something alive today. */
export type Tier = 'letter' | 'gene' | 'class' | 'form' | 'end';
export interface Spot {
  /** Unique in the whole web. */
  key: string;
  /** The letter, the gene, the body plan or the road. */
  id: string;
  lineage: LineageId;
  tier: Tier;
  x: number;
  y: number;
  r: number;
  family: Family | null;
  /** The road whose arm it is on. */
  road: string | null;
  /** The ring it is part of. */
  ring: Ring | null;
  letter?: Letter;
}
/** A stretch of DNA between two spots, as the control points of a curve. */
export interface Bond { a: string; b: string; curve: [number, number, number, number, number, number, number, number] }
/** Six letters that switch each other on. */
export interface Ring { lineage: LineageId; theme: number; x: number; y: number; r: number; letters: string[] }
export interface Web {
  spots: Map<string, Spot>;
  bonds: Bond[];
  near: Map<string, string[]>;
  rings: Ring[];
}

export const SIZE: Record<Tier, number> = { letter: 10, gene: 23, class: 34, form: 64, end: 42 };
/** What rings are about. Around every body plan they lie in the same order. */
export const THEMES: { name: string; families: [Family, Family, Family] }[] = [
  { name: say('Senses, movement and weapons'), families: ['sense', 'move', 'hunt'] },
  { name: say('Energy, stores and growth'), families: ['power', 'store', 'copy'] },
  { name: say('Protection and togetherness'), families: ['cover', 'guard', 'bond'] },
];

/**
 * Where a body plan lies on the honeycomb, and which of the six ways each class takes: 0 to the right, then clockwise.
 * It grows like a spiral around the first cell: complex cells above, animals to the left, backbones up from there,
 * jointed legs down, plants to the right. Letters are saved by the place they have here, so this stays as it is.
 */
interface Plot { cell: [number, number]; roads: Record<string, number> }
const PLOTS: Record<LineageId, Plot> = {
  luca: { cell: [0, 0], roads: { toArchaeon: 5, toCyano: 0, toVents: 2 } },
  archaeon: { cell: [1, -1], roads: { toProtist: 3, toMud: 0, toSalt: 5 } },
  cyano: { cell: [1, 0], roads: { toAlga: 0, toDrifters: 1, toMats: 2 } },
  protist: { cell: [0, -1], roads: { toAnimal: 2, toCiliates: 4, toDiatoms: 5 } },
  alga: { cell: [2, 0], roads: { toPlants: 0, toVolvox: 1, toLichens: 5 } },
  animal: { cell: [-1, 0], roads: { toChordate: 3, toArthropod: 2, toJellies: 4 } },
  chordate: { cell: [-2, 0], roads: { toFish: 4, toLampreys: 3, toSquirts: 2 } },
  arthropod: { cell: [-2, 1], roads: { toScorpion: 1, toInsects: 0, toTrilobites: 2 } },
  fish: { cell: [-2, -1], roads: { toTetrapod: 5, toSharks: 0, toRayfins: 3 } },
  scorpion: { cell: [-2, 2], roads: { toArachnid: 0, toGiants: 1, toSweepers: 2 } },
  tetrapod: { cell: [-1, -2], roads: { toLand: 4, toAmphibians: 0, toRivers: 5 } },
  arachnid: { cell: [-1, 2], roads: { toLandArthropods: 0, toScorpions: 1, toHarvestmen: 5 } },
};
/** A gene that two arms grow out of. */
const STEMS: Partial<Record<LineageId, { gene: string; roads: [string, string] }>> = {
  animal: { gene: 'bilateral', roads: ['toChordate', 'toArthropod'] },
  chordate: { gene: 'crest', roads: ['toFish', 'toLampreys'] },
};

const SIXTH = Math.PI / 3;
/** Between two body plans, from a body plan to the middle of a ring, and around a ring. */
const CELL = 1010, OUT = 246, ROUND = 53;
/** How far the web is turned as a whole, and how much further for every unit away from the first cell. */
const TILT = -0.16, SWIRL = 0.3 / 3000;
/** Clear space between two neighbours on an arm. */
const GAP = 42;
/** How far out the gene lies that two arms grow out of. */
const STEM = SIZE.form + GAP + SIZE.gene;

export const keyOf = (lineage: LineageId, id: string): string => `${lineage}/${id}`;
/** The spot of a body plan. */
export const formOf = (lineage: LineageId): string => keyOf(lineage, '');

type Point = [number, number];
const polar = (p: Point, a: number, d: number): Point => [p[0] + Math.cos(a) * d, p[1] + Math.sin(a) * d];
const angle = (a: Point, b: Point): number => Math.atan2(b[1] - a[1], b[0] - a[0]);
const cellOf = (l: LineageId): Point => {
  const [q, r] = PLOTS[l].cell;
  return [(q + r / 2) * CELL, r * CELL * Math.sin(SIXTH)];
};
/** The honeycomb is only the plan. The web itself turns around the first cell like an arm of a galaxy. */
const swirl = ([x, y]: Point): Point => {
  const a = TILT + Math.hypot(x, y) * SWIRL;
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
};
/** A path through the plan as it runs in the web: where it is after a given length, and where it leads. */
function track(plan: (t: number) => Point): { length: number; at(s: number): { p: Point; dir: number } } {
  const N = 80, pts = Array.from({ length: N + 1 }, (_, i) => swirl(plan(i / N))), far = [0];
  for (let i = 1; i <= N; i++) far.push(far[i - 1]! + Math.hypot(pts[i]![0] - pts[i - 1]![0], pts[i]![1] - pts[i - 1]![1]));
  return {
    length: far[N]!,
    at(s) {
      let i = 1;
      while (i < N && far[i]! < s) i++;
      const a = pts[i - 1]!, b = pts[i]!, k = (s - far[i - 1]!) / (far[i]! - far[i - 1]!);
      return { p: [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], dir: angle(pts[Math.max(0, i - 2)]!, pts[Math.min(N, i + 1)]!) };
    },
  };
}

/** What an arm is made of, in order: letters (null) with genes beside them, and genes that lie on the way itself. */
interface Step { gene: string | null; beside?: string[]; across?: string[] }
function stepsOf(lineage: LineageId, road: string): { before: Step[]; after: Step[] } {
  const tree = TREES[lineage], cls = CLASSES[lineage]!.find((c) => c.road === road)!, stem = STEMS[lineage]?.gene;
  const t = LINEAGES[lineage].transitions.find((q) => q.id === road)!;
  const before = pathTo(tree, [cls.sign]).filter((id) => id !== cls.sign && id !== stem);
  const onWay = pathTo(tree, t.needs).filter((id) => cls.steps.includes(id) && id !== cls.sign && !before.includes(id));
  const beside = cls.steps.filter((id) => id !== cls.sign && !before.includes(id) && !onWay.includes(id));
  const chained = (id: string) => tree.nodes.find((n) => n.id === id)!.needs?.find((n) => beside.includes(n));
  const rows: Step[] = beside.filter((id) => !chained(id)).map((id) => ({ gene: null, beside: [id, ...beside.filter((x) => chained(x) === id)] }));
  return {
    before: [{ gene: null }, ...before.flatMap((gene): Step[] => [{ gene }, { gene: null }]), ...(before.length ? [] : [{ gene: null }])],
    after: [...rows, ...onWay.flatMap((gene): Step[] => [{ gene: null }, { gene }]), { gene: null }],
  };
}
/** The genes that serve every class and lie on no arm, by theme. */
function common(lineage: LineageId): Mutation[][] {
  const arms = CLASSES[lineage]!.flatMap((c) => Object.values(stepsOf(lineage, c.road)).flat().flatMap((x) => [x.gene, ...(x.beside ?? [])]));
  const free = TREES[lineage].nodes.filter((n) => n.branch === 'every' && !arms.includes(n.id) && n.id !== STEMS[lineage]?.gene);
  return THEMES.map((t) => free.filter((n) => t.families.includes(familyOf(lineage, n.id))));
}

function build(): Web {
  const web: Web = { spots: new Map(), bonds: [], near: new Map(), rings: [] };
  const lineages = Object.keys(TREES) as LineageId[];
  for (const l of lineages) {
    const [x, y] = swirl(cellOf(l));
    add(web, { key: formOf(l), id: '', lineage: l, tier: 'form', x, y, r: SIZE.form, family: null, road: null, ring: null });
  }
  // Rings first, everywhere: what hangs on an arm then finds the side with more room.
  const beds = lineages.map((l) => bedOf(web, l));
  beds.forEach((b) => rings(web, b));
  beds.forEach((b) => arms(web, b));
  beds.forEach((b) => around(web, b));
  return web;
}
function add(web: Web, s: Spot): Spot {
  web.spots.set(s.key, s);
  return s;
}
function join(web: Web, a: Spot, b: Spot, curve?: { out: number; into: number }): void {
  const d = Math.hypot(b.x - a.x, b.y - a.y) * 0.36, straight = Math.atan2(b.y - a.y, b.x - a.x), out = curve?.out ?? straight, into = curve?.into ?? straight;
  web.bonds.push({ a: a.key, b: b.key, curve: [a.x, a.y, ...polar([a.x, a.y], out, d), ...polar([b.x, b.y], into + Math.PI, d), b.x, b.y] });
  for (const [p, q] of [[a, b], [b, a]] as const) web.near.set(p.key, [...(web.near.get(p.key) ?? []), q.key]);
}
const closest = (list: readonly Spot[], to: Spot): Spot => list.reduce((a, b) => (Math.hypot(b.x - to.x, b.y - to.y) < Math.hypot(a.x - to.x, a.y - to.y) ? b : a));

/** The part of the web that belongs to one body plan. */
interface Bed {
  lineage: LineageId;
  hub: Spot;
  classes: Class[];
  /** A gene that two arms grow out of, and the gap between two ways where it lies. */
  root: Spot | null;
  gap: number;
  /** Spots a way around the body plan can pass through: on each of the six ways, and in the gaps after them. */
  ways: Map<number, Spot[]>;
  gaps: Map<number, Spot[]>;
  /** A point of the plan, seen from here: which of the six ways (halves lie between them) and how far. */
  plan(d: number, far: number): Point;
  letter(id: string, at: Point, family: Family, road?: string | null, ring?: Ring | null): Spot;
  gene(id: string, at: Point, road?: string | null, ring?: Ring | null): Spot;
}
function bedOf(web: Web, lineage: LineageId): Bed {
  const classes = CLASSES[lineage]!, stem = STEMS[lineage], [a, b] = stem ? stem.roads.map((r) => PLOTS[lineage].roads[r]!) : [], O = cellOf(lineage);
  const used: Partial<Record<Family, number>> = {};
  let count = 0;
  const bed: Bed = {
    lineage, classes, hub: web.spots.get(formOf(lineage))!, root: null, gap: stem ? ((a! + 1) % 6 === b ? a! : b!) : -1, ways: new Map(), gaps: new Map(),
    plan: (d, far) => polar(O, d * SIXTH, far),
    letter(id, [x, y], family, road = null, ring = null) {
      const n = used[family] ?? 0;
      used[family] = n + 1;
      return add(web, { key: keyOf(lineage, id), id, lineage, tier: 'letter', x, y, r: SIZE.letter, family, road, ring, letter: letter(LINEAGES[lineage], family, n, (++count * 7 + lineage.length * 3) % 12) });
    },
    gene(id, [x, y], road = null, ring = null) {
      const tier = classes.some((c) => c.sign === id) ? 'class' : 'gene';
      return add(web, { key: keyOf(lineage, id), id, lineage, tier, x, y, r: SIZE[tier], family: familyOf(lineage, id), road, ring });
    },
  };
  if (stem) {
    bed.root = bed.gene(stem.gene, swirl(bed.plan(bed.gap + 0.5, STEM)));
    bed.gaps.set(bed.gap, [bed.root]);
    join(web, bed.hub, bed.root);
  }
  return bed;
}

/** Circuits of six letters between the ways, with the genes that serve every class around them. */
function rings(web: Web, bed: Bed): void {
  const { lineage, hub } = bed, genes = common(lineage), base = (theme: number, m: Mutation) => genes[theme]!.find((x) => m.needs?.includes(x.id)), roots = genes.map((list, theme) => list.filter((m) => !base(theme, m)));
  const share = [1, 1, 1], places = bed.root ? 5 : 6;
  while (share.reduce((a, b) => a + b) < places) {
    const need = share.map((n, i) => roots[i]!.length / n);
    share[need.indexOf(Math.max(...need))]!++;
  }
  const themes = share.flatMap((n, theme) => Array.from({ length: n }, (_, i) => ({ theme, genes: roots[theme]!.filter((_, j) => j % n === i) })));
  // Senses and movement always lie on top.
  const slots = [0, 1, 2, 3, 4, 5].map((i) => (i + 4) % 6).filter((d) => d !== bed.gap), shift = Math.floor(share[0]! / 2);
  themes.forEach(({ theme, genes: petals }, i) => {
    const d = slots[(i - shift + slots.length) % slots.length]!, c = swirl(bed.plan(d + 0.5, OUT)), out = angle([hub.x, hub.y], c), at = (k: number) => out + Math.PI + k * SIXTH;
    const ring: Ring = { lineage, theme, x: c[0], y: c[1], r: ROUND, letters: [] };
    web.rings.push(ring);
    // Genes others build on lie outermost, where there is room behind them.
    const bears = (m: Mutation) => genes[theme]!.some((x) => base(theme, x) === m), heavy = [...petals].sort((a, b) => Number(bears(b)) - Number(bears(a)));
    const seats = petals.length === 2 && !heavy.some(bears) ? [2, 4] : [3, 2, 4];
    const spots = Array.from({ length: 6 }, (_, k) => {
      const m = heavy[seats.indexOf(k)];
      return bed.letter(`${'uvwxyz'[i]}.${k}`, polar(c, at(k), ROUND), m ? familyOf(lineage, m.id) : THEMES[theme]!.families[(k + i) % 3]!, null, ring);
    });
    ring.letters = spots.map((s) => s.id);
    join(web, hub, spots[0]!);
    spots.forEach((s, k) => join(web, s, spots[(k + 1) % 6]!, { out: at(k) + Math.PI / 2, into: at(k + 1) + Math.PI / 2 }));
    heavy.forEach((m, j) => {
      const from = spots[seats[j]!]!, a = out + (seats[j]! - 3) * 0.44, q = bed.gene(m.id, polar([from.x, from.y], a, SIZE.letter + 32 + SIZE.gene), null, ring);
      join(web, from, q);
      genes[theme]!.filter((x) => base(theme, x) === m).forEach((x, n, all) => join(web, q, bed.gene(x.id, polar([q.x, q.y], a + (n - (all.length - 1) / 2) * 0.9, 2 * SIZE.gene + 32), null, ring)));
    });
    bed.gaps.set(d, [spots[1]!, spots[5]!]);
  });
}

/** One arm for each class: to the next body plan, or to something alive today. */
function arms(web: Web, bed: Bed): void {
  const { lineage, hub, root } = bed, stem = STEMS[lineage];
  bed.classes.forEach((cls, k) => {
    const d = PLOTS[lineage].roads[cls.road]!, t = LINEAGES[lineage].transitions.find((q) => q.id === cls.road)!, from = root && stem!.roads.includes(cls.road) ? root : hub;
    const { before, after } = stepsOf(lineage, cls.road), next = t.to ? web.spots.get(formOf(t.to))! : null;
    const row: Step[] = [...before, { gene: cls.sign }, ...after], size = (s: Step) => (s.gene === null ? SIZE.letter : s.gene === cls.sign ? SIZE.class : SIZE.gene);
    if (from === root) {
      // There is less way to go: genes lie on both sides of the same letter, and the arm needs no letters to begin with.
      const rows = row.filter((s) => s.beside);
      for (let i = 1; i < rows.length; i += 2) {
        rows[i - 1]!.across = rows[i]!.beside!;
        row.splice(row.indexOf(rows[i]!), 1);
      }
    }
    // Straight on, or from the shared gene in a bend towards its own way.
    const own = d === bed.gap ? -0.2 : 0.2, B = [bed.plan(bed.gap + 0.5, STEM), bed.plan(bed.gap + 0.5 + own, STEM + 120), bed.plan(d, CELL * 0.5), bed.plan(d, CELL)] as const;
    const path = track((t) => (from === hub ? bed.plan(d, CELL * t) : ([0, 1].map((i) => (1 - t) ** 3 * B[0][i]! + 3 * (1 - t) ** 2 * t * B[1][i]! + 3 * (1 - t) * t * t * B[2][i]! + t ** 3 * B[3][i]!) as Point)));
    const solid = () => row.reduce((sum, s) => sum + 2 * size(s), from.r + (next ? SIZE.form : SIZE.end)), least = solid() + (row.length + 1) * GAP;
    // Letters lead on from the last gene to the next body plan, as many as it takes.
    const genes = row.length;
    while (next && path.length - solid() > (row.length + 1) * GAP * 1.24) row.push({ gene: null });
    const length = next ? path.length : least, spare = length - solid() - (row.length + 1) * GAP, roots = ROOTS[lineage][cls.road]!;
    const slack = (i: number) => (next && row.length > genes ? (i > genes ? spare / (row.length - genes) : 0) : spare / (row.length + 1));
    let s = from.r, last: { spot: Spot; dir: number } = { spot: from, dir: path.at(0).dir }, n = 0, side = k % 2 ? 1 : -1;
    const reach = (spot: Spot, dir: number) => {
      join(web, last.spot, spot, { out: last.dir, into: dir });
      last = { spot, dir };
    };
    const ways: Spot[] = [];
    row.forEach((step, i) => {
      const r = size(step), { p, dir } = path.at((s += GAP + slack(i) + r));
      s += r;
      const spot = step.gene === null ? bed.letter(`${'abc'[k]}.${n}`, p, step.beside ? familyOf(lineage, step.beside[0]!) : roots[n % 2]!, cls.road) : bed.gene(step.gene, p, cls.road);
      if (step.gene === null && n++ < 2 && from === hub) ways.push(spot);
      reach(spot, dir);
      for (const list of [step.beside, step.across]) {
        let at = spot, turn = dir;
        list?.forEach((id, j) => {
          const q = bed.gene(id, room(web, at, turn, side, j > 0), cls.road);
          join(web, at, q);
          turn = Math.atan2(q.y - at.y, q.x - at.x);
          at = q;
        });
        if (list) side = -side;
      }
    });
    if (ways.length) bed.ways.set(d, ways);
    const end = path.at(length);
    reach(next ?? add(web, { key: keyOf(lineage, `=${cls.road}`), id: cls.road, lineage, tier: 'end', x: end.p[0], y: end.p[1], r: SIZE.end, family: null, road: cls.road, ring: null }), end.dir);
  });
}
/** A place for a gene beside a spot: on the side where it is due if there is room, else wherever there is most. */
function room(web: Web, from: Spot, dir: number, side: number, further: boolean): Point {
  const spots = [...web.spots.values()], tries: Point[] = [];
  for (const far of [44, 58]) for (const a of further ? [0, 0.6, -0.6] : [1.15, 0.8, 1.45]) for (const way of further ? [1] : [side, -side]) tries.push(polar([from.x, from.y], dir + way * a, from.r + far + SIZE.gene));
  const free = (p: Point) => Math.min(...spots.map((s) => (s === from ? 99 : Math.hypot(s.x - p[0], s.y - p[1]) - s.r - SIZE.gene)));
  return tries.find((p) => free(p) >= 24) ?? tries.reduce((a, b) => (free(b) > free(a) ? b : a));
}

/** A way around the body plan, from ring to ring. */
function around(web: Web, bed: Bed): void {
  const { lineage } = bed, comes = (Object.keys(LINEAGES) as LineageId[]).flatMap((l) => LINEAGES[l].transitions.filter((t) => t.to === lineage).map((t) => (PLOTS[l].roads[t.id]! + 3) % 6));
  for (let d = 0; d < 6; d++) {
    if (comes.includes(d)) continue;
    const mid = bed.ways.get(d) ?? [bed.letter(`o.${d}`, swirl(bed.plan(d, 196)), THEMES[2]!.families[d % 3]!)];
    for (const gap of [(d + 5) % 6, d]) {
      const a = closest(bed.gaps.get(gap)!, mid.at(-1)!);
      join(web, closest(mid, a), a);
    }
  }
}

/** One web for every game. */
export const WEB = build();
