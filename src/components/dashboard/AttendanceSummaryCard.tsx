import { CalendarCheck, CalendarX, Clock3, TrendingUp } from 'lucide-react';

import { AnimatedNumber } from '@/components/atoms/AnimatedNumber';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/atoms/Card';
import { Skeleton } from '@/components/atoms/Skeleton';
import { ErrorState } from '@/components/molecules/ErrorState';
import { CURRENT_EMPLOYEE_ID } from '@/config/currentUser';
import { useAttendanceSummary } from '@/hooks/useAttendance';

const METRICS: {
  key: 'present' | 'late' | 'absent' | 'attendanceRate';
  label: string;
  icon: typeof CalendarCheck;
  accent: string;
  suffix?: string;
}[] = [
  { key: 'present', label: 'Present days', icon: CalendarCheck, accent: 'text-success' },
  { key: 'late', label: 'Late arrivals', icon: Clock3, accent: 'text-warning' },
  { key: 'absent', label: 'Absences', icon: CalendarX, accent: 'text-danger' },
  {
    key: 'attendanceRate',
    label: 'Attendance rate',
    icon: TrendingUp,
    accent: 'text-accent',
    suffix: '%',
  },
];

export function AttendanceSummaryCard() {
  const { data, isLoading, isError, refetch } = useAttendanceSummary(
    CURRENT_EMPLOYEE_ID
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Attendance summary</CardTitle>
      </CardHeader>
      <CardContent>
        {isError ? (
          <ErrorState compact onRetry={() => refetch()} />
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {METRICS.map(({ key, label, icon: Icon, accent, suffix }) => (
              <div key={key} className="flex flex-col gap-1">
                <Icon size={16} className={accent} aria-hidden="true" />
                {isLoading || !data ? (
                  <>
                    <Skeleton className="h-6 w-10" />
                    <Skeleton className="h-3 w-16" />
                  </>
                ) : (
                  <>
                    <span className="text-xl font-semibold tracking-tight">
                      <AnimatedNumber value={data[key]} suffix={suffix} />
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {label}
                    </span>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
