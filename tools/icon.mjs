/**
 * Draws the icon: a strand of DNA whose rungs carry the colours of the ages, the oldest at the bottom.
 * node tools/icon.mjs writes public/icon.svg, and desktop/icon.png and icon.ico for the version for the PC.
 */
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const AGES = ['#f0047f', '#f7437b', '#fbb03f', '#f3d64e', '#7fc64e', '#34b2c9'], SIZE = 64;
function helix({ top, bottom, half, rungs, strand, rung, gap }) {
  const turns = 2, x = (t, side) => SIZE / 2 + side * half * Math.cos(Math.PI * turns * t), y = (t) => bottom - (bottom - top) * t, f = (v) => Number(v.toFixed(1));
  const line = (side) => Array.from({ length: 49 }, (_, i) => `${i ? 'L' : 'M'}${f(x(i / 48, side))} ${f(y(i / 48))}`).join('');
  const steps = Array.from({ length: rungs }, (_, i) => {
    const t = (i + 0.5) / rungs, a = x(t, 1), b = x(t, -1);
    return Math.abs(a - b) < strand * 1.1 ? '' : `<path d="M${f(Math.min(a, b))} ${f(y(t))}H${f(Math.max(a, b))}" stroke="${AGES[Math.round((i * (AGES.length - 1)) / (rungs - 1))]}" stroke-width="${rung}"/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}"><rect width="${SIZE}" height="${SIZE}" rx="14" fill="#0d2227"/><g fill="none" stroke-linecap="round" stroke-linejoin="round">${steps.join('')}<path d="${line(1)}" stroke="#7fb5c4" stroke-width="${strand}"/><path d="${line(-1)}" stroke="#0d2227" stroke-width="${strand + gap}"/><path d="${line(-1)}" stroke="#edf3f0" stroke-width="${strand}"/></g></svg>`;
}
const LARGE = helix({ top: 9, bottom: 55, half: 15.5, rungs: 6, strand: 4.6, rung: 4.4, gap: 3.4 });
/** For 24 pixels and less: fewer and thicker lines. */
const TINY = helix({ top: 11, bottom: 53, half: 16, rungs: 4, strand: 7, rung: 7, gap: 4 });
writeFileSync('public/icon.svg', `${LARGE}\n`);

const browser = await chromium.launch(), page = await browser.newPage();
const draw = (svg, size) => page.evaluate(async ([text, n]) => {
  const image = new Image();
  image.src = `data:image/svg+xml;base64,${btoa(text)}`;
  await image.decode();
  const c = Object.assign(document.createElement('canvas'), { width: n, height: n }), g = c.getContext('2d');
  g.imageSmoothingQuality = 'high';
  g.drawImage(image, 0, 0, n, n);
  return { png: c.toDataURL('image/png').split(',')[1], raw: [...g.getImageData(0, 0, n, n).data] };
}, [svg, size]);
/** The way Windows has kept small pictures for thirty years: rows from the bottom up, blue first, and a mask nobody needs any more. */
function bitmap(raw, n) {
  const head = Buffer.alloc(40), mask = Buffer.alloc(Math.ceil(n / 32) * 4 * n), out = Buffer.alloc(n * n * 4);
  head.writeUInt32LE(40, 0); head.writeInt32LE(n, 4); head.writeInt32LE(n * 2, 8); head.writeUInt16LE(1, 12); head.writeUInt16LE(32, 14); head.writeUInt32LE(out.length + mask.length, 20);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const from = ((n - 1 - y) * n + x) * 4, to = (y * n + x) * 4;
    out.set([raw[from + 2], raw[from + 1], raw[from], raw[from + 3]], to);
  }
  return Buffer.concat([head, out, mask]);
}
const sizes = [16, 20, 24, 32, 40, 48, 64, 256], parts = [];
for (const n of sizes) {
  const { png, raw } = await draw(n <= 24 ? TINY : LARGE, n);
  parts.push(n > 64 ? Buffer.from(png, 'base64') : bitmap(raw, n));
}
const dir = Buffer.alloc(6 + 16 * sizes.length);
dir.writeUInt16LE(1, 2); dir.writeUInt16LE(sizes.length, 4);
let at = dir.length;
sizes.forEach((n, i) => {
  const o = 6 + 16 * i;
  dir[o] = dir[o + 1] = n % 256;
  dir.writeUInt16LE(1, o + 4); dir.writeUInt16LE(32, o + 6); dir.writeUInt32LE(parts[i].length, o + 8); dir.writeUInt32LE(at, o + 12);
  at += parts[i].length;
});
writeFileSync('desktop/icon.ico', Buffer.concat([dir, ...parts]));
writeFileSync('desktop/icon.png', Buffer.from((await draw(LARGE, 256)).png, 'base64'));
await browser.close();
