import { isMeasurementId } from '../lib/consent';

/**
 * Google Analytics 4 measurement ID from PUBLIC_GA_ID (e.g. G-AB12CD34EF).
 * Empty = no analytics and no cookie bar. A malformed ID stops the build.
 */
const raw = (import.meta.env.PUBLIC_GA_ID ?? '').trim();
if (raw && !isMeasurementId(raw)) {
  throw new Error(`PUBLIC_GA_ID "${raw}" is not a Google Analytics 4 measurement ID (expected G-XXXXXXXXXX).`);
}
export const gaId: string = raw;
