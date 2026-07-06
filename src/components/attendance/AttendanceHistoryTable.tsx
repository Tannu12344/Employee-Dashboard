import { format } from 'date-fns';
import { AnimatePresence, motion } from 'framer-motion';

import { Badge, type BadgeVariant } from '@/components/atoms/Badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/atoms/Table';
import type { AttendanceFilters } from '@/components/attendance/AttendanceFiltersBar';
import { EmptyState } from '@/components/molecules/EmptyState';
import { ErrorState } from '@/components/molecules/ErrorState';
import { Pagination } from '@/components/molecules/Pagination';
import { CURRENT_EMPLOYEE_ID } from '@/config/currentUser';
import { useAttendance } from '@/hooks/useAttendance';
import type { AttendanceStatus } from '@/types';

const STATUS_VARIANT: Record<AttendanceStatus, BadgeVariant> = {
  present: 'success',
  late: 'warning',
  absent: 'danger',
  'half-day': 'accent',
  holiday: 'outline',
  weekend: 'default',
};

const STATUS_LABEL: Record<AttendanceStatus, string> = {
  present: 'Present',
  late: 'Late',
  absent: 'Absent',
  'half-day': 'Half day',
  holiday: 'Holiday',
  weekend: 'Weekend',
};

const PAGE_SIZE = 8;

function formatTime(iso: string | null): string {
  if (!iso) return '—';
  return format(new Date(iso), 'h:mm a');
}

export interface AttendanceHistoryTableProps {
  filters: AttendanceFilters;
  page: number;
  onPageChange: (page: number) => void;
}

export function AttendanceHistoryTable({
  filters,
  page,
  onPageChange,
}: AttendanceHistoryTableProps) {
  const { data, isLoading, isError, isFetching, refetch } = useAttendance({
    employeeId: CURRENT_EMPLOYEE_ID,
    search: filters.search,
    status: filters.status || undefined,
    from: filters.from || undefined,
    to: filters.to || undefined,
    page,
    pageSize: PAGE_SIZE,
  });

  if (isError) {
    return <ErrorState onRetry={() => refetch()} message="Couldn't load attendance history." />;
  }

  if (isLoading) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-11 animate-pulse rounded-md bg-surface-muted" />
        ))}
      </div>
    );
  }

  const records = data?.data ?? [];

  if (records.length === 0) {
    return (
      <EmptyState
        title="No records found"
        message="Try adjusting your filters or search term."
      />
    );
  }

  return (
    <div className={isFetching ? 'opacity-60 transition-opacity' : 'transition-opacity'}>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Day</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Check-in</TableHead>
            <TableHead>Check-out</TableHead>
            <TableHead className="text-right">Hours</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <AnimatePresence mode="popLayout" initial={false}>
            {records.map((rec) => (
              <motion.tr
                key={rec.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="border-b border-border transition-colors last:border-0 hover:bg-surface-muted/40"
              >
                <TableCell className="font-medium">
                  {format(new Date(`${rec.date}T00:00:00`), 'MMM d, yyyy')}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {format(new Date(`${rec.date}T00:00:00`), 'EEEE')}
                </TableCell>
                <TableCell>
                  <Badge variant={STATUS_VARIANT[rec.status]}>
                    {STATUS_LABEL[rec.status]}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {formatTime(rec.checkIn)}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {formatTime(rec.checkOut)}
                </TableCell>
                <TableCell className="text-right font-mono text-xs">
                  {rec.hoursWorked > 0 ? `${rec.hoursWorked.toFixed(1)}h` : '—'}
                </TableCell>
              </motion.tr>
            ))}
          </AnimatePresence>
        </TableBody>
      </Table>

      {data && (
        <Pagination
          className="mt-4"
          page={data.page}
          totalPages={data.totalPages}
          onPageChange={onPageChange}
          summary={`Showing ${records.length ? (data.page - 1) * data.pageSize + 1 : 0}–${
            (data.page - 1) * data.pageSize + records.length
          } of ${data.total}`}
        />
      )}
    </div>
  );
}
