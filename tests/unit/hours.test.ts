import { describe, it, expect } from 'vitest';
import { isOpenAt, OPENING } from '../../src/lib/hours';

// Times are UTC. Slovakia is UTC+1 in winter and UTC+2 in summer.
describe('isOpenAt', () => {
  it('is open on a weekday morning in Trenčín', () => {
    expect(isOpenAt(new Date('2026-12-14T09:00:00Z'))).toBe(true); // Mon 10:00 CET
  });

  it('opens at 7:30 and closes at 16:00 local time', () => {
    expect(isOpenAt(new Date('2026-12-14T06:29:00Z'))).toBe(false); // 7:29 CET
    expect(isOpenAt(new Date('2026-12-14T06:30:00Z'))).toBe(true); // 7:30 CET
    expect(isOpenAt(new Date('2026-12-14T14:59:00Z'))).toBe(true); // 15:59 CET
    expect(isOpenAt(new Date('2026-12-14T15:00:00Z'))).toBe(false); // 16:00 CET
  });

  it('follows summer time', () => {
    expect(isOpenAt(new Date('2026-07-06T05:45:00Z'))).toBe(true); // Mon 7:45 CEST
    expect(isOpenAt(new Date('2026-07-06T14:15:00Z'))).toBe(false); // Mon 16:15 CEST
  });

  it('is closed at weekends', () => {
    expect(isOpenAt(new Date('2026-12-12T09:00:00Z'))).toBe(false); // Saturday
    expect(isOpenAt(new Date('2026-12-13T09:00:00Z'))).toBe(false); // Sunday
  });

  it('describes the same hours as the company data', () => {
    expect(OPENING).toEqual({ days: [1, 2, 3, 4, 5], from: 7 * 60 + 30, to: 16 * 60 });
  });
});
