import type { LucideIcon } from 'lucide-react';
import { TrendingDown, TrendingUp } from 'lucide-react';

import { AnimatedNumber } from '@/components/atoms/AnimatedNumber';
import { Card } from '@/components/atoms/Card';
import { Skeleton } from '@/components/atoms/Skeleton';
import { cn } from '@/lib/utils';

export interface StatCardProps {
  label: string;
  value: number;
  icon: LucideIcon;
  suffix?: string;
  decimals?: number;
  /** Positive = up-trend (green), negative = down-trend (red). */
  trend?: number;
  trendLabel?: string;
  isLoading?: boolean;
  accentClassName?: string;
}

export function StatCard({
  label,
  value,
  icon: Icon,
  suffix = '',
  decimals = 0,
  trend,
  trendLabel,
  isLoading = false,
  accentClassName = 'bg-accent/10 text-accent',
}: StatCardProps) {
  if (isLoading) {
    return (
      <Card className="p-5">
        <div className="flex items-start justify-between">
          <Skeleton className="h-9 w-9 rounded-md" />
        </div>
        <Skeleton className="mt-4 h-3 w-20" />
        <Skeleton className="mt-2 h-7 w-16" />
      </Card>
    );
  }

  const isPositiveTrend = typeof trend === 'number' && trend >= 0;

  return (
    <Card className="p-5 transition-shadow hover:shadow-elevated">
      <div
        className={cn(
          'flex h-9 w-9 items-center justify-center rounded-md',
          accentClassName
        )}
      >
        <Icon size={18} aria-hidden="true" />
      </div>

      <p className="mt-4 text-sm text-muted-foreground">{label}</p>

      <div className="mt-1 flex items-baseline gap-2">
        <span className="text-2xl font-semibold tracking-tight">
          <AnimatedNumber value={value} decimals={decimals} suffix={suffix} />
        </span>

        {typeof trend === 'number' && (
          <span
            className={cn(
              'flex items-center gap-0.5 text-xs font-medium',
              isPositiveTrend ? 'text-success' : 'text-danger'
            )}
          >
            {isPositiveTrend ? (
              <TrendingUp size={12} aria-hidden="true" />
            ) : (
              <TrendingDown size={12} aria-hidden="true" />
            )}
            {Math.abs(trend)}%
          </span>
        )}
      </div>

      {trendLabel && (
        <p className="mt-0.5 text-xs text-muted-foreground">{trendLabel}</p>
      )}
    </Card>
  );
}
