import * as THREE from 'three';

/** Where the scans live. GitHub Pages serves them straight from the repository. */
export const ASSETS = ['pages', 'pc'].includes(import.meta.env.MODE) ? './public/assets/' : './assets/';
const cache = new Map<string, Promise<THREE.Texture>>();
const loader = new THREE.TextureLoader();

/** Scanned textures: `<name>_c` is colour + height, `<name>_n` is normal.xy + roughness + occlusion. */
export function texture(file: string, repeat = true): Promise<THREE.Texture> {
  let p = cache.get(file);
  if (!p) {
    p = loader.loadAsync(`${ASSETS}${file}`).then((t) => {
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
  if (GROUND.has(name)) {
    for (const [file, t] of [[`${name}_c.webp`, color], [`${name}_n.webp`, detail]] as const) {
      const g = grounds.get(file) ?? { t, small: t.image, has: SMALL, want: SMALL };
      // The one that was asked for last goes to the end.
      grounds.delete(file);
      grounds.set(file, g);
    }
    sharpen();
  }
  return { color, detail };
}

// ── The ground comes in several sizes ────────────────────────────────────
// The smallest is there first, so nobody waits for the others. They take its place as soon as they have arrived.

const SMALL = 1024, FOLDER: Record<number, string> = { 2048: 'tex2', 4096: 'tex4' };
/** What lies in one habitat and in the next. Whatever was in use before that goes back to the smallest size. */
const KEEP = 8;
const GROUND = new Set(['aerial_beach_01', 'brown_mud_03', 'coral_ground_02', 'coral_mud_01', 'damp_beach_sand', 'moon_macro_01', 'sand_03']);
interface Ground {
  t: THREE.Texture;
  small: unknown;
  /** Its size now, and the one that has been asked for. */
  has: number;
  want: number;
}
const grounds = new Map<string, Ground>();
let size = SMALL;

/** How many pixels wide the scans of the ground are from now on. */
export function groundSize(n: number): void {
  if (n === size) return;
  size = n;
  sharpen();
}
function sharpen(): void {
  [...grounds].forEach(([file, g], i, all) => void fit(file, g, i < all.length - KEEP ? SMALL : size));
}
async function fit(file: string, g: Ground, want: number): Promise<void> {
  if (g.want === want) return;
  g.want = want;
  let image = g.small;
  if (want !== SMALL) {
    try {
      const got = await fetch(`${ASSETS}${FOLDER[want]}/${file}`);
      if (!got.ok) throw new Error(String(got.status));
      const bitmap = await createImageBitmap(await got.blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none', imageOrientation: 'flipY' });
      if (g.want !== want) return bitmap.close();
      image = bitmap;
    } catch {
      // It stays as it is, and the next one who asks tries again.
      if (g.want === want) g.want = g.has;
      return;
    }
  }
  const old = g.t.image as unknown;
  g.t.dispose();
  g.t.image = image;
  // A bitmap has been turned over already.
  g.t.flipY = want === SMALL;
  g.t.needsUpdate = true;
  g.has = want;
  if (old instanceof ImageBitmap) old.close();
}
