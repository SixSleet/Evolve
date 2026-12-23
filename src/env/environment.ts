import type * as THREE from 'three';
import type { MicroWorld } from '../gfx/micro';
import type { Look } from '../gfx/pipeline';

/** Everything around the player in one stage. */
export interface Environment {
  /** Present in the microscopic stages. */
  world?: MicroWorld;
  look: Look;
  background: THREE.ShaderMaterial;
  medium: THREE.ShaderMaterial;
  shafts?: THREE.ShaderMaterial;
  update(camera: THREE.PerspectiveCamera, target: THREE.Vector3, time: number, focus: number): void;
  dispose(): void;
}
