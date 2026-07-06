import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { queryKeys } from '@/hooks/queryKeys';
import {
  createLeaveRequest,
  getLeaveBalance,
  getLeaveRequestById,
  getLeaveRequests,
  getLeaveTypeDistribution,
  updateLeaveStatus,
  type CreateLeaveRequestInput,
  type LeaveListParams,
} from '@/services/leave.service';
import type { LeaveStatus } from '@/types';

export function useLeaveRequests(params: LeaveListParams = {}) {
  return useQuery({
    queryKey: queryKeys.leave.list(params),
    queryFn: () => getLeaveRequests(params),
    placeholderData: keepPreviousData,
  });
}

export function useLeaveRequest(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.leave.detail(id ?? ''),
    queryFn: () => getLeaveRequestById(id as string),
    enabled: Boolean(id),
  });
}

export function useLeaveBalance(employeeId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.leave.balance(employeeId ?? ''),
    queryFn: () => getLeaveBalance(employeeId as string),
    enabled: Boolean(employeeId),
  });
}

export function useCreateLeaveRequest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateLeaveRequestInput) => createLeaveRequest(input),
    onSuccess: (created) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.leave.lists() });
      queryClient.invalidateQueries({
        queryKey: queryKeys.leave.balance(created.employeeId),
      });
    },
  });
}

export function useUpdateLeaveStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      status,
      reviewedBy,
    }: {
      id: string;
      status: Extract<LeaveStatus, 'approved' | 'rejected' | 'cancelled'>;
      reviewedBy?: string;
    }) => updateLeaveStatus(id, status, reviewedBy),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.leave.lists() });
      queryClient.setQueryData(queryKeys.leave.detail(updated.id), updated);
      queryClient.invalidateQueries({
        queryKey: queryKeys.leave.balance(updated.employeeId),
      });
    },
  });
}

export function useLeaveTypeDistribution() {
  return useQuery({
    queryKey: queryKeys.leave.typeDistribution(),
    queryFn: getLeaveTypeDistribution,
    staleTime: 5 * 60 * 1000,
  });
}
