import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { queryKeys } from '@/hooks/queryKeys';
import {
  createEmployee,
  deleteEmployee,
  getDepartmentDistribution,
  getDepartments,
  getEmployeeById,
  getEmployees,
  getUpcomingBirthdays,
  updateEmployee,
  type CreateEmployeeInput,
  type EmployeeListParams,
  type UpdateEmployeeInput,
} from '@/services/employee.service';

export function useEmployees(params: EmployeeListParams = {}) {
  return useQuery({
    queryKey: queryKeys.employees.list(params),
    queryFn: () => getEmployees(params),
    placeholderData: keepPreviousData,
  });
}

export function useEmployee(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.employees.detail(id ?? ''),
    queryFn: () => getEmployeeById(id as string),
    enabled: Boolean(id),
  });
}

export function useDepartments() {
  return useQuery({
    queryKey: queryKeys.employees.departments(),
    queryFn: getDepartments,
    staleTime: 5 * 60 * 1000,
  });
}

export function useCreateEmployee() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateEmployeeInput) => createEmployee(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.employees.lists() });
    },
  });
}

export function useUpdateEmployee() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: UpdateEmployeeInput }) =>
      updateEmployee(id, patch),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.employees.lists() });
      queryClient.setQueryData(queryKeys.employees.detail(updated.id), updated);
    },
  });
}

export function useDeleteEmployee() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteEmployee(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.employees.lists() });
    },
  });
}

export function useDepartmentDistribution() {
  return useQuery({
    queryKey: queryKeys.employees.departmentDistribution(),
    queryFn: getDepartmentDistribution,
    staleTime: 5 * 60 * 1000,
  });
}

export function useUpcomingBirthdays(fromDate: string, withinDays = 30) {
  return useQuery({
    queryKey: queryKeys.employees.upcomingBirthdays(fromDate, withinDays),
    queryFn: () => getUpcomingBirthdays(fromDate, withinDays),
    staleTime: 60 * 60 * 1000,
  });
}
