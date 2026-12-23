import * as THREE from 'three';

/** Uniforms every world material shares. Updated once per frame. */
export const globals = {
  uTime: { value: 0 },
  /** Main camera position. In the shadow pass `cameraPosition` is the lamp, so materials use this instead. */
  uEye: { value: new THREE.Vector3() },
  /** World tile size: everything repeats with this period, so the world has no edges. */
  uTile: { value: 240 },
};
