import { Loader2 } from 'lucide-react';

import { cn } from '@/lib/utils';

export interface LoadingSpinnerProps {
  size?: number;
  className?: string;
  label?: string;
}

export function LoadingSpinner({
  size = 20,
  className,
  label = 'Loading',
}: LoadingSpinnerProps) {
  return (
    <span role="status" className="inline-flex items-center gap-2">
      <Loader2
        size={size}
        className={cn('animate-spin text-muted-foreground', className)}
        aria-hidden="true"
      />
      <span className="sr-only">{label}</span>
    </span>
  );
}
