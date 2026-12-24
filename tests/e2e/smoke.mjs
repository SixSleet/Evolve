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
    /** Waits until the camera has stopped moving, which takes a while at the few pictures a second there are here. */
    rest: () => page.waitForFunction(() => {
      const now = window.__game.camera.matrixWorld.elements.map((x) => x.toFixed(3)).join(), same = now === window.__cam;
      window.__cam = now;
      return same;
    }, null, { polling: 250, timeout: 20000 }),
    /** Screen position of the nearest thing of a kind that nothing covers. */
    find: (kind) => page.evaluate((kind) => {
      const g = window.__game, w = g.world, V = g.view.pos.constructor, wrap = (d) => d - w.tile * Math.round(d / w.tile);
      const list = (kind === 'grain' ? w.particles.filter((q, i) => w.particleKind(i)) : kind === 'creature' ? w.creatures : w.layout.rocks.map((r) => ({ ...r, y: r.y + r.r * 0.5 }))).map((o) => ({ o, d: w.dist(o, w.you) })).sort((a, b) => a.d - b.d);
      for (const { o } of list) {
        const v = new V(g.view.pos.x + wrap(o.x - w.you.x), o.y, g.view.pos.z + wrap(o.z - w.you.z)).project(g.camera);
        const x = (v.x * 0.5 + 0.5) * innerWidth, y = (-v.y * 0.5 + 0.5) * innerHeight;
        if (v.z > 1 || x < 330 || x > innerWidth - 330 || y < 120 || y > innerHeight - 170 || document.elementFromPoint(x, y)?.id !== 'c') continue;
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

/** The controls, with the first cell. */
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
  await page.keyboard.press('p');
  await page.waitForTimeout(300);
  const still = () => get(() => { const { x, y, z } = window.__game.world.you; return [x, y, z, window.__game.world.clock.day].join(); });
  const s1 = await still();
  await page.waitForTimeout(700);
  say(s1 === (await still()), 'P stops time');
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
  await page.keyboard.press('p');
  say(await until(([o, d]) => window.__game.world.dist(o, window.__game.world.you) < d * 0.6, [order, d0]), 'and the body goes there', `${d0.toFixed(1)} away at first`);

  // The menu, in a frozen moment so that nothing swims off.
  await page.keyboard.press('p');
  await p.rest();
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
    await get(() => { const w = window.__game.world; w.events.length = 0; window.__meals = window.__game.meals; });
    await page.keyboard.press('p');
    say(await until(() => window.__game.meals > window.__meals), 'and the food gets eaten');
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
  // Escape takes back one thing at a time. The card of a landmark may be open already: which map this is, is up to chance.
  await get(() => window.__game.hud.explain('A card', false, '', 'Something to read.', 40));
  await page.keyboard.press('Escape');
  say(await get(() => window.__game.hud.about.hidden && window.__game.mind.order?.kind === 'level'), 'Escape closes a card and leaves the order alone');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  say(await get(() => window.__game.mode === 'screen' && !!document.querySelector('.overlay').innerText && window.__game.mind.order?.kind === 'level'), 'the next one opens the menu');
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
  for (const [w, hgt] of [[2560, 1080], [2560, 720], [1366, 650], [960, 540]]) {
    await page.setViewportSize({ width: w, height: hgt });
    await page.waitForTimeout(400);
    const bad = await get(() => {
      const g = window.__game, c = document.getElementById('c').getBoundingClientRect(), out = [];
      if (Math.abs(g.camera.aspect - innerWidth / innerHeight) > 0.01 || c.width !== innerWidth || c.height !== innerHeight) out.push('canvas');
      const box = (q) => { const el = document.querySelector(q); const r = el?.getBoundingClientRect(); return r && r.width ? { q, r } : null; };
      const all = ['.who', '.aim', '.tray', '.cams', '.scale', '.depth', '.chart', '.clan'].map(box).filter(Boolean);
      for (const { q, r } of all) if (r.left < -1 || r.top < -1 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1) out.push(q);
      const [aim, chart, scale, who, clan, tray] = ['.aim', '.chart', '.scale', '.who', '.clan', '.tray'].map(box);
      if (aim.r.bottom > chart.r.top || chart.r.bottom > scale.r.top) out.push('the map covers something');
      if (who.r.bottom > clan.r.top || clan.r.bottom > tray.r.top) out.push('the family covers something');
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

  /** Opens it with so many mutations to use. */
  const enter = async (points) => {
    await get((n) => { const g = window.__game; g.run.points = n; }, points);
    await page.keyboard.press('g');
    return until(() => window.__game.mode === 'screen' && window.__game.web.isOpen && window.__game.web.painter?.ready);
  };
  await get(() => void window.__game.skipTo('luca', []));
  await until(() => window.__game.mode === 'play');
  await page.waitForTimeout(500);
  say(await enter(3), 'G opens the web at any time');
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
  await page.keyboard.press('Escape');
  await until(() => window.__game.mode === 'play');
  await enter(5);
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
  say(typed === left - 1 && await purse() === left, 'Enter takes and Backspace gives back', JSON.stringify([left, typed]));

  // Beside the web there is the line as it would be. A real click, which fails when something covers the button.
  const empty = await get(() => { const { web } = window.__game, r = document.querySelector('.sky').getBoundingClientRect(); for (let y = r.top + 60; y < r.bottom - 60; y += 17) for (let x = r.left + 330; x < r.right - 60; x += 23) if (!web.spotAt(x, y) && !web.ringAt(x, y)) return { x, y }; });
  await p.click(empty.x, empty.y);
  await page.waitForTimeout(150);
  const next = await side();
  say(/Your next generation/.test(next) && /What this changes later on/.test(next), 'before you go on, it sums up what changes', next.slice(0, 140));
  await p.press('.web .acts .live');
  say(await until(() => window.__game.mode === 'play' && window.__game.run.genome.includes('esterLipids') && window.__game.world.opts.genome.includes('esterLipids')), 'all of you have the new genes', JSON.stringify(await get(() => { const r = window.__game.run; return [r.genome, r.letters, r.points]; })));
  await page.waitForTimeout(300);
  const after = await get(() => { const g = window.__game, r = document.getElementById('c').getBoundingClientRect(), s = JSON.parse(localStorage.getItem('evolve.run.v1')); return { full: r.width === innerWidth && r.height === innerHeight, web: document.querySelector('.webcanvas').hidden, aim: document.querySelector('.aim').innerText.replace(/\n+/g, ', '), saved: s.genome.join() === g.run.genome.join() && s.points === g.run.points, kept: g.run.points }; });
  say(after.full && after.web && /Change/.test(after.aim) && after.saved, 'the world is back, with the goal on screen', JSON.stringify(after));

  // What births bring goes to the goal by itself.
  const size = () => get(() => { const r = window.__game.run; return r.genome.length + r.letters.length; });
  await until(() => !window.__game.run.points || !window.__game.run.aim, null, 15000);
  const had1 = await size();
  await get(() => { const g = window.__game; g.run.births = 99; g.world.you.biomass = 1; g.world.you.pool = g.world.body.matter; g.world.you.health = g.world.body.maxHealth; });
  say(await until((n) => window.__game.run.genome.length + window.__game.run.letters.length > n, had1), 'a birth brings the next mutation, and it goes there by itself');

  // With nothing to use, it is there to look at.
  await enter(0);
  await page.waitForTimeout(300);
  await still();
  const one = await get(() => { const r = document.querySelector('.hits button').getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
  await p.click(one.x, one.y);
  await page.waitForTimeout(150);
  say(await get(() => !window.__game.web.steps.length) && /1 mutation away/.test(await side()), 'without mutations nothing can be taken', (await side()).slice(0, 90));
  await page.keyboard.press('Escape');
  await page.waitForTimeout(200);
  say(await get(() => window.__game.mode === 'play' && !window.__game.web.isOpen && document.getElementById('c').getBoundingClientRect().width === innerWidth), 'Escape goes back to the game');

  // The way on is open: it says so, and one click takes it.
  await get(() => void window.__game.skipTo('luca', ['etherLipids', 'skeleton', 'granules']));
  await until(() => window.__game.mode === 'play' && document.querySelector('.aim.ready'));
  await page.waitForTimeout(400);
  const on = await get(() => { const w = document.querySelector('.way:not(.unknown, .dna, .event, .rival) svg'), r = w.getBoundingClientRect(); return { says: document.querySelector('.aim').innerText.replace(/\n+/g, ', '), marked: r.width > 0 && r.top > 0 && r.top < innerHeight }; });
  say(/Next step: leave the vent/.test(on.says) && on.marked, 'the next step is spelled out and marked in the water', JSON.stringify(on));
  await p.press('.aim .deedstep .go');
  await page.waitForTimeout(200);
  say(await get(() => window.__game.mind.order?.kind === 'deed'), 'one click on the card does it');
  await get(() => window.__game.mind.clear());
  await enter(0);
  await page.waitForTimeout(300);
  await p.press('.web .acts .leave');
  await page.waitForTimeout(200);
  say(await get(() => window.__game.mode === 'play' && window.__game.mind.order?.kind === 'deed'), 'and so does the web');
  say(await get(() => { const g = window.__game, y0 = g.world.you.y; for (let i = 0; i < 300; i++) g.world.step(g.mind.act(g.world)); return g.world.you.y - y0; }) > 6, 'and the body sets out');
  await p.end();
}

/** The map, places to find, and genes to pick up. */
async function explore() {
  const p = await open('explore');
  const { get, until, page } = p, order = () => get(() => window.__game.mind.order);
  await get(() => void window.__game.skipTo('luca', []));
  say(await until(() => window.__game.mode === 'play' && /^0 of 5 places found/.test(document.querySelector('.places').innerText)), 'the map says how much there is to find');
  await page.keyboard.press('p');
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
  await get(() => window.__game.mind.clear());
  await page.keyboard.press('n');
  await page.waitForTimeout(150);
  say(['travel', 'gather'].includes((await order())?.kind), 'N sets out for something new', JSON.stringify(await order()));
  await get(() => window.__game.mind.clear());
  await page.waitForTimeout(300);
  await p.press('.way.unknown svg');
  await page.waitForTimeout(150);
  say(!!(await order())?.site, 'a click on the sign at the edge goes to the place it stands for');
  await get(() => window.__game.mind.clear());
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
  await page.keyboard.press('p');
  await get(() => { const g = window.__game, w = g.world, y = w.you, s = w.layout.sites.find((q) => !w.found.has(q.id)), F = w.layout.field; y.x = s.x + s.r + 7; y.z = s.z; y.y = F.height(y.x, y.z) + 6; y.energy = w.body.storage; w.creatures.forEach((c) => (c.sp.hunts ? (c.y = 900) : 0)); g.mind.clear(); g.mind.give({ kind: 'travel', x: s.x, z: s.z, site: s.id }); });
  say(await until(() => window.__game.run.places.length === 1 && /^1 of 5/.test(document.querySelector('.places').innerText), null, 30000), 'a landmark is found by going there');
  const told = await get(() => ({ story: document.querySelector('.about').innerText.length, bonus: document.querySelector('.places').innerText.replace(/\n+/g, ', '), saved: JSON.parse(localStorage.getItem('evolve.run.v1')).places.length }));
  say(told.story > 120 && /2 mutations to use/.test(told.bonus) && told.saved === 1, 'it tells its story, and brings two mutations', JSON.stringify(told));
  const gene = await get(() => { const g = window.__game, w = g.world, y = w.you, f = w.finds[0]; y.x = f.x + 9; y.z = f.z; y.y = f.y + 2; y.energy = w.body.storage; g.mind.clear(); g.mind.give({ kind: 'gather', id: f.id }); return f.gene; });
  say(await until((id) => window.__game.run.genome.includes(id) && window.__game.world.opts.genome.includes(id), gene, 40000), 'loose DNA becomes part of all of you at once', gene);
  say(/Taken up from the water/.test(await get(() => document.querySelector('.feat')?.innerText ?? '')), 'and it says what it does');
  say(await get(() => { const w = window.__game.world; return w.found.size === 1 && w.chart.some(Boolean) && /^1 of 5/.test(document.querySelector('.places').innerText); }), 'everything is still on the map');
  await p.end();
}

/** What the game is about: one becomes many, and you play all of them. */
async function family() {
  const p = await open('family', true);
  const { get, until, page } = p;
  await get(() => [...document.querySelectorAll('button')].find((b) => /Begin/.test(b.textContent)).click());
  await until(() => window.__game.mode === 'play');
  await get(() => { window.__game.world.happenings.wait = 1e9; });
  /** So many of you, and in good health. */
  const grow = async (n) => {
    await get((n) => {
      const g = window.__game, w = g.world;
      window.__grow = setInterval(() => {
        for (const p of w.family) Object.assign(p, { energy: w.body.storage, pool: w.body.matter, health: w.body.maxHealth, virus: 0 });
        if (w.family.length >= n || g.mode !== 'play') return clearInterval(window.__grow);
        for (const p of w.family.slice(0, n - w.family.length)) p.biomass = 1;
      }, 120);
    }, n);
    return until((n) => window.__game.world.family.length >= n, n, 40000);
  };

  // A goal, and a first birth that brings a mutation there, without a break.
  await page.waitForTimeout(500);
  const cards = await get(() => [...document.querySelectorAll('.offers .offer')].map((e) => ({ text: e.innerText.replace(/\n+/g, ', '), sign: !!e.querySelector('svg use, svg path') })));
  say(cards.length === 3 && cards.every((c) => /mutation/.test(c.text) && c.sign), 'three goals to choose from, from the first second', JSON.stringify(cards));
  await p.press('.offers .offer');
  await page.waitForTimeout(150);
  const aim = await get(() => ({ aim: window.__game.run.aim, says: document.querySelector('.aim .towards')?.innerText.replace(/\n+/g, ', ') }));
  say(!!aim.aim && /Next mutation after/.test(aim.says), 'one click makes one of them the goal', JSON.stringify(aim));
  await get(() => { const w = window.__game.world; window.__t0 = w.time; window.__modes = new Set(); const g = window.__game, f = g.frame.bind(g); g.frame = (dt) => { window.__modes.add(g.mode); f(dt); }; });
  say(await grow(2), 'one becomes two');
  say(await until(() => window.__game.run.genome.length + window.__game.run.letters.length > 0), 'the first birth brings the first mutation');
  say(await get(() => [...window.__modes].join() === 'play' && window.__game.world.time > window.__t0), 'and nothing stops for either of them');
  say(await grow(9), 'two become nine');
  say(await until(() => document.querySelectorAll('.clan .pip:not(.lost)').length === window.__game.world.family.length && /^\d+ of you/.test(document.querySelector('.clan p').innerText)), 'each of them is on the screen', await get(() => document.querySelector('.clan p').innerText));
  await p.shot('nine');

  // Close together, and apart.
  const wide = () => get(() => { const w = window.__game.world, d = w.family.map((q) => w.dist(q, w.you)); return d.reduce((a, b) => a + b, 0) / d.length; });
  await until(() => window.__game.world.flock.wait <= 0);
  await page.keyboard.down(' ');
  await until(() => window.__game.world.flock.tight > 0.98);
  await page.waitForTimeout(500);
  const close = await wide(), says = await get(() => document.querySelector('.bar [data-id="close"]').innerText.replace(/\n+/g, ' '));
  await p.shot('close');
  await page.keyboard.up(' ');
  await until(() => window.__game.world.flock.wait > 0);
  let far = 0;
  for (let i = 0; i < 12; i++) {
    far = Math.max(far, await wide());
    await page.waitForTimeout(120);
  }
  say(far > close * 1.5, 'Space draws them close, and they shoot apart when it is let go', `${close.toFixed(1)}, then ${far.toFixed(1)}`);
  say(/Let go/.test(says), 'and the button says so before', says);
  const button = await get(() => { const r = document.querySelector('.bar [data-id="close"]').getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
  await page.mouse.move(button.x, button.y);
  await page.mouse.down();
  await page.waitForTimeout(200);
  const held = await get(() => window.__game.mind.close);
  await page.mouse.up();
  say(held && !(await get(() => window.__game.mind.close)), 'the button does the same as long as it is held');

  // Going on as another one.
  const who = () => get(() => window.__game.world.you.id), a = await who();
  await page.keyboard.press('Tab');
  await page.waitForTimeout(100);
  const b = await who();
  await p.press('.clan .pip:not(.led):not(.lost)');
  await page.waitForTimeout(100);
  say(a !== b && b !== (await who()), 'Tab and a click on one of them go on as another one');
  const n0 = await get(() => window.__game.world.family.length), led = await who();
  await get(() => { const w = window.__game.world; w.you.grace = 0; w.hurt(1e6, 'eaten', 'ciliate'); });
  await page.waitForTimeout(400);
  say(await get(() => window.__game.mode === 'play' && window.__game.world.you.alive) && led !== (await who()), 'when the one you lead is eaten, you go on as its sister', `${n0} of you before`);
  say(await until(() => /caught one of you\. You go on as another one\. \d+ are left/.test(document.querySelector('.notes').innerText)), 'and the game says so', await get(() => document.querySelector('.notes').innerText.replace(/\n+/g, ', ')));

  // Another family: fewer than you, so one click is enough.
  await grow(12);
  await get(() => { const w = window.__game.world, r = w.rivals; r.clear(); const q = r.come(4); for (const c of q.all) { c.x += w.you.x + 14 - q.x; c.z += w.you.z - q.z; c.y += w.you.y - q.y; } Object.assign(q, { x: w.you.x + 14, y: w.you.y, z: w.you.z }); });
  say(await until(() => { const s = document.querySelector('.way.rival'); return s && !s.hidden && /rivals, \d+ of you/.test(s.innerText); }), 'another family is marked, with how many there are', await get(() => document.querySelector('.way.rival').innerText));
  const pts = await get(() => { const r = window.__game.run; return r.points + r.genome.length + r.letters.length; });
  // In a frozen moment: the sign moves with them, and there are only a few pictures a second here.
  await page.keyboard.press('p');
  await p.rest();
  await p.press('.way.rival svg');
  await page.waitForTimeout(100);
  say(await get(() => window.__game.mind.order?.kind === 'raid'), 'a click on the sign sends all of you after them', JSON.stringify(await get(() => window.__game.mind.queue)));
  await page.keyboard.press('p');
  await p.shot('raid');
  say(await until(() => document.querySelector('.feat')?.innerText.includes('wiped out a rival family'), null, 90000), 'twelve against four: they are wiped out');
  say(await get((n) => { const r = window.__game.run; return r.points + r.genome.length + r.letters.length >= n + 2; }, pts), 'and leave two mutations');

  // A shoal, and what hunts it.
  await get(() => { window.__game.lively = false; void window.__game.skipTo('chordate', ['arches', 'doubling', 'jaws']); });
  await until(() => window.__game.mode === 'play' && window.__game.world.lineage.id === 'chordate', null, 60000);
  await page.waitForTimeout(400);
  say(await grow(8), 'a shoal of eight');
  // A hunter that takes aim shows where it is going to strike.
  await get(() => { const w = window.__game.world, y = w.you, c = w.creatures.find((q) => q.sp.id === 'opabinia'); w.creatures.splice(0, w.creatures.length, c); for (const q of w.family) q.grace = 0; Object.assign(c, { size: 6, x: y.x + 9, y: y.y, z: y.z, hx: -1, hy: 0, hz: 0, state: 'hunt', target: -1, mark: y, timer: 9, full: 0, notice: 1.2, stamina: 1, health: 120 }); });
  say(await until(() => (document.querySelector('.over .lane')?.getAttribute('d') ?? '').length > 20, null, 30000), 'a hunter that takes aim shows the lane it will strike through');
  await p.shot('lane');

  // Hunting what is larger than any of you.
  const spot = await get(() => {
    const g = window.__game, w = g.world, y = w.you, c = w.creatures.find((q) => q.sp.id === 'opabinia');
    w.creatures.splice(0, w.creatures.length, c);
    for (const q of w.family) q.grace = 1e9;
    g.setRate(0);
    const a = g.cam.yaw, up = w.layout.field.height(y.x + Math.cos(a) * 13, y.z + Math.sin(a) * 13);
    Object.assign(c, { x: y.x + Math.cos(a) * 13, z: y.z + Math.sin(a) * 13, y: Math.max(y.y, up + 5), vx: 0, vy: 0, vz: 0, state: 'roam', mark: null, poise: 0, lunge: 0, full: 99, notice: 0 });
    window.__prey = c;
    return c.size / w.traits.size;
  });
  await page.waitForTimeout(500);
  const at = await get(() => { const g = window.__game, w = g.world, c = window.__prey, V = g.view.pos.constructor, wrap = (d) => d - w.tile * Math.round(d / w.tile), v = new V(g.view.pos.x + wrap(c.x - w.you.x), c.y, g.view.pos.z + wrap(c.z - w.you.z)).project(g.camera); return { x: (v.x * 0.5 + 0.5) * innerWidth, y: (-v.y * 0.5 + 0.5) * innerHeight }; });
  await p.click(at.x, at.y);
  await page.waitForTimeout(300);
  const menu = await get(() => document.querySelector('.pie')?.innerText.replace(/\n+/g, ', ') ?? '');
  say(/Opabinia/.test(menu) && /all of you/.test(menu), 'its menu says what it would take', menu);
  await p.shot('prey');
  await get(() => [...document.querySelectorAll('.pie [data-id]:not(.no)')].find((e) => /eat|bite|hunt|attack/i.test(e.dataset.id + e.innerText)).click());
  await page.waitForTimeout(100);
  await get(() => window.__game.setRate(1));
  say(await until(() => window.__prey.health < window.__prey.sp.health * 0.7, null, 60000), 'all of you bite', `${spot.toFixed(1)} times your size`);
  await p.shot('hunt');
  say(await until(() => window.__game.mode === 'leap', null, 60000), 'they bring it down, and that is the next step');
  say(await until(() => window.__game.mode === 'play' && window.__game.world.lineage.id === 'fish', null, 60000), 'and all of them go on as fish', await get(() => `${window.__game.world.family.length} of them`));

  // Nobody left.
  await get(() => { const w = window.__game.world; w.creatures.length = 0; for (const q of w.family.slice()) { q.grace = 0; w.hurt(1e6, 'eaten', 'cladoselache', q); } });
  say(await until(() => window.__game.mode === 'dead' && document.querySelector('.sheetpage .go')), 'only when all of them are gone it is over');
  await p.press('.sheetpage .go');
  say(await until(() => window.__game.mode === 'play' && window.__game.world.you.alive), 'and relatives elsewhere carry on', await get(() => `${window.__game.world.family.length} of them`));
  await p.end();
}

/** Every body plan opens, moves and takes orders. */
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
    // In a frozen moment, so that nothing swims off.
    await page.keyboard.press('p');
    await p.rest();
    const seen = (await p.find('creature')) ?? (await p.find('rock'));
    if (seen) {
      await p.click(seen.x, seen.y, { button: 'right' });
      await page.waitForTimeout(200);
      say(await get(() => window.__game.hud.pie.open), `${l} can ask about what is there`, await get(() => document.querySelector('.pie').innerText.replace(/\n+/g, ', ')));
    }
    await p.shot(l);
    await page.keyboard.press('p');
  }
  await p.end();
}

/** From one body to the next, over millions of years, without a screen or a click in between. */
async function leaps(name, first, roads) {
  const p = await open(name);
  const { get, until, page } = p;
  const id = roads[0];
  await get(([l, id]) => { const g = window.__game; void g.skipTo(l, []).then(() => g.skipTo(l, g.world.lineage.transitions.find((t) => t.id === id).needs)); }, [first, id]);
  await until(([l, id]) => window.__game.mode === 'play' && window.__game.world.lineage.id === l && window.__game.world.deeds.some((d) => d.t.id === id), [first, id], 60000);
  // Every picture of a leap is looked at.
  await get(() => {
    const g = window.__game, draw = g.pipeline.render.bind(g.pipeline), frame = g.frame.bind(g);
    window.__seen = [];
    // A software renderer takes so long for a picture that every other one will do.
    g.frame = (dt) => frame(g.leap ? dt * 2.2 : dt);
    g.pipeline.render = (f) => {
      draw(f);
      if (g.leap) window.__seen.push({ at: performance.now(), part: g.leap.way.part, year: Number(document.querySelector('.passage b')?.textContent.replace(/,/g, '') ?? NaN), hud: getComputedStyle(document.querySelector('.hud')).visibility === 'visible', sound: [...g.camera.matrixWorld.elements, ...g.camera.projectionMatrix.elements, g.world.you.x, g.world.you.y, g.world.you.z, g.cam.focus].every(Number.isFinite) });
    };
  });
  for (const [i, id] of roads.entries()) {
    const was = await get((id) => { const g = window.__game, t = g.world.lineage.transitions.find((x) => x.id === id); window.__seen.length = 0; return { to: t.to, name: g.world.lineage.name, year: Number(/([\d,]+) million/.exec(document.querySelector('.who').innerText)[1].replace(/,/g, '')) }; }, id);
    if (i === 0) {
      // The next place is made ready beforehand, as it is with a graphics card.
      // Without one, drawing would leave no time for it.
      await get(async (to) => { const { pipeline: q } = window.__game, draw = q.render; q.render = () => {}; await window.__game.makeReady(to).view; q.render = draw; }, was.to);
      // Up to where the light is, as the way on asks for, or whatever else it takes.
      await get((id) => { const w = window.__game.world, d = w.deeds.find((q) => q.t.id === id), { kind, height } = d.t.deed; w.you.grace = 1e9; w.creatures.forEach((c) => (c.sp.hunts?.includes('you') ? (c.y = 900) : 0)); if (kind === 'rise') { const at = Math.min(w.stage.ceiling - 1, height + 5); w.you.y = at; const step = w.step.bind(w); w.step = (o) => { w.you.y = at; step(o); }; } else window.__game.crossOver(d.t); }, id);
      say(await until(() => window.__game.mode === 'leap', null, 30000), `${was.name} sets out`);
    } else await get((id) => { const g = window.__game; g.crossOver(g.world.lineage.transitions.find((t) => t.id === id)); }, id);
    if (shots) for (const [part, t] of [['close', 1.2], ['turn', 1.2], ['open', 1]]) {
      // At that moment, or as soon after it as the page finds time.
      await until(([part, t]) => { const l = window.__game.leap?.way, at = (x) => ['close', 'wait', 'turn', 'open', 'over'].indexOf(x); return !l || at(l.part) > at(part) || (l.part === part && l.t >= t); }, [part, t], 40000);
      await p.shot(`${id}-${part}`);
    }
    if (i === 1) {
      await until(() => window.__game.leap?.way.part === 'turn');
      await page.setViewportSize({ width: W - 80, height: H - 40 });
    }
    const there = await until((l) => window.__game.mode === 'play' && window.__game.run.lineage === l && !window.__game.leap, was.to, 60000);
    const now = await get(() => { const g = window.__game, seen = window.__seen, last = JSON.parse(localStorage.getItem('evolve.run.v1')); return { seen: seen.length, secs: ((seen.at(-1).at - seen[0].at) / 1000).toFixed(1), bad: seen.filter((x) => !x.sound).length, back: seen.some((x, i) => i && x.year > seen[i - 1].year), first: seen[0]?.year, last: seen.filter((x) => Number.isFinite(x.year)).at(-1)?.year, waits: seen.filter((x) => x.part === 'wait').length, hud: seen.some((x) => x.hud && x.part !== 'open' && x.part !== 'over'), name: g.world.lineage.name, year: Number(/([\d,]+) million/.exec(document.querySelector('.who').innerText)[1].replace(/,/g, '')), card: document.querySelector('.about:not([hidden])')?.innerText.replace(/\n+/g, ' ') ?? '', saved: last.lineage, page: document.querySelector('.overlay').childElementCount, kept: !!g.pipeline.kept }; });
    say(there && now.saved === was.to && now.page === 0 && !now.kept, `${was.name} becomes ${now.name.toLowerCase()} by itself`, `${now.seen} pictures in ${now.secs} s, ${now.waits} while it waited`);
    const ran = now.bad === 0 && !now.back && !now.hud && Math.abs(now.first - was.year) <= 6 + (was.year - now.year) * 0.1 && Math.abs(now.last - now.year) <= 6 + (was.year - now.year) * 0.05;
    say(ran, `the years run from ${was.year} to ${now.year}`, ran ? '' : JSON.stringify(now));
    say(now.card.startsWith(now.name) && now.card.length > 150, 'and what has happened is told beside the game', now.card.slice(0, 60));
    if (i === 0) say(now.waits <= 2, 'a place that was made ready does not keep anyone waiting', `${now.waits} pictures`);
    if (i === 1) await page.setViewportSize({ width: W, height: H });
  }
  await p.end();
}

/** Every way on from every body plan, done by "Do it for me" in the running game. Nothing is drawn, so that it does not take all day. */
async function ways(name, list) {
  const p = await open(name);
  await p.get(() => {
    window.__game.pipeline.render = () => {};
    window.requestAnimationFrame = () => 0;
  });
  for (const l of list) for (let i = 0; i < 3; i++) {
    const r = await p.get(async ([l, i]) => {
      const g = window.__game, wait = (ms) => new Promise((ok) => setTimeout(ok, ms)), t0 = performance.now();
      if (g.world.lineage.id !== l || g.mode !== 'play') await g.skipTo(l, []);
      const t = g.world.lineage.transitions[i];
      await g.skipTo(l, t.needs);
      for (let k = 0; k < 300 && g.mode !== 'play'; k++) await wait(20);
      const w = g.world, button = document.querySelector('.aim .deedstep .go');
      w.harm = 0;
      button?.click();
      const told = g.mind.order?.kind === 'deed';
      let n = 0, reached = -1, most = 1;
      for (; n < 6000 && g.run.lineage === l && !g.run.ending; n++) {
        // Told to do it, it keeps at it.
        if (!g.mind.order && n % 20 === 0) g.mind.give({ kind: 'deed', id: t.id });
        for (const q of w.family) Object.assign(q, { energy: Math.max(q.energy, w.body.storage * 0.6), pool: Math.max(q.pool, w.body.matter * 0.6) });
        g.frame(0.1);
        most = Math.max(most, w.family.length);
        if (reached < 0 && w.done.length) reached = n;
        // Half a minute after the step was done nothing has happened: that is as far as it goes.
        if (reached >= 0 && n - reached > 300) break;
        if (n % 60 === 0) await wait(0);
      }
      return { id: t.id, told, went: t.to ? g.run.lineage === t.to : g.run.ending === t.ending, secs: Math.round(n / 10), reached: Math.round(reached / 10), most, took: Math.round((performance.now() - t0) / 1000) };
    }, [l, i]).catch((e) => ({ id: `${l} ${i}`, error: e.message.split('\n').slice(0, 3).join(' ') }));
    say(r.told && r.went, `${l} ${r.id}`, r.error ?? `${r.told ? '' : 'no button, '}${r.reached < 0 ? 'never done' : `done after ${r.reached} s`}, ${r.went ? `on after ${r.secs} s` : 'never went on'}, up to ${r.most} of you, ${r.took} s to check`);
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
  await page.keyboard.press('p');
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
  await page.keyboard.press('p');
  say(await until(() => /You are there/.test(document.querySelector('section.event')?.innerText ?? '')), 'the card knows when you have arrived', (await card())?.button);
  await get(() => { const h = window.__game.world.happenings.now[0]; h.age = h.life - 1; });
  say(await until(() => !document.querySelector('section.event') && ![...document.querySelectorAll('.way.event')].some((e) => !e.hidden)), 'and it goes when it is over');

  await get(() => void window.__game.skipTo('arthropod', []));
  await until(() => window.__game.mode === 'play' && window.__game.world.lineage.id === 'arthropod', null, 60000);
  await get(() => { const w = window.__game.world; w.happenings.wait = 1e9; w.happenings.begin('carcass'); w.happenings.begin('hunter'); });
  await until(() => document.querySelectorAll('section.event').length === 2);
  const b = await card();
  say(b.bad && /comes this way/.test(b.text) && /Hide/.test(b.button), 'a hunter comes first', JSON.stringify(b));
  await page.keyboard.press('p');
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
const jobs = [['family', family], ['controls', controls], ['screens', screens], ['web', web], ['explore', explore], ['events', events], ['early', () => stages(['archaeon', 'cyano', 'protist', 'alga'])], ['sea', () => stages(['animal', 'chordate', 'arthropod'])], ['reef', () => stages(['fish', 'scorpion'])], ['leaps', () => leaps('leaps', 'luca', ['toArchaeon', 'toProtist', 'toAnimal', 'toChordate', 'toFish', 'toTetrapod'])], ['branches', async () => { await leaps('light', 'luca', ['toCyano', 'toAlga']); await leaps('shells', 'animal', ['toArthropod', 'toScorpion', 'toArachnid']); }], ['land', () => stages(['tetrapod', 'arachnid'])],
  ['ways', () => ways('ways', ['luca', 'archaeon', 'cyano', 'protist', 'alga', 'animal'])], ['ways2', () => ways('ways2', ['chordate', 'arthropod', 'fish', 'scorpion', 'tetrapod', 'arachnid'])]].filter(([n]) => !only || n === only);
// Two at a time: every page draws in software, and more of them only slow each other down.
const lane = async () => {
  for (let j; (j = jobs.shift()); ) await j[1]().catch((e) => say(false, j[0], e.message.split('\n')[0]));
};
await Promise.all([lane(), lane()]);
await browser.close();
server.close();
console.log(failed ? `${failed} failed` : 'all passed');
process.exit(failed ? 1 : 0);
