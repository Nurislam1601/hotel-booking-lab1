import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        catalog: resolve(__dirname, 'catalog.html'),
        detail: resolve(__dirname, 'detail.html'),
        collection: resolve(__dirname, 'collection.html'),
        checkout: resolve(__dirname, 'checkout.html'),
      },
    },
  },
});