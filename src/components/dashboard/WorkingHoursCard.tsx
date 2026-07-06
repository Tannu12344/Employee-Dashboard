import { Clock } from 'lucide-react';

import { StatCard } from '@/components/molecules/StatCard';
import { CURRENT_EMPLOYEE_ID } from '@/config/currentUser';
import { useAttendanceSummary } from '@/hooks/useAttendance';

export function WorkingHoursCard() {
  const { data, isLoading } = useAttendanceSummary(CURRENT_EMPLOYEE_ID);

  const workedDays = data ? data.present + data.late + data.halfDay : 0;
  const average = data && workedDays > 0 ? data.totalHours / workedDays : 0;

  return (
    <StatCard
      label="Hours worked (30d)"
      value={data?.totalHours ?? 0}
      decimals={1}
      suffix="h"
      icon={Clock}
      isLoading={isLoading}
      trendLabel={data ? `Avg ${average.toFixed(1)}h / working day` : undefined}
      accentClassName="bg-warning/10 text-warning"
    />
  );
}
