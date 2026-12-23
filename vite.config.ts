import { defineConfig } from 'vite';

export default defineConfig({
  // Relative paths, so the build works from any folder (GitHub Pages project sites included).
  base: './',
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 1500,
    assetsInlineLimit: 0,
  },
});
