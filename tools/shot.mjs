// Usage: node tools/shot.mjs out.png "scene=cell&yaw=1" [width] [height]
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const [out, query = '', w = '1280', h = '720', page = 'lab.html'] = process.argv.slice(2);
const base = process.env.BASE ?? 'http://localhost:5199';
const browser = await chromium.launch({
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
const p = await browser.newPage({ viewport: { width: +w, height: +h } });
const logs = [];
p.on('console', (m) => logs.push(`[${m.type()}] ${m.text()}`));
p.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}`));
await p.goto(`${base}/${page}?frames=1&${query}`);
await p.waitForFunction('window.__ready === true', null, { timeout: 240000 });
await p.waitForTimeout(150);
await p.screenshot({ path: out });
console.log('ms/frame', Math.round(await p.evaluate(() => window.__ms ?? -1)));
const bad = logs.filter((l) => !/GPU stall|vite\]/.test(l));
if (bad.length) console.log(bad.join('\n').slice(0, 6000));
await browser.close();
