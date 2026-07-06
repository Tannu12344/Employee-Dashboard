import { Search, X } from 'lucide-react';
import { useEffect, useState } from 'react';

import { Input } from '@/components/atoms/Input';
import { cn } from '@/lib/utils';

export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  /** Debounce delay before onChange fires, in ms. Set 0 to disable. */
  debounceMs?: number;
  className?: string;
  'aria-label'?: string;
}

/**
 * Keeps its own local state so typing feels instant, and debounces the
 * upstream `onChange` so callers (usually driving a query param) don't
 * refetch on every keystroke.
 */
export function SearchBar({
  value,
  onChange,
  placeholder = 'Search…',
  debounceMs = 300,
  className,
  'aria-label': ariaLabel = 'Search',
}: SearchBarProps) {
  const [localValue, setLocalValue] = useState(value);

  // Keep in sync if the parent resets the value externally (e.g. "Clear filters").
  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  useEffect(() => {
    if (debounceMs === 0) {
      onChange(localValue);
      return;
    }
    const timeout = setTimeout(() => onChange(localValue), debounceMs);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [localValue, debounceMs]);

  return (
    <Input
      type="search"
      value={localValue}
      onChange={(e) => setLocalValue(e.target.value)}
      placeholder={placeholder}
      aria-label={ariaLabel}
      leftIcon={<Search size={16} aria-hidden="true" />}
      rightIcon={
        localValue ? (
          <button
            type="button"
            onClick={() => setLocalValue('')}
            aria-label="Clear search"
            className="pointer-events-auto rounded-sm text-muted-foreground hover:text-foreground"
          >
            <X size={14} />
          </button>
        ) : undefined
      }
      wrapperClassName={cn(className)}
    />
  );
}
