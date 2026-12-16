// Base-folder helpers. The site normally lives at the domain root, but the GitHub Pages
// preview serves it from a folder (e.g. /legia-trencin/). Plain JS so astro.config.mjs can use it.

/** @param {string} base */
function normalizeBase(base) {
  const trimmed = base.replace(/\/+$/, '');
  return trimmed === '' ? '' : trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
}

/**
 * Prefix a root-relative path ("/servis") with the base folder. Anchors, absolute,
 * protocol-relative and already-prefixed links are returned unchanged.
 * @param {string} path
 * @param {string} base
 * @returns {string}
 */
export function withBase(path, base) {
  const prefix = normalizeBase(base);
  if (!prefix || !path.startsWith('/') || path.startsWith('//')) return path;
  if (path === prefix || path.startsWith(`${prefix}/`) || path.startsWith(`${prefix}#`) || path.startsWith(`${prefix}?`)) {
    return path;
  }
  return path === '/' ? `${prefix}/` : `${prefix}${path}`;
}

const LINK_ATTR = /(\s(?:href|src|action)=)(["'])(\/[^"']*)\2/g;
const META_REFRESH = /(content=["']\d+;\s*url=)(\/[^"']*)/gi;

/**
 * Prefix every root-relative href, src, action and meta-refresh target in an HTML string.
 * @param {string} html
 * @param {string} base
 * @returns {string}
 */
export function prefixRootLinks(html, base) {
  if (!normalizeBase(base)) return html;
  return html
    .replace(LINK_ATTR, (_, attr, quote, url) => `${attr}${quote}${withBase(url, base)}${quote}`)
    .replace(META_REFRESH, (_, start, url) => `${start}${withBase(url, base)}`);
}
