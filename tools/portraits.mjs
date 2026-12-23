// Photographs every body plan with the game's own renderer, for the medallions of the web: src/ui/web/forms.webp.
// Needs Playwright and a build at the top of the repository: npm run pages && node tools/portraits.mjs [folder for the single pictures] [lineage ...]
import { createReadStream, existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { extname, join, normalize, resolve } from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = resolve(import.meta.dirname, '..'), out = resolve(process.argv[2] ?? 'portraits'), only = process.argv.slice(3);
mkdirSync(out, { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };
const server = createServer((q, r) => {
  const path = join(root, normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)).replace(/\/$/, '/index.html'));
  if (!path.startsWith(root) || !existsSync(path) || !statSync(path).isFile()) return r.writeHead(404).end();
  r.writeHead(200, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream' });
  createReadStream(path).pipe(r);
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));

/** What each of them has when it is in its prime, and from where it looks best: turned away from its heading, tipped, how close. */
const SHOTS = {
  luca: { genome: 'pili ribosomes', yaw: 1.2, pitch: -0.35, zoom: 0.95 },
  archaeon: { genome: 'actin arms escrt', yaw: 0.9, pitch: -0.5, zoom: 1.1 },
  cyano: { genome: 'antenna carboxysome slime filament', yaw: 1.3, pitch: -0.35, zoom: 0.85 },
  protist: { genome: 'whip glue collar', yaw: 1.4, pitch: -0.25, zoom: 0.95 },
  alga: { genome: 'chlB twin eyespot', yaw: 1.2, pitch: -0.3, zoom: 1.12 },
  animal: { genome: 'bilateral gut eyespots muscle', yaw: 2.2, pitch: -0.5, zoom: 0.72 },
  chordate: { genome: 'tailfin lensEye crest arches', yaw: 1.95, pitch: -0.22, zoom: 0.52 },
  arthropod: { genome: 'compound antennae graspers legbases', yaw: 2.3, pitch: -0.6, zoom: 0.62 },
  fish: { genome: 'lobeFins lungs', yaw: 2.2, pitch: -0.16, zoom: 0.46 },
  scorpion: { genome: 'pincers paddles sharpEyes', yaw: 2.4, pitch: -0.7, zoom: 0.62 },
  tetrapod: { genome: 'wrist digits hips neck', yaw: 2.3, pitch: -0.32, zoom: 0.5, ground: [0.1, 0.35] },
  arachnid: { genome: 'silk fangs claws', yaw: 2.5, pitch: -0.55, zoom: 0.62 },
};
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
for (const [lineage, s] of Object.entries(SHOTS)) {
  if (only.length && !only.includes(lineage)) continue;
  const page = await browser.newPage({ viewport: { width: 720, height: 720 } });
  page.on('pageerror', (e) => console.log(lineage, e.message));
  await page.addInitScript(() => {
    localStorage.setItem('evolve.settings.v1', JSON.stringify({ quality: 'medium', resolution: 0.3, volume: 0, grain: 0, blur: 0.5 }));
    localStorage.setItem('evolve.taught.v1', '1');
  });
  await page.goto(`http://127.0.0.1:${server.address().port}/`);
  await page.waitForFunction(() => window.__game?.world && window.__game.view, null, { timeout: 90000 });
  await page.evaluate(async ({ lineage, s }) => {
    const g = window.__game, sleep = (ms) => new Promise((k) => setTimeout(k, ms));
    g.lively = false;
    await g.skipTo(lineage, s.genome.split(' '));
    for (let i = 0; i < 900 && g.mode !== 'play'; i++) await sleep(50);
    // Alone, in good light, a little above the ground.
    g.world.creatures.length = 0;
    const w = g.world, y = w.you, f = w.layout.field;
    if (s.ground) {
      // The nearest place with ground this high and nothing in the way.
      search: for (let r = 2; r < 140; r += 1.5) for (let a = 0; a < 6.28; a += 0.3) {
        const x = y.x + Math.cos(a) * r, z = y.z + Math.sin(a) * r, h = f.height(x, z);
        if (h < s.ground[0] || h > s.ground[1] || w.layout.rocks.some((q) => Math.hypot(q.x - x, q.z - z) < q.r + 7)) continue;
        Object.assign(y, { x, z, y: h + 0.1 });
        break search;
      }
      g.cam.cut();
    }
    document.getElementById('app').style.display = 'none';
    g.cam.yaw = Math.atan2(g.world.you.hz, g.world.you.hx) + s.yaw;
    Object.assign(g.cam, { pitch: s.pitch, zoom: s.zoom });
    g.cam.held = 1e9;
    g.settings.behind = false;
    await sleep(2500);
    g.settings.resolution = 1;
    g.resize();
    g.rate = 0;
    await sleep(3000);
    window.requestAnimationFrame = () => 0;
  }, { lineage, s });
  await page.waitForTimeout(400);
  writeFileSync(join(out, `${lineage}.png`), await page.screenshot({ timeout: 120000 }));
  await page.close();
  console.log(lineage);
}
await browser.close();
server.close();
