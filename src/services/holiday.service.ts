import holidaysSeed from '@/data/holidays.json';
import { apiRequest } from '@/services/api';
import type { Holiday } from '@/types';

const holidays: Holiday[] = holidaysSeed as Holiday[];

export function getHolidays(): Promise<Holiday[]> {
  return apiRequest(() => [...holidays].sort((a, b) => (a.date < b.date ? -1 : 1)));
}

/** Holidays on or after `fromDate`, limited to the next `limit` entries. */
export function getUpcomingHolidays(
  fromDate: string,
  limit = 5
): Promise<Holiday[]> {
  return apiRequest(() =>
    holidays
      .filter((h) => h.date >= fromDate)
      .sort((a, b) => (a.date < b.date ? -1 : 1))
      .slice(0, limit)
  );
}
