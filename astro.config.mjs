// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { redirects } from './src/data/redirects.mjs';
import baseLinks from './src/integrations/base-links.mjs';
import { withBase } from './src/lib/base-path.mjs';

// The live site is www.legia.sk at the domain root. The GitHub Pages preview sets
// SITE_URL and BASE_PATH (see .github/workflows/deploy.yml).
const site = process.env.SITE_URL || 'https://www.legia.sk';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  redirects: Object.fromEntries(Object.entries(redirects).map(([from, to]) => [from, withBase(to, base)])),
  integrations: [sitemap(), baseLinks()],
  build: { inlineStylesheets: 'auto' },
});
