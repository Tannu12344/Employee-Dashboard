import { format } from 'date-fns';
import { Cake } from 'lucide-react';

import { Avatar } from '@/components/atoms/Avatar';
import { Badge } from '@/components/atoms/Badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/atoms/Card';
import { Skeleton } from '@/components/atoms/Skeleton';
import { EmptyState } from '@/components/molecules/EmptyState';
import { ErrorState } from '@/components/molecules/ErrorState';
import { useUpcomingBirthdays } from '@/hooks/useEmployees';

const TODAY = new Date().toISOString().slice(0, 10);

export function UpcomingBirthdays() {
  const { data, isLoading, isError, refetch } = useUpcomingBirthdays(TODAY, 30);
  const items = data?.slice(0, 5) ?? [];

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle>Upcoming birthdays</CardTitle>
        <Cake size={18} className="text-muted-foreground" aria-hidden="true" />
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
        ) : items.length === 0 ? (
          <EmptyState compact message="No birthdays in the next 30 days." />
        ) : (
          <ul className="space-y-3">
            {items.map(({ employee, nextBirthday, daysUntil }) => (
              <li key={employee.id} className="flex items-center gap-3">
                <Avatar name={employee.name} src={employee.avatarUrl} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{employee.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {format(new Date(`${nextBirthday}T00:00:00`), 'MMM d')}
                  </p>
                </div>
                {daysUntil === 0 ? (
                  <Badge variant="accent">Today</Badge>
                ) : (
                  <span className="shrink-0 text-xs text-muted-foreground">
                    in {daysUntil}d
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
