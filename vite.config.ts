import { defineConfig } from 'vite';

export default defineConfig({
  // Relative paths so the built game works from any folder or sub-path
  // (GitHub Pages, itch.io, etc.).
  base: './',
  build: {
    chunkSizeWarningLimit: 2000, // Phaser itself is ~1.5 MB before gzip
  },
});
