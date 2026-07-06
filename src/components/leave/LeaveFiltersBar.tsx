import { RotateCcw } from 'lucide-react';

import { Button } from '@/components/atoms/Button';
import { Select } from '@/components/atoms/Select';
import { DateRangeFilter } from '@/components/molecules/DateRangeFilter';
import { SearchBar } from '@/components/molecules/SearchBar';
import type { LeaveStatus, LeaveType } from '@/types';

const STATUS_OPTIONS: { label: string; value: LeaveStatus }[] = [
  { label: 'Pending', value: 'pending' },
  { label: 'Approved', value: 'approved' },
  { label: 'Rejected', value: 'rejected' },
  { label: 'Cancelled', value: 'cancelled' },
];

const TYPE_OPTIONS: { label: string; value: LeaveType }[] = [
  { label: 'Annual', value: 'annual' },
  { label: 'Sick', value: 'sick' },
  { label: 'Unpaid', value: 'unpaid' },
  { label: 'Parental', value: 'parental' },
  { label: 'Bereavement', value: 'bereavement' },
];

export interface LeaveFilters {
  search: string;
  status: LeaveStatus | '';
  type: LeaveType | '';
  from: string;
  to: string;
}

export const EMPTY_LEAVE_FILTERS: LeaveFilters = {
  search: '',
  status: '',
  type: '',
  from: '',
  to: '',
};

export interface LeaveFiltersBarProps {
  filters: LeaveFilters;
  onChange: (filters: LeaveFilters) => void;
}

export function LeaveFiltersBar({ filters, onChange }: LeaveFiltersBarProps) {
  const hasActiveFilters =
    filters.search || filters.status || filters.type || filters.from || filters.to;

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end">
      <SearchBar
        value={filters.search}
        onChange={(search) => onChange({ ...filters, search })}
        placeholder="Search by reason or type…"
        className="sm:max-w-xs"
      />

      <Select
        label="Status"
        hideLabel
        aria-label="Filter by status"
        placeholder="All statuses"
        options={STATUS_OPTIONS}
        value={filters.status}
        onChange={(e) => onChange({ ...filters, status: e.target.value as LeaveStatus | '' })}
        wrapperClassName="sm:w-36"
      />

      <Select
        label="Type"
        hideLabel
        aria-label="Filter by type"
        placeholder="All types"
        options={TYPE_OPTIONS}
        value={filters.type}
        onChange={(e) => onChange({ ...filters, type: e.target.value as LeaveType | '' })}
        wrapperClassName="sm:w-36"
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
          onClick={() => onChange(EMPTY_LEAVE_FILTERS)}
          leftIcon={<RotateCcw size={14} />}
        >
          Reset
        </Button>
      )}
    </div>
  );
}
