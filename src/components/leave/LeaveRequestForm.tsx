import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import { Button } from '@/components/atoms/Button';
import { Input } from '@/components/atoms/Input';
import { Select } from '@/components/atoms/Select';
import { Textarea } from '@/components/atoms/Textarea';
import { CURRENT_EMPLOYEE_ID } from '@/config/currentUser';
import { useCreateLeaveRequest } from '@/hooks/useLeaveRequests';
import { toast } from '@/lib/toast';
import {
  calculateLeaveDays,
  leaveRequestSchema,
  type LeaveRequestFormValues,
} from '@/schemas/leave.schema';

const TYPE_OPTIONS = [
  { label: 'Annual leave', value: 'annual' },
  { label: 'Sick leave', value: 'sick' },
  { label: 'Unpaid leave', value: 'unpaid' },
  { label: 'Parental leave', value: 'parental' },
  { label: 'Bereavement leave', value: 'bereavement' },
];

export interface LeaveRequestFormProps {
  onSuccess: () => void;
}

export function LeaveRequestForm({ onSuccess }: LeaveRequestFormProps) {
  const createLeaveRequest = useCreateLeaveRequest();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<LeaveRequestFormValues>({
    resolver: zodResolver(leaveRequestSchema),
    defaultValues: {
      type: 'annual',
      startDate: '',
      endDate: '',
      reason: '',
    },
  });

  const startDate = watch('startDate');
  const endDate = watch('endDate');
  const days = calculateLeaveDays(startDate, endDate);

  const onSubmit = handleSubmit((values) => {
    createLeaveRequest.mutate(
      {
        employeeId: CURRENT_EMPLOYEE_ID,
        type: values.type,
        startDate: values.startDate,
        endDate: values.endDate,
        days: calculateLeaveDays(values.startDate, values.endDate),
        reason: values.reason,
      },
      {
        onSuccess: () => {
          toast.success(
            'Leave request submitted',
            `Your ${values.type} leave request is pending approval.`
          );
          onSuccess();
        },
        onError: () => {
          toast.error(
            'Couldn\u2019t submit request',
            'Something went wrong. Please try again.'
          );
        },
      }
    );
  });

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <Select
        label="Leave type"
        required
        options={TYPE_OPTIONS}
        errorMessage={errors.type?.message}
        {...register('type')}
      />

      <div className="grid grid-cols-2 gap-3">
        <Input
          type="date"
          label="Start date"
          required
          errorMessage={errors.startDate?.message}
          {...register('startDate')}
        />
        <Input
          type="date"
          label="End date"
          required
          errorMessage={errors.endDate?.message}
          {...register('endDate')}
        />
      </div>

      {days > 0 && (
        <p className="rounded-md bg-accent/10 px-3 py-2 text-sm text-accent">
          This request covers <span className="font-semibold">{days}</span>{' '}
          day{days === 1 ? '' : 's'}.
        </p>
      )}

      <Textarea
        label="Reason"
        required
        placeholder="Briefly describe the reason for your leave…"
        errorMessage={errors.reason?.message}
        {...register('reason')}
      />

      <div className="flex justify-end gap-2 pt-2">
        <Button type="submit" isLoading={isSubmitting || createLeaveRequest.isPending}>
          Submit request
        </Button>
      </div>
    </form>
  );
}
