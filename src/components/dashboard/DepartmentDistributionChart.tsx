import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import { ChartContainer } from '@/components/molecules/ChartContainer';
import { useDepartmentDistribution } from '@/hooks/useEmployees';

const BAR_COLORS = [
  'hsl(var(--accent))',
  'hsl(var(--success))',
  'hsl(var(--warning))',
  'hsl(var(--danger))',
  'hsl(235 70% 72%)',
  'hsl(200 70% 55%)',
  'hsl(280 60% 65%)',
  'hsl(30 80% 60%)',
  'hsl(160 50% 45%)',
  'hsl(340 65% 60%)',
];

export function DepartmentDistributionChart() {
  const { data, isLoading, isError, refetch } = useDepartmentDistribution();

  return (
    <ChartContainer
      title="Department distribution"
      description="Active headcount by department"
      isLoading={isLoading}
      isError={isError}
      onRetry={() => refetch()}
      isEmpty={!data || data.length === 0}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data ?? []}
          layout="vertical"
          margin={{ top: 0, right: 16, left: 0, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
          <XAxis
            type="number"
            tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
            axisLine={false}
            tickLine={false}
            allowDecimals={false}
          />
          <YAxis
            type="category"
            dataKey="department"
            width={110}
            tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: 'hsl(var(--surface-muted))' }}
            contentStyle={{
              backgroundColor: 'hsl(var(--surface))',
              border: '1px solid hsl(var(--border))',
              borderRadius: 8,
              fontSize: 12,
            }}
          />
          <Bar dataKey="count" radius={[0, 4, 4, 0]} maxBarSize={18}>
            {(data ?? []).map((entry, index) => (
              <Cell key={entry.department} fill={BAR_COLORS[index % BAR_COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
