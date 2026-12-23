import type * as THREE from 'three';
import type { LitHooks } from '../gfx/lit';
import type { MicroWorld } from '../gfx/micro';
import type { Look } from '../gfx/pipeline';
import type { Clock } from '../sim/conditions';

/** Light that reaches a grain adrift near the player, as the radiance of something white. */
export interface Lamp {
  /** Towards the sun, the moon or the lamp. */
  dir: THREE.Vector3;
  key: THREE.Color;
  /** From all around. */
  fill: THREE.Color;
  /** What the water between it and the lens takes away per unit, and what it puts in its place. */
  loss: THREE.Vector3;
  veil: THREE.Color;
}

/** Everything around the player in one stage. */
export interface Environment {
  /** Present in the microscopic stages. */
  world?: MicroWorld;
  /** Lighting for creature materials in the macroscopic stages. */
  light?: LitHooks;
  /** For clouds of mud, blood or poison. */
  lamp?: Lamp;
  look: Look;
  background: THREE.ShaderMaterial;
  medium: THREE.ShaderMaterial;
  shafts?: THREE.ShaderMaterial;
  /** Follows the simulation: time of day, plumes, progress of the stage. */
  clock?(c: Clock): void;
  update(camera: THREE.PerspectiveCamera, target: THREE.Vector3, time: number, focus: number): void;
  dispose(): void;
}
