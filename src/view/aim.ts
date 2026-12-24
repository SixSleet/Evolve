import * as THREE from 'three';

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
