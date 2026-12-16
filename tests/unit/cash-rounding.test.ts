import { describe, it, expect } from 'vitest';
import { parseEuroToCents, roundCashCents, formatEuro, MAX_AMOUNT_CENTS } from '../../src/lib/cash-rounding';

describe('roundCashCents', () => {
  it.each([
    [1000, 1000],
    [1001, 1000],
    [1002, 1000],
    [1003, 1005],
    [1004, 1005],
    [1005, 1005],
    [1006, 1005],
    [1007, 1005],
    [1008, 1010],
    [1009, 1010],
    [1, 0],
    [3, 5],
  ])('rounds %i cents to %i cents', (input, expected) => {
    expect(roundCashCents(input)).toBe(expected);
  });

  it('rejects negative and fractional amounts', () => {
    expect(() => roundCashCents(-5)).toThrow(RangeError);
    expect(() => roundCashCents(10.5)).toThrow(RangeError);
  });
});

describe('parseEuroToCents', () => {
  it.each([
    ['12,34', 1234],
    ['12.34', 1234],
    ['12', 1200],
    ['0,5', 50],
    [' 3,07 € ', 307],
    ['1 234,56', 123456],
  ])('reads "%s" as %i cents', (input, expected) => {
    expect(parseEuroToCents(input)).toBe(expected);
  });

  it.each(['', 'abc', '12,345', '-3', '1,2,3', '12,3a'])('returns null for "%s"', (input) => {
    expect(parseEuroToCents(input)).toBeNull();
  });

  it('returns null above the maximum amount', () => {
    expect(parseEuroToCents(String(MAX_AMOUNT_CENTS / 100 + 1))).toBeNull();
  });
});

describe('formatEuro', () => {
  it('formats cents in Slovak style', () => {
    expect(formatEuro(1235).replace(/\s/g, ' ')).toBe('12,35 €');
    expect(formatEuro(0).replace(/\s/g, ' ')).toBe('0,00 €');
  });
});
