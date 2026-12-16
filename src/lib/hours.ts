/** Office hours in Trenčín: Monday to Friday, 7:30–16:00 (see company.hours). Public holidays are not modelled. */
export const OPENING = { days: [1, 2, 3, 4, 5], from: 7 * 60 + 30, to: 16 * 60 } as const;
const TIME_ZONE = 'Europe/Bratislava';
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/** Whether the office is open at the given moment, judged by local time in Slovakia. */
export function isOpenAt(date: Date): boolean {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: TIME_ZONE, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  const day = WEEKDAYS.indexOf(get('weekday'));
  const minutes = Number(get('hour')) * 60 + Number(get('minute'));
  return (OPENING.days as readonly number[]).includes(day) && minutes >= OPENING.from && minutes < OPENING.to;
}
