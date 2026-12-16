import { describe, it, expect } from 'vitest';
import { buildSubmission, isAccessKey, isSuccess } from '../../src/lib/web3forms';

const KEY = '8f2b6c1e-3d4a-4b5c-9e7f-0a1b2c3d4e5f';
const base = { meno: '  Ján Novák ', kontakt: '0905 123 456', sluzba: 'kamery', sprava: 'Potrebujeme 4 kamery.', botcheck: '', page: '/zabezpecovacie-systemy' };

describe('isAccessKey', () => {
  it('accepts a Web3Forms access key (UUID)', () => {
    expect(isAccessKey(KEY)).toBe(true);
    expect(isAccessKey(KEY.toUpperCase())).toBe(true);
  });

  it('rejects anything else', () => {
    for (const bad of ['', 'abc', `${KEY} `, '8f2b6c1e3d4a4b5c9e7f0a1b2c3d4e5f', '"><script>']) {
      expect(isAccessKey(bad)).toBe(false);
    }
  });
});

describe('buildSubmission', () => {
  it('turns the form into a readable e-mail with the service in the subject', () => {
    expect(buildSubmission(base, KEY)).toEqual({
      access_key: KEY,
      subject: 'Dopyt z webu – Kamerové a zabezpečovacie systémy',
      from_name: 'Web LEGIA a.s.',
      Meno: 'Ján Novák',
      'Telefón alebo e-mail': '0905 123 456',
      Služba: 'Kamerové a zabezpečovacie systémy',
      Správa: 'Potrebujeme 4 kamery.',
      Stránka: '/zabezpecovacie-systemy',
    });
  });

  it('sets the reply address when the visitor left an e-mail', () => {
    const result = buildSubmission({ ...base, kontakt: ' jan@firma.sk ' }, KEY);
    expect(result.email).toBe('jan@firma.sk');
    expect(result['Telefón alebo e-mail']).toBe('jan@firma.sk');
  });

  it('fills in sensible text when service and message are empty', () => {
    const result = buildSubmission({ ...base, sluzba: '', sprava: '   ' }, KEY);
    expect(result.subject).toBe('Dopyt z webu');
    expect(result.Služba).toBe('nevybraná');
    expect(result.Správa).toBe('(bez správy)');
  });

  it('ignores an unknown service key', () => {
    expect(buildSubmission({ ...base, sluzba: 'hack<b>' }, KEY).Služba).toBe('nevybraná');
  });

  it('passes the bot trap on only when a bot filled it', () => {
    expect(buildSubmission(base, KEY)).not.toHaveProperty('botcheck');
    expect(buildSubmission({ ...base, botcheck: 'http://spam' }, KEY).botcheck).toBe('http://spam');
  });

  it('does not change the input', () => {
    const input = { ...base };
    buildSubmission(input, KEY);
    expect(input).toEqual(base);
  });
});

describe('isSuccess', () => {
  it('is true only for an OK response that reports success', () => {
    expect(isSuccess(200, { success: true, message: 'Email sent successfully!' })).toBe(true);
    expect(isSuccess(200, { success: false })).toBe(false);
    expect(isSuccess(400, { success: true })).toBe(false);
    expect(isSuccess(200, null)).toBe(false);
    expect(isSuccess(200, 'ok')).toBe(false);
  });
});
