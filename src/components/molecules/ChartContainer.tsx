import type { ReactNode } from 'react';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/atoms/Card';
import { Skeleton } from '@/components/atoms/Skeleton';
import { EmptyState } from '@/components/molecules/EmptyState';
import { ErrorState } from '@/components/molecules/ErrorState';

export interface ChartContainerProps {
  title: string;
  description?: string;
  isLoading?: boolean;
  isError?: boolean;
  onRetry?: () => void;
  isEmpty?: boolean;
  emptyMessage?: string;
  height?: number;
  action?: ReactNode;
  children: ReactNode;
}

/**
 * Every dashboard chart (trend line, department bar, leave pie) renders
 * inside this so loading/error/empty states are handled once, consistently,
 * instead of re-implemented per chart.
 */
export function ChartContainer({
  title,
  description,
  isLoading = false,
  isError = false,
  onRetry,
  isEmpty = false,
  emptyMessage = 'No data to display yet.',
  height = 280,
  action,
  children,
}: ChartContainerProps) {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <div>
          <CardTitle>{title}</CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </div>
        {action}
      </CardHeader>

      <CardContent>
        <div style={{ height }}>
          {isLoading ? (
            <Skeleton className="h-full w-full" />
          ) : isError ? (
            <ErrorState
              compact
              message="Couldn't load chart data."
              onRetry={onRetry}
            />
          ) : isEmpty ? (
            <EmptyState compact message={emptyMessage} />
          ) : (
            children
          )}
        </div>
      </CardContent>
    </Card>
  );
}
