import { describe, it, expect } from 'vitest';
import { recommend, isComplete, NEEDS, AUDIENCES, URGENCIES, type GuideAnswers } from '../../src/lib/guide';
import { isServiceKey } from '../../src/lib/preselect';

const answers = (over: Partial<GuideAnswers>): GuideAnswers => ({
  audience: 'firma',
  needs: ['pis'],
  urgency: 'mesiac',
  ...over,
});

describe('isComplete', () => {
  it('is false until every step has an answer', () => {
    expect(isComplete({ audience: null, needs: [], urgency: null })).toBe(false);
    expect(isComplete({ audience: 'firma', needs: [], urgency: 'mesiac' })).toBe(false);
    expect(isComplete({ audience: 'firma', needs: ['pis'], urgency: null })).toBe(false);
    expect(isComplete(answers({}))).toBe(true);
  });
});

describe('recommend', () => {
  it('recommends the business package when a firm picks two of its parts', () => {
    const result = recommend(answers({ audience: 'firma', needs: ['pis', 'tlac'] }));
    expect(result.packageKey).toBe('balik-firma');
    expect(result.formService).toBe('balik-firma');
  });

  it('recommends the shop package when a shop picks two of its parts', () => {
    const result = recommend(answers({ audience: 'prevadzka', needs: ['ekasa', 'kamery', 'mail'] }));
    expect(result.packageKey).toBe('balik-prevadzka');
  });

  it('does not recommend a package for only one matching need', () => {
    const result = recommend(answers({ audience: 'prevadzka', needs: ['ekasa'] }));
    expect(result.packageKey).toBeNull();
    expect(result.formService).toBe('ekasa');
  });

  it('does not recommend a package when the audience does not match it', () => {
    const result = recommend(answers({ audience: 'organizacia', needs: ['pis', 'servis', 'mail'] }));
    expect(result.packageKey).toBeNull();
    expect(result.formService).toBe('pis');
  });

  it('lists each chosen need as a service with a page link, in the order of the options', () => {
    const result = recommend(answers({ needs: ['mail', 'kamery'] }));
    expect(result.services.map((s) => s.href)).toEqual(['/zabezpecovacie-systemy', '/mailove-riesenia']);
  });

  it('asks for a call when something is broken and urgent', () => {
    expect(recommend(answers({ urgency: 'surne' })).primary).toBe('call');
    expect(recommend(answers({ urgency: 'zistujem' })).primary).toBe('form');
  });

  it('writes a readable summary for the contact form message', () => {
    const result = recommend(answers({ audience: 'prevadzka', needs: ['ekasa', 'siete'], urgency: 'mesiac' }));
    expect(result.summary).toContain('Obchod, kaviareň, salón');
    expect(result.summary).toContain('Pokladnica eKasa, Sieť a Wi-Fi');
    expect(result.summary).toContain('Do mesiaca');
  });

  it('only ever pre-selects services the contact form knows', () => {
    for (const need of NEEDS) {
      expect(isServiceKey(recommend(answers({ needs: [need.key] })).formService)).toBe(true);
    }
  });

  it('throws when called with incomplete answers', () => {
    expect(() => recommend({ audience: 'firma', needs: [], urgency: 'mesiac' })).toThrow();
  });

  it('exposes three audiences and three urgencies', () => {
    expect(AUDIENCES).toHaveLength(3);
    expect(URGENCIES).toHaveLength(3);
  });
});
