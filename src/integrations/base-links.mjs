// After the build, prefix root-relative links in every HTML page with the base folder.
// Only does work when the site is built into a folder (GitHub Pages preview).
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { prefixRootLinks } from '../lib/base-path.mjs';

/** @param {string} dir @returns {Promise<string[]>} */
async function htmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((e) => {
      const full = join(dir, e.name);
      if (e.isDirectory()) return htmlFiles(full);
      return Promise.resolve(e.name.endsWith('.html') ? [full] : []);
    }),
  );
  return nested.flat();
}

/** @returns {import('astro').AstroIntegration} */
export default function baseLinks() {
  let base = '/';
  return {
    name: 'legia:base-links',
    hooks: {
      'astro:config:done': ({ config }) => {
        base = config.base;
      },
      'astro:build:done': async ({ dir, logger }) => {
        if (base === '/' || base === '') return;
        const files = await htmlFiles(fileURLToPath(dir));
        await Promise.all(
          files.map(async (file) => {
            const html = await readFile(file, 'utf8');
            const next = prefixRootLinks(html, base);
            if (next !== html) await writeFile(file, next, 'utf8');
          }),
        );
        logger.info(`Prefixed links with ${base} in ${files.length} pages`);
      },
    },
  };
}
