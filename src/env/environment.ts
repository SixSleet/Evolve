import type * as THREE from 'three';
import type { LitHooks } from '../gfx/lit';
import type { MicroWorld } from '../gfx/micro';
import type { Look } from '../gfx/pipeline';
import type { Clock } from '../sim/conditions';

/** Everything around the player in one stage. */
export interface Environment {
  /** Present in the microscopic stages. */
  world?: MicroWorld;
  /** Lighting for creature materials in the macroscopic stages. */
  light?: LitHooks;
  look: Look;
  background: THREE.ShaderMaterial;
  medium: THREE.ShaderMaterial;
  shafts?: THREE.ShaderMaterial;
  /** Follows the simulation: time of day, plumes, progress of the stage. */
  clock?(c: Clock): void;
  update(camera: THREE.PerspectiveCamera, target: THREE.Vector3, time: number, focus: number): void;
  dispose(): void;
}
