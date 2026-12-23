import * as THREE from 'three';
import { wrap } from '../sim/layout';
import type { World } from '../sim/world';

/** Third-person camera on a soft leash. Yaw 0 looks along +x. */
export class ChaseCamera {
  yaw = 0;
  pitch = -0.16;
  zoom = 1;
  /** Slow orbit used by the title and the evolution screen. */
  orbit = 0;
  /** Shifts the subject sideways on screen, -1..1, to leave room for a panel. */
  aside = 0;
  /** The same, upwards. */
  above = 0;
  /** Distance to the subject: what the lens focuses on. */
  focus = 5;
  private readonly at = new THREE.Vector3(NaN, 0, 0);
  private dist = 6;
  private shift = 0;
  private rise = 0;
  private readonly fwd = new THREE.Vector3();
  private shake = 0;

  constructor(readonly camera: THREE.PerspectiveCamera) {}

  forward(out = this.fwd): THREE.Vector3 {
    const c = Math.cos(this.pitch);
    return out.set(Math.cos(this.yaw) * c, Math.sin(this.pitch), Math.sin(this.yaw) * c);
  }

  /** Forget the old position, for example after a birth. */
  cut(): void {
    this.at.x = NaN;
    this.shift = this.aside;
    this.rise = this.above;
  }

  bump(amount: number): void {
    this.shake = Math.min(1, this.shake + amount);
  }

  update(w: World, target: THREE.Vector3, framing: { distance: number; lift: number }, dt: number, time: number): void {
    const { camera } = this;
    const size = w.traits.size;
    if (Number.isNaN(this.at.x)) {
      this.at.copy(target);
      this.dist = framing.distance * size * this.zoom;
    } else this.at.lerp(target, 1 - Math.exp(-dt * (w.stage.micro ? 16 : 11)));
    const f = this.forward();
    const want = framing.distance * size * this.zoom;
    const lift = framing.lift * size;
    const origin = target.clone().lerp(this.at, 0.6);
    origin.y += lift;

    // Pull in when a rock or the ground is in the way.
    let clear = want;
    for (const r of w.layout.rocks) {
      if (r.r < size * 0.25) continue;
      const ox = wrap(origin.x - r.x, w.tile), oy = origin.y - (r.y + r.r * 0.5), oz = wrap(origin.z - r.z, w.tile);
      const rad = r.r * 1.12;
      const b = -(ox * f.x + oy * f.y + oz * f.z);
      const c = ox * ox + oy * oy + oz * oz - rad * rad;
      const disc = b * b - c;
      if (disc <= 0 || c <= 0) continue;
      const t = -b - Math.sqrt(disc);
      if (t > 0 && t < clear) clear = Math.max(size * 1.4, t * 0.94);
    }
    const field = w.layout.field;
    for (let i = 1; i <= 8; i++) {
      const t = (clear * i) / 8;
      if (origin.y - f.y * t < field.height(origin.x - f.x * t, origin.z - f.z * t) + 0.35 * Math.min(1, size)) {
        clear = Math.max(size * 1.2, (clear * (i - 1)) / 8 + clear * 0.03);
        break;
      }
    }
    const k = clear < this.dist ? 14 : 2.2;
    this.dist += (clear - this.dist) * (1 - Math.exp(-dt * k));
    this.shift += (this.aside - this.shift) * (1 - Math.exp(-dt * 4));
    this.rise += (this.above - this.rise) * (1 - Math.exp(-dt * 4));

    camera.position.copy(origin).addScaledVector(f, -this.dist);
    const g = field.height(camera.position.x, camera.position.z) + (w.stage.micro ? 0.45 : 0.3);
    if (camera.position.y < g) camera.position.y = g;
    if (w.stage.micro && camera.position.y > w.stage.ceiling + 3) camera.position.y = w.stage.ceiling + 3;
    if (!w.stage.micro && w.stage.id !== 'delta' && camera.position.y > w.stage.ceiling - 0.4) camera.position.y = w.stage.ceiling - 0.4;
    this.waterline(w, camera.position);
    this.shake = Math.max(0, this.shake - dt * 1.8);
    if (this.shake > 0) {
      const a = this.shake ** 2 * size * 0.12;
      camera.position.x += Math.sin(time * 61) * a;
      camera.position.y += Math.sin(time * 53 + 1) * a;
    }
    camera.near = Math.max(0.03, Math.min(0.3, size * 0.05));
    camera.lookAt(origin.x, origin.y + this.dist * 0.04, origin.z);
    // A lens shift, not a turn: the subject moves aside without a change of perspective.
    camera.updateProjectionMatrix();
    camera.projectionMatrix.elements[8] = -this.shift;
    camera.projectionMatrix.elements[9] = -this.rise;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    camera.updateMatrixWorld();
    this.focus = Math.max(0.2, camera.position.distanceTo(target) - size * (w.stage.micro ? 0.8 : 0.12));
  }

  /** The lens is either under water or above it, never cut by the surface. */
  private waterline(w: World, p: THREE.Vector3): void {
    if (w.stage.id !== 'delta') return;
    const gap = 0.55;
    if (Math.abs(p.y) < gap) p.y = p.y >= 0 ? gap : -gap;
  }
}
