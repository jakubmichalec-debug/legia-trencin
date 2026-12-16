export interface ContactInput {
  meno: string;
  kontakt: string;
  sprava: string;
}

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

export const MAX_MESSAGE_LENGTH = 3000;
const MIN_PHONE_DIGITS = 9;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?[\d\s/()-]+$/;

export function isEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim());
}

export function isEmailOrPhone(value: string): boolean {
  const trimmed = value.trim();
  if (EMAIL_PATTERN.test(trimmed)) return true;
  const digits = trimmed.replace(/\D/g, '');
  return PHONE_PATTERN.test(trimmed) && digits.length >= MIN_PHONE_DIGITS;
}

/** Returns a new object with one Slovak message per invalid field; empty when valid. */
export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  if (input.meno.trim().length === 0) errors.meno = 'Zadajte svoje meno.';
  if (!isEmailOrPhone(input.kontakt)) {
    errors.kontakt = 'Zadajte telefón alebo e-mail, aby sme vás vedeli kontaktovať.';
  }
  if (input.sprava.length > MAX_MESSAGE_LENGTH) {
    errors.sprava = `Správa môže mať najviac ${MAX_MESSAGE_LENGTH} znakov.`;
  }
  return errors;
}
