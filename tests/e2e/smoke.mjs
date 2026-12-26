/**
 * Plays the built game with a real mouse and keyboard.
 *   npm run pages && npm run test:e2e              the build at the top of the repository
 *   npm run test:e2e -- orders gate                only these jobs
 *   BASE=http://localhost:5199/ npm run test:e2e   a running server
 *   SHOTS=folder npm run test:e2e                  also keeps pictures
 */
import { createHash } from 'node:crypto';
import { createReadStream, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { extname, join, normalize, resolve } from 'node:path';
import { relay } from './relay.mjs';

let chromium;
try {
  ({ chromium } = createRequire(import.meta.url)('playwright'));
} catch {
  console.error('This test needs Playwright: npm install --no-save playwright && npx playwright install chromium');
  process.exit(2);
}

// --- a server for the files as GitHub Pages would serve them -------------------------------------
const root = resolve(process.env.ROOT ?? resolve(import.meta.dirname, '../..'));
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

const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist',
  // Two players on this machine: nothing here could look up the made-up names that otherwise stand for its addresses.
  '--disable-features=WebRtcHideLocalIpsWithMdns'] });
let failed = 0, began = Date.now();
const say = (ok, name, more = '') => {
  if (!ok) failed++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${String(Math.round((Date.now() - began) / 1000)).padStart(3)} s  ${name}${more ? ` (${more})` : ''}`);
};

/**
 * `twin`: a second tab in the browser of somebody who is there already, with all that theirs remembers. `pc`: the PC
 * version. `after`: the same program, started again. `blind`: drawing takes most of the time here, so where it is not what
 * matters, it is done for pictures only.
 */
async function open(name, { w = 1280, h = 760, store = {}, relays = [], hash = '', twin = null, pc = false, after = null, blind = false } = {}) {
  const context = (twin ?? after)?.page.context() ?? await browser.newContext({ viewport: { width: w, height: h } }), page = await context.newPage();
  const memory = twin ? await twin.get(() => ({ ...sessionStorage })) : {};
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text().slice(0, 200)));
  page.on('pageerror', (e) => errors.push(e.message));
  // A software renderer draws a handful of frames per second: draw fewer pixels. Nothing is overwritten on a reload.
  await page.addInitScript(([resolution, store, relays, memory, pc]) => {
    // Never the real ones.
    globalThis.__relays = relays;
    // What the program around the game would be there for.
    if (pc) globalThis.desktop = { version: '9.9.9', full: false, turn: async () => {}, onFull: () => {}, quit: () => {} };
    for (const [k, v] of Object.entries(memory)) if (sessionStorage.getItem(k) === null) sessionStorage.setItem(k, v);
    const all = { 'evolve.settings.v1': JSON.stringify({ quality: 'low', resolution, volume: 0 }), ...store };
    for (const [k, v] of Object.entries(all)) if (localStorage.getItem(k) === null) localStorage.setItem(k, v);
  }, [shots ? 0.5 : 0.2, store, relays, memory, pc]);
  const ready = async () => {
    await page.waitForFunction(() => window.__game?.view && window.__game.realm, null, { timeout: 90000 });
    if (blind) await page.evaluate(() => {
      const p = window.__game.pipeline, draw = p.render.bind(p);
      window.__draw = (on) => { p.render = on ? draw : () => {}; };
      window.__draw(false);
    });
  };
  await page.goto(`${base}${pc ? 'pc/game/' : ''}${hash}`);
  await ready();
  const p = {
    page, name,
    /**
     * The program is closed, and started again. `died`: what local storage held some time before. That is how much of it is
     * on the disk when a program dies, while the database has everything.
     */
    again: async (died = null) => {
      await page.goto(`${base}pc/setup.json`);
      if (died) await page.evaluate((all) => { localStorage.clear(); for (const [k, v] of Object.entries(all)) localStorage.setItem(k, v); }, died);
      const next = await open(name, { store, relays, pc, blind, after: p });
      await page.close();
      return next;
    },
    /** Waits until the PC version has written down what is being played, in the database. */
    noted: async (kind) => {
      const from = Date.now();
      await page.evaluate(() => window.__game.keep());
      return page.waitForFunction(([kind, from]) => new Promise((ok, no) => {
        const q = indexedDB.open('evolve');
        q.onerror = () => no(q.error);
        q.onsuccess = () => {
          const r = q.result.transaction('now').objectStore('now').get(kind);
          r.onsuccess = r.onerror = () => {
            q.result.close();
            ok(r.result?.at >= from);
          };
        };
      }), [kind, from], { timeout: 15000, polling: 100 }).then(() => true, () => false);
    },
    get: (f, arg) => page.evaluate(f, arg),
    until: (f, arg, ms = 30000) => page.waitForFunction(f, arg, { timeout: ms, polling: 60 }).then(() => true, () => false),
    wait: (ms) => page.waitForTimeout(ms),
    reload: async () => {
      await page.reload();
      await ready();
    },
    /** Presses a button of the page with the mouse, and says at once when it is missing or something covers it. */
    press: async (selector, text = '') => {
      const at = await page.evaluate(([q, text]) => {
        const b = [...document.querySelectorAll(q)].find((e) => e.textContent.includes(text) && e.getClientRects().length), r = b?.getBoundingClientRect(), x = r && r.x + r.width / 2, y = r && r.y + r.height / 2;
        return r ? { x, y, free: b.contains(document.elementFromPoint(x, y)) } : null;
      }, [selector, text]);
      if (!at?.free) return say(false, `${text || selector} can be clicked`, at ? 'covered' : 'missing'), false;
      await page.mouse.click(at.x, at.y);
      return true;
    },
    /** Waits until the camera has stopped moving, which takes a while at the few pictures a second there are here. */
    rest: () => page.waitForFunction(() => {
      const now = window.__game.camera.matrixWorld.elements.map((x) => x.toFixed(2)).join(), same = now === window.__cam;
      window.__cam = now;
      return same;
    }, null, { polling: 300, timeout: 30000 }).then(() => true, () => false),
    /** Where a place lies on the screen, and whether the mouse would reach it. */
    spot: (i) => page.evaluate((i) => {
      const g = window.__game, d = g.marks.spot(g.cam, g.realm.places[i]);
      return { x: d.x, y: d.y, free: d.ok && document.elementFromPoint(d.x, d.y)?.id === 'c' };
    }, i),
    /** Presses a button of the mouse in one spot, and lets go in another. */
    drag: async (a, b, { button = 'left', keys = [], hold = null } = {}) => {
      await page.mouse.move(a.x, a.y);
      for (const k of keys) await page.keyboard.down(k);
      await page.mouse.down({ button });
      await page.mouse.move((a.x + b.x) / 2, (a.y + b.y) / 2, { steps: 4 });
      await page.mouse.move(b.x, b.y, { steps: 4 });
      if (hold) await hold();
      await page.mouse.up({ button });
      for (const k of keys) await page.keyboard.up(k);
    },
    /** Lets the world run on for so many seconds, without waiting for them. */
    pass: (secs) => page.evaluate((secs) => {
      const g = window.__game;
      for (let t = 0; t < secs && g.mode === 'play'; t += 0.1) g.advance(0.1);
    }, secs),
    shot: async (id) => {
      if (!shots) return;
      const draw = (on) => blind && page.evaluate((on) => window.__draw(on), on);
      await draw(true);
      if (blind) await page.waitForTimeout(900);
      await page.screenshot({ path: join(shots, `${name}-${id}.jpg`), type: 'jpeg', quality: 85 });
      await draw(false);
    },
    end: async () => {
      const bad = errors.filter((e) => !/GPU stall/.test(e));
      say(!bad.length, `${name}: no errors on the console`, bad.slice(0, 3).join(' | '));
      await (twin ? page : context).close();
    },
  };
  return p;
}

/** From the title into a new life. The world stands still at once, so that nothing moves away from under the mouse. */
async function begin(p) {
  await p.press('button', 'Begin');
  say(await p.until(() => window.__game.mode === 'play'), 'a new life begins');
  await p.rest();
  await p.page.keyboard.press('Space');
  say(await p.until(() => window.__game.rate === 0), 'Space stops time');
}
/** Your largest place, and the nearest one that you could go to and see on the screen: one where none of you live, or `any`. */
const pair = (p, any = false) => p.get((any) => {
  const g = window.__game, r = g.realm, n = r.n[r.you.i], from = n.indexOf(Math.max(...n));
  const free = (i) => { const d = g.marks.spot(g.cam, r.places[i]); return d.ok && document.elementFromPoint(d.x, d.y)?.id === 'c'; };
  const all = r.places.filter((q) => q.i !== from && r.known[q.i] && (any || n[q.i] === 0) && free(q.i)).sort((a, b) => r.apart(a, r.places[from]) - r.apart(b, r.places[from]));
  return { from, to: all[0]?.i ?? -1, n: n[from], here: free(from) };
}, any);
const going = (p) => p.get(() => window.__game.realm.units.filter((u) => u.c === 0 && u.go).length);

/** Two players find each other: one opens a room, the other one comes in with the link. */
async function meet(hub, rules, { pc = false, blind = false } = {}) {
  const small = { w: 1100, h: 700, relays: [hub.url], blind }, [a, b] = await Promise.all([open('ada', { ...small, pc }), open('ben', small)]);
  await a.press('button', 'Play together');
  await a.page.fill('.party .named input', 'Ada');
  await a.press('.party button', 'Open a room');
  say(await a.until(() => /is open/.test(document.querySelector('.party [role=status]')?.textContent)), 'a room opens');
  const code = await a.get(() => document.querySelector('.roomcode').textContent);
  // The game is open in that window already. In a new one the link works as well, see below.
  await b.page.goto(`${base}#join=${code.replace('-', '')}`);
  say(await b.until((c) => document.querySelector('.party .code')?.value === c, code), 'the link leads to the room', code);
  await b.page.fill('.party .named input', 'Ben');
  await b.press('.joinrow button', 'Join');
  say((await b.until(() => !!document.querySelector('.cells'), null, 60000)) && (await a.until(() => document.querySelectorAll('.cell.in').length === 2)), 'both are in the room');
  for (const r of rules) await a.press('.rules button', r);
  return { a, b, code };
}
const playing = (p, ms = 90000) => p.until(() => window.__game.mode === 'play' && window.__game.match?.phase === 'play', null, ms);
/** The host makes beats without waiting for the clock, and the other one catches up. */
async function hurry(a, b, secs) {
  for (let left = Math.round(secs * 30); left > 0; left -= 300) {
    const more = await a.get((n) => {
      const q = window.__game.club.party, m = q.match;
      for (let i = 0; i < n && m.phase === 'play'; i++) q.go(false);
      q.flush();
      return m.phase === 'play';
    }, Math.min(300, left));
    await b.get(() => {
      const q = window.__game.club.party;
      for (let i = 0; i < 200 && q.queue.length; i++) {
        q.due = 9;
        q.step();
      }
    });
    if (!more) return;
  }
}
/** What both see of the world. Time stands still meanwhile, so that they look at the same moment. */
async function same(a, b) {
  const look = (p) => p.get(() => { const { party: q } = window.__game.club, m = q.match; return { still: !!q.status.paused, print: m.realm.print(), own: m.realm.you.i, drift: q.drift }; });
  const was = await a.get(() => { const { party: q } = window.__game.club, was = !!q.status.paused; q.pause(true); return was; });
  let at = { ok: false };
  for (let i = 0; i < 60 && !at.ok; i++) {
    await a.wait(150);
    const [x, y] = await Promise.all([look(a), look(b)]);
    at = { x, y, ok: x.still && y.still && x.print === y.print && !x.drift };
  }
  if (!was) await a.get(() => window.__game.club.party.pause(false));
  return at;
}
/** A match whose host plays the PC version, and the guest the one in the browser. */
async function saved(hub) {
  const met = await meet(hub, ['3 habitats'], { pc: true, blind: true });
  await met.a.press('.party .start');
  say((await playing(met.a)) && (await playing(met.b)), 'the match begins for both');
  return met;
}
const reads = (p, text) => p.until((t) => document.querySelector('.overlay')?.textContent.includes(t), text);
/** Both take a gene of their own, and some time goes by. Then it stands still. */
async function some(a, b, secs) {
  await Promise.all([a, b].map((p, i) => p.get((i) => { const g = window.__game, c = g.hud.cards[i]; g.ask({ do: 'gene', c: g.realm.lead, id: c.o.id }); }, i)));
  await hurry(a, b, secs);
  await a.get(() => window.__game.club.party.pause(true));
  // It stops with the next beat, and not before.
  await a.until(() => window.__game.club.party.status.paused);
  return same(a, b);
}
/** The host lets the saved match go on, and it is where it `was`. */
async function back(a, b, was) {
  await a.press('.party button', 'Go on');
  await Promise.all([playing(a), playing(b)]);
  const now = await same(a, b);
  say(now.ok && now.x.print === was.x.print && now.x.own === was.x.own && now.y.own === was.y.own && now.x.own !== now.y.own, 'each gets their own colony back, in the same world', JSON.stringify([was, now].map((w) => [w.x.print, w.y.print, w.x.own, w.y.own])));
}

// ── The jobs ─────────────────────────────────────────────────────────────

const JOBS = {
  /** Everything that sends somebody somewhere. */
  async orders() {
    const p = await open('orders'), { page, get, spot } = p;
    await begin(p);
    const a = await pair(p);
    say(a.here && a.to >= 0, 'your place and the next one are both in the picture', JSON.stringify(a));
    say(await p.until(() => /Hold the left button/.test(document.querySelector('.m-coachline').textContent)), 'the first lesson is there');
    const [from, to] = [await spot(a.from), await spot(a.to)];

    await p.drag(from, to, { hold: async () => say(await p.until(() => !!window.__game.orders.drag && window.__game.orders.over.place >= 0), 'an order is drawn while the button is held') });
    const half = await going(p);
    say(Math.abs(half - a.n / 2) <= 1, 'dragging sends half of them', `${half} of ${a.n}`);
    // Looked at all the way: some places are too hot for the first cells, and whoever gets there does not last.
    say(await get((i) => {
      const g = window.__game;
      for (let t = 0; t < 12 && !g.realm.n[0][i]; t += 0.1) g.advance(0.1);
      return g.realm.n[0][i] > 0;
    }, a.to), 'they arrive');
    await p.shot('sent');

    // Picked with a click, sent with the right button.
    const b = await pair(p, true), [left, right] = [await spot(b.from), await spot(b.to)];
    await page.mouse.click(left.x, left.y);
    say(await get((i) => window.__game.orders.places.has(i), b.from), 'a click picks a place');
    await page.mouse.click(right.x, right.y, { button: 'right' });
    say(await going(p) > 0, 'the right button sends them');
    await page.keyboard.press('Escape');
    say(await get(() => !window.__game.orders.any && window.__game.mode === 'play'), 'Escape drops what is picked, and not the game');

    // Everybody with Shift.
    await p.pass(9);
    const c = await pair(p, true), before = await going(p);
    await p.drag(await spot(c.from), await spot(c.to), { keys: ['Shift'] });
    const went = await going(p) - before;
    say(went === c.n, 'with Shift all of them go', `${went} of ${c.n}`);

    // A frame around them.
    await p.pass(9);
    await page.keyboard.press('Home');
    await p.rest();
    await p.drag({ x: 350, y: 250 }, { x: 900, y: 640 });
    say(await get(() => window.__game.orders.any), 'a frame picks whoever is in it');
    await page.keyboard.press('Escape');
    await page.keyboard.press('a');
    const got = await get(() => ({ picked: window.__game.orders.places.size, own: window.__game.realm.n[0].filter(Boolean).length }));
    say(got.picked === got.own && got.own > 0, 'A picks everybody', JSON.stringify(got));
    await page.keyboard.press('Escape');
    await page.keyboard.press('Tab');
    say(await get(() => window.__game.orders.places.size === 1), 'Tab goes to the next of your places');
    await page.keyboard.press('Escape');

    // How many go.
    for (const [key, share] of [['z', 0.25], ['c', 1], ['x', 0.5]]) {
      await page.keyboard.press(key);
      say(await get((s) => window.__game.orders.share === s, share), `${key.toUpperCase()} sends ${share * 100}%`);
    }
    await p.press('[data-share="1"]');
    say(await get(() => window.__game.orders.share === 1), 'the button for all works too');
    await p.end();
  },

  /** The map is moved with the mouse, never by itself. */
  async view() {
    const p = await open('view'), { page, get } = p;
    await begin(p);
    const cam = () => get(() => { const { at, dist, yaw, lean } = window.__game.cam; return { x: at.x, z: at.z, dist, yaw, lean }; });
    const mid = { x: 640, y: 470 }, a = await cam();
    await page.mouse.move(420, 300);
    await page.mouse.move(860, 600, { steps: 8 });
    await p.wait(400);
    const b = await cam();
    say(Math.hypot(a.x - b.x, a.z - b.z) < 0.01 && a.yaw === b.yaw, 'moving the mouse does not move the map');

    await p.drag(mid, { x: mid.x + 180, y: mid.y - 90 }, { button: 'right' });
    await p.rest();
    const c = await cam();
    say(Math.hypot(b.x - c.x, b.z - c.z) > 4, 'holding the right button moves the map');
    await page.mouse.move(mid.x, mid.y);
    await page.mouse.wheel(0, -500);
    await p.rest();
    const d = await cam();
    say(d.dist < c.dist * 0.7, 'the wheel comes closer', `${c.dist.toFixed(0)} to ${d.dist.toFixed(0)}`);
    await p.drag(mid, { x: mid.x + 200, y: mid.y }, { button: 'middle' });
    await p.rest();
    say(Math.abs((await cam()).yaw - d.yaw) > 0.3, 'the middle button turns it');
    await page.keyboard.down('ArrowLeft');
    await p.wait(700);
    await page.keyboard.up('ArrowLeft');
    await p.rest();
    const e = await cam();
    say(Math.hypot(e.x - d.x, e.z - d.z) > 2, 'the arrow keys move it');
    await page.keyboard.press('Home');
    await p.rest();
    say(await get(() => { const g = window.__game, r = g.realm, h = r.places[r.n[0].indexOf(Math.max(...r.n[0]))]; return r.apart(h, { x: g.cam.at.x, z: g.cam.at.z }) < 2; }), 'Home goes back to your people');

    // The little map.
    const box = await get(() => { const r = document.querySelector('.m-mini').getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; }), f = await cam();
    await page.mouse.click(box.x + box.w * 0.2, box.y + box.h * 0.2);
    await p.rest();
    const g = await cam();
    say(Math.hypot(g.x - f.x, g.z - f.z) > 20, 'a click on the small map goes there');
    await p.end();
  },

  /** Clock, menu, settings, web, cards. */
  async pages() {
    const p = await open('pages'), { page, get, until, press } = p;
    await begin(p);
    for (const [key, rate] of [['Space', 1], ['+', 2], ['+', 4], ['-', 2], ['Space', 0]]) {
      await page.keyboard.press(key === '+' ? 'NumpadAdd' : key === '-' ? 'NumpadSubtract' : key);
      say(await until((r) => window.__game.rate === r, rate, 5000), `${key} sets the speed to ${rate}`);
    }
    await press('[data-rate="1"]');
    say(await get(() => window.__game.rate === 1), 'the clock can be clicked');
    await press('[data-rate="0"]');

    // A gene from a card, with the mouse and then with a key.
    const had = await get(() => window.__game.run.genome.length);
    say(await until(() => !!document.querySelector('.m-gene.can')), 'there is a gene to take at the very start');
    await press('.m-gene.can');
    // Orders are taken while time stands still, what they do shows as soon as it runs.
    await p.pass(0.2);
    say(await get((n) => window.__game.run.genome.length > n, had), 'a click on a card takes the gene');
    say(await until(() => !!document.querySelector('.m-praise.on')), 'it is announced');
    await p.shot('gene');
    await get(() => void (window.__game.run.points = 9));
    say(await until(() => document.querySelectorAll('.m-gene.can').length > 0), 'new cards are dealt');
    const two = await get(() => window.__game.run.genome.length);
    await page.keyboard.press('1');
    await p.pass(0.2);
    say(await get((n) => window.__game.run.genome.length > n, two), '1 takes the first card');
    const first = await get(() => document.querySelector('.m-deck').textContent);
    await press('.m-deck .plainlink', 'Other genes');
    say(await until((t) => document.querySelector('.m-deck').textContent !== t, first, 5000), 'other genes can be asked for');

    // The web of DNA.
    await page.keyboard.press('g');
    say(await until(() => document.querySelector('.overlay').textContent.includes('Your DNA') && window.__game.box), 'G opens the web of DNA');
    await p.wait(500);
    await p.shot('web');
    const owned = await get(() => window.__game.run.genome.length);
    const spot = await until(() => {
      const c = document.querySelector('.overlay canvas, .overlay svg');
      return !!c;
    });
    say(spot, 'the web is drawn');
    await press('.overlay .wayon');
    say(await get(() => !!window.__game.run.aim), 'a way on can be made the goal');
    await press('.overlay button', 'Back');
    say(await until(() => window.__game.mode === 'play' && !window.__game.box), 'Back returns to the map');
    say(await get((n) => window.__game.run.genome.length === n, owned), 'looking takes nothing');
    say(await until(() => /goal/i.test(document.querySelector('.m-gene')?.textContent ?? '')), 'the way to the goal is on the first card');
    await p.wait(400);
    await p.shot('goal');

    // The menu, the settings.
    await page.keyboard.press('Escape');
    say(await until(() => document.querySelector('.overlay').textContent.includes('Resume')), 'Escape opens the menu');
    await p.shot('menu');
    await press('.overlay button', 'Settings');
    say(await until(() => /Resolution/.test(document.querySelector('.overlay').textContent)), 'the settings open from the menu');
    await p.shot('settings');
    await page.keyboard.press('Escape');
    say(await until(() => document.querySelector('.overlay').textContent.includes('Resume')), 'and lead back to it');
    await press('.overlay button', 'Resume');
    say(await until(() => window.__game.mode === 'play'), 'Resume goes on');
    await page.keyboard.press('o');
    say(await until(() => /Resolution/.test(document.querySelector('.overlay').textContent)), 'O opens the settings');
    await page.keyboard.press('Escape');
    say(await until(() => window.__game.mode === 'play'), 'and Escape goes back to the game');
    await p.end();
  },

  /** A second species of your own, and the tree that they grow. */
  async split() {
    const p = await open('split'), { page, get, until, press, spot } = p;
    await begin(p);
    const a = await pair(p);
    await p.drag(await spot(a.from), await spot(a.to));
    await p.pass(9);
    // No rival is in the way, and there are enough in both places, whatever the map is like.
    await get(({ from, to }) => {
      const { realm: r, run } = window.__game;
      for (const u of r.units) if (u.c !== 0 && (u.at === to || u.at === from)) u.hp = -1;
      const crowd = r.units.filter((u) => u.c === 0 && !u.dead).sort((a, b) => Number(b.at === to) - Number(a.at === to));
      crowd.forEach((u, k) => { const at = k < 10 ? to : from, q = r.places[at]; Object.assign(u, { at, go: false, band: -1, x: q.x + Math.cos(k * 2.4) * 4, z: q.z + Math.sin(k * 2.4) * 4 }); });
      run.points = 9;
    }, a);
    await p.pass(0.2);
    await page.keyboard.press('s');
    say(await until(() => window.__game.orders.aiming?.id === 'split' && /Click one of your places/.test(document.querySelector('.m-wire').textContent)), 'S asks who goes their own way');
    const at = await spot(a.to);
    await page.mouse.click(at.x, at.y);
    say(await until(() => /What sets them apart/.test(document.querySelector('.m-deck').textContent)), 'a click on a place asks what sets them apart');
    await p.wait(300);
    await p.shot('cards');
    say(await get(() => document.querySelectorAll('[data-sprout]').length === 3), 'there are three genes to choose from');
    await page.keyboard.press('Escape');
    say(await until(() => !document.querySelector('[data-sprout]') && window.__game.mode === 'play'), 'Escape keeps them one species');
    await page.keyboard.press('Escape');
    await page.mouse.click(at.x, at.y);
    await press('.m-split');
    await until(() => !!document.querySelector('.m-gene.can[data-sprout]'));
    await press('.m-gene.can[data-sprout]');
    await p.pass(0.2);
    say(await get((i) => { const { realm: r } = window.__game; return r.line.length === 2 && r.owner[i] !== 0 && r.mine(r.owner[i]); }, a.to), 'whoever lives there is a species of their own');
    say(await until(() => /A new species/.test(document.querySelector('.m-praise.on')?.textContent ?? '')), 'it is announced');
    say(await until(() => document.querySelectorAll('.m-kinds button').length === 2), 'both are listed');
    await p.shot('two');
    await press('.m-kinds [aria-pressed="false"]');
    say(await until(() => { const g = window.__game; return g.realm.lead !== 0 && g.run === g.realm.you.run && g.run.genome.length > 0; }), 'a click on the other one shows its genes');
    await p.rest();
    const home = await get(() => window.__game.realm.n[0].findIndex((n) => n > 0)), back = await spot(home);
    if (back.free) {
      await page.mouse.click(back.x, back.y);
      say(await until(() => window.__game.realm.lead === 0), 'and so does touching one of its places');
    }
    // The tree of life.
    await page.keyboard.press('t');
    say(await until(() => document.querySelectorAll('.tip.own').length === 2 && document.querySelectorAll('.tip.other').length > 0), 'T shows the tree of life with both of them');
    await p.wait(500);
    await p.shot('tree');
    const story = async (which) => { await press(`.tip.own[data-twig="${which}"] span`); await p.wait(100); return get(() => document.querySelector('.tale').textContent); };
    const [first, second] = await get(() => [...document.querySelectorAll('.tip.own')].map((e) => Number(e.dataset.twig)).sort((a, b) => a - b)), told = [await story(first), await story(second)];
    say(/This is your first line/.test(told[0]) && !/parted|split off/.test(told[0]) && /It split off from your first line/.test(told[1]), 'each has its story', told.map((t) => t.slice(0, 90)).join(' | '));
    await page.keyboard.press('Escape');
    say(await until(() => window.__game.mode === 'play'), 'Escape goes back to the map');
    // Both are there again after a reload.
    const print = () => get(() => { const { realm: r } = window.__game; return JSON.stringify([r.lead, r.line.map((c) => [c.name, c.run.genome.join(), r.total(c.i)]), r.you.run.tree.length]); });
    await page.keyboard.press('Escape');
    await until(() => /Resume/.test(document.querySelector('.overlay').textContent));
    const was = await print();
    await p.reload();
    await press('button', 'Continue');
    await until(() => window.__game.mode === 'play');
    await get(() => void (window.__game.rate = 0));
    say(was === await print(), 'both are there again after a reload', was);
    // Whoever stays behind can be led on later. Which of the two that is depends on where the map has hidden your first place.
    const other = await get(() => { const { realm: r } = window.__game, c = r.line.find((c) => c.i !== r.lead); return `${c.run.twig}: ${c.run.genome.join()}`; });
    await get(() => window.__game.stayHere());
    say(await until(() => /lived/.test(document.querySelector('.overlay h1').textContent)), 'the line stops here');
    await press('.overlay button', 'See your tree of life');
    say(await until(() => document.querySelectorAll('.tip.alive.own').length === 2), 'both live on until today');
    await p.wait(500);
    await p.shot('today');
    await press('.tip.own:not(.you) i');
    await press('.tale button', 'Lead this species');
    say(await until((other) => { const g = window.__game; return g.mode === 'play' && `${g.run.twig}: ${g.run.genome.join()}` === other; }, other, 60000), 'the other one can be led on from where it was left', other);
    await p.end();
  },

  /** What is left behind is there again. */
  async save() {
    const p = await open('save'), { page, get, until, press, spot } = p;
    await begin(p);
    const a = await pair(p);
    await p.drag(await spot(a.from), await spot(a.to));
    await page.keyboard.press('1');
    await p.pass(30);
    await page.keyboard.press('Escape');
    say(await until(() => document.querySelector('.overlay').textContent.includes('Resume')), 'the menu saves');
    const print = () => get(() => { const g = window.__game, r = g.realm; return { n: r.n.map((x) => x.join()).join('|'), owner: r.owner.join(), genes: g.run.genome.join(), points: g.run.points, time: Math.round(r.time), places: r.places.map((q) => q.name).join() }; });
    const was = await print();
    await p.reload();
    say(await until(() => /Continue as/.test(document.querySelector('.overlay').textContent)), 'the title offers to go on');
    await p.shot('title');
    await press('button', 'Continue');
    await until(() => window.__game.mode === 'play');
    await get(() => void (window.__game.rate = 0));
    const now = await print();
    // A picture or two may have gone by before time was stopped.
    say(now.places === was.places && now.owner === was.owner && now.genes === was.genes && Math.abs(now.time - was.time) <= 1, 'the same world is there again', JSON.stringify([was, now].map((x) => [x.owner, x.genes, x.time])));
    await p.end();
  },

  /** A great step: hold the gate, let the years go by, live on as something else. */
  async gate() {
    const p = await open('gate'), { page, get, until, press } = p;
    await get(() => window.__game.skipTo('luca', ['etherLipids', 'skeleton', 'granules']));
    say(await until(() => window.__game.mode === 'play' && !!document.querySelector('.m-quest .go')), 'the great step is offered');
    await press('.m-quest .go');
    say(await get(() => !!window.__game.realm.gate), 'it opens a place on the map');
    await p.rest();
    await p.shot('open');
    // Enough of yours there, and nobody else.
    await get(() => {
      const g = window.__game, r = g.realm, at = r.gate.place;
      for (const u of r.units) if (u.at === at && u.c !== 0) u.dead = true;
      r.hunters.wait?.();
      let n = 0;
      for (const u of r.units) if (u.c === 0 && n++ < 16) Object.assign(u, { at, go: false, x: r.places[at].x, z: r.places[at].z, band: -1 });
      r.owner[at] = 0;
    });
    let held = 0;
    for (let k = 0; k < 60 && await get(() => window.__game.mode === 'play'); k++) {
      await get(() => {
        const g = window.__game, r = g.realm, at = r.gate?.place;
        if (at === undefined) return;
        for (const u of r.units) if (u.at === at && u.c !== 0) u.dead = true;
        const own = r.units.filter((u) => u.c === 0 && !u.dead), p = r.places[at];
        // Whoever is missing is taken from the places around.
        for (const u of own.slice(0, 18)) Object.assign(u, { at, go: false, x: p.x, z: p.z, band: -1 });
        for (let t = 0; t < 1 && g.mode === 'play'; t += 0.1) g.advance(0.1);
      });
      held = await get(() => window.__game.realm.gate?.held ?? -1);
    }
    say(await until(() => window.__game.mode === 'leap' || window.__game.run.lineage === 'archaeon'), 'it is held long enough, and the years go by', `held ${held}`);
    await p.wait(2500);
    await p.shot('leap');
    say(await until(() => window.__game.mode === 'play' && window.__game.run.lineage === 'archaeon', null, 120000), 'you live on as an archaeon');
    say(await get(() => window.__game.realm.stage.id === 'mat' && window.__game.realm.total(0) > 5), 'in the next habitat, with some of your kind');
    say(await get(() => window.__game.run.path.length === 1), 'where you came from is kept');
    await p.rest();
    await p.shot('mat');
    await page.keyboard.press('g');
    say(await until(() => /Archaeon/i.test(document.querySelector('.overlay').textContent)), 'the web shows where you are now');
    await p.end();
  },

  /** Nobody left: it goes on. */
  async lost() {
    const p = await open('lost'), { get, until, press } = p;
    await begin(p);
    const wipe = () => get(() => {
      const g = window.__game;
      for (const u of g.realm.units) if (u.c === 0) u.dead = true;
      for (let t = 0; t < 1 && g.mode === 'play'; t += 0.1) g.advance(0.1);
    });
    await wipe();
    say(await until(() => /Go on with them/.test(document.querySelector('.overlay').textContent)), 'the end of a species is not the end of the game');
    await p.shot('page');
    await press('.overlay button', 'Go on with them');
    say(await until(() => window.__game.mode === 'play' && window.__game.realm.total(0) > 5), 'those who had drifted off take over');
    say(await get(() => window.__game.run.points >= 3), 'and bring mutations with them');
    await p.wait(300);
    await wipe();
    say(await until(() => /calmer species/.test(document.querySelector('.overlay').textContent)), 'after the second time calmer species are offered');
    await press('.overlay button', 'calmer species');
    say(await until(() => window.__game.mode === 'play' && window.__game.settings.rivals === 'calm'), 'and can be chosen');
    await p.end();
  },

  /** A line that has found its form, and going back in its history. */
  async ending() {
    const p = await open('ending'), { get, until, press } = p;
    await get(() => window.__game.skipTo('luca', ['gyrase', 'sulfur']));
    await until(() => window.__game.mode === 'play');
    say(await until(() => !!document.querySelector('.m-quest .go')), 'the way to the end is offered');
    await press('.m-quest .go');
    await get(() => {
      const g = window.__game, r = g.realm;
      r.gate.held = 29.9;
      const at = r.gate.place, q = r.places[at];
      for (const u of r.units) if (u.at === at && u.c !== 0) u.dead = true;
      for (const u of r.units) if (u.c === 0) Object.assign(u, { at, go: false, x: q.x, z: q.z, band: -1 });
      while (r.total(0) < 20) r.units.push({ ...r.units.find((u) => u.c === 0 && !u.dead), id: 90000 + r.units.length });
      for (let t = 0; t < 3 && g.mode === 'play'; t += 0.1) g.advance(0.1);
    });
    say(await until(() => window.__game.mode === 'screen' && !!window.__game.run.ending), 'the line has found its form');
    await p.wait(800);
    await p.shot('page');
    say(await get(() => document.querySelector('.overlay').textContent.length > 200), 'and its story is told');
    await p.end();
  },

  /** What genes allow you to do on purpose. */
  async powers() {
    const p = await open('powers'), { page, get, until, press, spot } = p;
    // A flagellum makes everybody hurry, colicins poison.
    await get(() => window.__game.skipTo('luca', []));
    await until(() => window.__game.mode === 'play');
    const got = await get(() => {
      const g = window.__game, r = g.realm, run = g.run;
      run.points = 60;
      // Every gene that can be had, until something can be done with it.
      for (let k = 0; k < 40 && r.you.powers.length < 2; k++) {
        const o = g.hud.cards[k % Math.max(1, g.hud.cards.length)]?.o;
        if (o) r.mutate(r.you, o.id);
        g.hud.others();
      }
      return r.you.powers.map((q) => [q.id, q.on, q.kind]);
    });
    say(got.length > 0, 'genes bring powers', JSON.stringify(got));
    await page.keyboard.press('Space');
    await p.rest();
    say(await until(() => document.querySelectorAll('[data-power]').length > 0), 'they are on the toolbar');
    await p.shot('bar');
    const on = got.findIndex(([, on]) => on === 'place');
    if (on >= 0) {
      await page.keyboard.press('QWER'[on].toLowerCase());
      say(await until(() => !!window.__game.orders.aiming), 'a power asks for a place');
      const a = await pair(p), at = await spot(a.from);
      await page.mouse.click(at.x, at.y);
      say(await until(() => !window.__game.orders.aiming), 'a click on a place uses it, or says why not');
    }
    await press('[data-power]');
    say(await until(() => window.__game.mode === 'play'), 'its button can be clicked');
    await p.end();
  },

  /** The Earth and the hunters do not wait for you. */
  async events() {
    const p = await open('events'), { get, until, press } = p;
    await get(() => window.__game.skipTo('protist', []));
    await until(() => window.__game.mode === 'play');
    await get(() => void (window.__game.auto = true));
    let told = false, seen = false;
    for (let k = 0; k < 60 && !(told && seen); k++) {
      await p.pass(2);
      seen ||= await get(() => window.__game.realm.hunters.list.length > 0);
      if (told || !await get(() => window.__game.realm.turns.list.length > 0)) continue;
      told = true;
      await get(() => void (window.__game.rate = 0));
      say(await until(() => !!document.querySelector('.m-alarm[data-turn]'), null, 5000), 'an event is announced');
      await p.shot('alarm');
      const at = await get(() => { const { x, z } = window.__game.cam.at; return { x, z }; });
      await press('.m-alarm[data-turn]');
      await p.rest();
      const to = await get(() => { const { x, z } = window.__game.cam.at; return { x, z }; });
      say(Math.hypot(to.x - at.x, to.z - at.z) > 1, 'and a click on it goes there');
    }
    say(told, 'something happens to the habitat');
    say(seen, 'a hunter turns up');
    await p.shot('hunter');
    await p.end();
  },

  /** Every kind of life in every habitat: the world runs, the picture is drawn, nothing breaks. */
  async lives() {
    const p = await open('lives'), { get, until } = p;
    for (const l of ['archaeon', 'cyano', 'protist', 'alga', 'animal', 'chordate', 'arthropod', 'fish', 'scorpion', 'tetrapod', 'arachnid']) {
      await get((l) => window.__game.skipTo(l, []), l);
      const ok = await until((l) => window.__game.mode === 'play' && window.__game.run.lineage === l, l, 90000);
      await get(() => void (window.__game.auto = true));
      await p.pass(75);
      await p.wait(600);
      const s = await get(() => { const g = window.__game, r = g.realm; return { mode: g.mode, you: r.total(0), places: r.held(0), genes: g.run.genome.length, drawn: g.pipeline.renderer?.info.render.calls ?? 1 }; });
      say(ok && (s.you > 0 || s.mode !== 'play'), `${l} lives`, JSON.stringify(s));
      await p.shot(l);
      await get(() => void (window.__game.auto = false));
    }
    await p.end();
  },

  /** The same game in Italian: every page and every habitat, without a word of English on them. */
  async italian() {
    const p = await open('italian', { store: { 'evolve.lang.v1': 'it' } }), { page, get, until, press } = p;
    const clean = async (where) => {
      const left = await get(() => {
        const root = document.getElementById('app').cloneNode(true);
        root.querySelectorAll('.langs, option[lang]').forEach((e) => e.remove());
        const texts = [...root.querySelectorAll('*')].flatMap((e) => [...[...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data), ...['title', 'aria-label', 'placeholder'].map((a) => e.getAttribute(a) ?? '')]);
        return [...new Set([...texts.filter((t) => /\b(the|of|your?|and|with|are|is|they|this|from|here|has|have|to)\b/i.test(t) || /\{\w+\}|\b(undefined|NaN|null)\b/.test(t)), ...window.__missing])];
      });
      say(!left.length, `${where} is all Italian`, left.slice(0, 4).join(' | '));
    };
    const speaks = async (l, how) => {
      await Promise.all([page.waitForEvent('load'), how()]);
      await page.waitForFunction(() => window.__game?.view && window.__game.realm, null, { timeout: 90000 });
      say(await get((l) => document.documentElement.lang === l, l), `the page is in ${l}`);
    };
    say(await get(() => document.documentElement.lang === 'it'), 'the chosen language is used');
    await clean('the title');
    await press('button', 'Inizia');
    say(await until(() => window.__game.mode === 'play'), 'a new life begins');
    await until(() => document.querySelector('.m-coachline').textContent.length > 10);
    await clean('the first habitat');
    await press('.m-gene.can');
    await p.pass(3);
    const genes = await get(() => window.__game.run.genome.join());
    say(genes.length > 0, 'a gene is taken');
    await page.keyboard.press('g');
    say(await until(() => /Il tuo DNA/.test(document.querySelector('.overlay').textContent) && !!window.__game.box), 'the web opens');
    await p.wait(500);
    await clean('the web');
    await press('.overlay button', 'Indietro');
    await until(() => window.__game.mode === 'play');
    await page.keyboard.press('Escape');
    say(await until(() => /Riprendi/.test(document.querySelector('.overlay').textContent)), 'the menu opens');
    await clean('the menu');
    await press('.overlay button', 'Impostazioni');
    await until(() => /Risoluzione/.test(document.querySelector('.overlay').textContent));
    await p.wait(1200);
    await clean('the settings page');
    // Another language starts the page over. The life that is being lived goes on.
    await speaks('en', () => page.selectOption('.choosing select:has(option[lang])', 'en'));
    say(await get(() => /Continue as LUCA/.test(document.querySelector('.title').textContent)), 'English is back, and the life is still there');
    await speaks('it', () => press('.langs button', 'Italiano'));
    await press('button', 'Continua come LUCA');
    say(await until((had) => window.__game.mode === 'play' && window.__game.run.genome.join() === had, genes), 'it goes on with the same genes');

    for (const l of ['archaeon', 'cyano', 'protist', 'alga', 'animal', 'chordate', 'arthropod', 'fish', 'scorpion', 'tetrapod', 'arachnid']) {
      await get((l) => window.__game.skipTo(l, []), l);
      await until((l) => window.__game.mode === 'play' && window.__game.run.lineage === l, l, 90000);
      await get(() => void (window.__game.auto = true));
      for (let k = 0; k < 6; k++) {
        await p.pass(9);
        await get(() => { const g = window.__game, r = g.realm, at = r.n[0].findIndex(Boolean); g.orders.clear(); if (at >= 0) g.orders.places.add(at); });
        await p.wait(250);
      }
      await clean(l);
      await p.shot(l);
      await get(() => void (window.__game.auto = false));
    }
    await get(() => {
      const g = window.__game;
      for (const u of g.realm.units) if (u.c === 0) u.dead = true;
      for (let t = 0; t < 1 && g.mode === 'play'; t += 0.1) g.advance(0.1);
    });
    say(await until(() => /Prosegui con loro/.test(document.querySelector('.overlay').textContent)), 'the end of a species is told');
    await clean('its page');
    await press('.overlay button', 'Prosegui con loro');
    await until(() => window.__game.mode === 'play');
    await page.keyboard.press('t');
    say(await until(() => /albero/i.test(document.querySelector('.overlay').textContent)), 'the tree of life opens');
    await clean('the tree of life');
    await p.shot('tree');
    await p.end();
  },

  /** What biologists have a name for is explained when it happens, pays once, and stays in a list. */
  async laws() {
    const p = await open('laws'), { page, get, until, press } = p;
    await begin(p);
    await get(() => { window.__game.realm.you.run.points = 20; window.__game.hud.others(); });
    say(await until(() => !!document.querySelector('.m-gene.can[data-gene="etherLipids"], .m-gene.can[data-gene="esterLipids"]')), 'a gene that decides the class is on offer');
    await press('.m-gene.can[data-gene="etherLipids"], .m-gene.can[data-gene="esterLipids"]');
    say(await until(() => /Trade-off/.test(document.querySelector('.m-law')?.textContent)), 'it is explained what just happened');
    await p.shot('card');
    const seen = await get(() => [window.__game.realm.you.run.laws.slice(), window.__game.realm.you.run.points]);
    const again = await get(() => { window.__game.learn(['tradeoff']); return window.__game.realm.you.run.points; });
    say(seen[0].includes('tradeoff') && again === seen[1], 'it pays once');
    await press('.m-law button');
    say(await until(() => !/Trade-off/.test(document.querySelector('.m-law').textContent)), 'a click puts it away');
    await page.keyboard.press('Escape');
    await until(() => !!document.querySelector('.overlay .laws'));
    await press('.overlay .laws summary');
    const list = await get(() => [document.querySelectorAll('.laws li').length, document.querySelectorAll('.laws li.seen').length, document.querySelector('.laws summary').textContent]);
    say(list[0] === 17 && list[1] === seen[0].length && list[2].includes(`${seen[0].length} of 17`), 'the menu lists all of them, and marks those that have been seen', list.join(', '));
    await p.shot('list');
    await press('.overlay .laws summary');
    await press('button', 'Save and go to the title');
    say(await until(() => /you have seen \d+ of 17/.test(document.querySelector('.title')?.textContent)), 'the title page has the list too');
    await p.reload();
    await press('.title .go');
    await until(() => window.__game.mode === 'play');
    say(await get(() => window.__game.realm.you.run.laws.includes('tradeoff')), 'it is still there the next day');
    await p.end();
  },

  /** A line goes into a file, and comes back out of it on another computer. */
  async file() {
    const p = await open('file'), { page, press, until, get } = p;
    await press('.title .go');
    await until(() => window.__game.mode === 'play');
    await get(() => { window.__game.run.points = 23; });
    await page.keyboard.press('Escape');
    await press('button', 'Settings');
    const [kept] = await Promise.all([page.waitForEvent('download'), page.locator('button', { hasText: 'Save to a file' }).click()]), line = { name: 'evolve.json', mimeType: 'application/json', buffer: readFileSync(await kept.path()) };
    say(kept.suggestedFilename() === 'evolve.json', 'the line is saved to a file', kept.suggestedFilename());
    await p.end();
    const q = await open('file2');
    await q.press('.title button', 'Settings');
    await q.page.setInputFiles('.filing input', { name: 'letter.json', mimeType: 'application/json', buffer: Buffer.from('{"a":1}') });
    say(await q.until(() => /holds no line/.test(document.querySelector('.filing').textContent)), 'another file is refused');
    await q.page.setInputFiles('.filing input', line);
    await q.page.waitForFunction(() => /Continue as/.test(document.querySelector('.title')?.textContent ?? ''), null, { timeout: 60000 });
    say((await q.get(() => JSON.parse(localStorage.getItem('evolve.run.v1')).points)) === 23, 'and goes on in another place');
    // A line that is there already is not thrown away without asking.
    await q.page.waitForFunction(() => window.__game?.view, null, { timeout: 90000 });
    await q.press('.title button', 'Settings');
    await q.page.setInputFiles('.filing input', line);
    say(await q.until(() => /takes the place/.test(document.querySelector('.filing').textContent) && !!document.querySelector('.filing .choices:last-child button')), 'it asks before it replaces a line');
    await q.end();
  },

  /** The page where the PC version is downloaded: the parts of the installer become one file. */
  async pc() {
    const sum = (b) => createHash('sha256').update(b).digest('hex'), whole = Buffer.from(Array.from({ length: 5000 }, (_, i) => (i * 7) % 256)), pieces = [whole.subarray(0, 3000), whole.subarray(3000)];
    const setup = { version: '9.8.7', name: 'Evolve-9.8.7-setup.exe', size: whole.length, sum: sum(whole), parts: pieces.map((b, i) => ({ file: `part.${i + 1}`, size: b.length, sum: sum(b) })) };
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, locale: 'it-IT' });
    let broken = 1;
    await page.route('**/pc/setup.json', (r) => r.fulfill({ json: setup }));
    await page.route('**/pc/part.*', (r) => {
      const i = Number(r.request().url().at(-1)) - 1;
      // The second part arrives damaged the first time.
      return r.fulfill({ body: i === 1 && broken-- > 0 ? Buffer.from(pieces[i]).fill(1, 5, 9) : pieces[i], contentType: 'application/octet-stream' });
    });
    await page.goto(`${base}pc/`);
    await page.waitForFunction(() => !document.getElementById('get').disabled);
    const text = () => page.evaluate(() => document.body.innerText);
    say(/Evolve per PC/.test(await text()) && /9\.8\.7/.test(await text()) && !/Windows will warn/.test(await text()), 'the download page speaks Italian to Italians');
    if (shots) await page.screenshot({ path: join(shots, 'pc.jpg'), type: 'jpeg', quality: 88 });
    const [got] = await Promise.all([page.waitForEvent('download'), page.click('#get')]), file = readFileSync(await got.path());
    say(got.suggestedFilename() === setup.name && sum(file) === setup.sum, 'the parts become the installer again, also after a damaged one', `${file.length} bytes`);
    await page.click('[data-lang="en"]');
    say(/Windows will warn you/.test(await text()) && /complete and checked/.test(await text()), 'and English to everyone who asks');
    broken = 9;
    await page.click('#get');
    await page.waitForFunction(() => /broke off/.test(document.getElementById('state').textContent), null, { timeout: 20000 });
    say(await page.evaluate(() => document.getElementById('done').hidden && !document.getElementById('get').disabled), 'a file that stays damaged is never handed over');
    await page.close();
    // The browser version knows the way there, and nothing else about it.
    const p = await open('nopc');
    say(await p.get(() => !!document.querySelector('.title a[href$="/Evolve/pc/"]') && !/Quit/.test(document.querySelector('.title').textContent)), 'the browser version only has a link to it');
    await p.end();
  },

  /** Saved games, which only the PC version has: lines that wait for each other, files, and a program that dies. */
  async shelf() {
    let p = await open('shelf', { pc: true, blind: true });
    const list = (n) => p.until((n) => document.querySelectorAll('.saves > li[data-id]').length === n, n, 8000), rows = () => p.get(() => [...document.querySelectorAll('.saves > li')].map((e) => e.innerText.replace(/\s+/g, ' ')).join(' | '));
    const line = () => p.get(() => { const { run, realm } = window.__game; return { genes: `${run.seed} ${run.genome.join()}`, owner: realm.owner.join(), time: Math.round(realm.time) }; });
    const alike = (a, b) => a.genes === b.genes && a.owner === b.owner && Math.abs(a.time - b.time) <= 1;
    /** Time stands still in the line that is on the map now. */
    const still = async (seed = null) => {
      await p.until((s) => window.__game.mode === 'play' && (s === null || `${window.__game.run.seed}` === s), seed);
      await p.get(() => void (window.__game.rate = 0));
      return line();
    };
    const gene = async () => {
      const n = await p.get(() => { const g = window.__game; g.run.points = 9; return g.run.genome.length; });
      await p.until(() => !!document.querySelector('.m-gene.can'));
      await p.page.keyboard.press('Digit1');
      await p.until((n) => window.__game.run.genome.length > n, n);
    };
    await begin(p);
    await gene();
    await p.pass(8);
    const first = await line(), seed = first.genes.split(' ')[0];
    await p.page.keyboard.press('F5');
    say(await p.until(() => /Saved\. You find it/.test(document.getElementById('app').textContent)), 'F5 saves this moment');
    await gene();
    await p.pass(8);
    const later = await line();
    await p.page.keyboard.press('Escape');
    await p.press('button', 'Save and go to the title');
    await p.press('.title button', 'Start a new life');
    await p.until((s) => window.__game.mode === 'play' && `${window.__game.run.seed}` !== s, seed);
    await p.page.keyboard.press('Escape');
    await p.press('button', 'Saved games');
    say(await list(3) && /playing this line.*Saved by the game.*Saved by you/.test(await rows()), 'a new life throws nothing away', await rows());
    await p.shot('list');
    await p.press('.saves > li:nth-child(2) button', 'Go on');
    say(alike(await still(seed), later), 'the line that was put away goes on where it was left');
    await p.page.keyboard.press('Escape');
    await p.press('button', 'Saved games');
    await list(2);
    await p.press('.saves > li:nth-child(2) button', 'Go on');
    say(alike(await still(seed), first), 'and the moment that was saved by hand can be played again');
    // From here on nothing in local storage reaches the disk any more.
    const old = await p.get(() => ({ ...localStorage }));
    await gene();
    await p.pass(3);
    const last = await line();
    await p.noted('line');
    p = await p.again(old);
    await p.press('.title button', 'Continue');
    say(alike(await still(seed), last), 'when the program dies, the line is there all the same');
    await p.page.keyboard.press('Escape');
    await p.press('button', 'Saved games');
    await list(3);
    const [kept] = await Promise.all([p.page.waitForEvent('download'), p.press('.saves > li:nth-child(3) button', 'Save to a file')]), buffer = readFileSync(await kept.path());
    await p.page.setInputFiles('.shelf input', { name: 'letter.json', mimeType: 'application/json', buffer: Buffer.from('{"a":1}') });
    say(await p.until(() => /holds no game/.test(document.querySelector('.shelf').textContent)), 'a file with something else is refused');
    await p.page.setInputFiles('.shelf input', { name: 'evolve.json', mimeType: 'application/json', buffer });
    say(await list(4) && await p.get(() => !!document.querySelector('.saves .new')), 'a saved game goes into a file and comes back');
    await p.press('.saves .new button', 'Delete');
    await p.press('.saves .new button', 'Keep it');
    await p.press('.saves .new button', 'Delete');
    await p.press('.saves .new button.bad');
    say(await list(3), 'and can be deleted');
    await p.press('.shelf button', 'Back');
    say(await p.until(() => /Paused/.test(document.querySelector('.overlay').textContent)), 'the way back leads to where you were');
    await p.end();
  },
  /** A match that is saved: on another day the same room opens again, and everybody gets back to their own colony. */
  async resume() {
    const hub = await relay(), { a, b, code } = await saved(hub), was = await some(a, b, 25);
    say(was.ok, 'both look at the same world');
    await a.page.keyboard.press('Escape');
    await a.press('summary', 'Leave the match');
    await a.press('details[open] button', 'Save and leave');
    say(await reads(b, 'Ada has saved the match'), 'the guest reads that the match is saved');
    await b.shot('kept');
    // The guest plays in the browser, closes the page, and comes back on another day.
    await b.press('.party button', 'To the title');
    await b.reload();
    await b.press('.title button', 'Play together');
    say(await reads(b, 'Back to the match of Ada'), 'the browser of the guest knows the way back');
    say(await b.get(() => !window.__game.keeper && !Object.keys(localStorage).some((k) => /match|when/.test(k))), 'and has saved nothing itself');
    await a.press('.title button', 'Saved games');
    await a.until(() => document.querySelectorAll('.saves > li[data-id]').length === 1);
    await a.shot('list');
    await a.press('.saves button', 'Go on');
    say(await reads(a, 'The computer plays for Ben') && (await a.get(() => document.querySelector('.roomcode').textContent)) === code, 'the same room opens again, and Ben is missing');
    await b.press('.party button', 'Back to the match of Ada');
    say(await reads(a, 'Everybody is here') && await reads(b, 'as soon as Ada starts'), 'then he is there');
    await a.shot('room');
    await back(a, b, was);
    await a.end();
    await b.end();
    hub.close();
  },
  /** The program of the host dies in the middle of a match. */
  async crash() {
    const hub = await relay(), met = await saved(hub), { b } = met, old = await met.a.get(() => ({ ...localStorage })), was = await some(met.a, b, 25);
    say(await met.a.noted('match'), 'the match is written down while it is played');
    const a = await met.a.again(old);
    say(await a.until(() => /Back to the match with Ben/.test(document.querySelector('.title').textContent)), 'after that the title leads back to the match');
    await b.press('.party button', 'Wait for the room');
    await a.press('.title button', 'Back to the match');
    say(await reads(a, 'Everybody is here'), 'the guest finds the room again');
    await back(a, b, was);
    await a.end();
    await b.end();
    hub.close();
  },

  /** Panels never lie on top of each other, whatever the window. */
  async sizes() {
    for (const l of ['en', 'it']) for (const [w, h] of [[1100, 620], [1280, 720], [1920, 1080], [2560, 1080]]) {
      const p = await open(`size${w}${l}`, { w, h, store: { 'evolve.lang.v1': l } }), { get, until, press } = p;
      await press('.title .go');
      await until(() => window.__game.mode === 'play');
      await p.pass(4);
      // One of the longest things there is to say.
      await get(() => window.__game.learn(['radiation']));
      await until(() => !!document.querySelector('.m-law button'));
      await p.wait(700);
      const hit = await get(() => {
        const all = ['.m-quest', '.m-law button', '.m-chron', '.m-deck', '.m-mini', '.m-tools', '.m-clock'].map((q) => [q, document.querySelector(q)?.getBoundingClientRect()]).filter(([, r]) => r?.width), bad = [];
        for (const [q, r] of all) if (r.left < -1 || r.top < -1 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1) bad.push(`${q} sticks out`);
        all.forEach(([q, a], i) => all.slice(i + 1).forEach(([s, b]) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1 && bad.push(`${q} on ${s}`)));
        return bad;
      });
      say(!hit.length, `${w} by ${h}, ${l}: every panel has its own room`, hit.join(', '));
      await p.shot('play');
      await p.end();
    }
  },
  /** A whole match of two players, each with a colony, genes and powers of their own. */
  async together() {
    const hub = await relay(), { a, b } = await meet(hub, ['1 habitat', 'Computer']);
    say(await b.until(() => document.querySelectorAll('.cell.bot').length === 2 && /1 habitat/.test(document.querySelector('.rules').textContent)), 'whoever came in sees what is to be played');
    await b.shot('room');
    await a.press('.party .start');
    say((await playing(a)) && (await playing(b)), 'the match begins for both');
    await a.wait(1500);
    await b.page.keyboard.press('Space');
    say(await a.until(() => /Ben has stopped the time/.test(document.querySelector('.m-state').textContent)), 'one of them stops time, and the other one is told who');
    const at = await same(a, b);
    say(at.ok && at.x.own !== at.y.own, 'both look at the same world, each with a colony of their own', JSON.stringify(at));
    // Ben sends some of his to the next place and takes a gene.
    await b.rest();
    const to = await pair(b), [from, next] = [await b.spot(to.from), await b.spot(to.to)];
    await b.drag(from, next);
    const genes = () => a.get(() => window.__game.match.realm.seats.map((s) => window.__game.match.realm.first(s.i).run.genome.length)), before = await genes();
    await b.page.keyboard.press('Digit1');
    await b.wait(300);
    await a.press('.m-state button', 'Go on');
    say(await b.until(() => document.querySelector('.m-state').hidden), 'the other one lets it go on');
    say(await a.until((i) => window.__game.realm.units.some((u) => u.c === window.__game.realm.first(1).i && (u.go || u.at === i)), to.to), 'whoever Ben sends is on the way on both screens', JSON.stringify(to));
    await a.until((n) => window.__game.match.realm.first(1).run.genome.length > n, before[1], 8000);
    const after = await genes();
    say(after[1] > before[1] && after[0] === before[0], 'a gene that Ben takes is his alone', `${before} to ${after}`);
    await a.shot('map');
    await b.press('.m-clock button', '');
    await b.page.keyboard.press('Period');
    say(await b.until(() => /Ada opened the room/.test(document.querySelector('.m-wire').textContent)), 'only the host sets the speed');
    await a.press('.m-state button', 'Go on');
    // Nobody stops time by reading the menu.
    await b.page.keyboard.press('Escape');
    const k = await b.get(() => window.__game.club.party.k);
    say(await b.until((k) => /The match goes on/.test(document.body.innerText) && window.__game.club.party.k > k + 10, k), 'the menu does not stop the others');
    await b.shot('menu');
    await b.page.keyboard.press('Escape');
    // The computer plays both to the end.
    await a.get(() => { for (const seat of [0, 1]) window.__game.club.party.asked.push({ seat, order: { do: 'auto', seat, on: true } }); });
    await hurry(a, b, 700);
    say((await a.until(() => !!document.querySelector('.podium'))) && (await b.until(() => !!document.querySelector('.podium'))), 'the match has an end');
    const ends = await Promise.all([a, b].map((p) => p.get(() => [...document.querySelectorAll('.podium li')].map((l) => l.querySelector('.sum').textContent).join(' | '))));
    say(ends[0] === ends[1] && ends[0].split('|').length === 4, 'both read the same result', ends[0]);
    await b.shot('end');
    await a.press('.party button', 'Back to the room');
    say((await a.until(() => !!document.querySelector('.cells'))) && (await b.until(() => !!document.querySelector('.cells'))), 'and both are back in the room');
    await b.press('.party button', 'Leave the room');
    say((await b.until(() => document.querySelector('.party .code')?.value === '')) && (await a.until(() => document.querySelectorAll('.cell.in').length === 1)), 'one of them leaves it');
    await a.end();
    await b.end();
    hub.close();
  },
  /** Losing each other, and finding back. */
  async apart() {
    const hub = await relay(), { a, b, code } = await meet(hub, ['3 habitats']);
    await a.press('.party .start');
    say((await playing(a)) && (await playing(b)), 'the match begins for both');
    await b.page.reload();
    say(await a.until(() => window.__game.club.party.status.gone[1]), 'the host hears that somebody is gone');
    say(await b.until((c) => document.querySelector('.party .code')?.value === c, code, 60000), 'a page that was loaded anew leads back to the room');
    await b.press('.joinrow button', 'Join');
    say((await playing(b)) && (await b.get(() => window.__game.club.party.me === 1)), 'and to the same colony');
    const at = await same(a, b);
    say(at.ok, 'both see the same world again', JSON.stringify(at));
    // Nothing gets through any more, and nobody is told: a cable that was pulled out.
    await b.get(() => {
      const w = (window.__old = window.__game.club.party.wire);
      w.heard = w.send = () => {};
    });
    say(await b.until(() => /The connection is lost/.test(document.querySelector('.m-state').textContent)), 'a broken connection is noticed');
    say(await b.until(() => window.__game.club.party.wire !== window.__old && !window.__game.club.party.quiet, null, 60000), 'and comes back by itself');
    say(await a.until(() => !window.__game.club.party.status.gone[1]) && (await b.get(() => window.__game.club.party.me === 1)), 'with the same colony');
    // Somebody else has no place there as long as both are playing. Here it is a copy of the tab of one of them.
    const c = await open('copy', { relays: [hub.url], hash: `#join=${code}`, twin: b });
    say(await c.until((c) => document.querySelector('.party .code')?.value === c, code), 'the link leads to the room from a second tab, too');
    await c.press('.joinrow button', 'Join');
    say(await c.until(() => /Every colony there has a player/.test(document.body.innerText)), 'a third one is told that no colony is free');
    say(await b.get(() => !window.__game.club.party.quiet && window.__game.club.party.me === 1) && await a.get(() => !window.__game.club.party.status.gone[1]), 'and the one whose tab it copies is still in');
    await c.end();
    // The host goes for good, and the other one plays on alone.
    await a.page.keyboard.press('Escape');
    await a.until(() => /The match goes on/.test(document.body.innerText));
    await a.press('summary', 'Leave the match');
    await a.press('details[open] button', 'Leave the match');
    say(await a.until(() => window.__game.mode === 'title' && !window.__game.club), 'the host leaves');
    say(await b.until(() => /Ada has left/.test(document.body.innerText)), 'the other one is told');
    const time = await b.get(() => window.__game.match?.realm.time ?? 0);
    await b.press('.party button', 'Go on against the computer');
    say((await playing(b)) && (await b.until((t) => window.__game.match.realm.time > t + 1, time)), 'and goes on alone', `from ${time.toFixed(0)} s`);
    say(await b.get(() => { const { players: p } = window.__game.match; return p[0].bot && !p[1].bot; }), 'with the computer in place of whoever left');
    await a.end();
    await b.end();
    hub.close();
  },
};

const want = process.argv.slice(2).filter((a) => !a.startsWith('-'));
for (const [name, job] of Object.entries(JOBS)) {
  if (want.length && !want.includes(name)) continue;
  console.log(`\n${name}`);
  began = Date.now();
  try {
    await job();
  } catch (e) {
    say(false, `${name} runs to its end`, String(e?.message ?? e).split('\n')[0]);
  }
  console.log(`     ${((Date.now() - began) / 1000).toFixed(0)} s`);
}
await browser.close();
server.close();
console.log(failed ? `\n${failed} failed` : '\nall passed');
process.exit(failed ? 1 : 0);
