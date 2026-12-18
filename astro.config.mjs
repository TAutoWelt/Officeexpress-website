// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Defaults build the real site for officeexpress.com.mk.
// The GitHub Pages preview sets SITE_URL and BASE_PATH (see .github/workflows/pages.yml).
export default defineConfig({
  site: process.env.SITE_URL || 'https://officeexpress.com.mk',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
