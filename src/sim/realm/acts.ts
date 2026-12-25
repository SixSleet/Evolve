/**
 * What somebody can ask of their species. Everything that a player does to the map is one of these, so that it can be
 * sent to the others and happens on every computer at the same moment. Whoever asks for something that they may not or
 * cannot do gets nothing.
 */
import { nodesOf, readyRoads, spread } from '../run';
import { WEB } from '../web/build';
import type { Realm } from './realm';
import { sprout, whose, whyNot } from './split';

export type Act =
  /** Those who live in these places, or travel in these groups, go to a place or a spot in the open. */
  | { do: 'go'; places: number[]; bands: number[]; to: number | { x: number; z: number }; share: number }
  /** A species takes a gene, or a few steps in the web, uses a power, or begins its great step. */
  | { do: 'gene'; c: number; id: string }
  | { do: 'steps'; c: number; steps: string[] }
  | { do: 'power'; c: number; id: string; place: number }
  | { do: 'gate'; c: number; road: string }
  /** Whoever lives there becomes a species of their own, with this gene. */
  | { do: 'branch'; place: number; id: string }
  /** Where in the web they want to get to. */
  | { do: 'aim'; c: number; key: string | null };

export function act(r: Realm, seat: number, a: Act): boolean {
  if (r.over || !r.seats[seat]) return false;
  // Those who have taken their great step are on their way. Whoever stayed goes on alone, though their genes can still change.
  if (r.seats[seat]!.done && a.do !== 'gene' && a.do !== 'steps' && a.do !== 'aim') return false;
  // What was counted at the beginning of the last step may be over by now.
  r.count();
  const place = (p: number) => Number.isInteger(p) && p >= 0 && p < r.places.length, gene = (id: string) => nodesOf(r.first(seat).lineage).some((n) => n.id === id);
  if (a.do === 'go') {
    const at = typeof a.to === 'number' ? (place(a.to) ? a.to : null) : Math.abs(a.to.x) <= r.size && Math.abs(a.to.z) <= r.size ? a.to : null;
    if (at === null || !(a.share > 0 && a.share <= 1)) return false;
    const from = { places: a.places.filter(place), bands: a.bands };
    return r.lineOf(seat).reduce((n, c) => n + r.send(c.i, from, at, a.share), 0) > 0;
  }
  if (a.do === 'branch') {
    const from = place(a.place) && gene(a.id) && !whyNot(r, a.place, seat) ? whose(r, a.place, seat) : null, s = from && sprout(from.run, a.id);
    return !!s && !!r.branch(a.place, s, seat);
  }
  const c = r.clades[a.c];
  if (!c || c.seat !== seat || c.gone) return false;
  switch (a.do) {
    case 'gene': return gene(a.id) && !!r.mutate(c, a.id);
    case 'steps': {
      // All of them, or none.
      const { run } = c, then = { ...run, genome: [...run.genome], letters: [...run.letters] };
      let free: string[];
      try {
        free = spread(then, a.steps);
      } catch {
        return false;
      }
      if (!a.steps.length) return false;
      Object.assign(run, { genome: then.genome, letters: then.letters, points: then.points });
      r.refresh(c);
      r.news.push({ t: 'mutated', c: c.i, ids: [...a.steps, ...free] });
      return true;
    }
    case 'power': return r.use(c, a.id, place(a.place) ? a.place : -1);
    case 'gate': {
      const road = readyRoads(c.run).find((t) => t.id === a.road);
      if (!road || r.gates.has(c.i)) return false;
      r.open(road, c.i);
      return true;
    }
    case 'aim':
      if (a.key !== null && !WEB.spots.has(a.key)) return false;
      c.run.aim = a.key;
      return true;
  }
}

/** Reads something that came from elsewhere. Null: that is not one of them. */
export function readAct(raw: unknown): Act | null {
  const a = raw as Record<string, unknown> | null, num = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v), word = (v: unknown): v is string => typeof v === 'string' && v.length > 0 && v.length < 80;
  const nums = (v: unknown): number[] | null => (Array.isArray(v) && v.length < 400 && v.every(num) ? (v as number[]) : null), spot = a?.to as { x?: unknown; z?: unknown } | number | undefined;
  if (typeof a !== 'object' || a === null) return null;
  switch (a.do) {
    case 'go': {
      const places = nums(a.places), bands = nums(a.bands), to = num(spot) ? spot : typeof spot === 'object' && spot && num(spot.x) && num(spot.z) ? { x: spot.x, z: spot.z } : null;
      return places && bands && to !== null && num(a.share) ? { do: 'go', places, bands, to, share: a.share } : null;
    }
    case 'gene': return num(a.c) && word(a.id) ? { do: 'gene', c: a.c, id: a.id } : null;
    case 'steps': return num(a.c) && Array.isArray(a.steps) && a.steps.length < 100 && a.steps.every(word) ? { do: 'steps', c: a.c, steps: a.steps } : null;
    case 'power': return num(a.c) && word(a.id) && num(a.place) ? { do: 'power', c: a.c, id: a.id, place: a.place } : null;
    case 'gate': return num(a.c) && word(a.road) ? { do: 'gate', c: a.c, road: a.road } : null;
    case 'branch': return num(a.place) && word(a.id) ? { do: 'branch', place: a.place, id: a.id } : null;
    case 'aim': return num(a.c) && (a.key === null || word(a.key)) ? { do: 'aim', c: a.c, key: a.key } : null;
    default: return null;
  }
}
