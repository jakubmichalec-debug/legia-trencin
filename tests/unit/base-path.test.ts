import { describe, it, expect } from 'vitest';
import { withBase, prefixRootLinks } from '../../src/lib/base-path.mjs';

describe('withBase', () => {
  it('leaves paths alone when the site lives at the domain root', () => {
    expect(withBase('/servis', '/')).toBe('/servis');
    expect(withBase('/', '/')).toBe('/');
  });

  it('prefixes root-relative paths with the base folder', () => {
    expect(withBase('/servis', '/legia-trencin')).toBe('/legia-trencin/servis');
    expect(withBase('/#sluzby', '/legia-trencin/')).toBe('/legia-trencin/#sluzby');
    expect(withBase('/', '/legia-trencin')).toBe('/legia-trencin/');
  });

  it('does not touch anchors, absolute, protocol-relative or already-prefixed links', () => {
    const base = '/legia-trencin';
    expect(withBase('#kontakt', base)).toBe('#kontakt');
    expect(withBase('https://legia.sk/x', base)).toBe('https://legia.sk/x');
    expect(withBase('tel:+421326521285', base)).toBe('tel:+421326521285');
    expect(withBase('//cdn.example.com/a.js', base)).toBe('//cdn.example.com/a.js');
    expect(withBase('/legia-trencin/servis', base)).toBe('/legia-trencin/servis');
    expect(withBase('/legia-trencin', base)).toBe('/legia-trencin');
  });

  it('does not mistake a path that only starts like the base for a prefixed one', () => {
    expect(withBase('/legia-trencin-stary', '/legia-trencin')).toBe('/legia-trencin/legia-trencin-stary');
  });
});

describe('prefixRootLinks', () => {
  const base = '/legia-trencin';

  it('rewrites href, src and action attributes and meta refresh targets', () => {
    const html =
      '<a href="/servis">S</a><img src="/favicon.svg"><form action="/kontakt"></form>' +
      '<meta http-equiv="refresh" content="0;url=/o-nas">';
    expect(prefixRootLinks(html, base)).toBe(
      '<a href="/legia-trencin/servis">S</a><img src="/legia-trencin/favicon.svg"><form action="/legia-trencin/kontakt"></form>' +
        '<meta http-equiv="refresh" content="0;url=/legia-trencin/o-nas">',
    );
  });

  it('keeps links that are already prefixed, external or anchors', () => {
    const html = '<a href="/legia-trencin/_astro/a.css"></a><a href="#obsah"></a><a href="https://x.sk/"></a><a href=\'//x.sk\'></a>';
    expect(prefixRootLinks(html, base)).toBe(html);
  });

  it('changes nothing at the domain root', () => {
    const html = '<a href="/servis">S</a>';
    expect(prefixRootLinks(html, '/')).toBe(html);
  });
});
