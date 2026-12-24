/** Postures and strikes, laid over the way a body swims or walks. */
import * as THREE from 'three';
import type { Pose } from '../bio/creature';
import type { Player, World } from '../sim/world';
import type { MacroBody } from './macro-body';

const smooth = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const q = new THREE.Quaternion(), d = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 1), X = new THREE.Vector3(1, 0, 0);
const STONE = new THREE.Color(0.95, 0.86, 0.68);

/** Changes `pose` for whatever the body of `who` is holding or striking with. `ground` is the height of the ground below it; `at` finds a thing in view space. */
export function gesture(w: World, who: Player, b: MacroBody, pose: Pose, ground: number, time: number, at: (o: { x: number; y: number; z: number }, out: THREE.Vector3) => THREE.Vector3): void {
  const size = pose.size, k = smooth(0, 1, w.fold), busy = Math.sin(Math.PI * w.fold);
  pose.tuck = 0;
  if (w.posture && k > 0) {
    pose.amp *= 1 - 0.85 * k;
    pose.legAmp *= 1 - k;
    pose.yaw *= 1 - k;
    switch (w.posture.id) {
      case 'enroll':
        // Head under tail, belly inside. The ball rests on its back plates.
        pose.pitch = mix(pose.pitch, -7, k);
        pose.tuck = smooth(0.1, 0.6, w.fold);
        pose.grab = mix(pose.grab, 0, k);
        pose.pos.y = mix(pose.pos.y, ground + 0.35 * size, k);
        break;
      case 'burrow':
      case 'plough':
      case 'silk':
        // It wriggles its way down until only the top of the back shows.
        pose.pos.y = mix(pose.pos.y, ground - (b.gait === 'stand' ? 0.42 : 0.035) * size, k);
        pose.pitch *= 1 - k;
        pose.yaw += 0.5 * busy * Math.sin(time * 13);
        pose.amp += 0.9 * busy;
        pose.legAmp += 0.9 * busy;
        pose.tuck = 0.5 * k;
        break;
      case 'filter':
        // The tail is in the sand, the mouth in the current.
        pose.pos.y = mix(pose.pos.y, ground + 0.05 * size, k);
        pose.quat.multiply(q.setFromAxisAngle(Z, 0.98 * k));
        pose.yaw += k * 0.22 * Math.sin(time * 0.7) + 0.6 * busy * Math.sin(time * 12);
        pose.pitch += 0.35 * k;
        pose.jaw = mix(pose.jaw, 0.5, k);
        break;
      case 'mottled':
        pose.pos.y -= 0.05 * size * k;
        pose.legAmp = 0;
        pose.tint.lerp(STONE, 0.6 * k);
        break;
      default:
        break;
    }
  }

  // A sting or a blow of the tail lasts as long as the trace it leaves.
  const dart = who === w.you ? w.traces.find((t) => t.kind === 'dart' && t.to) : null;
  if (dart?.to) {
    const u = Math.min(1, dart.age / dart.life), push = Math.sin(Math.PI * u);
    at(dart.to, d).sub(pose.pos);
    const far = d.length() || 1;
    d.divideScalar(far);
    if (w.abilities.some((a) => a.id === 'telson')) {
      pose.yaw = 1.5 * Math.sin(u * Math.PI * 1.6 + 0.4) * (1 - u * 0.5);
      pose.pos.addScaledVector(d, 0.1 * size * push);
    } else if (w.abilities.some((a) => a.id === 'stinger')) {
      pose.pitch += 2.4 * push;
      pose.pos.addScaledVector(d, 0.18 * size * push);
    } else {
      pose.pos.addScaledVector(d, Math.min(0.35 * size, far * 0.5) * push);
      pose.grab = Math.max(pose.grab, push);
    }
  }
  // Seizing prey: the head jerks forwards.
  const bite = Math.min(1, who.bite * 2);
  if (bite > 0) pose.pos.addScaledVector(d.copy(X).applyQuaternion(pose.quat), 0.1 * size * Math.sin(Math.PI * bite));
}

const limp = new WeakMap<object, number>();
/** A paralysed animal goes slack and rolls onto its side. */
export function slacken(c: { id: number; numb: number }, pose: Pose, dt: number, rolls: boolean): void {
  const was = limp.get(c) ?? 0;
  if (was < 0.005 && c.numb <= 0) return;
  const k = was + ((c.numb > 0 ? 1 : 0) - was) * (1 - Math.exp(-dt * (c.numb > 0 ? 5 : 3)));
  limp.set(c, k);
  pose.amp *= 1 - k;
  pose.legAmp *= 1 - k;
  pose.yaw = mix(pose.yaw, c.id % 2 ? 0.4 : -0.4, k);
  pose.jaw = mix(pose.jaw, 0.14, k);
  if (rolls) pose.quat.multiply(q.setFromAxisAngle(X, k * (c.id % 2 ? 1.9 : -1.9)));
}

/** Before a hunter shoots forward it draws itself up, bent like a spring. `k` is how far that has got, 0..1. */
export function coil(id: number, k: number, h: { hx: number; hy: number; hz: number }, pose: Pose, time: number, swims: boolean): void {
  const e = k * k * (3 - 2 * k);
  pose.pos.addScaledVector(d.set(h.hx, h.hy, h.hz), -0.12 * pose.size * e);
  if (!swims) return;
  pose.yaw = (id % 2 ? 1 : -1) * 0.95 * e;
  pose.amp *= 1 - 0.8 * e;
  pose.phase += 0.12 * e * Math.sin(time * 40);
}
