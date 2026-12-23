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
  await p.click(760, 250);
  await page.waitForTimeout(200);
  const order = await get(() => window.__game.mind.order);
  say(order?.kind === 'go', 'a click in the water gives an order', JSON.stringify(order));
  await page.keyboard.down('Shift');
  await p.click(500, 420);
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
  const hold = async (x, y, ms) => {
    await page.mouse.move(W / 2, H / 2);
    await page.mouse.down();
    await page.mouse.move(x, y, { steps: 3 });
    const from = await get(() => { const { x, y, z } = window.__game.world.you; return (window.__from = { x, y, z }); });
    await page.waitForTimeout(ms);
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

/** Settings, wide screens, a generation, and the way on to the next stage. */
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

  // One generation.
  await get(() => { const y = window.__game.world.you; y.biomass = 1; y.health = window.__game.world.body.maxHealth; });
  await page.keyboard.press('e');
  say(await until(() => window.__game.mode === 'evolve'), 'a grown cell can divide');
  await until(() => document.querySelector('.node.offer'));
  await page.waitForTimeout(500);
  const helix = await get(() => {
    const c = document.querySelector('.sheet canvas'), px = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, nodes = [...document.querySelectorAll('.node')];
    let painted = 0;
    for (let i = 3; i < px.length; i += 4) if (px[i] > 40) painted++;
    const inside = (n) => { const r = n.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight; };
    return { painted: Math.round((painted / (c.width * c.height)) * 100), nodes: nodes.length, pictures: nodes.filter((n) => n.querySelector('use')?.getBoundingClientRect().width > 4).length, inside: nodes.filter(inside).length };
  });
  say(helix.painted > 3 && helix.pictures === helix.nodes && helix.inside === helix.nodes, 'the mutations sit on a double helix, each with its picture', JSON.stringify(helix));
  const classes = await get(() => ({ shown: document.querySelectorAll('.branch.class').length, offered: ['etherLipids', 'esterLipids', 'gyrase'].filter((k) => document.querySelector(`.node.offer[data-id="${k}"]`)).length }));
  say(classes.shown === 3 && classes.offered === 3, 'all three classes are there to choose', JSON.stringify(classes));
  await get(() => document.querySelector('.class[data-class="toCyano"]').click());
  const chosen = await get(() => ({ says: document.querySelector('.decides')?.textContent ?? '', risk: document.querySelectorAll('.class.risk').length }));
  say(/Light eater/.test(chosen.says) && chosen.risk === 2, 'a class says what it becomes and what it closes', JSON.stringify(chosen));
  // The whole line, from the first cell on: what a gene changes later, and every stage ahead to look into.
  const line = await get(async () => {
    const stops = [...document.querySelectorAll('.stop')], end = () => document.querySelector('.today b').textContent, seen = new Set(), rest = () => new Promise((r) => setTimeout(r, 60));
    const all = [...document.querySelectorAll('.node.offer')].map((n) => n.dataset.id);
    for (const id of all) { document.querySelector(`.node[data-id="${id}"]`).click(); await rest(); seen.add(end()); }
    const later = document.querySelector('.later')?.innerText ?? '', out = [...stops, document.querySelector('.today'), document.querySelector('.families')].filter((e) => { const r = e.getBoundingClientRect(); return r.right > innerWidth + 1 || r.bottom > innerHeight || r.top < -1; }).length;
    return { stages: stops.length, kinds: seen.size, offers: all.length, later: later.length, out };
  });
  say(line.stages === 12 && line.kinds > 1 && line.later > 20 && !line.out, 'the first gene already changes what the line ends up as', JSON.stringify(line));
  // The heat lovers stay where they are: with their gene selected, nothing lies ahead.
  await get(() => document.querySelector('.node[data-id="gyrase"]').click());
  say(await get(() => document.querySelectorAll('.stop.lost').length) === 11, 'a road that ends shows that nothing comes after it');
  await get(() => document.querySelector('.node.offer').click());
  await p.press('.stop[data-stage="fish"]');
  await page.waitForTimeout(200);
  const ahead = await get(() => ({ says: document.querySelector('.side h1').textContent, nodes: document.querySelectorAll('.node').length, offers: document.querySelectorAll('.node.offer').length }));
  say(/Jawed fish/.test(ahead.says) && ahead.nodes > 15 && !ahead.offers, 'a stage that lies ahead can be looked into', JSON.stringify(ahead));
  await p.press('.side .go');
  await page.waitForTimeout(200);
  await get(() => document.querySelector('.node.offer').click());
  await page.waitForTimeout(300);
  // The built styles are not quite the ones of the development server, so this has to be looked at here.
  const side = await get(() => {
    const el = document.querySelector('.side'), r = el.getBoundingClientRect(), letter = getComputedStyle(el.querySelector('.strand i'));
    return { over: el.scrollWidth - el.clientWidth, beyond: Math.round(r.right - innerWidth), letter: parseFloat(letter.fontSize), style: letter.fontStyle };
  });
  say(side.over <= 1 && side.beyond <= 1 && side.letter < 12 && side.style === 'normal', 'the details of a mutation fit their panel', JSON.stringify(side));
  await p.shot('tree');
  // A real click, which fails when something covers the button.
  await p.press('.side .go');
  say(await until(() => window.__game.mode === 'play' && window.__game.run.generation === 1, null, 40000), 'the daughter lives on with a new gene', await get(() => window.__game.run.genome.join()));

  // Nothing is left to take, and the way on is open: it says so, and one click takes it.
  await get(() => void window.__game.skipTo('luca', ['etherLipids', 'skeleton', 'granules']));
  await until(() => window.__game.mode === 'play' && document.querySelector('.aim.ready'));
  await page.waitForTimeout(400);
  const next = await get(() => { const w = document.querySelector('.way:not(.unknown, .dna, .event)'), a = w.getBoundingClientRect(); return { says: document.querySelector('.aim').innerText.replace(/\n+/g, ', '), marked: !w.hidden && a.top > 0 && a.top < innerHeight }; });
  say(/Next step: leave the vent/.test(next.says) && next.marked, 'the next step is spelled out and marked in the water', JSON.stringify(next));
  await get(() => { const g = window.__game; g.run.offered = []; g.openEvolve(); });
  await page.waitForTimeout(300);
  await p.press('.side .go');
  await page.waitForTimeout(200);
  say(await get(() => window.__game.mode === 'play' && window.__game.mind.order?.kind === 'deed'), 'with nothing left to choose, the tree leads on to the next step');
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
  say(told.story > 120 && /2 mutations/.test(told.bonus) && told.saved === 1, 'it tells its story, and the next division gets better', JSON.stringify(told));
  await get(() => { const g = window.__game, w = g.world, y = w.you, f = w.finds[0]; y.x = f.x + 9; y.z = f.z; y.y = f.y + 2; y.energy = w.body.storage; g.mind.clear(); g.mind.give({ kind: 'gather', id: f.id }); });
  say(await until(() => window.__game.world.carried.length === 1, null, 40000), 'loose DNA can be taken up');
  const gene = await get(() => { const g = window.__game; g.world.you.biomass = 1; g.world.you.health = g.world.body.maxHealth; return g.world.carried[0]; });
  await page.waitForTimeout(200);
  await page.keyboard.press('e');
  await until(() => window.__game.mode === 'evolve' && document.querySelector('.node.offer'));
  say(await get((id) => window.__game.run.genome.includes(id) && /Picked up on the way/.test(document.querySelector('.side').innerText), gene), 'and the daughters are born with it', gene);
  await p.shot('several');
  for (const last of [false, true]) {
    await get(() => document.querySelector('.node.offer').click());
    await page.waitForTimeout(250);
    await p.press('.side .go');
    if (!last) say(await until(() => window.__game.mode === 'evolve' && /another/.test(document.querySelector('.side h1').textContent) && document.querySelector('.node.offer')), 'a second mutation can be taken in the same division');
  }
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
const jobs = [['controls', controls], ['screens', screens], ['explore', explore], ['events', events], ['early', () => stages(['archaeon', 'cyano', 'protist', 'alga'])], ['sea', () => stages(['animal', 'chordate', 'arthropod'])], ['reef', () => stages(['fish', 'scorpion'])], ['land', () => stages(['tetrapod', 'arachnid'])]].filter(([n]) => !only || n === only);
// Two at a time: every page draws in software, and more of them only slow each other down.
const lane = async () => {
  for (let j; (j = jobs.shift()); ) await j[1]().catch((e) => say(false, j[0], e.message.split('\n')[0]));
};
await Promise.all([lane(), lane()]);
await browser.close();
server.close();
console.log(failed ? `${failed} failed` : 'all passed');
process.exit(failed ? 1 : 0);
