import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/hooks/queryKeys';
import { getHolidays, getUpcomingHolidays } from '@/services/holiday.service';

export function useHolidays() {
  return useQuery({
    queryKey: queryKeys.holidays.list(),
    queryFn: getHolidays,
    staleTime: 60 * 60 * 1000,
  });
}

export function useUpcomingHolidays(fromDate: string, limit = 5) {
  return useQuery({
    queryKey: queryKeys.holidays.upcoming(fromDate, limit),
    queryFn: () => getUpcomingHolidays(fromDate, limit),
    staleTime: 60 * 60 * 1000,
  });
}
