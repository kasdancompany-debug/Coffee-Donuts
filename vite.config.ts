import { defineConfig } from 'vite';

export default defineConfig({
  optimizeDeps: {
    include: ['phaser'],
  },
  server: {
    port: 5173,
    open: true,
  },
  build: {
    target: 'es2022',
    sourcemap: true,
  },
});
