import type { AttendanceListParams } from '@/services/attendance.service';
import type { AttendanceLogParams } from '@/services/attendance.service';
import type { EmployeeListParams } from '@/services/employee.service';
import type { LeaveListParams } from '@/services/leave.service';
import type { AnnouncementListParams } from '@/services/announcement.service';

/**
 * Query keys as factory functions rather than inline arrays. This keeps
 * `queryClient.invalidateQueries` calls typo-proof and makes it obvious
 * which params participate in cache identity.
 */
export const queryKeys = {
  employees: {
    all: ['employees'] as const,
    lists: () => [...queryKeys.employees.all, 'list'] as const,
    list: (params: EmployeeListParams) =>
      [...queryKeys.employees.lists(), params] as const,
    details: () => [...queryKeys.employees.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.employees.details(), id] as const,
    departments: () => [...queryKeys.employees.all, 'departments'] as const,
    departmentDistribution: () =>
      [...queryKeys.employees.all, 'department-distribution'] as const,
    upcomingBirthdays: (fromDate: string, withinDays: number) =>
      [...queryKeys.employees.all, 'upcoming-birthdays', fromDate, withinDays] as const,
  },
  attendance: {
    all: ['attendance'] as const,
    lists: () => [...queryKeys.attendance.all, 'list'] as const,
    list: (params: AttendanceListParams) =>
      [...queryKeys.attendance.lists(), params] as const,
    summary: (employeeId: string) =>
      [...queryKeys.attendance.all, 'summary', employeeId] as const,
    today: () => [...queryKeys.attendance.all, 'today'] as const,
    trend: (days: number) => [...queryKeys.attendance.all, 'trend', days] as const,
    log: (params: AttendanceLogParams) =>
      [...queryKeys.attendance.all, 'log', params] as const,
  },
  leave: {
    all: ['leave'] as const,
    lists: () => [...queryKeys.leave.all, 'list'] as const,
    list: (params: LeaveListParams) =>
      [...queryKeys.leave.lists(), params] as const,
    detail: (id: string) => [...queryKeys.leave.all, 'detail', id] as const,
    balance: (employeeId: string) =>
      [...queryKeys.leave.all, 'balance', employeeId] as const,
    typeDistribution: () => [...queryKeys.leave.all, 'type-distribution'] as const,
  },
  announcements: {
    all: ['announcements'] as const,
    lists: () => [...queryKeys.announcements.all, 'list'] as const,
    list: (params: AnnouncementListParams) =>
      [...queryKeys.announcements.lists(), params] as const,
  },
  notifications: {
    all: ['notifications'] as const,
    list: () => [...queryKeys.notifications.all, 'list'] as const,
    unreadCount: () => [...queryKeys.notifications.all, 'unread-count'] as const,
  },
  holidays: {
    all: ['holidays'] as const,
    list: () => [...queryKeys.holidays.all, 'list'] as const,
    upcoming: (fromDate: string, limit: number) =>
      [...queryKeys.holidays.all, 'upcoming', fromDate, limit] as const,
  },
};
