import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import cloudflare from '@astrojs/cloudflare';
import markdoc from '@astrojs/markdoc';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import sitemap from '@astrojs/sitemap';

const lastmod = new Date().toISOString();

export default defineConfig({
  site: 'https://onlinebandung.com',
  trailingSlash: 'always',
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
    react(),
    keystatic(),
    markdoc(),
    sitemap({
      filter: (page) =>
        !page.includes('/checkout') &&
        !page.includes('/keystatic') &&
        !page.includes('/search'),
      serialize: (item) => ({ ...item, lastmod }),
    }),
  ],
  output: 'server',
  adapter: cloudflare({ imageService: 'passthrough' }),
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
  build: {
    inlineStylesheets: 'always',
  },
  vite: {
    ssr: {
      external: ['node:crypto', 'node:fs', 'node:path'],
    },
    optimizeDeps: {
      exclude: ['@keystatic/astro'],
    },
    build: {
      chunkSizeWarningLimit: 3500,
      rollupOptions: {
        onwarn(warning, warn) {
          if (
            warning.code === 'MODULE_LEVEL_DIRECTIVE' &&
            warning.id?.includes('node_modules/@keystar/ui/')
          ) {
            return;
          }

          warn(warning);
        },
      },
    },
  },
});
