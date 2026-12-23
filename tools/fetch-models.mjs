// Download CC0 photogrammetry from Poly Haven, decimate it, and pack it for the game.
//
//   npm i --no-save @gltf-transform/core @gltf-transform/functions @gltf-transform/extensions meshoptimizer sharp
//   node tools/fetch-models.mjs
//
// Output, per model:
//   public/assets/mesh/<name>.bin   geometry: every part at two levels of detail
//   public/assets/tex/<name>_c.webp colour in RGB, alpha mask or 255 in A
//   public/assets/tex/<name>_n.webp normal.xy in RG, roughness in B, occlusion in A
//
// .bin layout: u32 header length, JSON header, then the raw arrays it points to.
import { mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const require = createRequire(process.env.TOOLS_DIR ? path.join(process.env.TOOLS_DIR, 'x.js') : import.meta.url);
const { WebIO, Document } = await import(require.resolve('@gltf-transform/core'));
const { ALL_EXTENSIONS } = await import(require.resolve('@gltf-transform/extensions'));
const { weld, dequantize, flatten } = await import(require.resolve('@gltf-transform/functions'));
const { MeshoptSimplifier } = await import(require.resolve('meshoptimizer'));
const sharp = (await import(require.resolve('sharp'))).default;
void Document;

/** triangles per part at the near and far level of detail */
const MODELS = {
  rock_moss_set_01: { near: 2400, far: 260, tex: 1024 },
  rock_moss_set_02: { near: 1800, far: 220, tex: 1024 },
  namaqualand_boulder_04: { near: 5000, far: 500, tex: 1024 },
  namaqualand_stones_01: { near: 900, far: 120, tex: 512 },
  dead_tree_trunk_02: { near: 6000, far: 700, tex: 1024 },
  root_cluster_01: { near: 9000, far: 900, tex: 1024 },
  fern_02: { near: 1e9, far: 1e9, tex: 1024, mask: true },
};

const get = async (url) => {
  const r = await fetch(url, { headers: { 'User-Agent': 'asset-fetch/1.0' } });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return new Uint8Array(await r.arrayBuffer());
};

async function one(name, o) {
  const files = JSON.parse(new TextDecoder().decode(await get(`https://api.polyhaven.com/files/${name}`)));
  const entry = files.gltf['1k'].gltf;
  const include = Object.entries(entry.include);
  const res = Object.fromEntries(await Promise.all(include.map(async ([p, f]) => [p, await get(f.url)])));
  const json = JSON.parse(new TextDecoder().decode(await get(entry.url)));
  const io = new WebIO().registerExtensions(ALL_EXTENSIONS);
  const doc = await io.readJSON({ json, resources: res });
  await doc.transform(dequantize(), flatten(), weld());
  await MeshoptSimplifier.ready;

  const parts = [];
  const chunks = [];
  let offset = 0;
  const push = (arr) => {
    const bytes = new Uint8Array(arr.buffer, arr.byteOffset, arr.byteLength);
    const at = offset;
    chunks.push(bytes);
    offset += bytes.length;
    const pad = (4 - (offset % 4)) % 4;
    if (pad) { chunks.push(new Uint8Array(pad)); offset += pad; }
    return at;
  };
  for (const node of doc.getRoot().listNodes()) {
    const mesh = node.getMesh();
    if (!mesh) continue;
    for (const prim of mesh.listPrimitives()) {
      const P = Float32Array.from(prim.getAttribute('POSITION').getArray());
      const N = Float32Array.from(prim.getAttribute('NORMAL').getArray());
      const T = Float32Array.from(prim.getAttribute('TEXCOORD_0').getArray());
      const I = Uint32Array.from(prim.getIndices().getArray());
      // Centre each part on its own footprint so it can be placed on the ground.
      const m = node.getWorldMatrix();
      const n = P.length / 3;
      const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
      for (let i = 0; i < n; i++) {
        const [x, y, z] = [P[i * 3], P[i * 3 + 1], P[i * 3 + 2]];
        const [a, b, c] = [N[i * 3], N[i * 3 + 1], N[i * 3 + 2]];
        for (let k = 0; k < 3; k++) {
          P[i * 3 + k] = m[k] * x + m[4 + k] * y + m[8 + k] * z + m[12 + k];
          N[i * 3 + k] = m[k] * a + m[4 + k] * b + m[8 + k] * c;
          lo[k] = Math.min(lo[k], P[i * 3 + k]);
          hi[k] = Math.max(hi[k], P[i * 3 + k]);
        }
      }
      const mid = [(lo[0] + hi[0]) / 2, lo[1], (lo[2] + hi[2]) / 2];
      for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) P[i * 3 + k] -= mid[k];
      const size = [hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]];
      const lods = [];
      for (const [level, target] of [o.near, o.far].entries()) {
        let idx = I;
        const want = Math.min(I.length, Math.floor(target) * 3);
        if (want < I.length) {
          const attr = new Float32Array(n * 5);
          for (let i = 0; i < n; i++) attr.set([N[i * 3], N[i * 3 + 1], N[i * 3 + 2], T[i * 2], T[i * 2 + 1]], i * 5);
          idx = MeshoptSimplifier.simplifyWithAttributes(I, P, 3, attr, 5, [0.3, 0.3, 0.3, 0.6, 0.6], null, want, 0.2, [])[0];
          if (idx.length > want * 1.3) {
            // The fallback ignores the borders between patches of texture. From afar nobody sees that, up close it smears.
            if (!level) throw new Error(`texture cut into too many patches: ${idx.length / 3} triangles at least`);
            idx = MeshoptSimplifier.simplifySloppy(I, P, 3, null, want, 0.4)[0];
          }
        }
        const map = new Map();
        const pos = [], nor = [], uv = [], out = [];
        const umax = 4; // uv range covered by the 16-bit encoding
        for (const v of idx) {
          let k = map.get(v);
          if (k === undefined) {
            k = map.size;
            map.set(v, k);
            for (let c = 0; c < 3; c++) pos.push(Math.round(((P[v * 3 + c] + (c === 1 ? 0 : size[c] / 2)) / (size[c] || 1)) * 65535));
            pos.push(0);
            const l = Math.hypot(N[v * 3], N[v * 3 + 1], N[v * 3 + 2]) || 1;
            nor.push(...[0, 1, 2].map((c) => Math.round((N[v * 3 + c] / l) * 127)), 0);
            const wrap = (x) => (((x % umax) + umax) % umax) / umax;
            uv.push(Math.round(wrap(T[v * 2]) * 65535), Math.round(wrap(T[v * 2 + 1]) * 65535));
          }
          out.push(k);
        }
        lods.push({ verts: map.size, indices: out.length, pos: push(Uint16Array.from(pos)), nor: push(Int8Array.from(nor)), uv: push(Uint16Array.from(uv)), idx: push(Uint16Array.from(out)) });
        if (map.size > 65535) throw new Error(`${name}: too many vertices`);
      }
      parts.push({ name: node.getName(), size, lods });
    }
  }
  const header = new TextEncoder().encode(JSON.stringify({ parts }));
  const headLen = Math.ceil(header.length / 4) * 4;
  const bin = new Uint8Array(4 + headLen + offset).fill(32, 4, 4 + headLen);
  new DataView(bin.buffer).setUint32(0, headLen, true);
  bin.set(header, 4);
  let at = 4 + headLen;
  for (const c of chunks) { bin.set(c, at); at += c.length; }
  writeFileSync(`${root}/public/assets/mesh/${name}.bin`, bin);

  const find = (re) => include.find(([p]) => re.test(p))?.[0];
  const S = o.tex;
  const raw = (p, ch) => sharp(res[p]).resize(S, S).toColourspace('srgb').ensureAlpha().raw().toBuffer().then((b) => (ch, b));
  const diff = await raw(find(/_diff_/));
  const nor = await raw(find(/_nor_gl_/));
  const arm = await raw(find(/_arm_/) ?? find(/_rough_/));
  const maskFile = find(/_alpha_|_mask_|_opacity_/);
  const mask = maskFile ? await raw(maskFile) : null;
  const c = Buffer.alloc(S * S * 4), d = Buffer.alloc(S * S * 4);
  for (let i = 0; i < S * S * 4; i += 4) {
    c[i] = diff[i]; c[i + 1] = diff[i + 1]; c[i + 2] = diff[i + 2];
    c[i + 3] = mask ? mask[i] : o.mask ? diff[i + 3] : 255;
    d[i] = nor[i]; d[i + 1] = nor[i + 1]; d[i + 2] = arm[i + 1]; d[i + 3] = Math.max(1, arm[i]);
  }
  const fmt = { raw: { width: S, height: S, channels: 4 } };
  await Promise.all([
    sharp(c, fmt).webp({ quality: 80, alphaQuality: 90, exact: true }).toFile(`${root}/public/assets/tex/${name}_c.webp`),
    sharp(d, fmt).webp({ quality: 78, alphaQuality: 70, exact: true }).toFile(`${root}/public/assets/tex/${name}_n.webp`),
  ]);
  console.log(name, parts.map((p) => `${p.name}:${p.lods.map((l) => l.indices / 3).join('/')} [${p.size.map((x) => x.toFixed(2))}]`).join('  '), `${(bin.length / 1024) | 0} KB`, maskFile ?? '');
}

mkdirSync(`${root}/public/assets/mesh`, { recursive: true });
mkdirSync(`${root}/public/assets/tex`, { recursive: true });
const only = process.argv.slice(2);
await Promise.all(Object.entries(MODELS).filter(([n]) => !only.length || only.includes(n)).map(([n, o]) => one(n, o).catch((e) => console.error(n, 'FAILED', e.message))));
