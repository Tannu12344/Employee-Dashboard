import type { LucideIcon } from 'lucide-react';
import { Inbox } from 'lucide-react';
import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

export interface EmptyStateProps {
  icon?: LucideIcon;
  title?: string;
  message?: string;
  action?: ReactNode;
  /** Tighter padding for use inside charts/small panels. */
  compact?: boolean;
  className?: string;
}

export function EmptyState({
  icon: Icon = Inbox,
  title,
  message = 'Nothing here yet.',
  action,
  compact = false,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex h-full flex-col items-center justify-center gap-2 text-center',
        compact ? 'py-6' : 'py-16',
        className
      )}
    >
      <Icon
        size={compact ? 24 : 32}
        className="text-muted-foreground"
        aria-hidden="true"
      />
      {title && <p className="text-sm font-medium">{title}</p>}
      <p className="max-w-xs text-sm text-muted-foreground">{message}</p>
      {action}
    </div>
  );
}
