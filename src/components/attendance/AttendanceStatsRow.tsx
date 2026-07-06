import { CalendarCheck, CalendarX, Clock3, Percent, Timer } from 'lucide-react';

import { StatCard } from '@/components/molecules/StatCard';
import { CURRENT_EMPLOYEE_ID } from '@/config/currentUser';
import { useAttendanceSummary } from '@/hooks/useAttendance';

export function AttendanceStatsRow() {
  const { data, isLoading } = useAttendanceSummary(CURRENT_EMPLOYEE_ID);

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      <StatCard
        label="Present days"
        value={data?.present ?? 0}
        icon={CalendarCheck}
        isLoading={isLoading}
        accentClassName="bg-success/10 text-success"
      />
      <StatCard
        label="Absences"
        value={data?.absent ?? 0}
        icon={CalendarX}
        isLoading={isLoading}
        accentClassName="bg-danger/10 text-danger"
      />
      <StatCard
        label="Late arrivals"
        value={data?.late ?? 0}
        icon={Clock3}
        isLoading={isLoading}
        accentClassName="bg-warning/10 text-warning"
      />
      <StatCard
        label="Hours worked (30d)"
        value={data?.totalHours ?? 0}
        decimals={1}
        suffix="h"
        icon={Timer}
        isLoading={isLoading}
        accentClassName="bg-accent/10 text-accent"
      />
      <StatCard
        label="Attendance rate"
        value={data?.attendanceRate ?? 0}
        suffix="%"
        icon={Percent}
        isLoading={isLoading}
        accentClassName="bg-accent/10 text-accent"
      />
    </div>
  );
}
