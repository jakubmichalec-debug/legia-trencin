/**
 * The visitor's cookie choice, kept in localStorage. Analytics loads only after "granted".
 * The choice expires after CONSENT_MAX_AGE_DAYS, then the bar asks again.
 */
export type ConsentChoice = 'granted' | 'denied';

export const CONSENT_KEY = 'legia-cookies';
export const CONSENT_MAX_AGE_DAYS = 180;
const DAY_MS = 24 * 60 * 60 * 1000;

export function serializeConsent(choice: ConsentChoice, now: Date): string {
  return JSON.stringify({ choice, at: now.toISOString() });
}

export function readConsent(raw: string | null, now: Date): ConsentChoice | null {
  if (!raw) return null;
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }
  if (typeof parsed !== 'object' || parsed === null) return null;
  const { choice, at } = parsed as { choice?: unknown; at?: unknown };
  if (choice !== 'granted' && choice !== 'denied') return null;
  if (typeof at !== 'string') return null;
  const savedAt = Date.parse(at);
  if (Number.isNaN(savedAt)) return null;
  const age = now.getTime() - savedAt;
  if (age < 0 || age > CONSENT_MAX_AGE_DAYS * DAY_MS) return null;
  return choice;
}

/** A Google Analytics 4 measurement ID, e.g. G-AB12CD34EF. */
export function isMeasurementId(value: string): boolean {
  return /^G-[A-Z0-9]{4,20}$/.test(value);
}
