import * as THREE from 'three';

/** Most places whose ground can be marked at once. */
export const LANDS = 16;
const many = () => Array.from({ length: LANDS }, () => new THREE.Vector4());
/** One texel that hides nothing. */
const clear = new THREE.DataTexture(new Uint8Array([255]), 1, 1, THREE.RedFormat);
clear.needsUpdate = true;

/** Uniforms every world material shares. Updated once per frame. */
export const globals = {
  uTime: { value: 0 },
  /** Point in the middle of the picture, around which the world repeats. */
  uEye: { value: new THREE.Vector3() },
  /** World tile size: everything repeats with this period, so the world has no edges. */
  uTile: { value: 240 },
  /** What must stay in sight: position, and the radius of the hole cut into scenery in front of it. 0 cuts nothing. */
  uCut: { value: new THREE.Vector4() },
  /** Strength of the lens blur, 1 for a macro lens close up. */
  uBlur: { value: 1 },
  /** Marked ground: middle x and z, radius, and how far somebody else is in taking it. */
  uLand: { value: many() },
  /** The colour of whoever holds it, and how bright it is. */
  uLandHas: { value: many() },
  /** The colour of whoever is taking it, and how much it is pointed at. */
  uLandGets: { value: many() },
  /** Half the width of the line around it, world units. */
  uLandLine: { value: 0.3 },
  /** What you can see of the world from above, one tile across. */
  tSeen: { value: clear as THREE.Texture },
};
export const SEE_ALL: THREE.Texture = clear;
