import * as THREE from 'three';
import { globals } from '../gfx/globals';
import type { World } from '../sim/world';

/** How far the lens may leave the body: beyond this the world is not simulated in detail. */
const LEASH = 42;
/** Farthest the lens backs off, world units. */
const FAR = 62;
const cl = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);

/**
 * Third-person camera that looks down on the body from a distance. It follows, and only the player
 * turns it, unless it is told to stay behind the body. Set free, it stays where the player put it.
 * Yaw 0 looks along +x.
 */
export class ChaseCamera {
  yaw = 0;
  pitch = -0.16;
  /** Distance, relative to what the stage considers close. */
  zoom = 1;
  /** Shifts the subject sideways on screen, -1..1, to leave room for a panel. */
  aside = 0;
  /** The same, upwards. */
  above = 0;
  /** Distance to the subject: what the lens focuses on. */
  focus = 5;
  /** Stays where it is instead of following the body. */
  free = false;
  /** While following, swings round until it looks where the body is heading. */
  behind = false;
  /** Seconds in which it backs off or comes closer without haste, for example after a birth. */
  calm = 0;
  /** Seconds left of the view the player just turned to. */
  private held = 0;
  /** Point a free camera looks at, view coordinates. */
  private readonly spot = new THREE.Vector3();
  private readonly at = new THREE.Vector3(NaN, 0, 0);
  private readonly origin = new THREE.Vector3();
  private dist = 6;
  private shift = 0;
  private rise = 0;
  private readonly boom = new THREE.Vector3();
  /** How far the boom has tipped up to look over the ground, radians. */
  private climb = 0;
  private shake = 0;
  private close = 6;

  constructor(readonly camera: THREE.PerspectiveCamera) {}

  /** Direction from the camera to the subject with the boom tipped up by `rise`. */
  private along(rise: number, out: THREE.Vector3): THREE.Vector3 {
    const p = Math.max(-1.5, this.pitch - rise), c = Math.cos(p);
    return out.set(Math.cos(this.yaw) * c, Math.sin(p), Math.sin(this.yaw) * c);
  }

  /** Forgets the old position. With `steady` it goes on looking from the same angle. */
  cut(steady = false): void {
    this.at.x = NaN;
    if (!steady) this.climb = NaN;
    this.shift = this.aside;
    this.rise = this.above;
  }

  bump(amount: number): void {
    this.shake = Math.min(1, this.shake + amount);
  }

  turn(dx: number, dy: number): void {
    this.held = 2.5;
    this.yaw += dx;
    this.pitch = cl(this.pitch - dy, -1.45, 1.2);
  }
  scale(k: number): void {
    this.calm = 0;
    this.zoom = cl(this.zoom * k, 0.7, FAR / this.close);
  }
  setFree(on: boolean): void {
    if (on && !this.free) this.spot.copy(Number.isNaN(this.at.x) ? this.origin : this.at);
    this.free = on;
  }
  /** Moves a free camera sideways and forwards over the ground, world units. */
  move(right: number, ahead: number): void {
    this.setFree(true);
    const c = Math.cos(this.yaw), s = Math.sin(this.yaw);
    this.spot.x += c * ahead - s * right;
    this.spot.z += s * ahead + c * right;
  }
  /**
   * Where a hand at this point of the screen leads the body. When the camera turns with the body,
   * ahead is always into the picture, so the body steers like something that flies.
   */
  lead(p: { x: number; y: number; z: number }, w: World, x: number, y: number): { x: number; y: number; z: number } {
    if (!this.behind || this.free) return p;
    const k = this.perPixel * 1.5, right = (x - innerWidth / 2) * k, up = (innerHeight * 0.47 - y) * k, ahead = 90 * k;
    const c = Math.cos(this.yaw), s = Math.sin(this.yaw), you = w.you;
    return { x: you.x + c * ahead - s * right, y: you.y + up, z: you.z + s * ahead + c * right };
  }
  /** World units per pixel at the subject. */
  get perPixel(): number {
    return (2 * this.dist * Math.tan((this.camera.fov * Math.PI) / 360)) / innerHeight;
  }
  /** 1 close up, falling as the lens backs off. A lens that sees more also keeps more in focus. */
  get depthOfField(): number {
    return Math.min(1, (this.close / Math.max(0.1, this.dist)) ** 1.35);
  }

  /** `target` is what the lens follows. */
  update(w: World, target: THREE.Vector3, framing: { distance: number; lift: number; tilt?: number }, dt: number, time: number): void {
    const { camera, origin } = this;
    const size = w.traits.size, micro = w.stage.micro, field = w.layout.field;
    this.close = framing.distance * size;
    const want = Math.min(FAR, this.close * this.zoom);
    if (Number.isNaN(this.at.x)) {
      this.at.copy(target);
      this.spot.copy(target);
      this.dist = want;
    }
    this.held = Math.max(0, this.held - dt);
    if (this.behind && !this.free && this.held === 0) {
      // Slow enough that a cell tumbling about does not make anyone seasick.
      const p = w.you, drive = cl(p.effort * 1.6 - 0.15, 0, 1) * Math.hypot(p.hx, p.hz);
      const off = Math.atan2(p.hz, p.hx) - this.yaw;
      this.yaw += Math.atan2(Math.sin(off), Math.cos(off)) * (1 - Math.exp(-dt * 1.1 * drive));
    }
    if (this.free) {
      const dx = this.spot.x - target.x, dz = this.spot.z - target.z, d = Math.hypot(dx, dz);
      if (d > LEASH) {
        this.spot.x = target.x + (dx / d) * LEASH;
        this.spot.z = target.z + (dz / d) * LEASH;
      }
      this.spot.y += (cl(target.y, field.height(this.spot.x, this.spot.z) + size * 0.5, w.stage.ceiling) - this.spot.y) * (1 - Math.exp(-dt * 2));
      this.at.lerp(this.spot, 1 - Math.exp(-dt * 14));
      origin.copy(this.at);
    } else {
      // Soft enough that small turns and jolts of the body do not shake the picture.
      this.at.lerp(target, 1 - Math.exp(-dt * (this.zoom > 1.5 ? 4.5 : 12)));
      const slack = want * 0.16, d = this.at.distanceTo(target);
      if (d > slack) this.at.lerp(target, 1 - slack / d);
      origin.copy(this.at);
    }
    origin.y += framing.lift * size;

    // Tip up until nothing of the ground hides the subject.
    const f = this.boom, tilt = framing.tilt ?? 0;
    const margin = size * (micro ? 0.3 : 0.16);
    let rise = tilt;
    for (; rise < 1.3; rise += 0.07) {
      this.along(rise, f);
      let open = true;
      for (let i = 2; i <= 9 && open; i++) {
        const t = (want * i) / 9;
        open = origin.y - f.y * t > field.height(origin.x - f.x * t, origin.z - f.z * t) + margin * Math.min(1, i / 5);
      }
      if (open) break;
    }
    if (Number.isNaN(this.climb)) this.climb = rise;
    this.climb += (rise - this.climb) * (1 - Math.exp(-dt * (rise > this.climb ? 6 : 1.5)));
    this.along(this.climb, f);

    this.calm = Math.max(0, this.calm - dt);
    this.dist += (want - this.dist) * (1 - Math.exp(-dt * (7 - 5.4 * Math.min(1, this.calm))));
    this.shift += (this.aside - this.shift) * (1 - Math.exp(-dt * 4));
    this.rise += (this.above - this.rise) * (1 - Math.exp(-dt * 4));

    camera.position.copy(origin).addScaledVector(f, -this.dist);
    const g = field.height(camera.position.x, camera.position.z) + (micro ? 0.45 : 0.3);
    if (camera.position.y < g) camera.position.y = g;
    if (micro && camera.position.y > w.stage.ceiling + 3) camera.position.y = w.stage.ceiling + 3;
    if (!micro && w.stage.id !== 'delta' && camera.position.y > w.stage.ceiling - 0.4) camera.position.y = w.stage.ceiling - 0.4;
    this.waterline(w, camera.position);
    this.shake = Math.max(0, this.shake - dt * 1.8);
    if (this.shake > 0) {
      const a = this.shake ** 2 * size * 0.12;
      camera.position.x += Math.sin(time * 61) * a;
      camera.position.y += Math.sin(time * 53 + 1) * a;
    }
    camera.near = cl(this.dist * 0.02, 0.03, 0.4);
    camera.lookAt(origin.x, origin.y + this.dist * 0.04, origin.z);
    // A lens shift, not a turn: the subject moves aside without a change of perspective.
    camera.updateProjectionMatrix();
    camera.projectionMatrix.elements[8] = -this.shift;
    camera.projectionMatrix.elements[9] = -this.rise;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    camera.updateMatrixWorld();
    const seen = camera.position.distanceTo(this.free ? origin : target);
    this.focus = Math.max(0.2, seen - size * (micro ? 0.8 : 0.12));
    // Nothing stands between the lens and the family.
    globals.uCut.value.set(target.x, target.y, target.z, Math.max(size * (micro ? 1.9 : 0.62), size * w.flock.loose * (micro ? 0.85 : 0.5), camera.position.distanceTo(target) * 0.1));
  }

  /** The lens is either under water or above it, never cut by the surface. */
  private waterline(w: World, p: THREE.Vector3): void {
    if (w.stage.id !== 'delta') return;
    const gap = 0.55;
    if (Math.abs(p.y) < gap) p.y = p.y >= 0 ? gap : -gap;
  }
}
