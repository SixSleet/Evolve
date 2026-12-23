import * as THREE from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Rng } from '../core/rng';
import { fbm2 } from '../core/tilenoise';

/** Faces of a crystal: which way they look and how far they are from the middle. */
export type Facets = { n: THREE.Vector3; d: number }[];

const face = (x: number, y: number, z: number, d: number) => ({ n: new THREE.Vector3(x, y, z).normalize(), d });
/** Twelve diamonds, the shape in which garnet grows. */
export const GARNET: Facets = [[1, 1, 0], [1, -1, 0], [-1, 1, 0], [-1, -1, 0], [1, 0, 1], [1, 0, -1], [-1, 0, 1], [-1, 0, -1], [0, 1, 1], [0, 1, -1], [0, -1, 1], [0, -1, -1]].map(([x, y, z]) => face(x!, y!, z!, 0.86));
/** A square prism with a pyramid at each end. */
export const ZIRCON: Facets = [
  ...[[1, 0], [-1, 0], [0, 1], [0, -1]].map(([x, z]) => face(x!, 0, z!, 0.44)),
  ...[1, -1].flatMap((y) => [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([x, z]) => face(x!, y * 0.9, z!, 0.78))),
];

/** A worn grain: a ball cut by planes, corners rounded by years of surf. */
export function grain(rng: Rng, detail: number, facets?: Facets): THREE.BufferGeometry {
  // Shared corners, so that the light runs smoothly over the surface.
  const ball = new THREE.IcosahedronGeometry(1, detail);
  ball.deleteAttribute('uv');
  ball.deleteAttribute('normal');
  const g = mergeVertices(ball, 1e-5);
  ball.dispose();
  const cuts = facets ?? Array.from({ length: 15 }, () => ({ n: new THREE.Vector3(rng.gauss(), rng.gauss(), rng.gauss()).normalize(), d: rng.range(0.7, 0.98) }));
  const pos = g.getAttribute('position'), v = new THREE.Vector3(), seed = rng.int(500);
  const stretch = facets ? new THREE.Vector3(1, 1, 1) : new THREE.Vector3(rng.range(0.92, 1.1), rng.range(0.8, 0.98), rng.range(0.88, 1.06));
  const wear = facets ? 0.35 : 1, soft = facets ? 0.045 : 0.07, whole = facets ? 1.4 : 1.05;
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).normalize();
    let r = whole;
    for (const c of cuts) {
      const k = v.dot(c.n);
      if (k > 0.05) {
        // Smooth minimum keeps the edges soft.
        const p = c.d / k, h = Math.max(soft - Math.abs(r - p), 0) / soft;
        r = Math.min(r, p) - h * h * soft * 0.25;
      }
    }
    const u = Math.atan2(v.z, v.x) / 6.2832 + 0.5, w = v.y * 0.5 + 0.5;
    r += fbm2(u, w, 5, 4, seed) * 0.05 * wear;
    // Conchoidal chips along the edges.
    r -= Math.max(0, fbm2(u, w, 9, 2, seed + 9) - 0.18) * 0.22 * wear;
    pos.setXYZ(i, v.x * r * stretch.x, v.y * r * stretch.y, v.z * r * stretch.z);
  }
  g.computeVertexNormals();
  return g;
}
