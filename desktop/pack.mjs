/**
 * Makes the installer of the PC version: npm run pc, then npm run pack.
 *
 * It takes the runtime of Electron as it is published, puts the game of the PC version (pc/game) and the largest scans
 * into it, and makes an installer out of that. GitHub takes no file of more than 100 MB, so the installer is cut into
 * parts. The download page puts them together again and checks them (pc/download.js).
 *
 * Needs unzip and makensis (apt install unzip nsis), and the scans: python3 tools/fetch_textures.py 4096
 * `--folder` stops before the installer.
 */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, posix, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Data, NtExecutable, NtExecutableResource, Resource } from 'resedit';

const ELECTRON = '45.8.2', PART = 45e6;
const here = dirname(fileURLToPath(import.meta.url)), top = resolve(here, '..'), cache = join(here, '.cache'), out = join(here, 'out'), app = join(out, 'Evolve');
const { version } = JSON.parse(readFileSync(join(here, 'package.json'), 'utf8'));
const sum = (data) => createHash('sha256').update(data).digest('hex');
const files = (folder, at = '') => readdirSync(join(folder, at), { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? files(folder, posix.join(at, f.name)) : [posix.join(at, f.name)]));

/** The game has to be the one that was built last, and whole. */
const game = join(top, 'pc/game'), list = JSON.parse(readFileSync(join(game, 'site/files.json'), 'utf8')).files;
for (const [name, check] of Object.entries(list)) if (sum(readFileSync(join(game, name))) !== check) throw new Error(`${name} has changed since npm run pc`);
if (!existsSync(join(top, 'public/assets/tex4'))) throw new Error('The largest scans are missing: python3 tools/fetch_textures.py 4096');

// ── The runtime ────────────────────────────────────────────────────────────
const zip = `electron-v${ELECTRON}-win32-x64.zip`, from = `https://github.com/electron/electron/releases/download/v${ELECTRON}/`;
mkdirSync(cache, { recursive: true });
const get = (name) => {
  if (!existsSync(join(cache, name))) execFileSync('curl', ['-fL', '--retry', '4', '-o', join(cache, `${name}.part`), from + name], { stdio: 'inherit' }), renameSync(join(cache, `${name}.part`), join(cache, name));
  return readFileSync(join(cache, name));
};
if (!String(get('SHASUMS256.txt')).includes(`${sum(get(zip))} *${zip}`)) throw new Error(`${zip} is not what was published`);
rmSync(out, { recursive: true, force: true });
mkdirSync(app, { recursive: true });
execFileSync('unzip', ['-q', join(cache, zip), '-d', app]);
// What a game drawn with WebGL never asks for: the compiler for WebGPU, the page Electron shows without an app, other languages.
for (const name of ['dxcompiler.dll', 'dxil.dll', 'resources/default_app.asar']) rmSync(join(app, name), { force: true });
for (const name of readdirSync(join(app, 'locales'))) if (!/^(en-US|it)\.pak$/.test(name)) rmSync(join(app, 'locales', name));
renameSync(join(app, 'LICENSE'), join(app, 'LICENSE.electron.txt'));

// ── Its name and its picture ───────────────────────────────────────────────
const exe = NtExecutable.from(readFileSync(join(app, 'electron.exe')), { ignoreCert: true }), res = NtExecutableResource.from(exe);
const [group] = Resource.IconGroupEntry.fromEntries(res.entries), icons = Data.IconFile.from(readFileSync(join(here, 'icon.ico'))).icons.map((i) => i.data);
Resource.IconGroupEntry.replaceIconsForResource(res.entries, group.id, group.lang, icons);
const [about] = Resource.VersionInfo.fromEntries(res.entries), [language] = about.getAllLanguagesForStringValues();
about.setFileVersion(`${version}.0`);
about.setProductVersion(`${version}.0`);
about.setStringValues(language, { ProductName: 'Evolve', FileDescription: 'Evolve', CompanyName: 'Evolve', InternalName: 'Evolve', OriginalFilename: 'Evolve.exe', LegalCopyright: 'See LICENSE.electron.txt and LICENSES.chromium.html' });
about.outputToResourceEntries(res.entries);
res.outputResource(exe);
writeFileSync(join(app, 'Evolve.exe'), Buffer.from(exe.generate()));
rmSync(join(app, 'electron.exe'));

// ── The game ───────────────────────────────────────────────────────────────
const inside = join(app, 'resources/app');
for (const name of ['package.json', 'main.cjs', 'preload.cjs', 'update.cjs', 'icon.png']) cpSync(join(here, name), join(inside, name));
cpSync(game, join(inside, 'game'), { recursive: true });
cpSync(join(top, 'public/assets/tex4'), join(inside, 'game/public/assets/tex4'), { recursive: true });

const all = files(app), bytes = all.reduce((n, f) => n + statSync(join(app, f)).size, 0);
console.log(`${all.length} files, ${Math.round(bytes / 1e6)} MB`);
if (process.argv.includes('--folder')) process.exit();

// ── The installer ──────────────────────────────────────────────────────────
const win = (f) => `$INSTDIR\\${f.replaceAll('/', '\\')}`, folders = [...new Set(all.flatMap((f) => { const up = []; for (let d = posix.dirname(f); d !== '.'; d = posix.dirname(d)) up.push(d); return up; }))].sort().reverse();
let at = null;
const put = all.map((f) => {
  const d = posix.dirname(f), go = d === at ? '' : `  SetOutPath "${d === '.' ? '$INSTDIR' : win(d)}"\n`;
  at = d;
  return `${go}  File "${join(app, f)}"`;
});
// It takes away what it brought, file by file, and nothing else that may lie in the same folder.
writeFileSync(join(out, 'files.nsh'), `!macro PUT\n${put.join('\n')}\n!macroend\n!macro TAKE\n${all.map((f) => `  Delete "${win(f)}"`).join('\n')}\n${folders.map((d) => `  RMDir "${win(d)}"`).join('\n')}\n!macroend\n`);
const name = `Evolve-${version}-setup.exe`, setup = join(out, name);
execFileSync('makensis', ['-V2', '-WX', `-DVERSION=${version}`, `-DFROM=${out}`, `-DOUT=${setup}`, `-DKB=${Math.round(bytes / 1024)}`, `-DMB=${Math.round(bytes / 1e6)}`, 'installer.nsi'], { cwd: here, stdio: 'inherit' });

const data = readFileSync(setup), to = join(top, 'pc'), parts = [];
for (const old of readdirSync(to)) if (/-setup\.exe\.\d+$/.test(old)) rmSync(join(to, old));
for (let i = 0; i * PART < data.length; i++) {
  const piece = data.subarray(i * PART, (i + 1) * PART), file = `${name}.${i + 1}`;
  writeFileSync(join(to, file), piece);
  parts.push({ file, size: piece.length, sum: sum(piece) });
}
writeFileSync(join(to, 'setup.json'), `${JSON.stringify({ version, name, size: data.length, sum: sum(data), parts }, null, 1)}\n`);
console.log(`${name}: ${Math.round(data.length / 1e6)} MB in ${parts.length} parts`);
