import { RotateCcw } from 'lucide-react';

import { Button } from '@/components/atoms/Button';
import { Select } from '@/components/atoms/Select';
import { DateRangeFilter } from '@/components/molecules/DateRangeFilter';
import { SearchBar } from '@/components/molecules/SearchBar';
import type { AttendanceStatus } from '@/types';

const STATUS_OPTIONS: { label: string; value: AttendanceStatus }[] = [
  { label: 'Present', value: 'present' },
  { label: 'Late', value: 'late' },
  { label: 'Absent', value: 'absent' },
  { label: 'Half day', value: 'half-day' },
  { label: 'Holiday', value: 'holiday' },
  { label: 'Weekend', value: 'weekend' },
];

export interface AttendanceFilters {
  search: string;
  status: AttendanceStatus | '';
  from: string;
  to: string;
}

export interface AttendanceFiltersBarProps {
  filters: AttendanceFilters;
  onChange: (filters: AttendanceFilters) => void;
}

const EMPTY_FILTERS: AttendanceFilters = { search: '', status: '', from: '', to: '' };

export function AttendanceFiltersBar({ filters, onChange }: AttendanceFiltersBarProps) {
  const hasActiveFilters =
    filters.search || filters.status || filters.from || filters.to;

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end">
      <SearchBar
        value={filters.search}
        onChange={(search) => onChange({ ...filters, search })}
        placeholder="Search by date, day, or status…"
        className="sm:max-w-xs"
      />

      <Select
        label="Status"
        hideLabel
        aria-label="Filter by status"
        placeholder="All statuses"
        options={STATUS_OPTIONS}
        value={filters.status}
        onChange={(e) =>
          onChange({ ...filters, status: e.target.value as AttendanceStatus | '' })
        }
        wrapperClassName="sm:w-40"
      />

      <DateRangeFilter
        from={filters.from}
        to={filters.to}
        onFromChange={(from) => onChange({ ...filters, from })}
        onToChange={(to) => onChange({ ...filters, to })}
      />

      {hasActiveFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onChange(EMPTY_FILTERS)}
          leftIcon={<RotateCcw size={14} />}
        >
          Reset
        </Button>
      )}
    </div>
  );
}
