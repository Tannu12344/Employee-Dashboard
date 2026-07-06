import attendanceSeed from '@/data/attendance.json';
import employeesSeed from '@/data/employees.json';
import { apiRequest, paginate, type PaginatedResult } from '@/services/api';
import type { AttendanceRecord, AttendanceStatus, Employee } from '@/types';

let attendance: AttendanceRecord[] = attendanceSeed as AttendanceRecord[];
const employeeIndex = new Map<string, Employee>(
  (employeesSeed as Employee[]).map((emp) => [emp.id, emp])
);

export interface AttendanceListParams {
  employeeId?: string;
  from?: string; // ISO date, inclusive
  to?: string; // ISO date, inclusive
  status?: AttendanceStatus;
  /** Matches against the record's weekday name, formatted date, or status label. */
  search?: string;
  page?: number;
  pageSize?: number;
}

const STATUS_LABEL: Record<AttendanceStatus, string> = {
  present: 'Present',
  absent: 'Absent',
  late: 'Late',
  'half-day': 'Half day',
  holiday: 'Holiday',
  weekend: 'Weekend',
};

function matchesAttendanceSearch(record: AttendanceRecord, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;

  const date = new Date(`${record.date}T00:00:00`);
  const weekday = date.toLocaleDateString('en-US', { weekday: 'long' });
  const formatted = date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    weekday.toLowerCase().includes(q) ||
    formatted.toLowerCase().includes(q) ||
    record.date.includes(q) ||
    STATUS_LABEL[record.status].toLowerCase().includes(q)
  );
}

export function getAttendance(
  params: AttendanceListParams = {}
): Promise<PaginatedResult<AttendanceRecord>> {
  const { employeeId, from, to, status, search = '', page = 1, pageSize = 30 } = params;

  return apiRequest(() => {
    let result = attendance;

    if (employeeId) {
      result = result.filter((rec) => rec.employeeId === employeeId);
    }
    if (from) {
      result = result.filter((rec) => rec.date >= from);
    }
    if (to) {
      result = result.filter((rec) => rec.date <= to);
    }
    if (status) {
      result = result.filter((rec) => rec.status === status);
    }
    if (search.trim()) {
      result = result.filter((rec) => matchesAttendanceSearch(rec, search));
    }

    result = [...result].sort((a, b) => (a.date < b.date ? 1 : -1));

    return paginate(result, page, pageSize);
  });
}

export interface AttendanceSummary {
  employeeId: string;
  present: number;
  absent: number;
  late: number;
  halfDay: number;
  totalHours: number;
  attendanceRate: number; // 0–100, excludes weekends/holidays from the denominator
}

export function getAttendanceSummary(
  employeeId: string
): Promise<AttendanceSummary> {
  return apiRequest(() => {
    const records = attendance.filter((rec) => rec.employeeId === employeeId);
    const workingDays = records.filter(
      (rec) => rec.status !== 'weekend' && rec.status !== 'holiday'
    );

    const present = workingDays.filter((rec) => rec.status === 'present').length;
    const absent = workingDays.filter((rec) => rec.status === 'absent').length;
    const late = workingDays.filter((rec) => rec.status === 'late').length;
    const halfDay = workingDays.filter((rec) => rec.status === 'half-day').length;
    const totalHours = records.reduce((sum, rec) => sum + rec.hoursWorked, 0);
    const attendanceRate = workingDays.length
      ? Math.round(((present + late + halfDay) / workingDays.length) * 100)
      : 0;

    return { employeeId, present, absent, late, halfDay, totalHours, attendanceRate };
  });
}

export interface TodayOverview {
  date: string;
  present: number;
  absent: number;
  late: number;
  onLeave: number;
  totalEmployees: number;
}

/** Powers the Dashboard's "today at a glance" stat cards. */
export function getTodayOverview(): Promise<TodayOverview> {
  return apiRequest(() => {
    const latestDate = attendance.reduce(
      (max, rec) => (rec.date > max ? rec.date : max),
      attendance[0]?.date ?? ''
    );
    const todayRecords = attendance.filter((rec) => rec.date === latestDate);

    return {
      date: latestDate,
      present: todayRecords.filter((r) => r.status === 'present').length,
      absent: todayRecords.filter((r) => r.status === 'absent').length,
      late: todayRecords.filter((r) => r.status === 'late').length,
      onLeave: todayRecords.filter((r) => r.status === 'half-day').length,
      totalEmployees: todayRecords.length,
    };
  });
}

export function clockIn(employeeId: string): Promise<AttendanceRecord> {
  return apiRequest(() => {
    const now = new Date();
    const today = now.toISOString().slice(0, 10);
    const record: AttendanceRecord = {
      id: `att-${Date.now()}`,
      employeeId,
      date: today,
      status: 'present',
      checkIn: now.toISOString(),
      checkOut: null,
      hoursWorked: 0,
    };
    attendance = [record, ...attendance];
    return record;
  });
}

export interface AttendanceTrendPoint {
  date: string;
  present: number;
  absent: number;
  late: number;
}

/** Org-wide daily present/absent/late counts for the last N working days. */
export function getAttendanceTrend(days = 14): Promise<AttendanceTrendPoint[]> {
  return apiRequest(() => {
    const byDate = new Map<string, AttendanceTrendPoint>();

    for (const rec of attendance) {
      if (rec.status === 'weekend' || rec.status === 'holiday') continue;
      if (!byDate.has(rec.date)) {
        byDate.set(rec.date, { date: rec.date, present: 0, absent: 0, late: 0 });
      }
      const point = byDate.get(rec.date)!;
      if (rec.status === 'present' || rec.status === 'half-day') point.present += 1;
      else if (rec.status === 'absent') point.absent += 1;
      else if (rec.status === 'late') point.late += 1;
    }

    return Array.from(byDate.values())
      .sort((a, b) => (a.date < b.date ? -1 : 1))
      .slice(-days);
  });
}

export interface AttendanceLogEntry extends AttendanceRecord {
  employeeName: string;
  employeeAvatarUrl?: string;
  department: string;
}

export interface AttendanceLogParams {
  /** Matches against employee name (case-insensitive, partial). */
  search?: string;
  department?: string;
  status?: AttendanceStatus;
  from?: string;
  to?: string;
  page?: number;
  pageSize?: number;
}

/**
 * Attendance records joined with employee name/department/avatar — the
 * shape the history table actually needs. Kept separate from
 * `getAttendance` so that function's simpler per-employee shape stays
 * unchanged for other callers.
 */
export function getAttendanceLog(
  params: AttendanceLogParams = {}
): Promise<PaginatedResult<AttendanceLogEntry>> {
  const {
    search = '',
    department,
    status,
    from,
    to,
    page = 1,
    pageSize = 10,
  } = params;

  return apiRequest(() => {
    let result: AttendanceLogEntry[] = attendance.map((rec) => {
      const emp = employeeIndex.get(rec.employeeId);
      return {
        ...rec,
        employeeName: emp?.name ?? 'Unknown employee',
        employeeAvatarUrl: emp?.avatarUrl,
        department: emp?.department ?? 'Unknown',
      };
    });

    const q = search.trim().toLowerCase();
    if (q) {
      result = result.filter((r) => r.employeeName.toLowerCase().includes(q));
    }
    if (department) {
      result = result.filter((r) => r.department === department);
    }
    if (status) {
      result = result.filter((r) => r.status === status);
    }
    if (from) {
      result = result.filter((r) => r.date >= from);
    }
    if (to) {
      result = result.filter((r) => r.date <= to);
    }

    result = [...result].sort((a, b) => (a.date < b.date ? 1 : -1));

    return paginate(result, page, pageSize);
  });
}
