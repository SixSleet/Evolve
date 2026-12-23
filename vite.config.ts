import { rmSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';

/**
 * `npm run pages` puts the built game at the top of the repository: index.html and site/.
 * GitHub Pages serves the branch as it is, so that is what makes the public link work.
 * The scans are not copied, they are used from public/ where they already are.
 */
const pages: Plugin = {
  name: 'pages',
  buildStart: () => rmSync('site', { recursive: true, force: true }),
  transformIndexHtml: { order: 'pre', handler: (html) => html.replace('./icon.svg', './public/icon.svg') },
};

export default defineConfig(({ mode }) => {
  const top = mode === 'pages';
  return {
    root: 'src',
    // Relative paths, so the build works from any folder.
    base: './',
    publicDir: top ? false : '../public',
    plugins: top ? [pages] : [],
    server: { fs: { allow: ['..'] } },
    build: {
      outDir: top ? '..' : '../dist',
      assetsDir: top ? 'site' : 'assets',
      emptyOutDir: !top,
      target: 'es2022',
      chunkSizeWarningLimit: 1500,
      assetsInlineLimit: 0,
    },
  };
});
