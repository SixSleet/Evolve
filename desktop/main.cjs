'use strict';
/**
 * Evolve for the PC: the same game in a window of its own. It asks for the strong graphics card, brings larger scans
 * of the ground, works without a connection, and leaves the Escape key to the game in full screen.
 */
const { app, BrowserWindow, Menu, ipcMain, net, protocol, screen, shell } = require('electron');
const fs = require('node:fs'), path = require('node:path');
const { read, refresh, tidy } = require('./update.cjs');

const SCHEME = 'evolve', HOME = `${SCHEME}://game/`;
const TYPES = {
  html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', json: 'application/json',
  svg: 'image/svg+xml', webp: 'image/webp', woff2: 'font/woff2', bin: 'application/octet-stream',
};
/** The game only ever loads its own files. Whoever plays with others also finds them over relays, and those may change. */
const POLICY = "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self' data: blob: wss:; object-src 'none'; base-uri 'none'; form-action 'none'";
const INSTALLED = path.join(__dirname, 'game');

// A laptop with two graphics cards uses the strong one, and one that Chromium has doubts about is still better than none.
app.commandLine.appendSwitch('force_high_performance_gpu');
app.commandLine.appendSwitch('ignore-gpu-blocklist');
protocol.registerSchemesAsPrivileged([{ scheme: SCHEME, privileges: { standard: true, secure: true, supportFetchAPI: true, codeCache: true } }]);

/** Where files are looked for, the newest version first. */
let roots = [INSTALLED];
function find(url) {
  const name = decodeURIComponent(new URL(url).pathname).replace(/^\/+/, '') || 'index.html';
  for (const root of roots) {
    const file = path.resolve(root, name);
    if (file.startsWith(root + path.sep) && fs.existsSync(file) && fs.statSync(file).isFile()) return file;
  }
  return null;
}
async function serve(request) {
  const file = find(request.url);
  if (!file) return new Response('Not found', { status: 404 });
  return new Response(await fs.promises.readFile(file), { headers: { 'content-type': TYPES[path.extname(file).slice(1)] ?? 'application/octet-stream', 'cache-control': 'no-cache', 'content-security-policy': POLICY } });
}

function open() {
  const kept = path.join(app.getPath('userData'), 'window.json'), was = read(kept) ?? {}, all = screen.getAllDisplays();
  // The screen it was on may be gone.
  const box = was.box && all.some(({ workArea: a }) => was.box.x < a.x + a.width - 200 && was.box.x + was.box.width > a.x + 200 && was.box.y >= a.y - 20 && was.box.y < a.y + a.height - 200) ? was.box : { width: 1600, height: 900 };
  const win = new BrowserWindow({
    ...box, minWidth: 1024, minHeight: 600, show: false, fullscreen: was.full !== false, backgroundColor: '#0d2227', title: 'Evolve', icon: path.join(__dirname, 'icon.png'),
    webPreferences: { preload: path.join(__dirname, 'preload.cjs'), contextIsolation: true, sandbox: true, nodeIntegration: false, spellcheck: false },
  });
  if (was.wide) win.maximize();
  win.once('ready-to-show', () => win.show());
  const turn = (on = !win.isFullScreen()) => win.setFullScreen(on);
  win.on('enter-full-screen', () => win.webContents.send('full', true));
  win.on('leave-full-screen', () => win.webContents.send('full', false));
  win.on('close', () => {
    try {
      fs.writeFileSync(kept, JSON.stringify({ box: win.getNormalBounds(), wide: win.isMaximized(), full: win.isFullScreen() }));
    } catch {
      /* It opens where it did before. */
    }
  });
  win.webContents.on('before-input-event', (e, k) => {
    if (k.type !== 'keyDown' || k.isAutoRepeat || !(k.key === 'F11' || (k.key === 'Enter' && k.alt))) return;
    e.preventDefault();
    turn();
  });
  // If the page dies, it starts over from what it saved. If it dies again at once, there is no use in trying.
  let died = 0;
  win.webContents.on('render-process-gone', () => {
    if (Date.now() - died < 30000) return app.quit();
    died = Date.now();
    win.webContents.reload();
  });
  // Sources and credits open in the browser, and nothing but the game opens in here.
  const out = (url) => /^https:\/\//.test(url) && shell.openExternal(url);
  win.webContents.setWindowOpenHandler(({ url }) => (out(url), { action: 'deny' }));
  win.webContents.on('will-navigate', (e, url) => {
    if (url.startsWith(HOME)) return;
    e.preventDefault();
    out(url);
  });
  ipcMain.handle('full', (_, on) => turn(on));
  ipcMain.on('quit', () => win.close());
  ipcMain.on('state', (e) => (e.returnValue = { version: app.getVersion(), full: win.isFullScreen() }));
  void win.loadURL(HOME);
  return win;
}

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => {
    const [win] = BrowserWindow.getAllWindows();
    if (win?.isMinimized()) win.restore();
    win?.focus();
  });
  app.on('window-all-closed', () => app.quit());
  void app.whenReady().then(() => {
    const fetched = path.join(app.getPath('userData'), 'versions');
    Menu.setApplicationMenu(null);
    roots = [...new Set([tidy(INSTALLED, fetched), INSTALLED])];
    protocol.handle(SCHEME, serve);
    open();
    // The next start uses what this one finds. Without a connection nothing happens.
    if (!process.argv.includes('--as-installed')) refresh(INSTALLED, fetched, (url) => net.fetch(url, { cache: 'no-store' })).catch(() => {});
  });
}
