import * as THREE from 'three';

const base = `${import.meta.env.BASE_URL}assets/`;
const cache = new Map<string, Promise<THREE.Texture>>();
const loader = new THREE.TextureLoader();

/** Scanned textures: `<name>_c` is colour + height, `<name>_n` is normal.xy + roughness + occlusion. */
export function texture(file: string, repeat = true): Promise<THREE.Texture> {
  let p = cache.get(file);
  if (!p) {
    p = loader.loadAsync(`${base}${file}`).then((t) => {
      t.colorSpace = THREE.NoColorSpace;
      if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.anisotropy = 4;
      t.generateMipmaps = true;
      t.minFilter = THREE.LinearMipmapLinearFilter;
      t.premultiplyAlpha = false;
      return t;
    });
    cache.set(file, p);
  }
  return p;
}

export async function scan(name: string): Promise<{ color: THREE.Texture; detail: THREE.Texture }> {
  const [color, detail] = await Promise.all([texture(`tex/${name}_c.webp`), texture(`tex/${name}_n.webp`)]);
  return { color, detail };
}
