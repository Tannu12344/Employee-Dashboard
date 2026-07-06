import { CalendarRange } from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/atoms/Card';
import { Skeleton } from '@/components/atoms/Skeleton';
import { ErrorState } from '@/components/molecules/ErrorState';
import { CURRENT_EMPLOYEE_ID } from '@/config/currentUser';
import { useLeaveBalance } from '@/hooks/useLeaveRequests';

const ANNUAL_ALLOWANCE = 20;

export function LeaveBalanceCard() {
  const { data, isLoading, isError, refetch } = useLeaveBalance(
    CURRENT_EMPLOYEE_ID
  );

  const usedPercent = data
    ? Math.min(100, Math.round((data.annualUsed / ANNUAL_ALLOWANCE) * 100))
    : 0;

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle>Leave balance</CardTitle>
        <CalendarRange size={18} className="text-muted-foreground" aria-hidden="true" />
      </CardHeader>
      <CardContent>
        {isError ? (
          <ErrorState compact onRetry={() => refetch()} />
        ) : isLoading || !data ? (
          <div className="space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-3 w-24" />
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <div className="flex items-baseline justify-between text-sm">
                <span className="font-medium">
                  {data.annualRemaining} days remaining
                </span>
                <span className="text-muted-foreground">
                  of {ANNUAL_ALLOWANCE}
                </span>
              </div>
              <div
                role="progressbar"
                aria-valuenow={usedPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Annual leave used"
                className="mt-2 h-2 w-full overflow-hidden rounded-full bg-surface-muted"
              >
                <div
                  className="h-full rounded-full bg-accent transition-all duration-500"
                  style={{ width: `${usedPercent}%` }}
                />
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-muted-foreground">Sick days used</dt>
                <dd className="font-medium">{data.sickUsed}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Pending requests</dt>
                <dd className="font-medium">{data.pendingCount}</dd>
              </div>
            </dl>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
