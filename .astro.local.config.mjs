import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import config from './astro.config.mjs';

export default defineConfig({
  ...config,
  adapter: cloudflare({
    imageService: 'passthrough',
    platformProxy: { enabled: false },
  }),
  server: {
    ...config.server,
    host: '127.0.0.1',
  },
});
