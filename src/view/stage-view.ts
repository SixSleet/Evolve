import * as THREE from 'three';
import type { Environment } from '../env/environment';
import type { FrameInput, Pipeline } from '../gfx/pipeline';
import { wrap } from '../sim/layout';
import type { World } from '../sim/world';

/** What the game tells a view each frame beyond the state of the simulation. */
export interface Mood {
  /** Seconds since the last simulation step, to smooth motion on fast screens. */
  lag: number;
  /** Animation clock, seconds. */
  time: number;
  dt: number;
  /** 0 whole, 1 two daughters. */
  divide: number;
  /** Recent damage, 0..1, and its colour. */
  pain: number;
  painTint: THREE.Color;
}

export interface StageView {
  readonly scene: THREE.Scene;
  readonly env: Environment;
  /** The player's position in view space, continuous across the seam of the world. */
  readonly pos: THREE.Vector3;
  /** Distance the camera likes to keep, the height it aims above the body, and how far it looks down on it. */
  readonly framing: { distance: number; lift: number; tilt?: number };
  /** Takes over a new generation: rebuilds the player's body from its genome. */
  adopt(w: World, genome: readonly string[]): void;
  update(w: World, camera: THREE.PerspectiveCamera, mood: Mood): void;
  dispose(): void;
}

/** `blur` scales the depth of field: 1 for a macro lens close up, less as it backs off. */
export function frameOf(v: StageView, camera: THREE.PerspectiveCamera, time: number, focus: number, fade = 0, blur = 1): FrameInput {
  const e = v.env, look = blur < 1 ? { ...e.look, aperture: e.look.aperture * blur, aberration: e.look.aberration * (0.35 + 0.65 * blur) } : e.look;
  return { scene: v.scene, camera, time, focus, look, background: e.background, medium: e.medium, ...(e.shafts ? { shafts: e.shafts } : {}), fade };
}

/** Maps the simulation's ring-shaped world to continuous view coordinates around the player. */
export class Anchor {
  readonly pos = new THREE.Vector3();
  private lx = NaN;
  private lz = 0;
  private w!: World;
  private lag = 0;

  follow(w: World, lag: number): void {
    const p = w.you;
    if (Number.isNaN(this.lx) || this.w !== w) this.pos.set(p.x, p.y, p.z);
    else {
      this.pos.x += wrap(p.x - this.lx, w.tile);
      this.pos.z += wrap(p.z - this.lz, w.tile);
    }
    this.lx = p.x;
    this.lz = p.z;
    this.w = w;
    this.lag = lag;
    this.pos.y = p.y;
  }
  /** The player with motion smoothed between steps. */
  player(out: THREE.Vector3): THREE.Vector3 {
    const p = this.w.you;
    return out.set(this.pos.x + p.vx * this.lag, p.y + p.vy * this.lag, this.pos.z + p.vz * this.lag);
  }
  at(o: { x: number; y: number; z: number; vx?: number; vy?: number; vz?: number }, out: THREE.Vector3): THREE.Vector3 {
    const l = this.lag;
    return out.set(
      this.pos.x + wrap(o.x - this.lx, this.w.tile) + (o.vx ?? 0) * l,
      o.y + (o.vy ?? 0) * l,
      this.pos.z + wrap(o.z - this.lz, this.w.tile) + (o.vz ?? 0) * l,
    );
  }
}

const mx = new THREE.Matrix4(), ax = new THREE.Vector3(), ay = new THREE.Vector3(), az = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);

/** Rotation that points +x along a heading and keeps +y as upright as it can, or as close to `n` as it can. */
export function aim(hx: number, hy: number, hz: number, out: THREE.Quaternion, n: THREE.Vector3 = up): THREE.Quaternion {
  ax.set(hx, hy, hz).normalize();
  ay.copy(n).addScaledVector(ax, -n.dot(ax));
  if (ay.lengthSq() < 1e-6) ay.set(1, 0, 0);
  ay.normalize();
  az.crossVectors(ax, ay);
  return out.setFromRotationMatrix(mx.makeBasis(ax, ay, az));
}

export type ViewFactory = (pipeline: Pipeline, w: World) => Promise<StageView>;
