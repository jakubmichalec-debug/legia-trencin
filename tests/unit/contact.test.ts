import { describe, expect, test } from 'vitest';
import { validateContact, isEmailOrPhone } from '../../src/lib/contact';

describe('isEmailOrPhone', () => {
  test.each([
    'jan.novak@firma.sk',
    '+421 32 652 12 85',
    '0905 123 456',
    '0905123456',
  ])('accepts %s', (value) => {
    expect(isEmailOrPhone(value)).toBe(true);
  });

  test.each(['', 'jan', '123', 'jan@', '@firma.sk', '+421 abc'])('rejects "%s"', (value) => {
    expect(isEmailOrPhone(value)).toBe(false);
  });
});

describe('validateContact', () => {
  test('returns no errors for a complete enquiry', () => {
    const errors = validateContact({ meno: 'Ján Novák', kontakt: '0905 123 456', sprava: '' });
    expect(errors).toEqual({});
  });

  test('requires a name and a phone or e-mail, in Slovak', () => {
    const errors = validateContact({ meno: '  ', kontakt: 'xyz', sprava: '' });
    expect(errors.meno).toBe('Zadajte svoje meno.');
    expect(errors.kontakt).toBe('Zadajte telefón alebo e-mail, aby sme vás vedeli kontaktovať.');
  });

  test('limits the message length', () => {
    const errors = validateContact({ meno: 'Ján', kontakt: 'jan@firma.sk', sprava: 'a'.repeat(3001) });
    expect(errors.sprava).toBe('Správa môže mať najviac 3000 znakov.');
  });
});
