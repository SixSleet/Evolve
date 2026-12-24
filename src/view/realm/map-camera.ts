import * as THREE from 'three';
import type { Ground } from './ground';

const cl = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const smooth = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Closest and farthest, world units from the ground in the middle of the picture. */
export const NEAR = 13, FAR = 146;
/** Widest part of the world that may be in the picture on each side: beyond it, there would be nothing left to draw. */
const HALF = 112;

const steep = (dist: number) => 0.62 + 0.44 * smooth(NEAR, 80, dist) + 0.18 * smooth(86, FAR, dist);

/** Looks down on the map. Only the player moves it. It goes where it is told at once, and glides when it flies somewhere. */
export class MapCamera {
  /** Point on the ground in the middle of the picture. It runs on beyond the edge of the map, which repeats. */
  readonly at = new THREE.Vector3();
  dist = 64;
  /** Direction it looks in, seen from above. Minus a quarter turn: north is up. */
  yaw = -Math.PI / 2;
  /** Added to how steeply it looks down. */
  lean = 0;
  /** Shifts the middle of the picture, in shares of it, to leave room for panels. */
  aside = 0;
  /** Where it flies to, and how fast. */
  private goal: { x: number; z: number; dist: number; rate: number } | null = null;
  private wantDist = 64;
  /** Point on the ground that stays under the pointer while it zooms. */
  private hold: { x: number; z: number } | null = null;
  private y = 0;
  private shake = 0;
  private readonly ray = new THREE.Vector3();

  constructor(readonly camera: THREE.PerspectiveCamera, private ground: Ground) {
    this.y = ground.level(0, 0);
  }
  /** On to another map. */
  move(ground: Ground): void {
    this.ground = ground;
  }

  /** How steeply it looks down: flatter close up, to see faces, and steep from afar, to see the map. */
  get pitch(): number {
    return cl(steep(this.dist) + this.lean, 0.35, 1.45);
  }
  get far(): number {
    const { aspect, fov } = this.camera, half = Math.tan((fov * Math.PI) / 360);
    // At the upper edge of the picture the ground is farthest and widest.
    const p = cl(steep(FAR) + this.lean, 0.35, 1.45), up = Math.max(0.3, p - (fov * Math.PI) / 360), wide = (Math.sin(p) / Math.sin(up)) * Math.cos((fov * Math.PI) / 360) * half * aspect;
    return Math.min(FAR, HALF / wide);
  }

  jump(x: number, z: number, dist = this.dist): void {
    this.at.set(x, 0, z);
    this.dist = this.wantDist = cl(dist, NEAR, this.far);
    this.y = this.ground.level(x, z);
    this.goal = this.hold = null;
  }
  /** Glides there, the short way round. */
  fly(x: number, z: number, dist = this.wantDist, rate = 3.4): void {
    const { size } = this.ground.layout.field;
    this.goal = { x: x + size * Math.round((this.at.x - x) / size), z: z + size * Math.round((this.at.z - z) / size), dist: cl(dist, NEAR, this.far), rate };
    this.hold = null;
  }
  get flying(): boolean {
    return !!this.goal;
  }
  /** Moves the map by so much ground. */
  pan(dx: number, dz: number): void {
    this.goal = null;
    this.at.x += dx;
    this.at.z += dz;
  }
  /** Moves it by shares of the picture height, right and up as seen. */
  slide(right: number, up: number): void {
    const s = Math.sin(this.yaw), c = Math.cos(this.yaw), k = this.dist;
    this.pan((-s * right + c * up) * k, (c * right + s * up) * k);
  }
  /** Closer or farther by so many steps, towards a point on the ground. */
  zoom(steps: number, to: { x: number; z: number } | null): void {
    if (this.goal) this.wantDist = this.dist;
    this.goal = null;
    this.wantDist = cl(this.wantDist * 1.16 ** steps, NEAR, this.far);
    this.hold = to;
  }
  turn(dx: number, dy: number): void {
    this.yaw += dx;
    this.lean = cl(this.lean + dy, -0.35, 0.4);
  }
  jolt(k: number): void {
    this.shake = Math.max(this.shake, k);
  }

  update(dt: number, time: number): void {
    const { camera, at, goal } = this;
    this.wantDist = Math.min(this.wantDist, this.far);
    if (goal) {
      const k = 1 - Math.exp(-dt * goal.rate);
      at.x += (goal.x - at.x) * k;
      at.z += (goal.z - at.z) * k;
      this.dist *= (goal.dist / this.dist) ** k;
      this.wantDist = goal.dist;
      if (Math.hypot(goal.x - at.x, goal.z - at.z) < 0.15 && Math.abs(goal.dist / this.dist - 1) < 0.01) this.goal = null;
    } else {
      const was = this.dist;
      this.dist *= (this.wantDist / this.dist) ** (1 - Math.exp(-dt * 11));
      if (this.hold) {
        const k = 1 - this.dist / was;
        at.x += (this.hold.x - at.x) * k;
        at.z += (this.hold.z - at.z) * k;
        if (Math.abs(this.wantDist / this.dist - 1) < 1e-3) this.hold = null;
      }
    }
    this.y += (this.ground.level(at.x, at.z) - this.y) * (1 - Math.exp(-dt * 5));
    at.y = this.y;
    const p = this.pitch, c = Math.cos(p), fx = Math.cos(this.yaw) * c, fz = Math.sin(this.yaw) * c, fy = -Math.sin(p);
    camera.position.set(at.x - fx * this.dist, at.y - fy * this.dist, at.z - fz * this.dist);
    // Never into a hill.
    const low = this.ground.top(camera.position.x, camera.position.z) + 3.5;
    if (camera.position.y < low) camera.position.y = low;
    this.shake = Math.max(0, this.shake - dt * 1.4);
    if (this.shake > 0) {
      const s = this.shake ** 2 * this.dist * 0.012;
      camera.position.x += Math.sin(time * 47) * s;
      camera.position.y += Math.sin(time * 53 + 1) * s;
      camera.position.z += Math.cos(time * 43 + 2) * s;
    }
    camera.up.set(0, 1, 0);
    camera.lookAt(at);
    if (this.aside) camera.setViewOffset(1, 1, this.aside, 0, 1, 1);
    else if (camera.view?.enabled) camera.clearViewOffset();
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  }

  /** The point on the ground under a point of the picture, -1..1. */
  under(nx: number, ny: number): { x: number; z: number } | null {
    const { camera, ray } = this, o = camera.position;
    ray.set(nx, ny, 0.5).unproject(camera).sub(o).normalize();
    if (ray.y > -0.04) return null;
    let y = this.at.y;
    for (let i = 0; i < 6; i++) {
      const t = (y - o.y) / ray.y;
      y = y * 0.3 + this.ground.top(o.x + ray.x * t, o.z + ray.z * t) * 0.7;
    }
    const t = (y - o.y) / ray.y;
    return { x: o.x + ray.x * t, z: o.z + ray.z * t };
  }
  /** Where something in the world is: the copy of it that is nearest to the middle of the picture. */
  near(x: number, y: number, z: number, out: THREE.Vector3): THREE.Vector3 {
    const { size } = this.ground.layout.field;
    return out.set(x + size * Math.round((this.at.x - x) / size), y, z + size * Math.round((this.at.z - z) / size));
  }
}
