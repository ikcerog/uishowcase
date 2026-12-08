import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'node:path';

// Served by Spin at /jg-ui-showroom/ — absolute base keeps assets resolving
// correctly even though Spin injects a <base href> into each page.
export default defineConfig({
  base: '/jg-ui-showroom/',
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': resolve(import.meta.dirname, 'src') } },
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 1500,
    rollupOptions: {
      input: {
        index: resolve(import.meta.dirname, 'index.html'),
        lcars: resolve(import.meta.dirname, 'lcars.html'),
        materia: resolve(import.meta.dirname, 'materia.html'),
        warcraftcn: resolve(import.meta.dirname, 'warcraftcn.html'),
        snes: resolve(import.meta.dirname, 'snes.html'),
      },
    },
  },
});
