import { Modal } from '@/components/organisms/Modal';
import { LeaveRequestForm } from '@/components/leave/LeaveRequestForm';

export interface LeaveRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LeaveRequestModal({ isOpen, onClose }: LeaveRequestModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Apply for leave"
      description="Submit a new leave request for approval."
    >
      <LeaveRequestForm onSuccess={onClose} />
    </Modal>
  );
}
