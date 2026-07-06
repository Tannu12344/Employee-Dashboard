import { X } from 'lucide-react';

import { Button } from '@/components/atoms/Button';
import { Input } from '@/components/atoms/Input';
import { cn } from '@/lib/utils';

export interface DateRangeFilterProps {
  from: string; // ISO date or ''
  to: string; // ISO date or ''
  onFromChange: (value: string) => void;
  onToChange: (value: string) => void;
  onClear?: () => void;
  className?: string;
}

export function DateRangeFilter({
  from,
  to,
  onFromChange,
  onToChange,
  onClear,
  className,
}: DateRangeFilterProps) {
  const hasValue = Boolean(from || to);

  return (
    <div className={cn('flex items-end gap-2', className)}>
      <Input
        type="date"
        label="From"
        hideLabel
        aria-label="From date"
        value={from}
        max={to || undefined}
        onChange={(e) => onFromChange(e.target.value)}
        wrapperClassName="w-[150px]"
      />
      <span className="pb-2 text-sm text-muted-foreground">–</span>
      <Input
        type="date"
        label="To"
        hideLabel
        aria-label="To date"
        value={to}
        min={from || undefined}
        onChange={(e) => onToChange(e.target.value)}
        wrapperClassName="w-[150px]"
      />
      {hasValue && onClear && (
        <Button
          variant="ghost"
          size="icon"
          onClick={onClear}
          aria-label="Clear date range"
        >
          <X size={16} />
        </Button>
      )}
    </div>
  );
}
