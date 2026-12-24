/** One colour for each species on the map, the same on its cells, its ground and its numbers. */
import * as THREE from 'three';

export interface Side {
  /** On the screen. */
  css: string;
  /** Light it throws on the ground it holds. */
  ground: THREE.Color;
  /** The body of one of them, and what shows through the skin of a cell. */
  skin: THREE.Color;
  core: THREE.Color;
}
const C = (r: number, g: number, b: number) => new THREE.Color(r, g, b);
const side = (css: string, ground: THREE.Color, skin: THREE.Color, core: THREE.Color): Side => ({ css, ground, skin, core });

/** You, those who were here before, and up to three rivals: the same order as the species on the map. */
export const SIDES: readonly Side[] = [
  side('#6fe3dc', C(0.1, 0.72, 0.7), C(0.13, 0.84, 0.92), C(0.5, 0.9, 1.3)),
  side('#c3cdc4', C(0.42, 0.46, 0.42), C(0.78, 0.8, 0.7), C(0.72, 0.72, 0.62)),
  side('#ff7a5e', C(0.95, 0.16, 0.07), C(1.1, 0.24, 0.13), C(1.2, 0.62, 0.3)),
  side('#cf94ff', C(0.5, 0.17, 0.95), C(0.7, 0.26, 1.15), C(1.1, 0.6, 0.95)),
  side('#ffc65a', C(0.95, 0.5, 0.05), C(1.15, 0.68, 0.1), C(1.1, 0.42, 0.2)),
];
