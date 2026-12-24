import * as THREE from 'three';
import { breathe } from '../core/breath';
import type { LitHooks } from '../gfx/lit';
import type { Pipeline } from '../gfx/pipeline';
import { buildArthropod, type ArthropodForm } from './arthropod';
import { Creature, type CreatureModel, type Pose } from './creature';
import { buildFish, CROWD, HERO, viscera, type FishForm } from './fish';
import { atDensity } from './mesh';

/** 0 is for looking at closely, 2 for a shape in the haze. */
export type Lod = 0 | 1 | 2;
export type Maker = (lod: Lod) => CreatureModel;

const DENSITY = [1, 0.62, 0.3] as const;

export const fishAt = (form: () => FishForm): Maker => (lod) => atDensity(DENSITY[lod], () => buildFish(form(), lod ? CROWD : HERO));
/** A fish you can look into. */
export const glassFishAt = (form: () => FishForm, clear: number, heart: boolean): Maker => (lod) => {
  const model = { ...fishAt(form)(lod), clear };
  return lod < 2 ? { ...model, core: atDensity(DENSITY[lod], () => viscera(form().profile, heart)) } : model;
};
export const arthropodAt = (form: () => ArthropodForm): Maker => (lod) => atDensity(DENSITY[lod], () => buildArthropod(form(), lod ? CROWD : HERO));
export const softAt = (make: () => CreatureModel): Maker => (lod) => atDensity(DENSITY[lod], make);

/** Culling and level of detail for one frame. */
export class Sight {
  private readonly frustum = new THREE.Frustum();
  private readonly m = new THREE.Matrix4();
  private readonly ball = new THREE.Sphere();
  readonly eye = new THREE.Vector3();
  /** Pixels covered by one unit at distance one. */
  private scale = 1;
  /** Nothing is visible through more water than this. */
  range = 130;

  look(camera: THREE.PerspectiveCamera, pixels: number): void {
    camera.updateMatrixWorld();
    this.m.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    this.frustum.setFromProjectionMatrix(this.m);
    this.eye.setFromMatrixPosition(camera.matrixWorld);
    this.scale = pixels / (2 * Math.tan((camera.fov * Math.PI) / 360));
  }

  /** Level of detail for something this big at this place, or -1 when it cannot be seen. `reach` keeps shadows of things just out of view. */
  lod(pos: THREE.Vector3, size: number, reach = size * 0.6 + 7): Lod | -1 {
    const d = pos.distanceTo(this.eye);
    if (d - size > this.range) return -1;
    this.ball.set(pos, reach);
    if (!this.frustum.intersectsSphere(this.ball)) return -1;
    const px = (size * this.scale) / Math.max(0.1, d - size * 0.4);
    return px > 230 ? 0 : px > 62 ? 1 : 2;
  }
}

/** Many individuals of one kind. Each frame every one of them is drawn with as much detail as it needs. */
export class Flock {
  readonly bodies: Creature[] = [];

  static async create(pipeline: Pipeline, scene: THREE.Object3D, make: Maker, capacity: number, light: LitHooks, textureSize = 512, lods: readonly Lod[] = [0, 1, 2]): Promise<Flock> {
    const f = new Flock();
    for (const lod of lods) {
      const c = new Creature(pipeline, make(lod), capacity, light, f.bodies[0] ?? textureSize);
      f.bodies.push(c);
      scene.add(c.mesh);
      await breathe();
    }
    return f;
  }
  private constructor() {}

  begin(): void {
    for (const b of this.bodies) b.begin();
  }
  add(p: Pose, sight: Sight, reach?: number): boolean {
    const lod = sight.lod(p.pos, p.size, reach);
    if (lod < 0) return false;
    this.bodies[Math.min(lod, this.bodies.length - 1)]!.add(p);
    return true;
  }
  end(): void {
    for (const b of this.bodies) b.end();
  }
  dispose(): void {
    // The first body owns the skin.
    for (const b of [...this.bodies].reverse()) {
      b.mesh.removeFromParent();
      b.dispose();
    }
  }
}
