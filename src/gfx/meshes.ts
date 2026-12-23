import { ASSETS } from './assets';
import * as THREE from 'three';

/** Photogrammetry packed by tools/fetch-models.mjs. */
export interface ScanPart {
  name: string;
  size: [number, number, number];
  near: THREE.BufferGeometry;
  far: THREE.BufferGeometry;
}

interface Lod { verts: number; indices: number; pos: number; nor: number; uv: number; idx: number }
interface Header { parts: { name: string; size: [number, number, number]; lods: Lod[] }[] }

const cache = new Map<string, Promise<ScanPart[]>>();

function decode(buf: ArrayBuffer): ScanPart[] {
  const head = new DataView(buf).getUint32(0, true);
  const { parts } = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, head))) as Header;
  const base = 4 + head;
  return parts.map((p) => {
    const [near, far] = p.lods.map((l) => {
      const src = new Uint16Array(buf, base + l.pos, l.verts * 4);
      const pos = new Float32Array(l.verts * 3);
      for (let i = 0; i < l.verts; i++) {
        pos[i * 3] = (src[i * 4]! / 65535 - 0.5) * p.size[0];
        pos[i * 3 + 1] = (src[i * 4 + 1]! / 65535) * p.size[1];
        pos[i * 3 + 2] = (src[i * 4 + 2]! / 65535 - 0.5) * p.size[2];
      }
      const n8 = new Int8Array(buf, base + l.nor, l.verts * 4);
      const nor = new Float32Array(l.verts * 3);
      for (let i = 0; i < l.verts; i++) for (let k = 0; k < 3; k++) nor[i * 3 + k] = n8[i * 4 + k]! / 127;
      const u16 = new Uint16Array(buf, base + l.uv, l.verts * 2);
      const uv = new Float32Array(l.verts * 2);
      // glTF puts v = 0 at the top of the image; three.js textures put it at the bottom.
      for (let i = 0; i < uv.length; i++) uv[i] = i % 2 ? 1 - (u16[i]! / 65535) * 4 : (u16[i]! / 65535) * 4;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
      g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      g.setIndex(new THREE.BufferAttribute(new Uint16Array(buf, base + l.idx, l.indices).slice(), 1));
      return g;
    });
    return { name: p.name, size: p.size, near: near!, far: far! };
  });
}

export function scanMesh(name: string): Promise<ScanPart[]> {
  let p = cache.get(name);
  if (!p) {
    p = fetch(`${ASSETS}mesh/${name}.bin`)
      .then((r) => {
        if (!r.ok) throw new Error(`Could not load ${name}: ${r.status}`);
        return r.arrayBuffer();
      })
      .then(decode);
    cache.set(name, p);
  }
  return p;
}
