import { describe, expect, test } from 'vitest';
import { yearsSince } from '../../src/lib/years';

describe('yearsSince', () => {
  test('counts full years from the founding year to the given date', () => {
    expect(yearsSince(1991, new Date('2026-12-14'))).toBe(35);
  });

  test('never returns a negative number for a future year', () => {
    expect(yearsSince(2030, new Date('2026-01-01'))).toBe(0);
  });
});
