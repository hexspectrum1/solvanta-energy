import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  // Relative base: the same build works at a domain root and under
  // a GitHub Pages project path (/solvanta-energy/).
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        product: resolve(__dirname, 'product.html'),
        privacy: resolve(__dirname, 'privacy.html'),
        voorwaarden: resolve(__dirname, 'voorwaarden.html'),
        notfound: resolve(__dirname, '404.html'),
        shop: resolve(__dirname, 'webwinkel.html'),
        about: resolve(__dirname, 'over-ons.html'),
        contact: resolve(__dirname, 'contact.html'),
      },
    },
  },
});
