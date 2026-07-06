import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameMonth,
  isToday,
  startOfMonth,
  startOfWeek,
  subMonths,
} from 'date-fns';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useMemo } from 'react';

import { Button } from '@/components/atoms/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/atoms/Card';
import { Skeleton } from '@/components/atoms/Skeleton';
import { ErrorState } from '@/components/molecules/ErrorState';
import { CURRENT_EMPLOYEE_ID } from '@/config/currentUser';
import { useAttendance } from '@/hooks/useAttendance';
import { cn } from '@/lib/utils';
import type { AttendanceStatus } from '@/types';

const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const STATUS_DOT: Record<AttendanceStatus, string> = {
  present: 'bg-success',
  late: 'bg-warning',
  absent: 'bg-danger',
  'half-day': 'bg-accent',
  holiday: 'bg-accent',
  weekend: 'bg-muted-foreground/40',
};

const STATUS_CELL: Record<AttendanceStatus, string> = {
  present: 'bg-success/10',
  late: 'bg-warning/10',
  absent: 'bg-danger/10',
  'half-day': 'bg-accent/10',
  holiday: 'bg-accent/5',
  weekend: 'bg-surface-muted/50',
};

const LEGEND: { status: AttendanceStatus; label: string }[] = [
  { status: 'present', label: 'Present' },
  { status: 'late', label: 'Late' },
  { status: 'absent', label: 'Absent' },
  { status: 'half-day', label: 'Half day' },
  { status: 'holiday', label: 'Holiday' },
];

export interface AttendanceCalendarProps {
  month: Date;
  onMonthChange: (month: Date) => void;
}

export function AttendanceCalendar({ month, onMonthChange }: AttendanceCalendarProps) {
  const monthStart = startOfMonth(month);
  const monthEnd = endOfMonth(month);
  const gridStart = startOfWeek(monthStart);
  const gridEnd = endOfWeek(monthEnd);

  const fromISO = format(monthStart, 'yyyy-MM-dd');
  const toISO = format(monthEnd, 'yyyy-MM-dd');

  const { data, isLoading, isError, refetch } = useAttendance({
    employeeId: CURRENT_EMPLOYEE_ID,
    from: fromISO,
    to: toISO,
    pageSize: 31,
  });

  const recordsByDate = useMemo(() => {
    const map = new Map<string, AttendanceStatus>();
    for (const rec of data?.data ?? []) {
      map.set(rec.date, rec.status);
    }
    return map;
  }, [data]);

  const days = eachDayOfInterval({ start: gridStart, end: gridEnd });
  const isCurrentMonth = isSameMonth(month, new Date());

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle>{format(month, 'MMMM yyyy')}</CardTitle>
        <div className="flex items-center gap-1">
          <Button
            variant="outline"
            size="icon"
            onClick={() => onMonthChange(subMonths(month, 1))}
            aria-label="Previous month"
          >
            <ChevronLeft size={16} />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => onMonthChange(addMonths(month, 1))}
            disabled={isCurrentMonth}
            aria-label="Next month"
          >
            <ChevronRight size={16} />
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        {isError ? (
          <ErrorState compact onRetry={() => refetch()} />
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={format(month, 'yyyy-MM')}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.18 }}
            >
              <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-muted-foreground">
                {WEEKDAY_LABELS.map((label) => (
                  <div key={label} className="py-1">
                    {label}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {isLoading
                  ? Array.from({ length: 35 }).map((_, i) => (
                      <Skeleton key={i} className="aspect-square w-full" />
                    ))
                  : days.map((day) => {
                      const iso = format(day, 'yyyy-MM-dd');
                      const status = recordsByDate.get(iso);
                      const inMonth = isSameMonth(day, month);
                      const today = isToday(day);

                      return (
                        <div
                          key={iso}
                          title={status ? `${iso}: ${status}` : iso}
                          className={cn(
                            'flex aspect-square flex-col items-center justify-center gap-0.5 rounded-md text-xs',
                            inMonth ? STATUS_CELL[status ?? 'weekend'] : 'opacity-30',
                            today && 'ring-2 ring-accent'
                          )}
                        >
                          <span className={cn(!inMonth && 'text-muted-foreground')}>
                            {format(day, 'd')}
                          </span>
                          {status && inMonth && (
                            <span
                              aria-hidden="true"
                              className={cn('h-1.5 w-1.5 rounded-full', STATUS_DOT[status])}
                            />
                          )}
                        </div>
                      );
                    })}
              </div>
            </motion.div>
          </AnimatePresence>
        )}

        <div className="mt-4 flex flex-wrap gap-3 border-t border-border pt-3">
          {LEGEND.map(({ status, label }) => (
            <div key={status} className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className={cn('h-2 w-2 rounded-full', STATUS_DOT[status])} aria-hidden="true" />
              {label}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
