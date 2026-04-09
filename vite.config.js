import { defineConfig } from 'vite';

export default defineConfig({
  root: '.',
  base: '/three-js-task/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
  server: {
    open: true,
  },
});
