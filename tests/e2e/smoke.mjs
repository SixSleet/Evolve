/**
 * Plays the built game with a real mouse and keyboard.
 *   npm run pages && npm run test:e2e          the build at the top of the repository
 *   BASE=http://localhost:5199/ npm run test:e2e   a running server
 *   SHOTS=folder npm run test:e2e              also keeps pictures
 */
import { createReadStream, existsSync, mkdirSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { extname, join, normalize, resolve } from 'node:path';

let chromium;
try {
  ({ chromium } = createRequire(import.meta.url)('playwright'));
} catch {
  console.error('This test needs Playwright: npm install --no-save playwright && npx playwright install chromium');
  process.exit(2);
}

// --- a server for the files as GitHub Pages would serve them -------------------------------------
const root = resolve(import.meta.dirname, '../..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.bin': 'application/octet-stream', '.json': 'application/json' };
const server = createServer((req, res) => {
  const path = join(root, normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/\/$/, '/index.html'));
  if (!path.startsWith(root) || !existsSync(path) || !statSync(path).isFile()) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream' });
  createReadStream(path).pipe(res);
});
let base = process.env.BASE;
if (!base) {
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
  base = `http://127.0.0.1:${server.address().port}/`;
}
const shots = process.env.SHOTS;
if (shots) mkdirSync(shots, { recursive: true });

const W = 1280, H = 760;
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
let failed = 0;
const say = (ok, name, more = '') => {
  if (!ok) failed++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${more ? ` (${more})` : ''}`);
};

/** `lively`: things happen by themselves. Only wanted where they are the point, they would get in the way elsewhere. */
async function open(name, lively = false) {
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text().slice(0, 200)));
  page.on('pageerror', (e) => errors.push(e.message));
  // A software renderer draws a handful of frames per second: draw fewer pixels.
  await page.addInitScript((resolution) => localStorage.getItem('evolve.settings.v1') ?? localStorage.setItem('evolve.settings.v1', JSON.stringify({ quality: 'low', resolution, volume: 0 })), shots ? 0.35 : 0.2);
  await page.goto(base);
  await page.waitForFunction(() => window.__game?.world && window.__game.view, null, { timeout: 60000 });
  await page.evaluate((on) => void (window.__game.lively = on), lively);
  const p = {
    page, errors, name,
    get: (f, arg) => page.evaluate(f, arg),
    until: (f, arg, ms = 20000) => page.waitForFunction(f, arg, { timeout: ms, polling: 60 }).then(() => true, () => false),
    click: async (x, y, o = {}) => {
      await page.mouse.move(x, y);
      for (let i = 0; i < (o.times ?? 1); i++) {
        await page.mouse.down({ button: o.button ?? 'left' });
        await page.mouse.up({ button: o.button ?? 'left' });
      }
    },
    /** Presses a button with the mouse, and says at once when it is missing or something covers it. */
    press: async (selector) => {
      const at = await page.evaluate((q) => {
        const b = document.querySelector(q), r = b?.getBoundingClientRect(), x = r && r.x + r.width / 2, y = r && r.y + r.height / 2;
        return r ? { x, y, free: b.contains(document.elementFromPoint(x, y)) } : null;
      }, selector);
      if (!at?.free) return say(false, `${selector} can be clicked`, at ? 'covered' : 'missing');
      await p.click(at.x, at.y);
    },
    drag: async (button, dx, dy) => {
      await page.mouse.move(W / 2, H / 3);
      await page.mouse.down({ button });
      await page.mouse.move(W / 2 + dx / 2, H / 3 + dy / 2, { steps: 3 });
      await page.mouse.move(W / 2 + dx, H / 3 + dy, { steps: 3 });
      await page.mouse.up({ button });
    },
    /** Screen position of the nearest thing of a kind that is not hidden. */
    find: (kind) => page.evaluate((kind) => {
      const g = window.__game, w = g.world, V = g.view.pos.constructor, wrap = (d) => d - w.tile * Math.round(d / w.tile);
      const list = (kind === 'grain' ? w.particles.filter((q, i) => w.particleKind(i)) : kind === 'creature' ? w.creatures : w.layout.rocks.map((r) => ({ ...r, y: r.y + r.r * 0.5 }))).map((o) => ({ o, d: w.dist(o, w.you) })).sort((a, b) => a.d - b.d);
      for (const { o } of list) {
        const v = new V(g.view.pos.x + wrap(o.x - w.you.x), o.y, g.view.pos.z + wrap(o.z - w.you.z)).project(g.camera);
        const x = (v.x * 0.5 + 0.5) * innerWidth, y = (-v.y * 0.5 + 0.5) * innerHeight;
        if (v.z > 1 || x < 330 || x > innerWidth - 330 || y < 120 || y > innerHeight - 170) continue;
        const t = g.at(x, y)?.thing;
        if (t?.kind === kind) return { x, y };
      }
      return null;
    }, kind),
    shot: async (id) => shots && page.screenshot({ path: join(shots, `${name}-${id}.jpg`), type: 'jpeg', quality: 85 }),
    end: async () => {
      const bad = errors.filter((e) => !/GPU stall/.test(e));
      say(!bad.length, `${name}: no errors on the console`, bad.slice(0, 3).join(' | '));
      await page.close();
    },
  };
  return p;
}

/** The controls, in the first stage. */
async function controls() {
  const p = await open('controls');
  const { get, until, page } = p;
  await get(() => [...document.querySelectorAll('button')].find((b) => /Begin/.test(b.textContent)).click());
  say(await until(() => window.__game.mode === 'play'), 'a new life begins');
  await page.waitForTimeout(600);

  const cam = () => get(() => { const { yaw, pitch, zoom, free } = window.__game.cam; return { yaw, pitch, zoom, free }; });
  const a = await cam();
  await page.mouse.move(200, 200);
  await page.mouse.move(1000, 500, { steps: 6 });
  await page.keyboard.press('w');
  const b = await cam();
  say(a.yaw === b.yaw && a.pitch === b.pitch, 'moving the mouse does not move the camera');
  say(await get(() => window.__game.mind.queue.length === 0), 'W, A, S and D do nothing');

  await p.drag('right', 240, 60);
  const c = await cam();
  say(Math.abs(c.yaw - b.yaw) > 0.3 && c.zoom === b.zoom, 'holding the right button turns the camera');
  await page.mouse.wheel(0, 500);
  await page.waitForTimeout(150);
  say((await cam()).zoom > c.zoom, 'the wheel zooms');

  // Time stands still, orders are still taken.
  await page.keyboard.press(' ');
  await page.waitForTimeout(300);
  const still = () => get(() => { const { x, y, z } = window.__game.world.you; return [x, y, z, window.__game.world.clock.day].join(); });
  const s1 = await still();
  await page.waitForTimeout(700);
  say(s1 === (await still()), 'Space stops time');
  /** Somewhere near this point with nothing but water: food drifts about, and a click on that means something else. */
  const water = (x, y) => get(([x, y]) => {
    for (let i = 0; i < 60; i++) {
      const at = { x: x + Math.cos(i * 2.4) * i * 3, y: y + Math.sin(i * 2.4) * i * 3 };
      if (!window.__game.at(at.x, at.y)?.thing) return at;
    }
    return { x, y };
  }, [x, y]);
  const one = await water(760, 250), two = await water(500, 420);
  await p.click(one.x, one.y);
  await page.waitForTimeout(200);
  const order = await get(() => window.__game.mind.order);
  say(order?.kind === 'go', 'a click in the water gives an order', JSON.stringify(order));
  await page.keyboard.down('Shift');
  await p.click(two.x, two.y);
  await page.keyboard.up('Shift');
  say(await get(() => window.__game.mind.queue.length) === 2, 'Shift adds a second order');
  await p.shot('orders');
  const far = () => get((o) => window.__game.world.dist(o, window.__game.world.you), order);
  const d0 = await far();
  await page.keyboard.press(' ');
  say(await until(([o, d]) => window.__game.world.dist(o, window.__game.world.you) < d * 0.6, [order, d0]), 'and the body goes there', `${d0.toFixed(1)} away at first`);

  // The menu, in a frozen moment so that nothing swims off.
  await page.keyboard.press(' ');
  await page.waitForTimeout(250);
  const g = await p.find('grain');
  say(!!g, 'there is food in view');
  if (g) {
    await p.click(g.x, g.y);
    await page.waitForTimeout(150);
    say(await get(() => window.__game.mind.order?.kind === 'take' && !window.__game.hud.pie.open), 'a click on food fetches it');
    await get(() => window.__game.mind.clear());
    await p.click(g.x, g.y, { button: 'right' });
    await page.waitForTimeout(300);
    const menu = await get(() => ({ open: window.__game.hud.pie.open, text: document.querySelector('.pie').innerText.replace(/\n+/g, ', ') }));
    say(menu.open, 'the right button opens its menu', menu.text);
    await p.shot('menu');
    const first = await get(() => { const q = document.querySelector('.pie [data-id]:not(.no)').getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2 }; });
    await p.click(first.x, first.y);
    await page.waitForTimeout(150);
    say(await get(() => window.__game.mind.order?.kind === 'take' && !window.__game.hud.pie.open), 'choosing from it gives the order');
    const pool = await get(() => window.__game.world.you.pool + window.__game.world.you.biomass);
    await page.keyboard.press(' ');
    say(await until((q) => window.__game.world.you.pool + window.__game.world.you.biomass > q + 0.02, pool), 'and the food gets eaten');
  }

  // Leading the body by hand.
  // In the time of the game: a slow renderer makes that run slower than the clock.
  const hold = async (x, y, ms) => {
    await page.mouse.move(W / 2, H / 2);
    await page.mouse.down();
    await page.mouse.move(x, y, { steps: 3 });
    const from = await get(() => { const { x, y, z } = window.__game.world.you; return (window.__from = { x, y, z }); });
    await until((t) => window.__game.world.time > t, (await get(() => window.__game.world.time)) + ms / 1000);
    const at = await get(() => { const g = window.__game, y = g.world.you; return { away: g.world.dist(window.__from, y), up: y.y - window.__from.y, doing: g.mind.doing.what }; });
    await page.mouse.up();
    return { ...at, from };
  };
  await get(() => { const w = window.__game.world, y = w.you; y.y = w.layout.field.height(y.x, y.z) + 22; y.energy = w.body.storage; });
  await page.waitForTimeout(300);
  const side = await hold(1000, H * 0.47, 1800), up = await hold(W / 2, 130, 1800);
  say(side.doing === 'steer' && side.away > 3 && Math.abs(side.up) < side.away * 0.6, 'holding the left button makes it swim after the pointer', JSON.stringify(side));
  say(up.up > 2.5, 'and up on the screen is up in the water', JSON.stringify(up));
  await page.waitForTimeout(200);
  const left = await get(() => { const g = window.__game, { x, y, z } = g.world.you; for (let i = 0; i < 1200; i++) { g.world.step(g.mind.act(g.world)); g.world.events.length = 0; } return { away: g.world.dist({ x, y, z }, g.world.you), doing: g.mind.doing.what }; });
  say(left.away < 14, 'let go, it stays where it is', JSON.stringify(left));

  // The bar, the free camera and the strip on the right.
  await p.get(() => document.querySelector('.bar [data-id="rest"]').click());
  say(await get(() => window.__game.mind.order?.kind === 'rest'), 'the bar gives orders');
  await page.keyboard.press('v');
  await page.waitForTimeout(200);
  say((await cam()).free, 'V frees the camera');
  await page.keyboard.press('v');
  await page.waitForTimeout(200);
  say(!(await cam()).free, 'and V attaches it to the body again');
  // A long way in one straight line, away from where the camera looks.
  const travel = (side) => get((side) => {
    const g = window.__game, y = g.world.you, a = g.cam.yaw + side;
    y.energy = g.world.body.storage;
    window.__from = { x: y.x, y: y.y, z: y.z };
    window.__off = 0;
    g.mind.give({ kind: 'go', x: y.x + Math.cos(a) * 34, y: y.y + 6, z: y.z + Math.sin(a) * 34 });
  }, side);
  const moved = () => {
    const g = window.__game, v = g.view.pos.clone().project(g.camera);
    window.__off = Math.max(window.__off, Math.hypot(v.x, v.y));
    return g.world.dist(window.__from, g.world.you) > 9;
  };
  await travel(1.6);
  say(await until(moved) && (await get(() => window.__off)) < 0.45, 'the camera follows the body', `never further than ${((await get(() => window.__off)) * 100).toFixed(0)}% of the way to the edge`);
  await get(() => [...document.querySelectorAll('.cams button')].find((b) => /Behind/.test(b.textContent)).click());
  await travel(1.6);
  say(await until(() => { const g = window.__game, y = g.world.you, d = Math.atan2(y.hz, y.hx) - g.cam.yaw; return Math.abs(Math.atan2(Math.sin(d), Math.cos(d))) < 0.45 && y.effort > 0.4; }), 'set to Behind, it turns with the body as well');
  await get(() => [...document.querySelectorAll('.cams button')].find((b) => /Follow/.test(b.textContent)).click());
  await p.click(W - 6, 200);
  await page.waitForTimeout(150);
  say(await get(() => window.__game.mind.order?.kind === 'level'), 'the strip on the right sets the depth');
  await page.keyboard.press('Escape');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  say(await get(() => window.__game.mode === 'screen' && !!document.querySelector('.overlay').innerText), 'Escape cancels the order, then opens the menu');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(200);
  say(await get(() => window.__game.mode === 'play'), 'and closes it again');

  await p.end();
}

/** Settings and wide screens. */
async function screens() {
  const p = await open('screens');
  const { get, until, page } = p;
  await get(() => [...document.querySelectorAll('button')].find((b) => /Begin/.test(b.textContent)).click());
  await until(() => window.__game.mode === 'play');
  await page.waitForTimeout(400);

  // Settings: chosen by the player, applied at once, and kept.
  await page.keyboard.press('o');
  say(await until(() => window.__game.mode === 'screen' && document.querySelector('.choosing')), 'O opens the settings');
  say(await get(() => [...document.querySelectorAll('.choosing, .choosing section, .choosing label')].every((e) => e.scrollWidth <= e.clientWidth + 1)), 'and they fit their page');
  const drawn = () => get(() => { const c = document.getElementById('c'), q = window.__game.pipeline; return { canvas: [c.width, c.height].join(), drawn: q.width / c.width, shadows: q.quality.shadowSize }; });
  await page.locator('.choosing select').first().selectOption('0.5');
  await page.locator('.choosing select').nth(2).selectOption('1536');
  const now = await drawn();
  say(now.canvas === [W, H].join() && Math.abs(now.drawn - 0.5) < 0.01 && now.shadows === 1536, 'a choice applies at once, and the canvas keeps the size of the screen', JSON.stringify(now));
  await page.locator('.choosing select').first().selectOption('0.5');
  await get((k) => { const g = window.__game; g.settings.resolution = k; g.applySettings(); }, shots ? 0.35 : 0.2);
  await page.locator('.choosing .go').click();
  say(await until(() => window.__game.mode === 'play'), 'Done goes back to the game');
  say(await until(() => !window.__game.refreshing && JSON.parse(localStorage.getItem('evolve.settings.v1')).shadows === 1536), 'and the choice is kept');

  // Everything off, then everything at its highest: there is a picture either way.
  const picture = (values) => get(async (values) => {
    const g = window.__game;
    Object.assign(g.settings, values);
    g.applySettings();
    while (g.refreshing) await new Promise((r) => setTimeout(r, 100));
    g.frame(0.016);
    g.frame(0.016);
    const gl = g.pipeline.renderer.getContext(), w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, px = new Uint8Array(w * h * 4);
    gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px);
    let sum = 0, square = 0, n = 0;
    for (let i = 0; i < px.length; i += 404, n++) {
      const v = px[i] + px[i + 1] + px[i + 2];
      sum += v / 3;
      square += (v / 3) ** 2;
    }
    return { mean: Math.round(sum / n), spread: Math.round(Math.sqrt(square / n - (sum / n) ** 2)), error: gl.getError() };
  }, values);
  const fair = (p) => p.mean > 12 && p.mean < 200 && p.spread > 8 && !p.error;
  const kept = await get(() => ({ ...window.__game.settings }));
  const least = await picture({ smoothing: 0, shadows: 1024, rays: 0, detail: 12, blur: 0, sharp: 0, grain: 0, bright: 1 });
  say(fair(least), 'the simplest settings give a picture', JSON.stringify(least));
  const most = await picture({ smoothing: 4, shadows: 4096, rays: 28, detail: 34, blur: 1, sharp: 1, grain: 1, bright: 1 });
  say(fair(most), 'the richest settings give a picture', JSON.stringify(most));
  await picture(kept);

  // Ultrawide: the world fills the screen, nothing on it leaves the window or covers something else.
  for (const [w, hgt] of [[2560, 1080], [2560, 720]]) {
    await page.setViewportSize({ width: w, height: hgt });
    await page.waitForTimeout(400);
    const bad = await get(() => {
      const g = window.__game, c = document.getElementById('c').getBoundingClientRect(), out = [];
      if (Math.abs(g.camera.aspect - innerWidth / innerHeight) > 0.01 || c.width !== innerWidth || c.height !== innerHeight) out.push('canvas');
      const box = (q) => { const el = document.querySelector(q); const r = el?.getBoundingClientRect(); return r && r.width ? { q, r } : null; };
      const all = ['.who', '.aim', '.tray', '.cams', '.scale', '.depth', '.chart'].map(box).filter(Boolean);
      for (const { q, r } of all) if (r.left < -1 || r.top < -1 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1) out.push(q);
      const [aim, chart, scale] = ['.aim', '.chart', '.scale'].map(box);
      if (aim.r.bottom > chart.r.top || chart.r.bottom > scale.r.top) out.push('the map covers something');
      const parts = ['.now', '.bar', '.needs'].map((q) => box(`.tray ${q}`)).filter(Boolean);
      for (let i = 1; i < parts.length; i++) if (parts[i - 1].r.right > parts[i].r.left + 1) out.push(`${parts[i - 1].q} under ${parts[i].q}`);
      return out;
    });
    say(!bad.length, `${w} by ${hgt} is laid out properly`, bad.join(', '));
  }
  await page.setViewportSize({ width: W, height: H });
  await page.waitForTimeout(300);

  await p.end();
}

/** The web of DNA: looking around, trying things out, giving them back, living on. */
async function web() {
  const p = await open('web');
  const { get, until, page } = p;
  const run = (k) => get((q) => { const r = window.__game.run; return q ? r[q] : r; }, k);
  const purse = () => get(() => Number(document.querySelector('.purse b').textContent));
  const lens = () => get(() => ({ ...window.__game.web.lens }));
  const side = () => get(() => document.querySelector('.web .text').innerText.replace(/\n+/g, ', '));
  const still = async () => { let was = ''; for (let i = 0; i < 80; i++) { const now = JSON.stringify(await lens()); if (now === was) return; was = now; await page.waitForTimeout(90); } };
  /** The middle of a spot that one mutation can buy. */
  const spot = (id) => get((q) => { const r = document.querySelector(`.hits [data-id="${q}"]`)?.getBoundingClientRect(); return r && { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, id);
  /** Looks something up the way a player would. Afterwards it lies in the middle of the free part of the window. */
  const search = async (text) => {
    const q = await get(() => { const r = document.querySelector('.tools input').getBoundingClientRect(); return { x: r.x + 40, y: r.y + r.height / 2 }; });
    await p.click(q.x, q.y);
    await page.keyboard.press('Control+a');
    await page.keyboard.type(text);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(200);
    await still();
    return get(() => { const r = document.querySelector('.sky').getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
  };

  await get(() => void window.__game.skipTo('luca', []));
  await until(() => window.__game.mode === 'play');
  await page.waitForTimeout(500);
  await get(() => { const y = window.__game.world.you; y.biomass = 1; y.health = window.__game.world.body.maxHealth; });
  await page.keyboard.press('e');
  say(await until(() => window.__game.mode === 'evolve' && window.__game.web.painter?.ready), 'a grown cell can divide, and the web opens');
  await page.waitForTimeout(300);
  await still();
  const first = await get(() => {
    const g = window.__game, c = document.querySelector('.webcanvas'), gl = c.getContext('webgl2'), px = new Uint8Array(c.width * c.height * 4), seen = new Set();
    g.web.paint(0.01);
    gl.readPixels(0, 0, c.width, c.height, gl.RGBA, gl.UNSIGNED_BYTE, px);
    for (let i = 0; i < px.length; i += 4) seen.add((px[i] >> 4) * 256 + (px[i + 1] >> 4) * 16 + (px[i + 2] >> 4));
    const near = [...document.querySelectorAll('.hits button')], small = document.getElementById('c').getBoundingClientRect(), body = document.querySelector('.web .body').getBoundingClientRect();
    return { colours: seen.size, near: near.length, out: near.filter((b) => { const r = b.getBoundingClientRect(); return r.left < 0 || r.right > document.querySelector('.web > .side').getBoundingClientRect().left || r.top < 0 || r.bottom > innerHeight; }).length, body: Math.abs(small.x - body.x) < 2 && Math.abs(small.width - body.width) < 2 && Math.abs(small.height - body.height) < 2, points: g.run.points, says: document.querySelector('.web h1').textContent };
  });
  say(first.colours > 60 && first.near >= 6 && !first.out && first.body, 'it is painted, the first steps are in sight, and the body is alive beside it', JSON.stringify(first));
  await p.shot('open');

  // One letter: hover, take, give back.
  const id = await get(() => document.querySelector('.hits button').dataset.id), at = await spot(id);
  await page.mouse.move(at.x, at.y);
  await page.waitForTimeout(250);
  const tip = await get(() => { const t = document.querySelector('.spottip'), r = t.getBoundingClientRect(); return { on: !t.hidden, text: t.innerText.replace(/\n+/g, ', '), out: r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight }; });
  say(tip.on && /Click to take it/.test(tip.text) && !tip.out, 'the spot under the mouse says what it does', JSON.stringify(tip));
  const had = await purse();
  await p.click(at.x, at.y);
  await page.waitForTimeout(150);
  const took = { left: await purse(), says: await side(), mine: await get((q) => document.querySelector(`.hits [data-id="${q}"]`)?.getAttribute('aria-pressed'), id), saved: (await run('letters')).length };
  say(took.left === had - 1 && /Taken/.test(took.says) && took.mine === 'true' && !took.saved, 'one click takes it, for now', JSON.stringify(took));
  await p.click(at.x, at.y);
  await page.waitForTimeout(150);
  say(await purse() === had, 'another click gives it back');

  // Moving about.
  const a = await lens();
  await page.mouse.move(700, 420);
  await page.mouse.down();
  await page.mouse.move(640, 380, { steps: 4 });
  await page.mouse.move(560, 350, { steps: 4 });
  await page.mouse.up();
  const b = await lens();
  say(Math.abs((b.x - a.x) * a.zoom - 140) < 3 && Math.abs((b.y - a.y) * a.zoom - 70) < 3 && await purse() === had, 'dragging moves the web and takes nothing', JSON.stringify([a, b]));
  const under = (l) => ({ x: l.x + (300 - W / 2) / l.zoom, y: l.y + (250 - H / 2) / l.zoom });
  await page.mouse.move(300, 250);
  for (let i = 0; i < 4; i++) await page.mouse.wheel(0, -120);
  await page.waitForTimeout(200);
  await still();
  const c = await lens(), q0 = under(b), q1 = under(c);
  say(c.zoom > b.zoom * 1.5 && Math.hypot(q0.x - q1.x, q0.y - q1.y) * c.zoom < 3, 'the wheel zooms towards the mouse', JSON.stringify([b.zoom, c.zoom]));
  await get(() => [...document.querySelectorAll('.tools .row button')].find((x) => x.textContent === 'Everything').click());
  await page.waitForTimeout(300);
  await still();
  const all = await get(() => { const right = document.querySelector('.web > .side').getBoundingClientRect().left, f = [...document.querySelectorAll('.names .form')].map((e) => ({ hidden: e.hidden, r: e.getBoundingClientRect() })); return { forms: f.length, seen: f.filter(({ hidden, r }) => !hidden && r.left > 0 && r.right < right && r.top > 0 && r.bottom < innerHeight).length }; });
  say(all.forms === 12 && all.seen === 12, 'all twelve body plans fit on the screen', JSON.stringify(all));
  await p.shot('whole');

  // A major one: found by searching, taken with everything on the way to it.
  await get(() => { window.__game.run.points = 5; window.__game.openWeb(); });
  await page.waitForTimeout(300);
  let mid = await search('light eater');
  const major = await side();
  say(/Ester-lipid membrane/.test(major) && /Decides your class: Light eater/.test(major) && /Closes for good: Archaeon and Heat lover/.test(major), 'a class says what it becomes and what it closes', major.slice(0, 160));
  await p.click(mid.x, mid.y);
  await page.waitForTimeout(250);
  const way = await get(() => { const w = window.__game.web; return { steps: w.steps, left: w.draft.points, before: w.run.genome.length }; });
  say(way.steps.at(-1) === 'esterLipids' && way.steps.length > 1 && way.left === 5 - way.steps.length && !way.before, 'one click takes the whole way to it', JSON.stringify(way));
  // The built styles are not quite the ones of the development server, so this has to be looked at here.
  const fits = await get(() => {
    const el = document.querySelector('.web > .side'), t = el.querySelector('.text'), r = el.getBoundingClientRect(), letter = getComputedStyle(el.querySelector('.strand i')), go = el.querySelector('.go').getBoundingClientRect();
    return { over: t.scrollWidth - t.clientWidth, beyond: Math.round(r.right - innerWidth), letter: parseFloat(letter.fontSize), style: letter.fontStyle, go: go.bottom <= innerHeight && go.width > 60 };
  });
  say(fits.over <= 1 && fits.beyond <= 1 && fits.letter < 12 && fits.style === 'normal' && fits.go, 'the details of a mutation fit their panel', JSON.stringify(fits));
  await p.shot('class');
  mid = await search('archaeon');
  say(/Closed: your line has ester-lipid membrane/i.test(await side()) || /Closed/.test(await side()), 'and the other classes are closed now', (await side()).slice(0, 90));

  // Something far away becomes the goal.
  await search('ferns');
  const far = await side();
  await p.press('.web .acts .goal');
  await page.waitForTimeout(150);
  const goal = await get(() => ({ aim: window.__game.run.aim, says: document.querySelector('.goal').innerText.replace(/\n+/g, ', ') }));
  say(/mutations away/.test(far) && goal.aim && /Your goal/.test(goal.says) && /mutations away/.test(goal.says), 'any spot can be made the goal, however far away', JSON.stringify(goal));

  // The families, and the keyboard.
  await p.press('.kin li:nth-child(4) button');
  await page.waitForTimeout(150);
  say(await get(() => window.__game.web.found.length > 40 && document.querySelector('.kin [aria-pressed="true"]') !== null), 'a family shows where its spots are');
  await p.press('.kin li:nth-child(4) button');
  const left = await purse();
  await get(() => { const b = document.querySelector('.hits button:not(.mine)'); b.focus(); });
  await page.keyboard.press('Enter');
  await page.waitForTimeout(150);
  const typed = await purse();
  await page.keyboard.press('Backspace');
  await page.waitForTimeout(150);
  say(typed === left - 1 && await purse() === left, 'Enter takes and Backspace gives back');

  // A real click, which fails when something covers the button.
  await page.keyboard.press('Escape');
  await page.waitForTimeout(150);
  const next = await side();
  say(/Your next generation/.test(next) && /What this changes later on/.test(next), 'before living on, it sums up what changes', next.slice(0, 140));
  await p.press('.web .acts .live');
  say(await until(() => window.__game.mode === 'play' && window.__game.run.generation === 1, null, 40000), 'the daughter lives on with the new genes', JSON.stringify(await get(() => { const r = window.__game.run; return [r.genome, r.letters, r.points]; })));
  await page.waitForTimeout(300);
  const after = await get(() => { const g = window.__game, r = document.getElementById('c').getBoundingClientRect(), s = JSON.parse(localStorage.getItem('evolve.run.v1')); return { full: r.width === innerWidth && r.height === innerHeight, web: document.querySelector('.webcanvas').hidden, aim: document.querySelector('.aim').innerText.replace(/\n+/g, ', '), saved: s.genome.join() === g.run.genome.join() && s.points === g.run.points, kept: g.run.points }; });
  say(after.full && after.web && /Your goal/.test(after.aim) && after.saved && after.kept === left, 'the world is back, with the goal on screen and the rest saved up', JSON.stringify(after));

  // Any time in between: only looking.
  await page.keyboard.press('g');
  say(await until(() => window.__game.web.isOpen && document.querySelector('.web')), 'G opens the web at any time');
  await page.waitForTimeout(300);
  await still();
  const one = await get(() => { const r = document.querySelector('.hits button').getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
  await p.click(one.x, one.y);
  await page.waitForTimeout(150);
  say(await get(() => !window.__game.web.steps.length) && /1 mutation away/.test(await side()), 'where nothing can be taken before the next division');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(200);
  say(await get(() => window.__game.mode === 'play' && !window.__game.web.isOpen && document.getElementById('c').getBoundingClientRect().width === innerWidth), 'Escape goes back to the game');

  // Nothing is left to take, and the way on is open: it says so, and one click takes it.
  await get(() => void window.__game.skipTo('luca', ['etherLipids', 'skeleton', 'granules']));
  await until(() => window.__game.mode === 'play' && document.querySelector('.aim.ready'));
  await page.waitForTimeout(400);
  const on = await get(() => { const w = document.querySelector('.way:not(.unknown, .dna, .event) svg'), r = w.getBoundingClientRect(); return { says: document.querySelector('.aim').innerText.replace(/\n+/g, ', '), marked: r.width > 0 && r.top > 0 && r.top < innerHeight }; });
  say(/Next step: leave the vent/.test(on.says) && on.marked, 'the next step is spelled out and marked in the water', JSON.stringify(on));
  await get(() => { const g = window.__game; g.run.ripe = true; g.run.points = 0; g.openWeb(); });
  await page.waitForTimeout(300);
  await p.press('.web .acts .leave');
  await page.waitForTimeout(200);
  say(await get(() => window.__game.mode === 'play' && window.__game.mind.order?.kind === 'deed'), 'the web leads on to the next step');
  say(await get(() => { const g = window.__game, y0 = g.world.you.y; for (let i = 0; i < 300; i++) g.world.step(g.mind.act(g.world)); return g.world.you.y - y0; }) > 6, 'and the body sets out');
  await p.end();
}

/** The map, places to find, and genes to pick up. */
async function explore() {
  const p = await open('explore');
  const { get, until, page } = p, order = () => get(() => window.__game.mind.order);
  await get(() => void window.__game.skipTo('luca', []));
  say(await until(() => window.__game.mode === 'play' && /^0 of 5 places found/.test(document.querySelector('.places').innerText)), 'the map says how much there is to find');
  await page.keyboard.press(' ');
  await page.waitForTimeout(700);
  const disc = await get(() => {
    const c = document.querySelector('.chart .disc'), r = c.getBoundingClientRect(), px = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, seen = new Set();
    for (let i = 0; i < px.length; i += 4) seen.add((px[i] >> 4) * 256 + (px[i + 1] >> 4) * 16 + (px[i + 2] >> 4));
    return { x: r.x + r.width / 2, y: r.y + r.height / 2, r: r.width / 2, colours: seen.size };
  });
  say(disc.colours > 40, 'and has ground painted on it', `${disc.colours} colours`);
  await p.click(disc.x - disc.r * 0.45, disc.y + disc.r * 0.3);
  await page.waitForTimeout(150);
  say((await order())?.kind === 'travel', 'a click on it sends the body there', JSON.stringify(await order()));
  await page.keyboard.press('Escape');
  await page.keyboard.press('n');
  await page.waitForTimeout(150);
  say(['travel', 'gather'].includes((await order())?.kind), 'N sets out for something new', JSON.stringify(await order()));
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  await p.press('.way.unknown svg');
  await page.waitForTimeout(150);
  say(!!(await order())?.site, 'a click on the sign at the edge goes to the place it stands for');
  await page.keyboard.press('Escape');
  await page.keyboard.press('m');
  await until(() => document.querySelector('.mappage .spot'));
  const big = await get(() => ({ entries: document.querySelectorAll('.guide li').length, spots: document.querySelectorAll('.spot').length, out: [...document.querySelectorAll('.spot, .plate')].filter((e) => { const r = e.getBoundingClientRect(); return r.left < 0 || r.right > innerWidth || r.top < 0 || r.bottom > innerHeight; }).length }));
  say(big.entries >= 6 && big.spots === big.entries && !big.out, 'M opens the whole map', JSON.stringify(big));
  await p.shot('map');
  await page.keyboard.press('m');
  await page.waitForTimeout(200);
  say(await get(() => window.__game.mode === 'play'), 'and closes it');
  await page.keyboard.press('m');
  await until(() => document.querySelector('.mappage .spot'));
  await p.press('.guide li button');
  await page.waitForTimeout(200);
  say(await get(() => window.__game.mode === 'play') && !!(await order()), 'an entry of its list leads there');

  // The last steps to a landmark, and to a gene.
  await page.keyboard.press(' ');
  await get(() => { const g = window.__game, w = g.world, y = w.you, s = w.layout.sites.find((q) => !w.found.has(q.id)), F = w.layout.field; y.x = s.x + s.r + 7; y.z = s.z; y.y = F.height(y.x, y.z) + 6; y.energy = w.body.storage; w.creatures.forEach((c) => (c.sp.hunts ? (c.y = 900) : 0)); g.mind.clear(); g.mind.give({ kind: 'travel', x: s.x, z: s.z, site: s.id }); });
  say(await until(() => window.__game.run.places.length === 1 && /^1 of 5/.test(document.querySelector('.places').innerText), null, 30000), 'a landmark is found by going there');
  const told = await get(() => ({ story: document.querySelector('.about').innerText.length, bonus: document.querySelector('.places').innerText.replace(/\n+/g, ', '), saved: JSON.parse(localStorage.getItem('evolve.run.v1')).places.length }));
  say(told.story > 120 && /2 mutations saved up/.test(told.bonus) && told.saved === 1, 'it tells its story, and the next division gets better', JSON.stringify(told));
  await get(() => { const g = window.__game, w = g.world, y = w.you, f = w.finds[0]; y.x = f.x + 9; y.z = f.z; y.y = f.y + 2; y.energy = w.body.storage; g.mind.clear(); g.mind.give({ kind: 'gather', id: f.id }); });
  say(await until(() => window.__game.world.carried.length === 1, null, 40000), 'loose DNA can be taken up');
  const gene = await get(() => { const g = window.__game; g.world.you.biomass = 1; g.world.you.health = g.world.body.maxHealth; return g.world.carried[0]; });
  await page.waitForTimeout(200);
  await page.keyboard.press('e');
  await until(() => window.__game.mode === 'evolve' && document.querySelector('.hits button'));
  say(await get((id) => window.__game.run.genome.includes(id) && /Picked up on the way/.test(document.querySelector('.web .text').innerText), gene), 'and the daughters are born with it', gene);
  await page.waitForTimeout(300);
  await p.press('.web .acts .live');
  say(await until(() => window.__game.mode === 'play' && window.__game.run.generation === 1, null, 40000), 'then life goes on', await get(() => window.__game.run.genome.join()));
  say(await get(() => { const w = window.__game.world; return w.found.size === 1 && w.chart.some(Boolean) && /^1 of 5/.test(document.querySelector('.places').innerText); }), 'with everything still on the map');
  await p.end();
}

/** Every stage opens, moves and takes orders. */
async function stages(list) {
  const p = await open(list.join('+'));
  const { get, until, page } = p;
  for (const l of list) {
    await get((l) => void window.__game.skipTo(l, []), l);
    const on = await until((l) => window.__game.mode === 'play' && window.__game.world.lineage.id === l, l, 60000);
    say(on, `${l} can be played`);
    if (!on) continue;
    await page.waitForTimeout(500);
    await p.click(W * 0.62, H * 0.42);
    const o = await get(() => window.__game.mind.order);
    if (o?.kind !== 'go') {
      // Something was in the way: its menu is open instead.
      say(await get(() => window.__game.hud.pie.open), `${l} opens a menu`);
      await page.keyboard.press('Escape');
    } else {
      const d = await get((o) => window.__game.world.dist(o, window.__game.world.you), o);
      say(await until(([o, d]) => window.__game.world.dist(o, window.__game.world.you) < Math.max(d * 0.75, d - 6) || window.__game.mind.order?.kind !== 'go', [o, d]), `${l} goes where it is sent`);
    }
    const seen = (await p.find('creature')) ?? (await p.find('rock'));
    if (seen) {
      await p.click(seen.x, seen.y, { button: 'right' });
      await page.waitForTimeout(200);
      say(await get(() => window.__game.hud.pie.open), `${l} can ask about a neighbour`, await get(() => document.querySelector('.pie').innerText.replace(/\n+/g, ', ')));
    }
    await p.shot(l);
  }
  await p.end();
}

/** Things that happen while you play. */
async function events() {
  const p = await open('events', true);
  const { get, until, page } = p, order = () => get(() => window.__game.mind.order);
  const card = () => get(() => { const e = document.querySelector('section.event'); return e && { text: e.innerText.replace(/\n+/g, ', '), button: e.querySelector('button').innerText.replace(/\n+/g, ' '), bad: e.classList.contains('bad') }; });
  await get(() => void window.__game.skipTo('luca', []));
  await until(() => window.__game.mode === 'play' && window.__game.world.lineage.id === 'luca');
  await page.keyboard.press('c');
  say(await until(() => /Nothing is going on/.test(document.querySelector('.notes').innerText)), 'C says when nothing is going on');
  await page.keyboard.press('3');
  await get(() => { const w = window.__game.world; w.happenings.wait = 1e9; w.creatures.forEach((c) => (c.sp.hunts ? (c.y = 900) : 0)); w.happenings.begin('pores'); });
  say(await until(() => document.querySelector('section.event')), 'what happens is announced');
  const a = await card();
  say(/chimney wall/.test(a.text) && /away/.test(a.text) && /Go there/.test(a.button) && !a.bad, 'with what there is to get and how far it is', JSON.stringify(a));
  say(await get(() => window.__game.rate) === 1, 'time slows down for it');
  await page.keyboard.press(' ');
  await page.waitForTimeout(300);
  say(await until(() => { const s = [...document.querySelectorAll('.way.event')].find((e) => !e.hidden), r = s?.querySelector('svg').getBoundingClientRect(); return !!r && r.width > 10 && Math.abs((r.left + r.right) / 2 - window.__game.hud.event.x) < 2 && r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight; }), 'a sign shows where');
  await p.shot('card');
  await page.keyboard.press('c');
  await page.waitForTimeout(150);
  say((await order())?.kind === 'visit', 'C sends the body there', JSON.stringify(await order()));
  await page.keyboard.press('m');
  await until(() => document.querySelector('.mappage .spot'));
  say(await get(() => /chimney wall/.test(document.querySelector('.guide li').innerText) && !!document.querySelector('.spot.good')), 'the map has it first in the list');
  await p.shot('map');
  await page.keyboard.press('m');
  await until(() => window.__game.mode === 'play');
  await get(() => { const g = window.__game, w = g.world, h = w.happenings.now[0], y = w.you; Object.assign(y, { x: h.x + h.r + 5, z: h.z, y: h.y + 1, grace: 1e9 }); });
  await page.keyboard.press(' ');
  say(await until(() => /You are there/.test(document.querySelector('section.event')?.innerText ?? '')), 'the card knows when you have arrived', (await card())?.button);
  await get(() => { const h = window.__game.world.happenings.now[0]; h.age = h.life - 1; });
  say(await until(() => !document.querySelector('section.event') && ![...document.querySelectorAll('.way.event')].some((e) => !e.hidden)), 'and it goes when it is over');

  await get(() => void window.__game.skipTo('arthropod', []));
  await until(() => window.__game.mode === 'play' && window.__game.world.lineage.id === 'arthropod', null, 60000);
  await get(() => { const w = window.__game.world; w.happenings.wait = 1e9; w.happenings.begin('carcass'); w.happenings.begin('hunter'); });
  await until(() => document.querySelectorAll('section.event').length === 2);
  const b = await card();
  say(b.bad && /comes this way/.test(b.text) && /Hide/.test(b.button), 'a hunter comes first', JSON.stringify(b));
  await page.keyboard.press(' ');
  await p.press('section.event.second button');
  await page.waitForTimeout(150);
  say((await order())?.kind === 'visit', 'the button of the other one still works');
  await page.keyboard.press('c');
  await page.waitForTimeout(150);
  say((await order())?.kind === 'hide', 'C hides from the hunter');
  await p.shot('two');
  await p.end();
}

const only = process.argv[2];
const jobs = [['controls', controls], ['screens', screens], ['web', web], ['explore', explore], ['events', events], ['early', () => stages(['archaeon', 'cyano', 'protist', 'alga'])], ['sea', () => stages(['animal', 'chordate', 'arthropod'])], ['reef', () => stages(['fish', 'scorpion'])], ['land', () => stages(['tetrapod', 'arachnid'])]].filter(([n]) => !only || n === only);
// Two at a time: every page draws in software, and more of them only slow each other down.
const lane = async () => {
  for (let j; (j = jobs.shift()); ) await j[1]().catch((e) => say(false, j[0], e.message.split('\n')[0]));
};
await Promise.all([lane(), lane()]);
await browser.close();
server.close();
console.log(failed ? `${failed} failed` : 'all passed');
process.exit(failed ? 1 : 0);
