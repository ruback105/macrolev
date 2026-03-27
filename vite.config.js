import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    minify: 'oxc',
    cssMinify: 'lightningcss',
    assetsInlineLimit: 4096,
  },
});
