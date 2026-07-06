import { AlertTriangle } from 'lucide-react';

import { Button } from '@/components/atoms/Button';
import { cn } from '@/lib/utils';

export interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  compact?: boolean;
  className?: string;
}

export function ErrorState({
  title = 'Something went wrong',
  message = 'We ran into a problem loading this data.',
  onRetry,
  compact = false,
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        'flex h-full flex-col items-center justify-center gap-2 text-center',
        compact ? 'py-6' : 'py-16',
        className
      )}
    >
      <AlertTriangle
        size={compact ? 24 : 32}
        className="text-danger"
        aria-hidden="true"
      />
      {!compact && <p className="text-sm font-medium">{title}</p>}
      <p className="max-w-xs text-sm text-muted-foreground">{message}</p>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry} className="mt-1">
          Try again
        </Button>
      )}
    </div>
  );
}
