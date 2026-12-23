import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Rng } from '../core/rng';
import { wrapped } from '../env/scatter';
import { lit } from '../gfx/lit';
import { LAYER } from '../gfx/pipeline';

const MOST = 3;

/**
 * The chromosome of a burst cell. Packed, it fits into the cell. Set free, it spills out in loops
 * many times as wide: under an electron microscope that looks just like this.
 */
export class LooseDna {
  readonly mesh: THREE.InstancedMesh;
  private readonly m = new THREE.Matrix4();
  private readonly q = new THREE.Quaternion();
  private readonly s = new THREE.Vector3();
  private readonly c = new THREE.Color();

  constructor() {
    const mat = lit(new THREE.MeshStandardMaterial({ color: new THREE.Color(0.7, 0.86, 1), emissive: new THREE.Color(0.2, 0.36, 0.5), roughness: 0.35 }), wrapped({
      vertexPars: 'attribute float aH; varying float vH;',
      // The loops hang free in the water, so every one of them moves a little on its own.
      vertexLocal: 'vH = aH; { float far = dot(position, position); transformed += far * 0.09 * vec3(sin(uTime * 0.7 + position.y * 3.0 + aH * 0.4), cos(uTime * 0.55 + position.z * 3.2 + aH * 0.3), sin(uTime * 0.62 + position.x * 2.8)); }',
      fragmentPars: 'varying float vH;',
      // Two strands wound around each other.
      albedo: 'float turn = 0.5 + 0.5 * sin(vH * 34.0); diffuseColor.rgb *= mix(0.45, 1.15, turn);',
      final: 'outgoingLight *= 0.55 + 0.75 * turn;',
    }));
    this.mesh = new THREE.InstancedMesh(loops(), mat, MOST);
    this.mesh.frustumCulled = false;
    this.mesh.layers.set(LAYER.opaque);
  }

  begin(): void {
    this.mesh.count = 0;
  }
  /** `part` is how much of it has already been taken up. */
  add(pos: THREE.Vector3, radius: number, seed: number, part: number, time: number): void {
    const i = this.mesh.count;
    if (i >= MOST) return;
    this.mesh.count = i + 1;
    this.q.setFromAxisAngle(this.s.set(Math.sin(seed * 40), 1.4, Math.cos(seed * 31)).normalize(), seed * 6 + time * 0.05);
    this.mesh.setMatrixAt(i, this.m.compose(pos, this.q, this.s.setScalar(radius * (1 - 0.75 * part))));
    this.mesh.setColorAt(i, this.c.setScalar(1 + 0.9 * part));
  }
  end(): void {
    this.mesh.visible = this.mesh.count > 0;
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }
  dispose(): void {
    this.mesh.geometry.dispose();
    (this.mesh.material as THREE.Material).dispose();
    this.mesh.dispose();
  }
}

/** Loops of different length that all begin and end in the middle. */
function loops(): THREE.BufferGeometry {
  const rng = new Rng(94), parts: THREE.BufferGeometry[] = [], V = THREE.Vector3;
  for (let i = 0; i < 38; i++) {
    const y = 1 - (2 * (i + 0.5)) / 38, r = Math.sqrt(1 - y * y), a = i * 2.39996, d = new V(Math.cos(a) * r, y, Math.sin(a) * r);
    const side = new V(rng.gauss(), rng.gauss(), rng.gauss()).cross(d).normalize(), third = new V().crossVectors(d, side), long = rng.range(0.5, 1), wide = long * rng.range(0.16, 0.34), wind = rng.range(1, 3);
    const pts = Array.from({ length: 11 }, (_, k) => {
      const t = k / 11, w = Math.sin(t * Math.PI * 2) * wide, out = 0.12 + (1 - Math.cos(t * Math.PI * 2)) * 0.5 * long;
      return d.clone().multiplyScalar(out).addScaledVector(side, w * Math.cos(out * wind)).addScaledVector(third, w * Math.sin(out * wind)).add(new V(rng.gauss(), rng.gauss(), rng.gauss()).multiplyScalar(0.035));
    });
    const curve = new THREE.CatmullRomCurve3(pts, true), g = new THREE.TubeGeometry(curve, 84, 0.0105, 5, true), n = g.getAttribute('position').count, h = new Float32Array(n), length = curve.getLength();
    for (let k = 0; k < n; k++) h[k] = (Math.floor(k / 6) / 84) * length * 3 + ((k % 6) / 5) * 0.09;
    g.setAttribute('aH', new THREE.BufferAttribute(h, 1));
    parts.push(g);
  }
  const g = mergeGeometries(parts);
  for (const p of parts) p.dispose();
  return g;
}
