import { defineConfig } from 'vite';

// Served from GitHub Pages at https://azweezey.github.io/mesa-nights-poker/
export default defineConfig({
  base: '/mesa-nights-poker/',
  build: { target: ['es2020', 'chrome100'], modulePreload: { polyfill: false }, outDir: 'dist-local', chunkSizeWarningLimit: 900 },
  preview: { host: '0.0.0.0', port: 4350, strictPort: true, allowedHosts: true },
});
