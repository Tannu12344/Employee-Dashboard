import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { queryKeys } from '@/hooks/queryKeys';
import {
  clockIn,
  getAttendance,
  getAttendanceSummary,
  getAttendanceTrend,
  getTodayOverview,
  type AttendanceListParams,
} from '@/services/attendance.service';

export function useAttendance(params: AttendanceListParams = {}) {
  return useQuery({
    queryKey: queryKeys.attendance.list(params),
    queryFn: () => getAttendance(params),
    placeholderData: keepPreviousData,
  });
}

export function useAttendanceSummary(employeeId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.attendance.summary(employeeId ?? ''),
    queryFn: () => getAttendanceSummary(employeeId as string),
    enabled: Boolean(employeeId),
  });
}

export function useTodayOverview() {
  return useQuery({
    queryKey: queryKeys.attendance.today(),
    queryFn: getTodayOverview,
    staleTime: 60 * 1000,
  });
}

export function useClockIn() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (employeeId: string) => clockIn(employeeId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.attendance.all });
    },
  });
}

export function useAttendanceTrend(days = 14) {
  return useQuery({
    queryKey: queryKeys.attendance.trend(days),
    queryFn: () => getAttendanceTrend(days),
    staleTime: 5 * 60 * 1000,
  });
}
