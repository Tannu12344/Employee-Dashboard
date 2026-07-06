import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

import { ChartContainer } from '@/components/molecules/ChartContainer';
import { useLeaveTypeDistribution } from '@/hooks/useLeaveRequests';
import type { LeaveType } from '@/types';

const TYPE_LABEL: Record<LeaveType, string> = {
  annual: 'Annual',
  sick: 'Sick',
  unpaid: 'Unpaid',
  parental: 'Parental',
  bereavement: 'Bereavement',
};

const TYPE_COLOR: Record<LeaveType, string> = {
  annual: 'hsl(var(--accent))',
  sick: 'hsl(var(--danger))',
  unpaid: 'hsl(var(--muted-foreground))',
  parental: 'hsl(var(--success))',
  bereavement: 'hsl(var(--warning))',
};

export function LeavePieChart() {
  const { data, isLoading, isError, refetch } = useLeaveTypeDistribution();

  const chartData = (data ?? []).map((entry) => ({
    ...entry,
    label: TYPE_LABEL[entry.type],
  }));

  return (
    <ChartContainer
      title="Leave by type"
      description="Approved leave days, org-wide"
      isLoading={isLoading}
      isError={isError}
      onRetry={() => refetch()}
      isEmpty={chartData.length === 0}
    >
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            dataKey="count"
            nameKey="label"
            innerRadius="55%"
            outerRadius="80%"
            paddingAngle={2}
          >
            {chartData.map((entry) => (
              <Cell key={entry.type} fill={TYPE_COLOR[entry.type]} stroke="none" />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(var(--surface))',
              border: '1px solid hsl(var(--border))',
              borderRadius: 8,
              fontSize: 12,
            }}
          />
          <Legend wrapperStyle={{ fontSize: 12 }} />
        </PieChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
