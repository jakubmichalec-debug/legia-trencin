/**
 * Contact form → Web3Forms (https://web3forms.com), which e-mails each enquiry.
 * The access key is public by design: it only lets someone send to the address it was made for.
 */
import { isEmail } from './contact';
import { SERVICE_OPTIONS } from './preselect';

export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const ACCESS_KEY_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export interface Enquiry {
  meno: string;
  kontakt: string;
  /** Service key from SERVICE_OPTIONS, or empty. */
  sluzba: string;
  sprava: string;
  /** Honeypot: empty for people, filled by bots. */
  botcheck: string;
  /** Path of the page the enquiry was sent from. */
  page: string;
}

export function isAccessKey(value: string): boolean {
  return ACCESS_KEY_PATTERN.test(value);
}

function serviceLabel(key: string): string | null {
  return SERVICE_OPTIONS.find((o) => o.key === key)?.label ?? null;
}

/** The JSON body for Web3Forms. Labels are Slovak so the e-mail reads well. */
export function buildSubmission(enquiry: Enquiry, accessKey: string): Record<string, string> {
  const label = serviceLabel(enquiry.sluzba);
  const contact = enquiry.kontakt.trim();
  const message = enquiry.sprava.trim();
  return {
    access_key: accessKey,
    subject: label ? `Dopyt z webu – ${label}` : 'Dopyt z webu',
    from_name: 'Web LEGIA a.s.',
    ...(isEmail(contact) ? { email: contact } : {}),
    ...(enquiry.botcheck ? { botcheck: enquiry.botcheck } : {}),
    Meno: enquiry.meno.trim(),
    'Telefón alebo e-mail': contact,
    Služba: label ?? 'nevybraná',
    Správa: message || '(bez správy)',
    Stránka: enquiry.page,
  };
}

/** Web3Forms answers 200 with { success: true } when the e-mail was sent. */
export function isSuccess(status: number, body: unknown): boolean {
  if (status < 200 || status >= 300) return false;
  return typeof body === 'object' && body !== null && (body as { success?: unknown }).success === true;
}
