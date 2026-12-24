import * as THREE from 'three';
import type { World } from '../sim/world';

/** Beyond this the haze hides everything. */
const GONE = 60;
/** Seconds after which it is let go wherever it is. */
const LONG = 24;
const q = new THREE.Quaternion(), still = new THREE.Quaternion(), d = new THREE.Vector3();

export interface Way {
  /** Speed in units per second, 0 for one that stays. */
  cruise: number;
  /** Where it would like to go, as an angle from its heading, and how much it climbs. */
  turn: number;
  rise?: number;
  /** Seconds before it sets off. */
  wait?: number;
}

/**
 * One of the family that goes its own way after a birth. It is only in the picture: the simulation
 * has let go of it. Positions are those of the view, which run on across the seam of the world.
 */
export class Leaver {
  readonly pos: THREE.Vector3;
  /** Heading, which follows the way it moves. */
  readonly h: THREE.Vector3;
  t = 0;
  /** Falls to 0 in the last second. */
  left = 1;
  private readonly v = new THREE.Vector3();
  private readonly to = new THREE.Vector3(1, 0, 0);

  /** `eye` is where the lens is: nobody swims into it. */
  constructor(w: World, pos: THREE.Vector3, h: THREE.Vector3, eye: THREE.Vector3, readonly size: number, public phase: number, private readonly way: Way) {
    this.pos = pos.clone();
    this.h = h.clone();
    const { cruise, turn, rise = 0 } = way;
    if (!cruise) return;
    // The most open water in about that direction.
    const course = Math.atan2(h.z, h.x) + turn, pad = size * (w.stage.micro ? 1.2 : 0.25);
    const ex = eye.x - pos.x, ez = eye.z - pos.z, off = Math.hypot(ex, ez) || 1;
    let best = -1e9;
    for (let i = 0; i < 15; i++) {
      const a = course + (i % 2 ? 0.2 : -0.2) * Math.ceil(i / 2), x = Math.cos(a), z = Math.sin(a);
      let open = 0;
      for (let far = size; far < 46 && w.free(pos.x + x * far, pos.y + rise * far, pos.z + z * far, pad); far += Math.max(1.5, size)) open = far;
      const score = Math.min(open, 40) - i * 1.2 - 60 * Math.max(0, (x * ex + z * ez) / off - 0.45);
      if (score > best) {
        best = score;
        this.to.set(x, rise, z).normalize();
      }
    }
    this.v.copy(this.to).multiplyScalar(cruise * 0.1);
  }

  get speed(): number {
    return this.v.length();
  }

  /** Returns false when nobody can see it any more. */
  step(w: World, camera: THREE.Vector3, dt: number, floats: boolean): boolean {
    const { way, v, h, pos } = this;
    this.t += dt;
    if (way.cruise) {
      if (this.t > (way.wait ?? 0)) this.v.lerp(d.copy(this.to).multiplyScalar(way.cruise), 1 - Math.exp(-dt * 0.9));
      const speed = v.length();
      if (speed > 1e-3) h.applyQuaternion(q.setFromUnitVectors(h, d.copy(v).divideScalar(speed)).slerp(still, Math.exp(-dt * 1.7))).normalize();
      pos.addScaledVector(v, dt);
      this.phase += dt * Math.PI * 2 * (w.stage.micro ? 0.5 + 0.35 * speed : 0.35 + (1.5 * speed) / this.size);
      if (floats) pos.y = Math.min(w.stage.ceiling, Math.max(pos.y, w.layout.field.height(pos.x, pos.z) + this.size * (w.stage.micro ? 1.1 : 0.2)));
    }
    this.left = Math.min(1, Math.max(0, LONG - this.t));
    return pos.distanceTo(camera) < GONE + this.size * 2 && (this.t < LONG || !way.cruise);
  }
}
