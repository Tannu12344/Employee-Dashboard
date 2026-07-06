import { formatDistanceToNow } from 'date-fns';
import {
  Bell,
  CalendarClock,
  CheckCircle2,
  Megaphone,
  XCircle,
  type LucideIcon,
} from 'lucide-react';
import { Link } from 'react-router-dom';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/atoms/Card';
import { Skeleton } from '@/components/atoms/Skeleton';
import { EmptyState } from '@/components/molecules/EmptyState';
import { ErrorState } from '@/components/molecules/ErrorState';
import { useNotifications } from '@/hooks/useNotifications';
import { cn } from '@/lib/utils';
import type { NotificationType } from '@/types';

const TYPE_ICON: Record<NotificationType, LucideIcon> = {
  'leave-approved': CheckCircle2,
  'leave-rejected': XCircle,
  announcement: Megaphone,
  attendance: CalendarClock,
  system: Bell,
};

const TYPE_COLOR: Record<NotificationType, string> = {
  'leave-approved': 'text-success bg-success/10',
  'leave-rejected': 'text-danger bg-danger/10',
  announcement: 'text-accent bg-accent/10',
  attendance: 'text-warning bg-warning/10',
  system: 'text-muted-foreground bg-muted',
};

const MAX_ITEMS = 6;

export function RecentActivities() {
  const { data, isLoading, isError, refetch } = useNotifications();
  const items = data?.slice(0, MAX_ITEMS) ?? [];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent activity</CardTitle>
      </CardHeader>
      <CardContent>
        {isError ? (
          <ErrorState compact onRetry={() => refetch()} />
        ) : isLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-10 w-full" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <EmptyState compact message="No recent activity." />
        ) : (
          <ul className="space-y-4">
            {items.map((item) => {
              const Icon = TYPE_ICON[item.type];
              const content = (
                <div className="flex gap-3">
                  <span
                    className={cn(
                      'flex h-8 w-8 shrink-0 items-center justify-center rounded-full',
                      TYPE_COLOR[item.type]
                    )}
                  >
                    <Icon size={14} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium leading-snug">
                      {item.title}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {item.message}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(item.createdAt), {
                        addSuffix: true,
                      })}
                    </p>
                  </div>
                  {!item.read && (
                    <span
                      aria-label="Unread"
                      className="ml-auto h-2 w-2 shrink-0 rounded-full bg-accent"
                    />
                  )}
                </div>
              );

              return (
                <li key={item.id}>
                  {item.link ? (
                    <Link
                      to={item.link}
                      className="block rounded-md -m-1 p-1 transition-colors hover:bg-surface-muted"
                    >
                      {content}
                    </Link>
                  ) : (
                    content
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
