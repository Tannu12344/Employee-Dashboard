import { CalendarCheck, CalendarClock, HeartPulse, TimerReset } from 'lucide-react';

import { StatCard } from '@/components/molecules/StatCard';
import { CURRENT_EMPLOYEE_ID } from '@/config/currentUser';
import { useLeaveBalance } from '@/hooks/useLeaveRequests';

const ANNUAL_ALLOWANCE = 20;

export function LeaveBalanceCards() {
  const { data, isLoading } = useLeaveBalance(CURRENT_EMPLOYEE_ID);

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      <StatCard
        label="Annual days remaining"
        value={data?.annualRemaining ?? 0}
        suffix={` / ${ANNUAL_ALLOWANCE}`}
        icon={CalendarCheck}
        isLoading={isLoading}
        accentClassName="bg-accent/10 text-accent"
      />
      <StatCard
        label="Annual days used"
        value={data?.annualUsed ?? 0}
        icon={TimerReset}
        isLoading={isLoading}
        accentClassName="bg-muted text-muted-foreground"
      />
      <StatCard
        label="Sick days used"
        value={data?.sickUsed ?? 0}
        icon={HeartPulse}
        isLoading={isLoading}
        accentClassName="bg-danger/10 text-danger"
      />
      <StatCard
        label="Pending requests"
        value={data?.pendingCount ?? 0}
        icon={CalendarClock}
        isLoading={isLoading}
        accentClassName="bg-warning/10 text-warning"
      />
    </div>
  );
}
