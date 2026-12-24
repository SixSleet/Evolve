import * as THREE from 'three';
import type { Sight } from '../bio/flock';
import { scan } from '../gfx/assets';
import { globals } from '../gfx/globals';
import { lit, litDepth, mergeHooks, scannedHooks, type LitHooks } from '../gfx/lit';
import { scanMesh } from '../gfx/meshes';
import { LAYER } from '../gfx/pipeline';
import { wrap } from '../sim/layout';
import { wrapped } from './scatter';

/** One fixed thing in the world. */
export interface Prop {
  pos: THREE.Vector3;
  quat: THREE.Quaternion;
  scale: THREE.Vector3;
  /** For culling. */
  size: number;
  part: number;
  tint: THREE.Color;
}

export interface StoneOptions {
  tint?: THREE.Color;
  desaturate?: number;
  relief?: number;
  cutout?: boolean;
  /** Extra hooks, for growth on top and the like. */
  extra?: LitHooks;
  cast?: boolean;
  /** Below this detail (pixels) the light version is good enough. Lower keeps the full mesh for longer. */
  nearLod?: 0 | 1;
}

const at = new THREE.Vector3(), m = new THREE.Matrix4();

/** Photogrammetry scattered through the world, culled and simplified by distance each frame. */
export class Stones {
  private readonly sets: { near: THREE.InstancedMesh; far: THREE.InstancedMesh }[] = [];
  private readonly mats: THREE.Material[] = [];
  readonly sizes: [number, number, number][] = [];

  private constructor(private readonly nearLod: number) {}

  static async create(scene: THREE.Object3D, name: string, light: LitHooks, capacity: number, o: StoneOptions = {}): Promise<Stones> {
    const [parts, tex] = await Promise.all([scanMesh(name), scan(name)]);
    const s = new Stones(o.nearLod ?? 1);
    const hooks = wrapped(mergeHooks(light, scannedHooks(tex.color, tex.detail, { ...(o.tint ? { tint: o.tint } : {}), desaturate: o.desaturate ?? 0, relief: o.relief ?? 1, cutout: o.cutout ?? false }), o.extra ?? {}, { cut: true }));
    const mat = lit(new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0, side: o.cutout ? THREE.DoubleSide : THREE.FrontSide }), hooks);
    const depth = litDepth(hooks);
    s.mats.push(mat, depth);
    for (const p of parts) {
      s.sizes.push(p.size);
      const mesh = (g: THREE.BufferGeometry) => {
        const i = new THREE.InstancedMesh(g, mat, capacity);
        i.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        i.setColorAt(0, new THREE.Color(1, 1, 1));
        i.instanceColor!.setUsage(THREE.DynamicDrawUsage);
        i.customDepthMaterial = depth;
        i.castShadow = o.cast ?? true;
        i.receiveShadow = true;
        i.frustumCulled = false;
        i.count = 0;
        i.layers.set(LAYER.opaque);
        scene.add(i);
        return i;
      };
      s.sets.push({ near: mesh(p.near), far: mesh(p.far) });
    }
    return s;
  }

  draw(items: readonly Prop[], sight: Sight, tile: number): void {
    const mid = globals.uEye.value;
    for (const s of this.sets) s.near.count = s.far.count = 0;
    for (const p of items) {
      at.set(mid.x + wrap(p.pos.x - mid.x, tile), p.pos.y, mid.z + wrap(p.pos.z - mid.z, tile));
      const lod = sight.lod(at, p.size);
      if (lod < 0) continue;
      const set = this.sets[p.part % this.sets.length]!;
      const mesh = lod <= this.nearLod ? set.near : set.far;
      const i = mesh.count;
      if (i >= mesh.instanceMatrix.count) continue;
      mesh.count = i + 1;
      mesh.setMatrixAt(i, m.compose(at, p.quat, p.scale));
      mesh.setColorAt(i, p.tint);
    }
    for (const s of this.sets)
      for (const x of [s.near, s.far]) {
        x.visible = x.count > 0;
        x.instanceMatrix.needsUpdate = true;
        x.instanceColor!.needsUpdate = true;
      }
  }

  dispose(): void {
    for (const s of this.sets)
      for (const x of [s.near, s.far]) {
        x.removeFromParent();
        x.dispose();
      }
    for (const x of this.mats) x.dispose();
  }
}
