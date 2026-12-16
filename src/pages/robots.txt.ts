import type { APIRoute } from 'astro';
import { withBase } from '../lib/base-path.mjs';

/** Preview builds (PUBLIC_NOINDEX=true) ask search engines to stay away. */
export const GET: APIRoute = ({ site }) => {
  const noindex = import.meta.env.PUBLIC_NOINDEX === 'true';
  const sitemap = new URL(withBase('/sitemap-index.xml', import.meta.env.BASE_URL), site).href;
  const body = noindex
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
