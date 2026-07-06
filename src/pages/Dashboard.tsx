import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import type { ReactNode } from 'react';

import {
  AttendanceSummaryCard,
  AttendanceTrendChart,
  DepartmentDistributionChart,
  LatestAnnouncementCard,
  LeaveBalanceCard,
  LeavePieChart,
  QuickActions,
  RecentActivities,
  UpcomingBirthdays,
  UpcomingEvents,
  UpcomingHolidays,
  WelcomeCard,
  WorkingHoursCard,
} from '@/components/dashboard';

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.25, ease: 'easeOut' } },
};

/** Wraps a dashboard section so the stagger animation applies uniformly. */
function Section({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <motion.div variants={item} className={className}>
      {children}
    </motion.div>
  );
}

export function Dashboard() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Welcome + quick actions */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Section className="lg:col-span-2">
          <WelcomeCard />
        </Section>
        <Section>
          <QuickActions />
        </Section>
      </div>

      {/* Core personal stats */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
        <Section className="lg:col-span-2">
          <AttendanceSummaryCard />
        </Section>
        <Section>
          <WorkingHoursCard />
        </Section>
        <Section>
          <LeaveBalanceCard />
        </Section>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Section className="lg:col-span-2">
          <AttendanceTrendChart />
        </Section>
        <Section>
          <LeavePieChart />
        </Section>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Section>
          <DepartmentDistributionChart />
        </Section>
        <Section>
          <LatestAnnouncementCard />
        </Section>
        <Section>
          <UpcomingHolidays />
        </Section>
      </div>

      {/* Feeds */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Section>
          <RecentActivities />
        </Section>
        <Section>
          <UpcomingBirthdays />
        </Section>
        <Section>
          <UpcomingEvents />
        </Section>
      </div>
    </motion.div>
  );
}
