import { format } from 'date-fns';
import { AnimatePresence, motion } from 'framer-motion';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/atoms/Table';
import { StatusChip } from '@/components/leave/StatusChip';
import type { LeaveFilters } from '@/components/leave/LeaveFiltersBar';
import { EmptyState } from '@/components/molecules/EmptyState';
import { ErrorState } from '@/components/molecules/ErrorState';
import { Pagination } from '@/components/molecules/Pagination';
import { CURRENT_EMPLOYEE_ID } from '@/config/currentUser';
import { useLeaveRequests } from '@/hooks/useLeaveRequests';
import type { LeaveRequest, LeaveType } from '@/types';

const TYPE_LABEL: Record<LeaveType, string> = {
  annual: 'Annual',
  sick: 'Sick',
  unpaid: 'Unpaid',
  parental: 'Parental',
  bereavement: 'Bereavement',
};

const PAGE_SIZE = 8;

export interface LeaveHistoryTableProps {
  filters: LeaveFilters;
  page: number;
  onPageChange: (page: number) => void;
  onSelectRequest: (request: LeaveRequest) => void;
}

export function LeaveHistoryTable({
  filters,
  page,
  onPageChange,
  onSelectRequest,
}: LeaveHistoryTableProps) {
  const { data, isLoading, isError, isFetching, refetch } = useLeaveRequests({
    employeeId: CURRENT_EMPLOYEE_ID,
    search: filters.search,
    status: filters.status || undefined,
    type: filters.type || undefined,
    from: filters.from || undefined,
    to: filters.to || undefined,
    page,
    pageSize: PAGE_SIZE,
  });

  if (isError) {
    return <ErrorState onRetry={() => refetch()} message="Couldn't load leave history." />;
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

  const requests = data?.data ?? [];

  if (requests.length === 0) {
    return (
      <EmptyState
        title="No leave requests found"
        message="Try adjusting your filters, or apply for your first leave."
      />
    );
  }

  return (
    <div className={isFetching ? 'opacity-60 transition-opacity' : 'transition-opacity'}>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Type</TableHead>
            <TableHead>Dates</TableHead>
            <TableHead className="text-right">Days</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Applied on</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <AnimatePresence mode="popLayout" initial={false}>
            {requests.map((request) => (
              <motion.tr
                key={request.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                onClick={() => onSelectRequest(request)}
                className="cursor-pointer border-b border-border transition-colors last:border-0 hover:bg-surface-muted/40"
              >
                <TableCell className="font-medium">{TYPE_LABEL[request.type]}</TableCell>
                <TableCell className="text-muted-foreground">
                  {format(new Date(`${request.startDate}T00:00:00`), 'MMM d')} –{' '}
                  {format(new Date(`${request.endDate}T00:00:00`), 'MMM d, yyyy')}
                </TableCell>
                <TableCell className="text-right font-mono text-xs">{request.days}</TableCell>
                <TableCell>
                  <StatusChip status={request.status} />
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {format(new Date(`${request.appliedOn}T00:00:00`), 'MMM d, yyyy')}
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
          summary={`Showing ${requests.length ? (data.page - 1) * data.pageSize + 1 : 0}–${
            (data.page - 1) * data.pageSize + requests.length
          } of ${data.total}`}
        />
      )}
    </div>
  );
}
