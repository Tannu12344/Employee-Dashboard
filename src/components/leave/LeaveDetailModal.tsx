import { format } from 'date-fns';

import { Button } from '@/components/atoms/Button';
import { ApprovalTimeline } from '@/components/leave/ApprovalTimeline';
import { StatusChip } from '@/components/leave/StatusChip';
import { Modal } from '@/components/organisms/Modal';
import { useUpdateLeaveStatus } from '@/hooks/useLeaveRequests';
import { toast } from '@/lib/toast';
import type { LeaveRequest, LeaveType } from '@/types';

const TYPE_LABEL: Record<LeaveType, string> = {
  annual: 'Annual leave',
  sick: 'Sick leave',
  unpaid: 'Unpaid leave',
  parental: 'Parental leave',
  bereavement: 'Bereavement leave',
};

export interface LeaveDetailModalProps {
  request: LeaveRequest | null;
  onClose: () => void;
}

export function LeaveDetailModal({ request, onClose }: LeaveDetailModalProps) {
  const updateStatus = useUpdateLeaveStatus();

  if (!request) return null;

  const handleCancel = () => {
    updateStatus.mutate(
      { id: request.id, status: 'cancelled' },
      {
        onSuccess: () => {
          toast.info('Leave request cancelled');
          onClose();
        },
        onError: () => {
          toast.error("Couldn't cancel request", 'Please try again.');
        },
      }
    );
  };

  return (
    <Modal
      isOpen={Boolean(request)}
      onClose={onClose}
      title={TYPE_LABEL[request.type]}
      description={`${format(new Date(`${request.startDate}T00:00:00`), 'MMM d')} – ${format(
        new Date(`${request.endDate}T00:00:00`),
        'MMM d, yyyy'
      )} · ${request.days} day${request.days === 1 ? '' : 's'}`}
      footer={
        request.status === 'pending' ? (
          <Button
            variant="danger"
            size="sm"
            onClick={handleCancel}
            isLoading={updateStatus.isPending}
          >
            Cancel request
          </Button>
        ) : undefined
      }
    >
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Status</span>
          <StatusChip status={request.status} />
        </div>

        <div>
          <p className="text-sm text-muted-foreground">Reason</p>
          <p className="mt-1 text-sm">{request.reason}</p>
        </div>

        <div>
          <p className="mb-3 text-sm font-medium">Timeline</p>
          <ApprovalTimeline request={request} />
        </div>
      </div>
    </Modal>
  );
}
