import { format } from 'date-fns';
import { motion } from 'framer-motion';
import { Ban, CheckCircle2, CircleDashed, Clock3, XCircle } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { useEmployee } from '@/hooks/useEmployees';
import { cn } from '@/lib/utils';
import type { LeaveRequest } from '@/types';

interface TimelineStep {
  label: string;
  description?: string;
  date?: string;
  state: 'complete' | 'current' | 'upcoming' | 'rejected' | 'cancelled';
  icon: LucideIcon;
}

function buildSteps(request: LeaveRequest, reviewerName?: string): TimelineStep[] {
  const steps: TimelineStep[] = [
    {
      label: 'Request submitted',
      date: request.appliedOn,
      state: 'complete',
      icon: CheckCircle2,
    },
  ];

  if (request.status === 'pending') {
    steps.push({
      label: 'Awaiting approval',
      description: 'A manager needs to review this request.',
      state: 'current',
      icon: Clock3,
    });
    return steps;
  }

  if (request.status === 'cancelled') {
    steps.push({
      label: 'Cancelled',
      description: 'This request was withdrawn.',
      date: request.reviewedOn ?? undefined,
      state: 'cancelled',
      icon: Ban,
    });
    return steps;
  }

  steps.push({
    label: request.status === 'approved' ? 'Approved' : 'Rejected',
    description: reviewerName ? `Reviewed by ${reviewerName}` : 'Reviewed',
    date: request.reviewedOn ?? undefined,
    state: request.status === 'approved' ? 'complete' : 'rejected',
    icon: request.status === 'approved' ? CheckCircle2 : XCircle,
  });

  return steps;
}

const STATE_CLASSES: Record<TimelineStep['state'], string> = {
  complete: 'bg-success/10 text-success ring-success/30',
  current: 'bg-warning/10 text-warning ring-warning/30',
  upcoming: 'bg-muted text-muted-foreground ring-border',
  rejected: 'bg-danger/10 text-danger ring-danger/30',
  cancelled: 'bg-muted text-muted-foreground ring-border',
};

export function ApprovalTimeline({ request }: { request: LeaveRequest }) {
  const { data: reviewer } = useEmployee(request.reviewedBy ?? undefined);
  const steps = buildSteps(request, reviewer?.name);

  return (
    <ol className="space-y-0">
      {steps.map((step, index) => {
        const Icon = step.icon;
        const isLast = index === steps.length - 1;

        return (
          <motion.li
            key={step.label}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2, delay: index * 0.08 }}
            className="relative flex gap-3 pb-6 last:pb-0"
          >
            {!isLast && (
              <span
                aria-hidden="true"
                className="absolute left-4 top-8 h-[calc(100%-1.5rem)] w-px bg-border"
              />
            )}
            <span
              className={cn(
                'flex h-8 w-8 shrink-0 items-center justify-center rounded-full ring-1',
                STATE_CLASSES[step.state]
              )}
            >
              {step.state === 'current' ? (
                <CircleDashed size={16} className="animate-pulse" aria-hidden="true" />
              ) : (
                <Icon size={16} aria-hidden="true" />
              )}
            </span>
            <div className="min-w-0 pt-1">
              <p className="text-sm font-medium">{step.label}</p>
              {step.description && (
                <p className="text-xs text-muted-foreground">{step.description}</p>
              )}
              {step.date && (
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {format(new Date(`${step.date}T00:00:00`), 'MMM d, yyyy')}
                </p>
              )}
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}
