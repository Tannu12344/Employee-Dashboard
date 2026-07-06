import { format } from 'date-fns';
import { PartyPopper } from 'lucide-react';

import { Badge } from '@/components/atoms/Badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/atoms/Card';
import { Skeleton } from '@/components/atoms/Skeleton';
import { EmptyState } from '@/components/molecules/EmptyState';
import { ErrorState } from '@/components/molecules/ErrorState';
import { useUpcomingHolidays } from '@/hooks/useHolidays';

const TODAY = new Date().toISOString().slice(0, 10);

export function UpcomingHolidays() {
  const { data, isLoading, isError, refetch } = useUpcomingHolidays(TODAY, 5);

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle>Upcoming holidays</CardTitle>
        <PartyPopper size={18} className="text-muted-foreground" aria-hidden="true" />
      </CardHeader>
      <CardContent>
        {isError ? (
          <ErrorState compact onRetry={() => refetch()} />
        ) : isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-10 w-full" />
            ))}
          </div>
        ) : !data || data.length === 0 ? (
          <EmptyState compact message="No holidays coming up." />
        ) : (
          <ul className="space-y-3">
            {data.map((holiday) => (
              <li key={holiday.id} className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{holiday.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {format(new Date(`${holiday.date}T00:00:00`), 'EEE, MMM d')}
                  </p>
                </div>
                <Badge variant={holiday.type === 'company' ? 'accent' : 'outline'}>
                  {holiday.type}
                </Badge>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
