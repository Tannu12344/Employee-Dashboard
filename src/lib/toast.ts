import { useToastStore } from '@/store/useToastStore';
import type { ToastVariant } from '@/store/useToastStore';

const DEFAULT_DURATION = 4500;

function push(variant: ToastVariant, title: string, description?: string, duration = DEFAULT_DURATION) {
  return useToastStore.getState().addToast({ variant, title, description, duration });
}

/**
 * Fire-and-forget toast notifications, in the shape of react-hot-toast /
 * sonner: `toast.success('Saved')`. Works outside React (e.g. inside a
 * TanStack Query `onSuccess`/`onError`) because it reads the Zustand store
 * imperatively via `getState()` rather than a hook.
 */
export const toast = {
  success: (title: string, description?: string) => push('success', title, description),
  error: (title: string, description?: string) => push('error', title, description),
  info: (title: string, description?: string) => push('info', title, description),
  warning: (title: string, description?: string) => push('warning', title, description),
  dismiss: (id: string) => useToastStore.getState().removeToast(id),
};
