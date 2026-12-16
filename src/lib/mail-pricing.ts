/**
 * Legia E-mail billing, as published on the original legia.sk:
 * paying for 3 months costs 3 × the monthly price; paying for 12 months costs
 * 10 × the monthly price, so two months are free.
 */
export type BillingPeriod = 'quarter' | 'year';

export interface PlanPrice {
  totalCents: number;
  /** Effective price per month, rounded to whole cents. */
  perMonthCents: number;
  freeMonths: number;
}

const BILLING = {
  quarter: { months: 3, paidMonths: 3 },
  year: { months: 12, paidMonths: 10 },
} as const;

export function planPrice(monthlyEuros: number, period: BillingPeriod): PlanPrice {
  if (!Number.isFinite(monthlyEuros) || monthlyEuros <= 0) {
    throw new RangeError(`Monthly price must be a positive number, got ${monthlyEuros}`);
  }
  const { months, paidMonths } = BILLING[period];
  const monthlyCents = Math.round(monthlyEuros * 100);
  const totalCents = monthlyCents * paidMonths;
  return {
    totalCents,
    perMonthCents: Math.round(totalCents / months),
    freeMonths: months - paidMonths,
  };
}
