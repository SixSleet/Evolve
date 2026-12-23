import * as THREE from 'three';

/** Uniforms every world material shares. Updated once per frame. */
export const globals = {
  uTime: { value: 0 },
  /** Main camera position. In the shadow pass `cameraPosition` is the lamp, so materials use this instead. */
  uEye: { value: new THREE.Vector3() },
  /** World tile size: everything repeats with this period, so the world has no edges. */
  uTile: { value: 240 },
  /** What must stay in sight: position, and the radius of the hole cut into scenery in front of it. 0 cuts nothing. */
  uCut: { value: new THREE.Vector4() },
  /** Strength of the lens blur, 1 for a macro lens close up. */
  uBlur: { value: 1 },
};
