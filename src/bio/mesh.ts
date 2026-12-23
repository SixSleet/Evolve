import * as THREE from 'three';

/**
 * Builds one creature as a single mesh.
 *
 * Body space: x runs from +0.5 at the snout to -0.5 at the tail tip (one unit is one body
 * length), y is up, z is to the animal's left... and right. `s` is distance from the snout (0..1).
 * Every vertex carries enough information for the shader to move it: which part of the spine
 * it hangs from, what kind of part it is, and where its joints are.
 */
export const PART = {
  /** Bends with the spine only. */
  body: 0,
  /** Rotates about z at the pivot with the jaw. */
  jaw: 1,
  /** Median fin: ripples. */
  fin: 2,
  /** Paired fin or flap: rotates about its axis, delayed by `phase`. */
  flap: 3,
  /** Walking or paddling limb with a knee. */
  leg: 4,
  /** Grasping appendage: curls with `grab`. */
  grasp: 5,
  /** Soft tentacle, frond or cirrus: sways. */
  soft: 6,
  /** Jellyfish bell and whatever hangs from it: contracts towards the axis. */
  bell: 7,
} as const;

export interface Rig {
  s: number;
  kind?: number;
  /** Radians of delay for cyclic motion. */
  phase?: number;
  pivot?: THREE.Vector3;
  axis?: THREE.Vector3;
  knee?: THREE.Vector3;
}

/** Where a part's skin lives in the texture atlas. */
export interface Rect { u: number; v: number; w: number; h: number }

export const ATLAS = {
  body: { u: 0, v: 0, w: 1, h: 0.5 },
  fin: { u: 0, v: 0.5, w: 0.5, h: 0.25 },
  limb: { u: 0.5, v: 0.5, w: 0.5, h: 0.25 },
  mouth: { u: 0, v: 0.75, w: 0.25, h: 0.25 },
  eye: { u: 0.25, v: 0.75, w: 0.25, h: 0.25 },
  hard: { u: 0.5, v: 0.75, w: 0.25, h: 0.25 },
  soft: { u: 0.75, v: 0.75, w: 0.25, h: 0.25 },
} as const satisfies Record<string, Rect>;

const PAD = 0.006;
export function atlasUv(r: Rect, a: number, b: number): [number, number] {
  return [r.u + PAD + a * (r.w - 2 * PAD), r.v + PAD + b * (r.h - 2 * PAD)];
}

export type Vec = THREE.Vector3;
export const vec = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
/** Body-space x of a spine position. */
export const spineX = (s: number) => 0.5 - s;

export interface SurfacePoint {
  p: Vec;
  /** Distance along the part: 0 at the joint, 1 at the tip. Weights the motion. */
  t?: number;
  /** Overrides rig.s for this vertex (surfaces that follow the spine). */
  s?: number;
}

export interface SurfaceOptions {
  nu: number;
  nv: number;
  rect: Rect;
  rig: Rig | ((a: number, b: number) => Rig);
  /** Atlas coordinates; defaults to (a, b). */
  uv?: (a: number, b: number) => [number, number];
  /** Wind the other way. */
  flip?: boolean;
  /** Merge normals across coincident vertices (closed tubes). */
  weld?: boolean;
}

let density = 1;
/** Builds the same shapes from fewer facets, for bodies seen from afar. */
export function atDensity<T>(k: number, f: () => T): T {
  const was = density;
  density = k;
  try {
    return f();
  } finally {
    density = was;
  }
}
const facets = (n: number, least: number) => (n <= least ? n : Math.max(least, Math.round(n * density)));

export class MeshBuilder {
  private readonly pos: number[] = [];
  private readonly nor: number[] = [];
  private readonly uv: number[] = [];
  private readonly body: number[] = [];
  private readonly piv: number[] = [];
  private readonly axis: number[] = [];
  private readonly knee: number[] = [];
  private readonly idx: number[] = [];

  private grouping = false;

  get vertices(): number {
    return this.pos.length / 3;
  }

  /** Surfaces added inside `f` share normals where their edges meet. */
  group(f: () => void): void {
    const start = this.vertices;
    this.grouping = true;
    f();
    this.grouping = false;
    this.weld(start);
    this.normalise(start);
  }

  /** Parametric surface over a, b in 0..1. */
  surface(o: SurfaceOptions, f: (a: number, b: number) => SurfacePoint): void {
    const start = this.vertices;
    const nu = facets(o.nu, 2), nv = facets(o.nv, 3);
    for (let i = 0; i <= nu; i++)
      for (let j = 0; j <= nv; j++) {
        const a = i / nu, b = j / nv;
        const q = f(a, b);
        const rig = typeof o.rig === 'function' ? o.rig(a, b) : o.rig;
        this.vertex(q, rig, atlasUv(o.rect, ...(o.uv ? o.uv(a, b) : ([a, b] as [number, number]))));
      }
    const tri: number[] = [];
    const at = (i: number, j: number) => start + i * (nv + 1) + j;
    for (let i = 0; i < nu; i++)
      for (let j = 0; j < nv; j++) {
        const [p, q, r, s] = [at(i, j), at(i + 1, j), at(i, j + 1), at(i + 1, j + 1)];
        if (o.flip) tri.push(p, r, q, q, r, s);
        else tri.push(p, q, r, q, s, r);
      }
    this.finish(start, tri, o.weld ?? true);
  }

  private vertex(q: SurfacePoint, rig: Rig, uv: [number, number]): void {
    this.pos.push(q.p.x, q.p.y, q.p.z);
    this.nor.push(0, 0, 0);
    this.uv.push(uv[0], uv[1]);
    this.body.push(q.s ?? rig.s, rig.kind ?? PART.body, rig.phase ?? 0, q.t ?? 0);
    const p = rig.pivot, a = rig.axis, k = rig.knee ?? rig.pivot;
    this.piv.push(p?.x ?? 0, p?.y ?? 0, p?.z ?? 0);
    this.axis.push(a?.x ?? 0, a?.y ?? 1, a?.z ?? 0);
    this.knee.push(k?.x ?? 0, k?.y ?? 0, k?.z ?? 0);
  }

  private finish(start: number, tri: number[], weld: boolean): void {
    const { pos, nor } = this;
    const a = vec(), b = vec(), c = vec();
    for (let i = 0; i < tri.length; i += 3) {
      const [p, q, r] = [tri[i]!, tri[i + 1]!, tri[i + 2]!];
      a.fromArray(pos, p * 3);
      b.fromArray(pos, q * 3).sub(a);
      c.fromArray(pos, r * 3).sub(a);
      b.cross(c);
      if (b.lengthSq() < 1e-22) continue;
      for (const v of [p, q, r]) {
        nor[v * 3]! += b.x;
        nor[v * 3 + 1]! += b.y;
        nor[v * 3 + 2]! += b.z;
      }
      this.idx.push(p, q, r);
    }
    if (this.grouping) return;
    if (weld) this.weld(start);
    this.normalise(start);
  }

  private weld(start: number): void {
    const { pos, nor } = this;
    const a = vec(), b = vec();
    const map = new Map<string, number[]>();
    const k = 2e5;
    for (let v = start; v < this.vertices; v++) {
      const key = `${Math.round(pos[v * 3]! * k)},${Math.round(pos[v * 3 + 1]! * k)},${Math.round(pos[v * 3 + 2]! * k)}`;
      const g = map.get(key);
      if (g) g.push(v);
      else map.set(key, [v]);
    }
    for (const g of map.values()) {
      if (g.length < 2) continue;
      a.set(0, 0, 0);
      for (const v of g) a.add(b.fromArray(nor, v * 3));
      for (const v of g) a.toArray(nor, v * 3);
    }
  }

  private normalise(start: number): void {
    const a = vec();
    for (let v = start; v < this.vertices; v++) {
      a.fromArray(this.nor, v * 3);
      if (a.lengthSq() < 1e-30) a.set(0, 1, 0);
      a.normalize().toArray(this.nor, v * 3);
    }
  }

  /**
   * Tube along a path. `radius(t)` returns half-width along the side vector and along the
   * other cross axis. Used for limbs, tentacles, antennae and spines.
   */
  tube(o: {
    path: (t: number) => Vec;
    radius: (t: number) => [number, number];
    side: Vec;
    nu: number;
    nv: number;
    rect: Rect;
    rig: Rig;
    /** Motion weight along the tube; default t. */
    weight?: (t: number) => number;
    uv?: (a: number, b: number) => [number, number];
    square?: number;
  }): void {
    const e = 1e-3;
    const tan = vec(), n1 = vec(), n2 = vec();
    const pow = 2 / (o.square ?? 2);
    this.surface({ nu: o.nu, nv: o.nv, rect: o.rect, rig: o.rig, ...(o.uv ? { uv: o.uv } : {}) }, (a, b) => {
      const p = o.path(a);
      tan.copy(o.path(Math.min(1, a + e))).sub(o.path(Math.max(0, a - e))).normalize();
      n2.crossVectors(tan, o.side).normalize();
      n1.crossVectors(n2, tan).normalize();
      const [r1, r2] = o.radius(a);
      const th = b * Math.PI * 2;
      const c = Math.cos(th), s = Math.sin(th);
      const cc = Math.sign(c) * Math.abs(c) ** pow, ss = Math.sign(s) * Math.abs(s) ** pow;
      return { p: p.clone().addScaledVector(n1, cc * r1).addScaledVector(n2, ss * r2), t: o.weight ? o.weight(a) : a };
    });
  }

  /** Ellipsoid, for eyes and swellings. The pole faces `dir`; atlas u,v is a disc around that pole. */
  ball(centre: Vec, dir: Vec, radius: number, rig: Rig, rect: Rect, flat = 1, rings = 12, segs = 20, cover = 1): void {
    const d = dir.clone().normalize();
    const e1 = Math.abs(d.y) > 0.9 ? vec(1, 0, 0) : vec(0, 1, 0);
    const x = e1.clone().cross(d).normalize();
    const y = d.clone().cross(x);
    this.surface(
      { nu: rings, nv: segs, rect, rig, uv: (a, b) => { const r = a * 0.5; const t = b * Math.PI * 2; return [0.5 + Math.cos(t) * r, 0.5 + Math.sin(t) * r]; } },
      (a, b) => {
        const ph = a * Math.PI * cover, t = b * Math.PI * 2;
        const s = Math.sin(ph) * radius;
        return { p: centre.clone().addScaledVector(d, Math.cos(ph) * radius * flat).addScaledVector(x, Math.cos(t) * s).addScaledVector(y, Math.sin(t) * s) };
      },
    );
  }

  /** Tapered spike: teeth, claws, spines. */
  spike(base: Vec, tip: Vec, radius: number, rig: Rig, rect: Rect, o: { curve?: Vec; segs?: number; sides?: number; flat?: number; weight?: number } = {}): void {
    const d = tip.clone().sub(base);
    const side = Math.abs(d.y) > Math.abs(d.x) + Math.abs(d.z) ? vec(1, 0, 0) : vec(0, 1, 0);
    const curve = o.curve ?? vec();
    this.tube({
      path: (t) => base.clone().addScaledVector(d, t).addScaledVector(curve, 4 * t * (1 - t)),
      radius: (t) => { const r = radius * (1 - t) ** 0.75 + 1e-5; return [r, r * (o.flat ?? 1)]; },
      side,
      nu: o.segs ?? 4,
      nv: o.sides ?? 6,
      rect,
      rig,
      weight: () => o.weight ?? 1,
    });
  }

  build(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    const f = (a: number[], n: number) => new THREE.Float32BufferAttribute(a, n);
    g.setAttribute('position', f(this.pos, 3));
    g.setAttribute('normal', f(this.nor, 3));
    g.setAttribute('uv', f(this.uv, 2));
    g.setAttribute('aBody', f(this.body, 4));
    g.setAttribute('aPiv', f(this.piv, 3));
    g.setAttribute('aAxis', f(this.axis, 3));
    g.setAttribute('aKnee', f(this.knee, 3));
    g.setIndex(this.vertices > 65535 ? new THREE.Uint32BufferAttribute(this.idx, 1) : new THREE.Uint16BufferAttribute(this.idx, 1));
    return g;
  }
}

/** Monotone-ish cubic interpolation through sorted knots [x, ...values]. */
export function spline(knots: readonly (readonly number[])[]): (x: number) => number[] {
  const n = knots.length;
  const dims = knots[0]!.length - 1;
  const slope = knots.map((_, i) => {
    const out: number[] = [];
    for (let d = 1; d <= dims; d++) {
      if (i === 0 || i === n - 1) {
        const [a, b] = i === 0 ? [knots[0]!, knots[1]!] : [knots[n - 2]!, knots[n - 1]!];
        out.push((b[d]! - a[d]!) / (b[0]! - a[0]!));
        continue;
      }
      const l = (knots[i]![d]! - knots[i - 1]![d]!) / (knots[i]![0]! - knots[i - 1]![0]!);
      const r = (knots[i + 1]![d]! - knots[i]![d]!) / (knots[i + 1]![0]! - knots[i]![0]!);
      // Harmonic mean keeps the curve from overshooting its knots.
      out.push(l * r <= 0 ? 0 : (2 * l * r) / (l + r));
    }
    return out;
  });
  return (x) => {
    if (x <= knots[0]![0]!) return knots[0]!.slice(1) as number[];
    if (x >= knots[n - 1]![0]!) return knots[n - 1]!.slice(1) as number[];
    let i = 0;
    while (x > knots[i + 1]![0]!) i++;
    const a = knots[i]!, b = knots[i + 1]!;
    const h = b[0]! - a[0]!;
    const t = (x - a[0]!) / h;
    const t2 = t * t, t3 = t2 * t;
    const out: number[] = [];
    for (let d = 1; d <= dims; d++)
      out.push((2 * t3 - 3 * t2 + 1) * a[d]! + (t3 - 2 * t2 + t) * h * slope[i]![d - 1]! + (-2 * t3 + 3 * t2) * b[d]! + (t3 - t2) * h * slope[i + 1]![d - 1]!);
    return out;
  };
}
