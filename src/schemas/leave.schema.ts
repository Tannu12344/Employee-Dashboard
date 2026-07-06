import { z } from 'zod';

const LEAVE_TYPES = ['annual', 'sick', 'unpaid', 'parental', 'bereavement'] as const;

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export const leaveRequestSchema = z
  .object({
    type: z.enum(LEAVE_TYPES, {
      required_error: 'Select a leave type',
    }),
    startDate: z.string().min(1, 'Start date is required'),
    endDate: z.string().min(1, 'End date is required'),
    reason: z
      .string()
      .min(10, 'Please provide at least 10 characters')
      .max(500, 'Keep it under 500 characters'),
  })
  .superRefine((data, ctx) => {
    if (data.startDate && data.endDate && data.endDate < data.startDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'End date cannot be before the start date',
        path: ['endDate'],
      });
    }

    // Sick leave can be reported after the fact; every other type must be
    // requested for today or a future date.
    if (data.type !== 'sick' && data.startDate && data.startDate < todayISO()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Start date cannot be in the past for this leave type',
        path: ['startDate'],
      });
    }
  });

export type LeaveRequestFormValues = z.infer<typeof leaveRequestSchema>;

export function calculateLeaveDays(startDate: string, endDate: string): number {
  if (!startDate || !endDate) return 0;
  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);
  const diff = Math.round((end.getTime() - start.getTime()) / 86_400_000);
  return diff >= 0 ? diff + 1 : 0;
}
