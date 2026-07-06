import { motion } from 'framer-motion';
import { format } from 'date-fns';

import { useEmployee } from '@/hooks/useEmployees';
import { CURRENT_EMPLOYEE_ID } from '@/config/currentUser';

function getGreeting(hour: number): string {
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export function WelcomeCard() {
  const { data: employee, isLoading } = useEmployee(CURRENT_EMPLOYEE_ID);
  const now = new Date();
  const firstName = employee?.name.split(' ')[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="relative overflow-hidden rounded-lg border border-border bg-primary p-6 text-primary-foreground shadow-panel"
    >
      <div className="relative z-10">
        <p className="text-sm text-primary-foreground/70">
          {format(now, 'EEEE, MMMM d, yyyy')}
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight">
          {getGreeting(now.getHours())}
          {!isLoading && firstName ? `, ${firstName}` : ''}
        </h1>
        <p className="mt-2 max-w-md text-sm text-primary-foreground/80">
          Here's what's happening across the org today — attendance,
          leave, and the latest announcements, all in one place.
        </p>
      </div>

      {/* Decorative accent, purely visual */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/20 blur-3xl"
      />
    </motion.div>
  );
}
