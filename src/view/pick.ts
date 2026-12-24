import * as THREE from 'three';
import type { Thing } from '../sim/choices';
import { wrap } from '../sim/layout';
import type { World } from '../sim/world';

/** What lies under the pointer. */
export interface Hit {
  thing: Thing;
  /** View coordinates. */
  at: THREE.Vector3;
  /** Size of the mark drawn around it, world units. */
  radius: number;
}

/** How far around a small thing a click still counts, pixels. */
const SLACK = 13;
const TALL = new Set(['frond', 'auroralumina']), FLAT = new Set(['dickinsonia', 'tribrachidium']);
/** Long things that lie on the ground: which part of their length is solid, and how thick they are. */
const LYING: Record<string, [number, number]> = { log: [0.45, 0.05], driftwood: [0.45, 0.06], orthocone: [0.44, 0.07], carcass: [0.36, 0.11], skull: [0.22, 0.13], stranded: [0.4, 0.16] };
/** Things so flat that only the ground under the pointer tells whether it is on them. */
const PRESSED: Record<string, [number, number]> = { moult: [0.18, 0.3], print: [0.18, 0.34] };
const O = new THREE.Vector3(), D = new THREE.Vector3(), P = new THREE.Vector3(), F = new THREE.Vector3(), N = new THREE.Vector3();

/** Closest approach of the ray O + tD to the segment P ± h·k. Returns [distance along the ray, gap]. */
function approach(px: number, py: number, pz: number, hx: number, hy: number, hz: number, k: number): [number, number] {
  const wx = O.x - px, wy = O.y - py, wz = O.z - pz;
  const b = D.x * hx + D.y * hy + D.z * hz, d = D.x * wx + D.y * wy + D.z * wz, e = hx * wx + hy * wy + hz * wz;
  const n = 1 - b * b;
  let s = n > 1e-5 ? (e - b * d) / n : 0;
  s = Math.max(-k, Math.min(k, s));
  const t = Math.max(0, s * b - d);
  return [t, Math.hypot(wx + D.x * t - hx * s, wy + D.y * t - hy * s, wz + D.z * t - hz * s)];
}

/** Where the ray meets the ground, or Infinity. */
function ground(w: World, far: number): number {
  const f = w.layout.field;
  let t = 0.2, last = t;
  for (let i = 0; i < 260 && t < far; i++) {
    const h = O.y + D.y * t - f.height(O.x + D.x * t, O.z + D.z * t);
    if (h <= 0) {
      let a = last, b = t;
      for (let k = 0; k < 12; k++) {
        const m = (a + b) / 2;
        if (O.y + D.y * m - f.height(O.x + D.x * m, O.z + D.z * m) <= 0) b = m;
        else a = m;
      }
      return b;
    }
    last = t;
    t += Math.max(0.12, Math.min(5, h * 0.45));
  }
  return Infinity;
}

/**
 * Finds what is under a point of the screen. `body` is the player's position in view coordinates.
 * With `mode` 'place' it looks past everything alive, with 'all' it sees the rest of the family too.
 */
export function pick(w: World, camera: THREE.PerspectiveCamera, body: THREE.Vector3, x: number, y: number, mode?: 'place' | 'all'): Hit | null {
  const you = w.you, micro = w.stage.micro, size = w.traits.size;
  O.copy(camera.position);
  D.set((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2, 0.5).unproject(camera).sub(O).normalize();
  const focal = innerHeight / (2 * Math.tan((camera.fov * Math.PI) / 360));
  const sight = micro ? 64 : 120;
  const floor = ground(w, sight * 1.4);
  const vx = (o: { x: number }) => body.x + wrap(o.x - you.x, w.tile), vz = (o: { z: number }) => body.z + wrap(o.z - you.z, w.tile);

  let best: Hit | null = null, least = 1e9;
  const offer = (thing: Thing, px: number, py: number, pz: number, t: number, gap: number, r: number, radius: number, slack: number, handicap = 0) => {
    if (t < 0.3 || t > sight || t > floor + r + 0.4) return;
    const miss = Math.max(0, gap - r) * (focal / t);
    if (miss > slack) return;
    const score = miss * 10 + t * 0.05 + handicap;
    if (score >= least) return;
    least = score;
    best = { thing, at: new THREE.Vector3(px, py, pz), radius };
  };

  if (mode !== 'place') {
    for (const c of [...w.creatures, ...w.remains]) {
      if (c.state === 'held') continue;
      const px = vx(c), pz = vz(c);
      let py = c.y, k = 0, r = c.size, hx = c.hx, hy = c.hy, hz = c.hz, ring = c.size * 1.25;
      if (!micro) {
        r = c.size * 0.15;
        k = c.size * 0.36;
        ring = c.size * 0.56;
        if (TALL.has(c.sp.id)) {
          [hx, hy, hz] = [0, 1, 0];
          k = c.size * 0.4;
          py += k;
          r = c.size * 0.2;
        } else if (FLAT.has(c.sp.id)) {
          k = 0;
          r = c.size * 0.34;
        }
      }
      const [t, gap] = approach(px, py, pz, hx, hy, hz, k);
      offer({ kind: 'creature', c, id: c.id }, px, py, pz, t, gap, r, ring, SLACK);
    }
    w.particles.forEach((grain, i) => {
      const px = vx(grain), pz = vz(grain);
      const [t, gap] = approach(px, grain.y, pz, 1, 0, 0, 0);
      offer({ kind: 'grain', grain, what: w.particleKind(i) }, px, grain.y, pz, t, gap, grain.r, grain.r * 2.2, SLACK - 3, 25);
    });
    {
      const [t, gap] = approach(body.x, body.y, body.z, you.hx, you.hy, you.hz, micro ? 0 : size * 0.4);
      offer({ kind: 'self' }, body.x, body.y, body.z, t, gap, micro ? size * 1.1 : size * 0.15, micro ? size * 1.5 : size * 0.6, 5, 12);
    }
    if (mode === 'all')
      for (const p of w.family) {
        if (p === you) continue;
        const px = vx(p), pz = vz(p), [t, gap] = approach(px, p.y, pz, p.hx, p.hy, p.hz, micro ? 0 : size * 0.4);
        offer({ kind: 'kin', p }, px, p.y, pz, t, gap, micro ? size * 1.1 : size * 0.15, micro ? size * 1.5 : size * 0.6, 5, 6);
      }
    for (const find of w.finds) {
      if (find.going !== undefined) continue;
      const px = vx(find), pz = vz(find), loose = find.kind === 'dna';
      const [t, gap] = approach(px, find.y, pz, find.hx, 0, find.hz, loose ? 0 : size * 0.36);
      offer({ kind: 'find', find, id: find.id }, px, find.y, pz, t, gap, loose ? 3 : size * 0.17, loose ? 4.4 : size * 0.6, SLACK + 6);
    }
    for (const rock of w.layout.rocks) {
      const px = vx(rock), pz = vz(rock), lies = LYING[rock.kind] ?? PRESSED[rock.kind];
      if (lies) {
        const [long, thick] = lies, flat = rock.kind in PRESSED, y = rock.y + (flat ? 0 : rock.size * thick * 0.7);
        const [t, gap] = approach(px, y, pz, Math.cos(rock.spin), 0, -Math.sin(rock.spin), rock.size * long);
        offer({ kind: 'rock', rock }, px, y, pz, t, gap, rock.size * (flat ? thick * Math.min(1, Math.abs(D.y) * 1.6 + 0.2) : thick), rock.size * (long * 0.7), 3, 60);
      } else if (rock.r < rock.size * 0.3) {
        // Tall and thin: sponges, corals on stalks, sea lilies.
        const k = rock.size * 0.4;
        const [t, gap] = approach(px, rock.y + k, pz, 0, 1, 0, k);
        offer({ kind: 'rock', rock }, px, rock.y + k, pz, t, gap, Math.max(rock.r, rock.size * 0.09), rock.size * 0.4, 3, 60);
      } else {
        const cy = rock.y + rock.r * 0.5;
        const [t, gap] = approach(px, cy, pz, 0, 1, 0, 0);
        // The surface of a boulder is nearer than its middle.
        offer({ kind: 'rock', rock }, px, cy, pz, Math.max(0.5, t - rock.r), gap, rock.r, rock.r * 1.05, 0, 60);
      }
    }
    if (best) return best;
  }

  // Nothing there: a place to go to.
  const crawls = w.traits.swim < 0.3 || you.onLand;
  let t = floor;
  if (!crawls) t = Math.min(across(w, camera, body), Math.max(floor, 1));
  if (!Number.isFinite(t)) return null;
  P.copy(O).addScaledVector(D, t);
  if (Math.hypot(P.x - body.x, P.z - body.z) > sight) return null;
  const low = w.layout.field.height(P.x, P.z) + w.clearance();
  P.y = Math.max(low, Math.min((w.stage.id === 'delta' ? 0 : w.stage.ceiling) - size * 0.3, P.y));
  if (crawls) P.y = low;
  const onGround = P.y < low + size * 0.25;
  return { thing: { kind: 'place', x: you.x + (P.x - body.x), y: P.y, z: you.z + (P.z - body.z), ground: onGround }, at: P.clone(), radius: micro ? size * 1.2 : size * 0.5 };
}

const smooth = (a: number, b: number, x: number) => {
  const k = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

/**
 * How far along the ray a swimmer is meant to go. In open water that is a plane through the body
 * that faces the lens, so what is up on the screen is up in the water. Close to the bottom the
 * plane lies flat, and the body moves over the landscape. In between it tilts from one to the other.
 */
function across(w: World, camera: THREE.PerspectiveCamera, body: THREE.Vector3): number {
  const unit = w.stage.micro ? 1 : w.traits.size * 0.55, up = body.y - w.layout.field.height(body.x, body.z);
  camera.getWorldDirection(F);
  P.copy(body).sub(O);
  const lens = P.dot(F) / Math.max(0.2, D.dot(F)), open = smooth(2.5, 8, up / unit);
  if (open === 1) return lens;
  // The plane's normal, from straight up to the direction of the lens.
  N.set(0, -1, 0).lerp(F, open).normalize();
  const slope = D.dot(N), flat = slope > 1e-3 ? P.dot(N) / slope : Infinity, most = lens * 2.6;
  // Towards the horizon that plane runs off into the distance. There the way bends up instead.
  const k = smooth(lens * 1.15, most, flat), bend = lens + (most - lens) * 0.75 * (1 - smooth(-0.16, -0.075, D.y));
  return k === 1 ? bend : flat + (bend - flat) * k;
}
