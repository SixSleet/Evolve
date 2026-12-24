import * as THREE from 'three';
import { litDepth, translucency, WORLD_WRAP, type LitHooks } from '../gfx/lit';

export interface Placement {
  pos: THREE.Vector3;
  quat: THREE.Quaternion;
  scale: THREE.Vector3;
  color?: THREE.Color;
}

const up = new THREE.Vector3(0, 1, 0);

/** Rotation that takes +y to `n` with a random spin. */
export function alignUp(n: THREE.Vector3, spin: number, out = new THREE.Quaternion()): THREE.Quaternion {
  return out.setFromUnitVectors(up, n).multiply(new THREE.Quaternion().setFromAxisAngle(up, spin));
}

/** Hooks every wrapped, instanced prop needs. */
export function wrapped(h: LitHooks): LitHooks {
  return { land: true, ...h, vertexWorld: `${WORLD_WRAP}\n${h.vertexWorld ?? ''}` };
}

export function instances(
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  items: readonly Placement[],
  opts: { cast?: boolean; receive?: boolean; hooks?: LitHooks; alphaMap?: THREE.Texture } = {},
): THREE.InstancedMesh {
  const mesh = new THREE.InstancedMesh(geometry, material, items.length);
  const m = new THREE.Matrix4();
  items.forEach((p, i) => {
    m.compose(p.pos, p.quat, p.scale);
    mesh.setMatrixAt(i, m);
    if (p.color) mesh.setColorAt(i, p.color);
  });
  mesh.instanceMatrix.needsUpdate = true;
  mesh.frustumCulled = false;
  mesh.castShadow = opts.cast ?? true;
  mesh.receiveShadow = opts.receive ?? true;
  if (mesh.castShadow && opts.hooks) mesh.customDepthMaterial = litDepth(opts.hooks);
  return mesh;
}

/** Clear mineral, darker towards the root where its neighbours stand close. */
export const crystalHooks = (thin: string, tint: string): LitHooks =>
  wrapped({
    cut: true,
    vertexPars: 'attribute float aH; varying float vH;',
    vertexLocal: 'vH = aH;',
    fragmentPars: `varying float vH;
      float cnoise(vec3 p) { return fract(sin(dot(floor(p), vec3(12.9, 78.2, 37.7))) * 43758.5); }`,
    albedo: `diffuseColor.rgb *= mix(0.35, 1.0, smoothstep(0.0, 0.45, vH));
      diffuseColor.rgb *= 0.85 + 0.3 * cnoise(vWPos * vec3(3.0, 0.7, 3.0));`,
    surface: 'roughnessFactor = clamp(roughnessFactor + 0.18 * cnoise(vWPos * 5.0) - 0.05, 0.05, 1.0);',
    occlusion: 'mix(0.18, 1.0, smoothstep(0.0, 0.5, vH))',
    final: translucency(thin, tint, 2.4),
  });

/** Prism with a pointed end. y runs 0..1; `aH` carries height for ambient falloff at the root. */
export function crystalGeometry(sides: number, tip: number, taper: number): THREE.BufferGeometry {
  const pos: number[] = [];
  const h: number[] = [];
  const ring = (y: number, r: number) =>
    Array.from({ length: sides }, (_, i) => {
      const a = (i / sides) * Math.PI * 2;
      return new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r);
    });
  const base = ring(-0.12, 0.5);
  const shoulder = ring(1 - tip, 0.5 * taper);
  const apex = new THREE.Vector3(0.05, 1, 0.03);
  const tri = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3) => {
    for (const v of [a, b, c]) {
      pos.push(v.x, v.y, v.z);
      h.push(Math.max(0, v.y));
    }
  };
  for (let i = 0; i < sides; i++) {
    const j = (i + 1) % sides;
    tri(base[i]!, shoulder[i]!, shoulder[j]!);
    tri(base[i]!, shoulder[j]!, base[j]!);
    tri(shoulder[i]!, apex, shoulder[j]!);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aH', new THREE.Float32BufferAttribute(h, 1));
  g.computeVertexNormals();
  return g;
}

/** Pyrite framboid: a raspberry of tiny crystals, common in sulfide-rich mud and vents. */
export function framboidGeometry(count: number, rnd: () => number): THREE.BufferGeometry {
  const unit = new THREE.OctahedronGeometry(1, 0);
  const src = unit.getAttribute('position');
  const pos: number[] = [];
  const h: number[] = [];
  const m = new THREE.Matrix4();
  const v = new THREE.Vector3();
  for (let i = 0; i < count; i++) {
    const y = 1 - (2 * (i + 0.5)) / count;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.39996323;
    const dir = new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r);
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd() * 6, rnd() * 6, rnd() * 6));
    const s = (1.9 / Math.sqrt(count)) * (0.85 + rnd() * 0.35);
    m.compose(dir.multiplyScalar(0.92 + rnd() * 0.05), q, new THREE.Vector3(s, s, s));
    for (let k = 0; k < src.count; k++) {
      v.fromBufferAttribute(src, k).applyMatrix4(m);
      pos.push(v.x, v.y, v.z);
      h.push(v.length() * 0.5 + 0.5 * (v.y * 0.5 + 0.5));
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aH', new THREE.Float32BufferAttribute(h, 1));
  g.computeVertexNormals();
  return g;
}
