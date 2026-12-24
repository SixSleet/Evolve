import * as THREE from 'three';
import { breathe } from '../core/breath';
import { readyPass } from './fullscreen';

/** The shadow pass draws the side that faces away from the lamp. */
const FAR_SIDE: Record<number, THREE.Side> = { [THREE.FrontSide]: THREE.BackSide, [THREE.BackSide]: THREE.FrontSide, [THREE.DoubleSide]: THREE.DoubleSide };

/** Has the graphics card translate every shader of a scene, so that its first picture does not stop the game. */
export async function warm(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera, passes: readonly (THREE.Material | undefined)[]): Promise<void> {
  const seen = new Set<THREE.Material>(), jobs: Promise<unknown>[] = [], all: THREE.Mesh[] = [];
  scene.traverse((o) => void (o instanceof THREE.Mesh && all.push(o)));
  for (const mesh of all) {
    const own = mesh.material as THREE.Material, shade = mesh.castShadow ? mesh.customDepthMaterial : undefined;
    for (const m of [own, shade]) {
      if (!m || seen.has(m)) continue;
      seen.add(m);
      if (m === shade) m.side = own.shadowSide ?? FAR_SIDE[own.side]!;
      mesh.material = m;
      jobs.push(renderer.compileAsync(mesh, camera, scene));
      mesh.material = own;
      await breathe();
    }
  }
  for (const m of passes) if (m) jobs.push(readyPass(renderer, m));
  await Promise.all(jobs);
}

/** Sends the pictures of a scene to the graphics card one at a time: all of them at once would stop the game for a moment. */
export async function upload(renderer: THREE.WebGLRenderer, scene: THREE.Scene, passes: readonly (THREE.Material | undefined)[]): Promise<void> {
  const mats = new Set<THREE.Material>(), pictures = new Set<THREE.Texture>();
  scene.traverse((o) => {
    if (o instanceof THREE.Mesh) for (const m of [o.material as THREE.Material, o.customDepthMaterial]) if (m) mats.add(m);
  });
  for (const m of passes) if (m) mats.add(m);
  const take = (v: unknown) => {
    if (Array.isArray(v)) v.forEach(take);
    else if (v instanceof THREE.Texture && !v.isRenderTargetTexture) pictures.add(v);
  };
  for (const m of mats) {
    Object.values(m).forEach(take);
    // What a material adds to its shader is only known to the renderer.
    const { uniforms } = renderer.properties.get(m) as { uniforms?: Record<string, { value: unknown } | undefined> };
    for (const u of Object.values(uniforms ?? {})) take(u?.value);
  }
  for (const t of pictures) {
    renderer.initTexture(t);
    await breathe();
  }
}
