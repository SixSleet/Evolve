import * as THREE from 'three';
import { LAYER, type Pipeline } from '../gfx/pipeline';
import type { MicroWorld } from '../gfx/micro';
import { CELL_FRAG, CELL_VERT } from '../gfx/shaders/micro';

export const ORGANELLE = {
  nucleus: 1,
  mitochondrion: 2,
  chloroplast: 3,
  vacuole: 4,
  lipid: 5,
  prey: 6,
  granule: 7,
  thylakoid: 8,
} as const;

export interface Organelle {
  kind: number;
  pos: THREE.Vector3;
  radius: number;
  axis: THREE.Vector3;
  stretch: number;
  color: THREE.Color;
}

export interface CellForm {
  halfAxis: number;
  taperFront: number;
  taperRear: number;
  flatten: number;
  wobble: number;
  wobbleFreq: number;
  tint: THREE.Color;
  absorb: THREE.Color;
  rim: THREE.Color;
  density: number;
  granules: number;
  nucleoid: number;
  noiseScale: number;
  bump: number;
  gloss: number;
  lattice: number;
  capsule: number;
  nucleoidColor: THREE.Color;
  ior: number;
  /** Strength and colour of a thick wall, as cysts and spores have. */
  wall: number;
  wallTint: THREE.Color;
}

export const defaultForm = (): CellForm => ({
  halfAxis: 0.35,
  taperFront: 0.08,
  taperRear: 0.12,
  flatten: 0,
  wobble: 0.08,
  wobbleFreq: 1.6,
  tint: new THREE.Color(0.75, 0.86, 0.72),
  absorb: new THREE.Color(0.1, 0.05, 0.08),
  rim: new THREE.Color(0.95, 1.0, 1.0),
  density: 0.55,
  granules: 0.9,
  nucleoid: 1.0,
  noiseScale: 1.0,
  bump: 0.16,
  gloss: 0.6,
  lattice: 0,
  capsule: 0,
  nucleoidColor: new THREE.Color(0.95, 0.72, 0.5),
  ior: 1.09,
  wall: 0,
  wallTint: new THREE.Color(0.9, 0.62, 0.28),
});

const proxy = new THREE.IcosahedronGeometry(1.08, 3);

/** One fully detailed, ray-marched cell. */
export class CellBody {
  readonly mesh: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  readonly form: CellForm;
  readonly organelles: Organelle[] = [];
  readonly pods: THREE.Vector4[] = [0, 1, 2, 3].map(() => new THREE.Vector4(0, 0, 0, 0));
  readonly prey = new THREE.Vector4(0, 0, 0, 0);
  /** Which piece of all noise it is made of: offset and scale. */
  readonly stuff = new THREE.Vector4(0, 0, 0, 1);
  divide = 0;
  split = 0;
  bendY = 0;
  bendZ = 0;
  glow = 0;
  readonly glowTint = new THREE.Color(1, 0.2, 0.1);
  private readonly max: number;
  private readonly tmp = new THREE.Vector3();

  constructor(pipeline: Pipeline, world: MicroWorld, form: CellForm = defaultForm(), maxOrganelles = 16) {
    this.form = form;
    this.max = maxOrganelles;
    const v4 = (n: number) => Array.from({ length: n }, () => new THREE.Vector4(0, 0, 0, 0));
    const material = new THREE.ShaderMaterial({
      vertexShader: CELL_VERT,
      fragmentShader: CELL_FRAG,
      side: THREE.BackSide,
      defines: { STEPS: pipeline.quality.cellSteps, ORGANELLES: maxOrganelles },
      uniforms: {
        ...world.uniforms,
        uToLocal: { value: new THREE.Matrix4() },
        uToWorld: { value: new THREE.Matrix4() },
        uViewProj: { value: new THREE.Matrix4() },
        uView: { value: new THREE.Matrix4() },
        uScale: { value: 1 },
        tBackdrop: pipeline.backdrop,
        uResolution: pipeline.resolution,
        uTint: { value: form.tint },
        uAbsorb: { value: form.absorb },
        uRimColor: { value: form.rim },
        uNucleoidColor: { value: form.nucleoidColor },
        uInside: { value: new THREE.Vector4() },
        uSurface: { value: new THREE.Vector4() },
        uSplit: { value: 0 },
        uIor: { value: 1.09 },
        uWall: { value: new THREE.Vector4() },
        uBound: { value: 2 },
        uGlow: { value: 0 },
        uGlowTint: { value: this.glowTint },
        uBody: { value: new THREE.Vector4() },
        uMotion: { value: new THREE.Vector4() },
        uDivide: { value: 0 },
        uPods: { value: this.pods },
        uPrey: { value: this.prey },
        uStuff: { value: this.stuff },
        uOrgA: { value: v4(maxOrganelles) },
        uOrgB: { value: v4(maxOrganelles) },
        uOrgC: { value: v4(maxOrganelles) },
        uOrgCount: { value: 0 },
      },
    });
    this.mesh = new THREE.Mesh(proxy, material);
    this.mesh.layers.set(LAYER.translucent);
    this.mesh.frustumCulled = false;
  }

  /** `radius` is the cell's cross-section radius in world units. */
  update(pos: THREE.Vector3, quat: THREE.Quaternion, radius: number, camera: THREE.PerspectiveCamera): void {
    const f = this.form;
    const u = this.mesh.material.uniforms;
    let bound = 1.25 + f.halfAxis + this.divide * 0.6 + f.wobble;
    for (const p of this.pods) if (p.w > 0) bound = Math.max(bound, Math.hypot(p.x, p.y, p.z) + p.w * 1.4);
    if (this.prey.w > 0) bound = Math.max(bound, Math.hypot(this.prey.x, this.prey.y, this.prey.z) + this.prey.w * 1.6);

    const toWorld = u.uToWorld!.value as THREE.Matrix4;
    this.tmp.setScalar(radius);
    toWorld.compose(pos, quat, this.tmp);
    (u.uToLocal!.value as THREE.Matrix4).copy(toWorld).invert();
    (u.uViewProj!.value as THREE.Matrix4).multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    (u.uView!.value as THREE.Matrix4).copy(camera.matrixWorldInverse);
    u.uScale!.value = radius;
    u.uBound!.value = bound;
    this.mesh.position.copy(pos);
    this.mesh.quaternion.copy(quat);
    this.mesh.scale.setScalar(radius * bound);

    (u.uBody!.value as THREE.Vector4).set(f.halfAxis, f.taperFront, f.taperRear, f.flatten);
    (u.uMotion!.value as THREE.Vector4).set(f.wobble, f.wobbleFreq, this.bendY, this.bendZ);
    (u.uInside!.value as THREE.Vector4).set(f.density, f.granules, f.nucleoid, f.noiseScale);
    (u.uSurface!.value as THREE.Vector4).set(f.bump, f.gloss, f.lattice, f.capsule);
    u.uDivide!.value = this.divide;
    u.uSplit!.value = this.split;
    u.uIor!.value = f.ior;
    (u.uWall!.value as THREE.Vector4).set(f.wallTint.r, f.wallTint.g, f.wallTint.b, f.wall);
    u.uGlow!.value = this.glow;

    // Far to near, so the shader can composite in order.
    const eye = this.tmp.copy(camera.position).applyMatrix4(u.uToLocal!.value as THREE.Matrix4);
    let shown = this.organelles.filter((o) => o.radius > 0.001);
    // Too many at once: the smallest are the ones nobody misses.
    if (shown.length > this.max) shown = shown.sort((a, b) => b.radius - a.radius).slice(0, this.max);
    const sorted = shown.sort((a, b) => b.pos.distanceToSquared(eye) - a.pos.distanceToSquared(eye));
    const A = u.uOrgA!.value as THREE.Vector4[];
    const B = u.uOrgB!.value as THREE.Vector4[];
    const C = u.uOrgC!.value as THREE.Vector4[];
    sorted.forEach((o, i) => {
      A[i]!.set(o.pos.x, o.pos.y, o.pos.z, o.radius);
      B[i]!.set(o.axis.x, o.axis.y, o.axis.z, o.stretch);
      C[i]!.set(o.color.r, o.color.g, o.color.b, o.kind);
    });
    u.uOrgCount!.value = sorted.length;
  }

  dispose(): void {
    this.mesh.material.dispose();
  }
}
