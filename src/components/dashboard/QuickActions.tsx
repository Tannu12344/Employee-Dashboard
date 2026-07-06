import { CalendarPlus, LogIn, Megaphone, Users } from 'lucide-react';
import { useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

import { Button } from '@/components/atoms/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/atoms/Card';
import { CURRENT_EMPLOYEE_ID } from '@/config/currentUser';
import { useClockIn } from '@/hooks/useAttendance';
import { cn } from '@/lib/utils';

const actionTileClasses = cn(
  'flex h-auto flex-col items-start gap-2 rounded-md border border-border bg-surface-muted p-3 text-left text-sm font-medium transition-colors',
  'hover:bg-surface-muted/70',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'
);

function ActionLink({
  to,
  icon: Icon,
  label,
}: {
  to: string;
  icon: LucideIcon;
  label: string;
}) {
  return (
    <Link to={to} className={actionTileClasses}>
      <Icon size={18} className="text-accent" aria-hidden="true" />
      <span>{label}</span>
    </Link>
  );
}

export function QuickActions() {
  const clockIn = useClockIn();
  const [justClockedIn, setJustClockedIn] = useState(false);

  const handleClockIn = () => {
    clockIn.mutate(CURRENT_EMPLOYEE_ID, {
      onSuccess: () => {
        setJustClockedIn(true);
        setTimeout(() => setJustClockedIn(false), 3000);
      },
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick actions</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-3">
        <Button
          variant="ghost"
          onClick={handleClockIn}
          isLoading={clockIn.isPending}
          className={cn(actionTileClasses, 'justify-start')}
        >
          {!clockIn.isPending && (
            <LogIn size={18} className="text-accent" aria-hidden="true" />
          )}
          <span>{justClockedIn ? 'Clocked in!' : 'Clock in'}</span>
        </Button>

        <ActionLink to="/leave" icon={CalendarPlus} label="Apply for leave" />
        <ActionLink to="/employees" icon={Users} label="View employees" />
        <ActionLink to="/announcements" icon={Megaphone} label="Announcements" />
      </CardContent>
    </Card>
  );
}
