import employeesSeed from '@/data/employees.json';
import { apiRequest, paginate, ApiError, type PaginatedResult } from '@/services/api';
import type { Employee } from '@/types';

// In-memory mutable copy so create/update/delete feel real within a session
// without needing a backend. Resets on full page reload.
let employees: Employee[] = employeesSeed as Employee[];

export interface EmployeeListParams {
  search?: string;
  department?: string;
  status?: Employee['status'];
  page?: number;
  pageSize?: number;
  sortBy?: 'name' | 'hireDate' | 'department';
  sortDirection?: 'asc' | 'desc';
}

function matchesSearch(employee: Employee, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return (
    employee.name.toLowerCase().includes(q) ||
    employee.email.toLowerCase().includes(q) ||
    employee.role.toLowerCase().includes(q) ||
    employee.department.toLowerCase().includes(q)
  );
}

export function getEmployees(
  params: EmployeeListParams = {}
): Promise<PaginatedResult<Employee>> {
  const {
    search = '',
    department,
    status,
    page = 1,
    pageSize = 10,
    sortBy = 'name',
    sortDirection = 'asc',
  } = params;

  return apiRequest(() => {
    let result = employees.filter((emp) => matchesSearch(emp, search));

    if (department) {
      result = result.filter((emp) => emp.department === department);
    }
    if (status) {
      result = result.filter((emp) => emp.status === status);
    }

    result = [...result].sort((a, b) => {
      const dir = sortDirection === 'asc' ? 1 : -1;
      return a[sortBy] > b[sortBy] ? dir : a[sortBy] < b[sortBy] ? -dir : 0;
    });

    return paginate(result, page, pageSize);
  });
}

export function getEmployeeById(id: string): Promise<Employee> {
  return apiRequest(() => {
    const employee = employees.find((emp) => emp.id === id);
    if (!employee) {
      throw new ApiError(`Employee ${id} not found`, 404);
    }
    return employee;
  });
}

export function getDepartments(): Promise<string[]> {
  return apiRequest(() => {
    return Array.from(new Set(employees.map((emp) => emp.department))).sort();
  });
}

export type CreateEmployeeInput = Omit<Employee, 'id'>;

export function createEmployee(input: CreateEmployeeInput): Promise<Employee> {
  return apiRequest(() => {
    const newEmployee: Employee = {
      ...input,
      id: `emp-${String(employees.length + 1).padStart(3, '0')}`,
    };
    employees = [newEmployee, ...employees];
    return newEmployee;
  });
}

export type UpdateEmployeeInput = Partial<Omit<Employee, 'id'>>;

export function updateEmployee(
  id: string,
  patch: UpdateEmployeeInput
): Promise<Employee> {
  return apiRequest(() => {
    const index = employees.findIndex((emp) => emp.id === id);
    if (index === -1) {
      throw new ApiError(`Employee ${id} not found`, 404);
    }
    const updated = { ...employees[index], ...patch };
    employees = [
      ...employees.slice(0, index),
      updated,
      ...employees.slice(index + 1),
    ];
    return updated;
  });
}

export function deleteEmployee(id: string): Promise<{ id: string }> {
  return apiRequest(() => {
    const exists = employees.some((emp) => emp.id === id);
    if (!exists) {
      throw new ApiError(`Employee ${id} not found`, 404);
    }
    employees = employees.filter((emp) => emp.id !== id);
    return { id };
  });
}

export interface DepartmentDistribution {
  department: string;
  count: number;
}

export function getDepartmentDistribution(): Promise<DepartmentDistribution[]> {
  return apiRequest(() => {
    const counts = new Map<string, number>();
    for (const emp of employees) {
      if (emp.status === 'offboarded') continue;
      counts.set(emp.department, (counts.get(emp.department) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([department, count]) => ({ department, count }))
      .sort((a, b) => b.count - a.count);
  });
}

export interface UpcomingBirthday {
  employee: Employee;
  nextBirthday: string; // ISO date, this year or next
  daysUntil: number;
}

/** Employees whose birthday (month/day) falls within the next `withinDays` days. */
export function getUpcomingBirthdays(
  fromDate: string,
  withinDays = 30
): Promise<UpcomingBirthday[]> {
  return apiRequest(() => {
    const from = new Date(`${fromDate}T00:00:00`);

    const results: UpcomingBirthday[] = employees
      .filter((emp) => emp.status !== 'offboarded')
      .map((emp) => {
        const birth = new Date(`${emp.birthDate}T00:00:00`);
        let next = new Date(from.getFullYear(), birth.getMonth(), birth.getDate());
        if (next < from) {
          next = new Date(from.getFullYear() + 1, birth.getMonth(), birth.getDate());
        }
        const daysUntil = Math.round((next.getTime() - from.getTime()) / 86_400_000);
        return {
          employee: emp,
          nextBirthday: next.toISOString().slice(0, 10),
          daysUntil,
        };
      })
      .filter((entry) => entry.daysUntil <= withinDays)
      .sort((a, b) => a.daysUntil - b.daysUntil);

    return results;
  });
}
