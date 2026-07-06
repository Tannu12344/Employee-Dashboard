import { CheckCircle2, Clock3, XCircle, Ban } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { Badge, type BadgeVariant } from '@/components/atoms/Badge';
import type { LeaveStatus } from '@/types';

const STATUS_CONFIG: Record<LeaveStatus, { label: string; variant: BadgeVariant; icon: LucideIcon }> = {
  pending: { label: 'Pending', variant: 'warning', icon: Clock3 },
  approved: { label: 'Approved', variant: 'success', icon: CheckCircle2 },
  rejected: { label: 'Rejected', variant: 'danger', icon: XCircle },
  cancelled: { label: 'Cancelled', variant: 'default', icon: Ban },
};

export function StatusChip({ status }: { status: LeaveStatus }) {
  const { label, variant, icon: Icon } = STATUS_CONFIG[status];
  return (
    <Badge variant={variant}>
      <Icon size={11} aria-hidden="true" />
      {label}
    </Badge>
  );
}
