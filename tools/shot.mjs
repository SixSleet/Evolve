// Contact sheet of lab views, rendered side by side in one browser.
//   node tools/shot.mjs out.jpg [-s 960x540] [-c columns] "scene=reef" "scene=reef&yaw=2" ...
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const args = process.argv.slice(2);
const out = args.shift();
const opt = (flag, d) => { const i = args.indexOf(flag); return i < 0 ? d : args.splice(i, 2)[1]; };
const [w, h] = opt('-s', '960x540').split('x').map(Number);
const cols = Number(opt('-c', args.length > 1 ? 2 : 1));
const base = process.env.BASE ?? 'http://localhost:5199';
const browser = await chromium.launch({
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
const shots = new Array(args.length);
let next = 0;
const worker = async () => {
  while (next < args.length) {
    const i = next++;
    const p = await browser.newPage({ viewport: { width: w, height: h } });
    const logs = [];
    p.on('console', (m) => logs.push(`[${m.type()}] ${m.text()}`));
    p.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}`));
    await p.goto(`${base}/lab.html?frames=1&${args[i]}`);
    await p.waitForFunction('window.__ready === true', null, { timeout: 90000 }).catch((e) => logs.push(String(e)));
    await p.waitForTimeout(120);
    shots[i] = (await p.screenshot({ type: 'jpeg', quality: 92 })).toString('base64');
    const bad = logs.filter((l) => !/GPU stall|vite\]/.test(l));
    console.log(args[i], Math.round(await p.evaluate(() => window.__ms ?? -1)), 'ms', bad.length ? `\n${bad.join('\n').slice(0, 3500)}` : '');
    await p.close();
  }
};
await Promise.all([worker(), worker(), worker(), worker()]);
const rows = Math.ceil(args.length / cols);
const sheet = await browser.newPage({ viewport: { width: w * cols, height: h * rows } });
await sheet.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(${cols},${w}px)">${shots.map((s) => `<img src="data:image/jpeg;base64,${s}">`).join('')}`);
await sheet.waitForTimeout(100);
await sheet.screenshot({ path: out, type: 'jpeg', quality: 90 });
await browser.close();
