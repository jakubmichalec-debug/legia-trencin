import { describe, it, expect } from 'vitest';
import { readConsent, serializeConsent, isMeasurementId, CONSENT_MAX_AGE_DAYS } from '../../src/lib/consent';

const NOW = new Date('2026-12-16T10:00:00Z');
const daysAgo = (days: number) => new Date(NOW.getTime() - days * 24 * 60 * 60 * 1000);

describe('consent storage', () => {
  it('reads back a saved choice', () => {
    expect(readConsent(serializeConsent('granted', NOW), NOW)).toBe('granted');
    expect(readConsent(serializeConsent('denied', NOW), NOW)).toBe('denied');
  });

  it('returns null when nothing is stored yet', () => {
    expect(readConsent(null, NOW)).toBeNull();
  });

  it('asks again once the choice is older than the maximum age', () => {
    expect(readConsent(serializeConsent('granted', daysAgo(CONSENT_MAX_AGE_DAYS - 1)), NOW)).toBe('granted');
    expect(readConsent(serializeConsent('granted', daysAgo(CONSENT_MAX_AGE_DAYS + 1)), NOW)).toBeNull();
  });

  it('ignores broken or tampered values', () => {
    expect(readConsent('not json', NOW)).toBeNull();
    expect(readConsent('{"choice":"maybe","at":"2026-12-01T00:00:00Z"}', NOW)).toBeNull();
    expect(readConsent('{"choice":"granted","at":"yesterday"}', NOW)).toBeNull();
    expect(readConsent('{"choice":"granted"}', NOW)).toBeNull();
    expect(readConsent('null', NOW)).toBeNull();
  });

  it('treats a date in the future as invalid', () => {
    expect(readConsent(serializeConsent('granted', new Date('2027-06-01T00:00:00Z')), NOW)).toBeNull();
  });
});

describe('isMeasurementId', () => {
  it('accepts Google Analytics 4 measurement IDs', () => {
    expect(isMeasurementId('G-AB12CD34EF')).toBe(true);
  });

  it('rejects anything else', () => {
    for (const bad of ['', 'UA-12345-1', 'G-', 'g-ab12cd34', 'G-AB12"><script>', ' G-AB12CD34']) {
      expect(isMeasurementId(bad)).toBe(false);
    }
  });
});
