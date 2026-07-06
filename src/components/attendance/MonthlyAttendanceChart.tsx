import { endOfMonth, format, startOfMonth } from 'date-fns';
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

import { ChartContainer } from '@/components/molecules/ChartContainer';
import { CURRENT_EMPLOYEE_ID } from '@/config/currentUser';
import { useAttendance } from '@/hooks/useAttendance';
import type { AttendanceStatus } from '@/types';

const STATUS_COLOR: Record<AttendanceStatus, string> = {
  present: 'hsl(var(--success))',
  late: 'hsl(var(--warning))',
  absent: 'hsl(var(--danger))',
  'half-day': 'hsl(var(--accent))',
  holiday: 'hsl(var(--muted-foreground))',
  weekend: 'hsl(var(--border))',
};

export interface MonthlyAttendanceChartProps {
  month: Date;
}

export function MonthlyAttendanceChart({ month }: MonthlyAttendanceChartProps) {
  const monthStart = startOfMonth(month);
  const monthEnd = endOfMonth(month);
  const fromISO = format(monthStart, 'yyyy-MM-dd');
  const toISO = format(monthEnd, 'yyyy-MM-dd');

  const { data, isLoading, isError, refetch } = useAttendance({
    employeeId: CURRENT_EMPLOYEE_ID,
    from: fromISO,
    to: toISO,
    pageSize: 31,
  });

  const chartData = [...(data?.data ?? [])]
    .sort((a, b) => (a.date < b.date ? -1 : 1))
    .map((rec) => ({
      day: format(new Date(`${rec.date}T00:00:00`), 'd'),
      hours: rec.hoursWorked,
      status: rec.status,
    }));

  return (
    <ChartContainer
      title="Hours worked"
      description={format(month, 'MMMM yyyy')}
      isLoading={isLoading}
      isError={isError}
      onRetry={() => refetch()}
      isEmpty={chartData.length === 0}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
          <XAxis
            dataKey="day"
            tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
            axisLine={{ stroke: 'hsl(var(--border))' }}
            tickLine={false}
            interval={1}
          />
          <YAxis
            tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
            axisLine={false}
            tickLine={false}
            width={28}
          />
          <Tooltip
            cursor={{ fill: 'hsl(var(--surface-muted))' }}
            formatter={(value: number) => [`${value}h`, 'Hours']}
            contentStyle={{
              backgroundColor: 'hsl(var(--surface))',
              border: '1px solid hsl(var(--border))',
              borderRadius: 8,
              fontSize: 12,
            }}
          />
          <Bar dataKey="hours" radius={[3, 3, 0, 0]} maxBarSize={14}>
            {chartData.map((entry, index) => (
              <Cell key={index} fill={STATUS_COLOR[entry.status]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
