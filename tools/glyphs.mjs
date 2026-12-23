// Collects the drawings named in src/ui/glyphs.ts into src/ui/glyphs.svg.
// Needs the free icon set once: npm install --no-save @iconify-json/game-icons
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { OWN } from './own-glyphs.mjs';

const { icons: set } = createRequire(import.meta.url)(process.argv[2] ?? '@iconify-json/game-icons/icons.json');
const icons = { ...set, ...Object.fromEntries(Object.entries(OWN).map(([k, body]) => [k, { body }])) };
const text = readFileSync(new URL('../src/ui/glyphs.ts', import.meta.url), 'utf8');
const list = text.slice(text.indexOf('= {'), text.indexOf('const draw'));
const names = [...new Set([...list.matchAll(/: '([a-z0-9-]+)(?:@\d+)?'/g)].map((m) => m[1]))].sort();
const missing = names.filter((n) => !icons[n]);
if (missing.length) throw new Error(`Not in the set: ${missing.join(', ')}`);
writeFileSync(new URL('../src/ui/glyphs.svg', import.meta.url),
  `<svg xmlns="http://www.w3.org/2000/svg">\n<!-- Drawings from https://game-icons.net by Lorc, Delapouite and contributors, CC BY 3.0 (https://creativecommons.org/licenses/by/3.0/) -->\n${names.map((n) => `<symbol id="${n}" viewBox="0 0 512 512">${icons[n].body}</symbol>`).join('\n')}\n</svg>\n`);
console.log(`${names.length} drawings`);
