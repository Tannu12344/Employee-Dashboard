import leaveSeed from '@/data/leaveRequests.json';
import { apiRequest, paginate, ApiError, type PaginatedResult } from '@/services/api';
import type { LeaveRequest, LeaveStatus, LeaveType } from '@/types';

let leaveRequests: LeaveRequest[] = leaveSeed as LeaveRequest[];

export interface LeaveListParams {
  employeeId?: string;
  status?: LeaveStatus;
  type?: LeaveType;
  /** Matches against reason text or leave type label. */
  search?: string;
  from?: string; // ISO date — requests starting on/after this date
  to?: string; // ISO date — requests starting on/before this date
  page?: number;
  pageSize?: number;
}

export function getLeaveRequests(
  params: LeaveListParams = {}
): Promise<PaginatedResult<LeaveRequest>> {
  const { employeeId, status, type, search = '', from, to, page = 1, pageSize = 10 } = params;

  return apiRequest(() => {
    let result = leaveRequests;

    if (employeeId) result = result.filter((lv) => lv.employeeId === employeeId);
    if (status) result = result.filter((lv) => lv.status === status);
    if (type) result = result.filter((lv) => lv.type === type);
    if (from) result = result.filter((lv) => lv.startDate >= from);
    if (to) result = result.filter((lv) => lv.startDate <= to);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter(
        (lv) => lv.reason.toLowerCase().includes(q) || lv.type.toLowerCase().includes(q)
      );
    }

    result = [...result].sort((a, b) => (a.appliedOn < b.appliedOn ? 1 : -1));

    return paginate(result, page, pageSize);
  });
}

export function getLeaveRequestById(id: string): Promise<LeaveRequest> {
  return apiRequest(() => {
    const found = leaveRequests.find((lv) => lv.id === id);
    if (!found) throw new ApiError(`Leave request ${id} not found`, 404);
    return found;
  });
}

export interface LeaveBalance {
  employeeId: string;
  annualUsed: number;
  annualRemaining: number;
  sickUsed: number;
  pendingCount: number;
}

const ANNUAL_ALLOWANCE = 20;

export function getLeaveBalance(employeeId: string): Promise<LeaveBalance> {
  return apiRequest(() => {
    const own = leaveRequests.filter(
      (lv) => lv.employeeId === employeeId && lv.status === 'approved'
    );
    const annualUsed = own
      .filter((lv) => lv.type === 'annual')
      .reduce((sum, lv) => sum + lv.days, 0);
    const sickUsed = own
      .filter((lv) => lv.type === 'sick')
      .reduce((sum, lv) => sum + lv.days, 0);
    const pendingCount = leaveRequests.filter(
      (lv) => lv.employeeId === employeeId && lv.status === 'pending'
    ).length;

    return {
      employeeId,
      annualUsed,
      annualRemaining: Math.max(0, ANNUAL_ALLOWANCE - annualUsed),
      sickUsed,
      pendingCount,
    };
  });
}

export type CreateLeaveRequestInput = Omit<
  LeaveRequest,
  'id' | 'status' | 'reviewedBy' | 'reviewedOn' | 'appliedOn'
>;

export function createLeaveRequest(
  input: CreateLeaveRequestInput
): Promise<LeaveRequest> {
  return apiRequest(() => {
    const newRequest: LeaveRequest = {
      ...input,
      id: `lv-${Date.now()}`,
      status: 'pending',
      appliedOn: new Date().toISOString().slice(0, 10),
      reviewedBy: null,
      reviewedOn: null,
    };
    leaveRequests = [newRequest, ...leaveRequests];
    return newRequest;
  });
}

export function updateLeaveStatus(
  id: string,
  status: Extract<LeaveStatus, 'approved' | 'rejected' | 'cancelled'>,
  reviewedBy = 'emp-001'
): Promise<LeaveRequest> {
  return apiRequest(() => {
    const index = leaveRequests.findIndex((lv) => lv.id === id);
    if (index === -1) throw new ApiError(`Leave request ${id} not found`, 404);

    const updated: LeaveRequest = {
      ...leaveRequests[index],
      status,
      reviewedBy,
      reviewedOn: new Date().toISOString().slice(0, 10),
    };
    leaveRequests = [
      ...leaveRequests.slice(0, index),
      updated,
      ...leaveRequests.slice(index + 1),
    ];
    return updated;
  });
}

export interface LeaveTypeDistribution {
  type: LeaveType;
  count: number;
}

/** Org-wide count of approved leave days by type, for the dashboard pie chart. */
export function getLeaveTypeDistribution(): Promise<LeaveTypeDistribution[]> {
  return apiRequest(() => {
    const counts = new Map<LeaveType, number>();
    for (const lv of leaveRequests) {
      if (lv.status !== 'approved') continue;
      counts.set(lv.type, (counts.get(lv.type) ?? 0) + lv.days);
    }
    return Array.from(counts.entries()).map(([type, count]) => ({ type, count }));
  });
}
