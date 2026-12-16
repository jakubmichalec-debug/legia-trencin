/**
 * Slovak cash rounding (since 1 July 2022): a cash payment is rounded to the nearest
 * five cents. Endings 1–2 go down to 0, 3–4 up to 5, 6–7 down to 5, 8–9 up to 10.
 * Card payments are not rounded.
 */

/** Largest amount the calculator accepts: 1 000 000 €. */
export const MAX_AMOUNT_CENTS = 100_000_000;
const ROUNDING_STEP_CENTS = 5;

export function roundCashCents(cents: number): number {
  if (!Number.isInteger(cents) || cents < 0) {
    throw new RangeError(`Amount must be a whole, non-negative number of cents, got ${cents}`);
  }
  return Math.round(cents / ROUNDING_STEP_CENTS) * ROUNDING_STEP_CENTS;
}

const AMOUNT_PATTERN = /^(\d+)(?:[.,](\d{1,2}))?$/;

/** Reads "12,34", "12.34", "1 234,56 €" or "12" as cents. Returns null for anything else. */
export function parseEuroToCents(input: string): number | null {
  const cleaned = input.replace(/€/g, '').replace(/\s/g, '');
  const match = AMOUNT_PATTERN.exec(cleaned);
  if (!match) return null;
  const euros = Number(match[1]);
  const cents = Number((match[2] ?? '0').padEnd(2, '0'));
  const total = euros * 100 + cents;
  return total <= MAX_AMOUNT_CENTS ? total : null;
}

const euroFormat = new Intl.NumberFormat('sk-SK', { style: 'currency', currency: 'EUR' });

export function formatEuro(cents: number): string {
  return euroFormat.format(cents / 100);
}
