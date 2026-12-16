/** Whole years between a founding year and a date (never negative). */
export function yearsSince(foundedYear: number, today: Date = new Date()): number {
  return Math.max(0, today.getFullYear() - foundedYear);
}
