import { format } from 'date-fns';
import { CalendarDays } from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/atoms/Card';
import { Skeleton } from '@/components/atoms/Skeleton';
import { EmptyState } from '@/components/molecules/EmptyState';
import { ErrorState } from '@/components/molecules/ErrorState';
import { useAnnouncements } from '@/hooks/useAnnouncements';

/**
 * There's no dedicated "events" domain yet — event-category announcements
 * double as the org's event calendar for now. Revisit if a real events
 * service gets built.
 */
export function UpcomingEvents() {
  const { data, isLoading, isError, refetch } = useAnnouncements({
    category: 'event',
    pageSize: 5,
  });

  const items = data?.data ?? [];

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle>Upcoming events</CardTitle>
        <CalendarDays size={18} className="text-muted-foreground" aria-hidden="true" />
      </CardHeader>
      <CardContent>
        {isError ? (
          <ErrorState compact onRetry={() => refetch()} />
        ) : isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 2 }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <EmptyState compact message="No events scheduled right now." />
        ) : (
          <ul className="space-y-4">
            {items.map((event) => (
              <li key={event.id}>
                <p className="text-sm font-medium leading-snug">{event.title}</p>
                <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                  {event.body}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {format(new Date(event.publishedAt), 'MMM d, yyyy')}
                </p>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
