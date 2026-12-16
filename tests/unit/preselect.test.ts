import { describe, expect, test } from 'vitest';
import { serviceFromQuery, SERVICE_OPTIONS } from '../../src/lib/preselect';

describe('serviceFromQuery', () => {
  test('returns a known service key from ?sluzba=', () => {
    expect(serviceFromQuery('?sluzba=pis')).toBe('pis');
  });

  test('ignores unknown keys so the form is never pre-filled with junk', () => {
    expect(serviceFromQuery('?sluzba=<script>')).toBeNull();
    expect(serviceFromQuery('?sluzba=neexistuje')).toBeNull();
  });

  test('returns null when no service is given', () => {
    expect(serviceFromQuery('')).toBeNull();
  });

  test('offers every option the design lists, with "Iné" last', () => {
    expect(SERVICE_OPTIONS.map((o) => o.key)).toEqual([
      'pis', 'servis', 'ekasa', 'siete', 'kamery', 'kancelarska-technika',
      'mail', 'prenajom', 'balik-firma', 'balik-prevadzka', 'ine',
    ]);
  });
});
