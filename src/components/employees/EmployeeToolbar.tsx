import { Search } from "lucide-react";

import { Input } from "@/components/atoms/Input";
import { Select } from "@/components/atoms/Select";

interface EmployeeToolbarProps {
  search: string;
  department: string;
  sortBy: string;
  departments: string[];

  onSearchChange: (value: string) => void;
  onDepartmentChange: (value: string) => void;
  onSortChange: (value: string) => void;
}

export function EmployeeToolbar({
  search,
  department,
  sortBy,
  departments,
  onSearchChange,
  onDepartmentChange,
  onSortChange,
}: EmployeeToolbarProps) {
  return (
    <div className="flex flex-col gap-4 rounded-lg border border-border bg-surface p-4 md:flex-row md:items-end">
      <Input
        label="Search"
        placeholder="Search by name, email, role..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        leftIcon={<Search size={16} />}
        wrapperClassName="flex-1"
      />

      <Select
        label="Department"
        value={department}
        onChange={(e) => onDepartmentChange(e.target.value)}
        wrapperClassName="w-full md:w-56"
        options={[
          { label: "All Departments", value: "" },
          ...departments.map((dept) => ({
            label: dept,
            value: dept,
          })),
        ]}
      />

      <Select
        label="Sort By"
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        wrapperClassName="w-full md:w-48"
        options={[
          { label: "Name", value: "name" },
          { label: "Department", value: "department" },
          { label: "Hire Date", value: "hireDate" },
        ]}
      />
    </div>
  );
}