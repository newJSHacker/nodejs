import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  root: '.',
  publicDir: 'public',
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://127.0.0.1:4173',
      '/socket.io': {
        target: 'http://127.0.0.1:4173',
        ws: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        three: resolve(import.meta.dirname, 'pages/three.html'),
        p5: resolve(import.meta.dirname, 'pages/p5.html'),
        motion: resolve(import.meta.dirname, 'pages/motion.html'),
        audio: resolve(import.meta.dirname, 'pages/audio.html'),
        particles: resolve(import.meta.dirname, 'pages/particles.html'),
        generative: resolve(import.meta.dirname, 'pages/generative.html'),
        physics: resolve(import.meta.dirname, 'pages/physics.html'),
      },
    },
  },
});
