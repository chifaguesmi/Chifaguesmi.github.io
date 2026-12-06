import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// User site: https://chifaguesmi.github.io/  (repository name: Chifaguesmi.github.io)
// For a project site (https://user.github.io/repo/) set base: '/repo/'.
export default defineConfig({
  site: 'https://chifaguesmi.github.io',
  base: '/',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
  devToolbar: { enabled: false },
});
