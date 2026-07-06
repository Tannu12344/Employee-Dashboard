import { useMemo, useState } from "react";

import { EmployeeCard } from "@/components/employees/EmployeeCard";
import { EmployeeDetailsModal } from "@/components/employees/EmployeeDetailsModal";
import { EmployeeToolbar } from "@/components/employees/EmployeeToolbar";

import { EmptyState } from "@/components/atoms/EmptyState";
import { Skeleton } from "@/components/atoms/Skeleton";

import { useDepartments, useEmployees } from "@/hooks/useEmployees";

import type { Employee } from "@/types";

export function Employees() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [sortBy, setSortBy] = useState<
    "name" | "department" | "hireDate"
  >("name");

  const [selectedEmployee, setSelectedEmployee] =
    useState<Employee | null>(null);

  const [modalOpen, setModalOpen] = useState(false);

  const employeeQuery = useEmployees({
    search,
    department: department || undefined,
    sortBy,
    page: 1,
    pageSize: 50,
  });

  const departmentQuery = useDepartments();

  const employees = useMemo(
    () => employeeQuery.data?.data ?? [],
    [employeeQuery.data]
  );

  const departments = departmentQuery.data ?? [];

  const handleViewDetails = (employee: Employee) => {
    setSelectedEmployee(employee);
    setModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">
          Employees
        </h1>

        <p className="text-muted-foreground">
          Browse and manage your organization's workforce.
        </p>
      </div>

      <EmployeeToolbar
        search={search}
        department={department}
        sortBy={sortBy}
        departments={departments}
        onSearchChange={setSearch}
        onDepartmentChange={setDepartment}
        onSortChange={(value) =>
          setSortBy(
            value as "name" | "department" | "hireDate"
          )
        }
      />

      {employeeQuery.isLoading ? (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton
              key={index}
              className="h-64 w-full rounded-lg"
            />
          ))}
        </div>
      ) : employees.length === 0 ? (
        <EmptyState
          title="No employees found"
          description="Try changing your search or department filter."
        />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {employees.map((employee) => (
            <EmployeeCard
              key={employee.id}
              employee={employee}
              onViewDetails={handleViewDetails}
            />
          ))}
        </div>
      )}

      <EmployeeDetailsModal
        open={modalOpen}
        employee={selectedEmployee}
        onClose={() => {
          setModalOpen(false);
          setSelectedEmployee(null);
        }}
      />
    </div>
  );
}