import { format } from 'date-fns';
import { Megaphone } from 'lucide-react';
import { Link } from 'react-router-dom';

import { Badge, type BadgeVariant } from '@/components/atoms/Badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/atoms/Card';
import { Skeleton } from '@/components/atoms/Skeleton';
import { EmptyState } from '@/components/molecules/EmptyState';
import { ErrorState } from '@/components/molecules/ErrorState';
import { useAnnouncements } from '@/hooks/useAnnouncements';
import type { AnnouncementCategory } from '@/types';

const CATEGORY_VARIANT: Record<AnnouncementCategory, BadgeVariant> = {
  general: 'default',
  policy: 'accent',
  event: 'accent',
  urgent: 'danger',
  celebration: 'success',
};

export function LatestAnnouncementCard() {
  const { data, isLoading, isError, refetch } = useAnnouncements({ pageSize: 1 });
  const announcement = data?.data[0];

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle>Latest announcement</CardTitle>
        <Megaphone size={18} className="text-muted-foreground" aria-hidden="true" />
      </CardHeader>
      <CardContent>
        {isError ? (
          <ErrorState compact onRetry={() => refetch()} />
        ) : isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-5 w-2/3" />
            <Skeleton className="h-10 w-full" />
          </div>
        ) : !announcement ? (
          <EmptyState compact message="No announcements yet." />
        ) : (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge variant={CATEGORY_VARIANT[announcement.category]}>
                {announcement.category}
              </Badge>
              <span className="text-xs text-muted-foreground">
                {format(new Date(announcement.publishedAt), 'MMM d, yyyy')}
              </span>
            </div>
            <p className="font-medium leading-snug">{announcement.title}</p>
            <p className="line-clamp-3 text-sm text-muted-foreground">
              {announcement.body}
            </p>
            <Link
              to="/announcements"
              className="inline-block text-sm font-medium text-accent hover:underline"
            >
              View all announcements →
            </Link>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
