export interface ServiceOption {
  key: string;
  label: string;
}

/** Options of the contact form's "Služba" field, in display order. */
export const SERVICE_OPTIONS: readonly ServiceOption[] = [
  { key: 'pis', label: 'Informačný systém PIS' },
  { key: 'servis', label: 'Servis výpočtovej techniky' },
  { key: 'ekasa', label: 'eKasa a pokladničné systémy' },
  { key: 'siete', label: 'Počítačové siete a Wi-Fi' },
  { key: 'kamery', label: 'Kamerové a zabezpečovacie systémy' },
  { key: 'kancelarska-technika', label: 'Kancelárska technika a ústredne' },
  { key: 'mail', label: 'Mailové riešenia' },
  { key: 'prenajom', label: 'Prenájom techniky' },
  { key: 'balik-firma', label: 'Balík pre firmu' },
  { key: 'balik-prevadzka', label: 'Balík pre prevádzku' },
  { key: 'ine', label: 'Iné' },
] as const;

const KNOWN_KEYS = new Set(SERVICE_OPTIONS.map((o) => o.key));

export function isServiceKey(value: string | null | undefined): value is string {
  return typeof value === 'string' && KNOWN_KEYS.has(value);
}

/** Reads ?sluzba= from a query string; returns null unless it names a known service. */
export function serviceFromQuery(search: string): string | null {
  const value = new URLSearchParams(search).get('sluzba');
  return isServiceKey(value) ? value : null;
}
