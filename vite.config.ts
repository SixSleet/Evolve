import { createHash } from 'node:crypto';
import { cpSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';

/**
 * One number for everything that decides what happens in a match. Every computer works out the world by itself, so only
 * those with the same number can play together. The browser version and the PC version share the rules, and so the number.
 */
const RULES = ['src/sim', 'src/core', 'src/net', 'src/env/fields.ts', 'src/game/party.ts'];
function rules(): string {
  const files = RULES.flatMap((d) => (d.endsWith('.ts') ? [d] : readdirSync(d, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => `${f.parentPath}/${f.name}`))).map((f) => f.replaceAll('\\', '/')).sort(), sum = createHash('sha256');
  for (const f of files) sum.update(f).update(readFileSync(f, 'utf8').replaceAll('\r', ''));
  return sum.digest('hex').slice(0, 12);
}

/** The icon stays in public/, which is not copied into these builds. */
const icon = (html: string): string => html.replace('./icon.svg', './public/icon.svg');

/**
 * The browser version. `npm run pages` puts it at the top of the repository: index.html and site/.
 * GitHub Pages serves the branch as it is, so that is what makes the public link work.
 * The scans are not copied, they are used from public/ where they already are.
 */
const pages: Plugin = {
  name: 'pages',
  buildStart: () => rmSync('site', { recursive: true, force: true }),
  transformIndexHtml: { order: 'pre', handler: icon },
};

/**
 * The PC version. `npm run pc` puts its game into pc/game, with a copy of everything it needs, so that neither version
 * depends on the other. site/files.json lists all of it with checksums: programs that are installed update themselves
 * from there (desktop/update.cjs). `npm run pack` makes the installer.
 */
const GAME = 'pc/game';
const pc: Plugin = {
  name: 'pc',
  buildStart: () => rmSync(GAME, { recursive: true, force: true }),
  transformIndexHtml: { order: 'pre', handler: icon },
  closeBundle() {
    // The largest scans come with the installer. They are not in the repository.
    cpSync('public', `${GAME}/public`, { recursive: true, filter: (f) => !f.replaceAll('\\', '/').endsWith('/tex4') });
    const names = readdirSync(GAME, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => `${f.parentPath}/${f.name}`.replaceAll('\\', '/').slice(GAME.length + 1)).sort();
    const files = Object.fromEntries(names.map((f) => [f, createHash('sha256').update(readFileSync(`${GAME}/${f}`)).digest('hex')]));
    writeFileSync(`${GAME}/site/files.json`, `${JSON.stringify({ built: Date.now(), files }, null, 1)}\n`);
  },
};

export default defineConfig(({ mode }) => {
  const own = { pages: { plugin: pages, out: '..' }, pc: { plugin: pc, out: `../${GAME}` } }[mode];
  return {
    root: 'src',
    // Relative paths, so the build works from any folder.
    base: './',
    publicDir: own ? false : '../public',
    plugins: own ? [own.plugin] : [],
    define: { __RULES__: JSON.stringify(rules()), __SHELL__: JSON.stringify((JSON.parse(readFileSync('desktop/package.json', 'utf8')) as { version: string }).version) },
    server: { fs: { allow: ['..'] } },
    build: {
      outDir: own?.out ?? '../dist',
      assetsDir: own ? 'site' : 'assets',
      emptyOutDir: !own,
      target: 'es2022',
      chunkSizeWarningLimit: 1500,
      assetsInlineLimit: 0,
    },
  };
});
