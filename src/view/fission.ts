/**
 * How one cell turns into two, and one body into another. Everything here is in cell space: radius 1,
 * front towards +x. The picture of a division and the daughters that come out of it use the same sums,
 * so nothing jumps when one takes over from the other.
 */
import * as THREE from 'three';
import { ORGANELLE, type CellForm, type Organelle } from '../bio/cell';
import type { Hair, MicroBody, Satellite } from './micro-body';

const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const ease = (k: number) => k * k * (3 - 2 * k);

/** Lengthening of a cell that has all it needs to divide, added to its half axis. */
export const GROWTH = 0.38;
/** Radius of a daughter just after the division, relative to its parent. */
const SMALL = 0.9;

/** Centre, half axis and radius of each half. `h` is the half axis of the whole. The shader has the same three lines. */
export const halves = (h: number, d: number) => ({ c: mix(h * 0.5, h * 0.4 + 1.02, d), h: mix(h * 0.5, h * 0.4, d), r: mix(1, SMALL, d) });

/** Kinds a cell has only one of are copied before it divides, the rest is shared out. */
function single(list: readonly Organelle[]): Set<number> {
  const n = new Map<number, number>();
  for (const o of list) n.set(o.kind, (n.get(o.kind) ?? 0) + 1);
  return new Set([...n].filter(([, count]) => count === 1).map(([kind]) => kind));
}

/** Which half a place belongs to. */
export const sideOf = (x: number): 1 | -1 => (x < 0 ? -1 : 1);

/** What each half has of the organelles, in the space of the whole cell. `split` 0..1: how far the two sets have come apart. */
export function share(list: readonly Organelle[], h: number, split: number, d: number, put: (o: Organelle, side: 1 | -1) => void): void {
  const { c, h: hd } = halves(h, d), once = single(list), k = ease(d);
  for (const o of list) {
    if (once.has(o.kind)) {
      if (split <= 0) {
        put(o, 1);
        continue;
      }
      // One that fills the cell is drawn out with it.
      const long = o.radius > 0.6 && o.kind !== ORGANELLE.nucleus, step = mix(h * 0.5 * split, c, d);
      for (const side of [1, -1] as const) {
        const grown = side > 0 ? 1 : ease(Math.min(1, split / 0.35));
        put({
          ...o, pos: new THREE.Vector3(o.pos.x * mix(1, 0.7, k) + side * step, o.pos.y * mix(1, 0.88, k), o.pos.z * mix(1, 0.88, k)), radius: o.radius * grown * mix(1, long ? SMALL : 0.86, k),
          stretch: long ? mix(o.stretch, 1 + hd / SMALL, Math.max(split * 0.5, k)) : o.stretch,
        }, side);
      }
      continue;
    }
    const side = sideOf(o.pos.x), x = Math.abs(o.pos.x);
    const inside = mix(x - h * 0.5, ((2 * x) / (h + 1) - 1) * (hd + 0.45), k);
    put(d > 0 ? { ...o, pos: new THREE.Vector3(side * (c + inside), o.pos.y * mix(1, 0.84, k), o.pos.z * mix(1, 0.84, k)) } : o, side);
  }
}

/** Moves the root of a hair along with the surface it sits on, which in the end closes behind each daughter. Returns its half. */
export function carry(base: THREE.Vector3, dir: THREE.Vector3, axis: number, grow: number, d: number): 1 | -1 {
  const side = sideOf(base.x), x = Math.abs(base.x) + grow * Math.min(1, Math.abs(base.x) / Math.max(0.3, axis)), h = axis + grow;
  if (d <= 0) {
    base.x = side * x;
    return side;
  }
  const q = halves(h, d), k = ease(d);
  const at = mix(x - h * 0.5, ((2 * x) / (h + 1) - 1) * (q.h + q.r) * 0.98, k);
  const was = Math.min(0.999, Math.max(0, x - h)), over = Math.min(q.r, Math.max(0, Math.abs(at) - q.h));
  const r0 = Math.sqrt(1 - was * was), r1 = Math.sqrt(Math.max(0, q.r * q.r - over * over)), thin = Math.min(1.6, r1 / Math.max(0.06, r0));
  const lean = (Math.sign(at) * over) / q.r - was;
  dir.x += side * lean;
  dir.normalize();
  base.set(side * (q.c + at), base.y * thin, base.z * thin);
  return side;
}

/** The same for whatever travels along outside. */
export function drift(pos: THREE.Vector3, axis: number, grow: number, d: number): 1 | -1 {
  const side = sideOf(pos.x), h = axis + grow;
  pos.x += side * (grow * Math.min(1, Math.abs(pos.x) / Math.max(0.3, axis)) + halves(h, d).c - h * 0.5);
  return side;
}

const formOf = (f: CellForm): CellForm => ({ ...f, tint: f.tint.clone(), absorb: f.absorb.clone(), rim: f.rim.clone(), nucleoidColor: f.nucleoidColor.clone(), wallTint: f.wallTint.clone() });

/** One of the two that a division leaves behind, in a space of its own. `newborn` is the growth it will be drawn with. */
export function daughter(b: MicroBody, side: 1 | -1, newborn: number): MicroBody {
  const f = b.form, h = f.halfAxis + GROWTH, { c } = halves(h, 1), form = formOf(f), own = (p: THREE.Vector3) => p.set((p.x - side * c) / SMALL, p.y / SMALL, p.z / SMALL);
  Object.assign(form, { halfAxis: (h * 0.4) / SMALL - newborn * GROWTH, taperFront: side > 0 ? f.taperFront / SMALL : 0, taperRear: side < 0 ? f.taperRear / SMALL : 0, wobble: f.wobble / SMALL });
  const out: MicroBody = { ...b, form, organelles: [], hairs: [], others: [], at: b.at.clone(), scale: b.scale * SMALL };
  share(b.organelles, h, 1, 1, (o, s) => {
    if (s === side) out.organelles.push({ ...o, pos: own(o.pos.clone()), radius: o.radius / SMALL });
  });
  for (const q of b.hairs) {
    const base = q.base.clone(), dir = q.dir.clone();
    if (carry(base, dir, f.halfAxis, GROWTH, 1) === side) out.hairs.push({ ...q, base: own(base), dir, length: q.length / SMALL, radius: q.radius / SMALL, amp: q.amp / SMALL });
  }
  for (const o of b.others) {
    const pos = o.pos.clone();
    // These are measured in the size of the whole body, not of the cell.
    if (drift(pos, f.halfAxis, GROWTH, 1) === side) out.others.push({ ...o, pos: pos.setX(pos.x - side * c) });
  }
  return out;
}

/** Where a thread of cells breaks: the first of those that leave. */
export const breakAt = (b: MicroBody): number => Math.ceil(b.others.length / 2);

type Step = (k: number) => void;

/** Pairs each part with the nearest one of the same sort, so that whatever both bodies have stays put. */
function match<T>(a: readonly T[], b: readonly T[], sort: (o: T) => number, gap: (p: T, q: T) => number, pair: (from: T | null, to: T | null) => void): void {
  const free = new Set(a), left: T[] = [];
  // What is the same in both goes first, or a newcomer could take its place.
  for (const near of [0.02, Infinity]) {
    for (const q of near === Infinity ? left.splice(0) : b) {
      let best: T | null = null, d = near;
      for (const p of free) {
        const g = sort(p) === sort(q) ? gap(p, q) : Infinity;
        if (g < d) [best, d] = [p, g];
      }
      if (best) free.delete(best);
      if (best || near === Infinity) pair(best, q);
      else left.push(q);
    }
  }
  for (const p of free) pair(p, null);
}

/** One body on its way to becoming another: shared parts change, the others grow out or are drawn in. */
export class Morph {
  /** What it looks like at the moment. */
  readonly now: MicroBody;
  private readonly steps: Step[] = [];

  /** `beat` and `time` are where the strokes of the hairs are right now, so that none of them jumps. */
  constructor(from: MicroBody, readonly to: MicroBody, beat: number, time: number) {
    const { steps } = this, form = formOf(from.form);
    const now: MicroBody = (this.now = { ...to, form, organelles: [], hairs: [], others: [], at: from.at.clone() });
    const vec = (o: THREE.Vector3, a: THREE.Vector3, b: THREE.Vector3, unit = false) => steps.push((k) => {
      o.lerpVectors(a, b, k);
      if (unit) o.lengthSq() > 1e-4 ? o.normalize() : o.copy(b);
    });
    const tint = (o: THREE.Color, a: THREE.Color, b: THREE.Color) => steps.push((k) => void o.lerpColors(a, b, k));
    const nums = <T extends object>(o: T, a: T, b: T, keys: readonly (keyof T)[]) => steps.push((k) => {
      for (const key of keys) (o[key] as number) = mix(a[key] as number, b[key] as number, k);
    });

    const f = from.form, g = to.form;
    nums(form, f, g, (Object.keys(g) as (keyof CellForm)[]).filter((k) => typeof g[k] === 'number'));
    for (const k of ['tint', 'absorb', 'rim', 'nucleoidColor', 'wallTint'] as const) tint(form[k], f[k], g[k]);
    nums(now, from, to, ['pods', 'scale', 'spin']);
    vec(now.at, from.at, to.at);

    match(from.organelles.filter((o) => o.radius > 0.01), to.organelles, (o) => o.kind, (p, q) => p.pos.distanceTo(q.pos) + Math.abs(p.radius - q.radius), (p, q) => {
      const a = p ?? { ...q!, radius: 0 }, b = q ?? { ...p!, radius: 0 }, o: Organelle = { ...b, pos: a.pos.clone(), axis: a.axis.clone(), color: a.color.clone() };
      now.organelles.push(o);
      nums(o, a, b, ['radius', 'stretch']);
      vec(o.pos, a.pos, b.pos);
      vec(o.axis, a.axis, b.axis.dot(a.axis) < 0 ? b.axis.clone().negate() : b.axis, true);
      tint(o.color, a.color, b.color);
    });

    to.hairs = to.hairs.slice();
    match(from.hairs.filter((o) => o.length > 0.02), to.hairs.slice(), (o) => o.mode, (p, q) => p.base.distanceTo(q.base) + Math.abs(p.length - q.length) * 0.25 + p.dir.distanceTo(q.dir) * 0.1, (p, q) => {
      if (p && q) {
        // It goes on beating from where it is, at the pace it will have.
        const i = to.hairs.indexOf(q);
        q = to.hairs[i] = { ...q, phase: p.phase + beat * (p.rate - q.rate) + time * (p.idle - q.idle) };
      }
      const a = p ?? { ...q!, length: 0 }, b = q ?? { ...p!, length: 0 }, o: Hair = { ...b, base: a.base.clone(), dir: a.dir.clone(), side: a.side.clone(), color: a.color.clone() };
      now.hairs.push(o);
      nums(o, a, b, ['length', 'radius', 'amp', 'waves']);
      vec(o.base, a.base, b.base);
      vec(o.dir, a.dir, b.dir, true);
      vec(o.side, a.side, b.side, true);
      tint(o.color, a.color, b.color);
    });

    to.others = to.others.slice();
    match(from.others.filter((o) => o.radius > 0.01), to.others.slice(), () => 0, (p, q) => p.pos.distanceTo(q.pos) + Math.abs(p.radius - q.radius), (p, q) => {
      if (p && q) q = to.others[to.others.indexOf(q)] = { ...q, seed: p.seed };
      // A new cell comes out of its neighbour, one that goes is taken in again.
      const seed = (o: Satellite): Satellite => ({ ...o, radius: 0, pos: o.pos.clone().multiplyScalar(0.8) });
      const a = p ?? seed(q!), b = q ?? seed(p!), o: Satellite = { ...b, pos: a.pos.clone(), axis: a.axis.clone(), color: a.color.clone(), core: a.core.clone() };
      now.others.push(o);
      nums(o, a, b, ['radius', 'half', 'density']);
      vec(o.pos, a.pos, b.pos);
      vec(o.axis, a.axis, b.axis, true);
      tint(o.color, a.color, b.color);
      tint(o.core, a.core, b.core);
    });
    this.set(0);
  }

  set(k: number): void {
    const e = ease(Math.min(1, Math.max(0, k)));
    for (const s of this.steps) s(e);
  }
}
