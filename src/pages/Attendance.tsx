import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { useState } from 'react';

import {
  AttendanceCalendar,
  AttendanceFiltersBar,
  AttendanceHistoryTable,
  AttendanceStatsRow,
  MonthlyAttendanceChart,
} from '@/components/attendance';
import type { AttendanceFilters } from '@/components/attendance/AttendanceFiltersBar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/atoms/Card';
import { PageHeader } from '@/components/molecules/PageHeader';

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.25, ease: 'easeOut' } },
};

const EMPTY_FILTERS: AttendanceFilters = { search: '', status: '', from: '', to: '' };

export function Attendance() {
  const [calendarMonth, setCalendarMonth] = useState(() => new Date());
  const [filters, setFilters] = useState<AttendanceFilters>(EMPTY_FILTERS);
  const [page, setPage] = useState(1);

  const handleFiltersChange = (next: AttendanceFilters) => {
    setFilters(next);
    setPage(1); // reset pagination whenever filters change
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item}>
        <PageHeader
          title="Attendance"
          description="Your check-ins, hours, and history for the last 30 days."
        />
      </motion.div>

      <motion.div variants={item}>
        <AttendanceStatsRow />
      </motion.div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <motion.div variants={item}>
          <AttendanceCalendar month={calendarMonth} onMonthChange={setCalendarMonth} />
        </motion.div>
        <motion.div variants={item}>
          <MonthlyAttendanceChart month={calendarMonth} />
        </motion.div>
      </div>

      <motion.div variants={item}>
        <Card>
          <CardHeader>
            <CardTitle>History</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <AttendanceFiltersBar filters={filters} onChange={handleFiltersChange} />
            <AttendanceHistoryTable filters={filters} page={page} onPageChange={setPage} />
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
