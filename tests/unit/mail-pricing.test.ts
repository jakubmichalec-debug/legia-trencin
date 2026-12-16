import { describe, it, expect } from 'vitest';
import { planPrice } from '../../src/lib/mail-pricing';

describe('planPrice', () => {
  it('bills three months at the monthly price', () => {
    expect(planPrice(8.8, 'quarter')).toEqual({ totalCents: 2640, perMonthCents: 880, freeMonths: 0 });
  });

  it('bills a year at ten times the monthly price (two months free)', () => {
    expect(planPrice(8.8, 'year')).toEqual({ totalCents: 8800, perMonthCents: 733, freeMonths: 2 });
    expect(planPrice(12.5, 'year')).toEqual({ totalCents: 12500, perMonthCents: 1042, freeMonths: 2 });
  });

  it('rejects a price that is not positive', () => {
    expect(() => planPrice(0, 'year')).toThrow(RangeError);
    expect(() => planPrice(Number.NaN, 'quarter')).toThrow(RangeError);
  });
});
