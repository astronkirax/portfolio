import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://astronkirax.github.io',
  base: '/profile',
  integrations: [sitemap()],
  output: 'static',
});
