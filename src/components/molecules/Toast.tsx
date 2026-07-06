import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import { motion } from 'framer-motion';

import { cn } from '@/lib/utils';
import type { ToastItem, ToastVariant } from '@/store/useToastStore';

const VARIANT_ICON: Record<ToastVariant, typeof CheckCircle2> = {
  success: CheckCircle2,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
};

const VARIANT_CLASSES: Record<ToastVariant, string> = {
  success: 'border-success/30 text-success [&_svg]:text-success',
  error: 'border-danger/30 text-danger [&_svg]:text-danger',
  warning: 'border-warning/30 text-warning [&_svg]:text-warning',
  info: 'border-accent/30 text-accent [&_svg]:text-accent',
};

export interface ToastProps {
  toast: ToastItem;
  onDismiss: (id: string) => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  const Icon = VARIANT_ICON[toast.variant];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: 40, scale: 0.95 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      role="status"
      aria-live="polite"
      className={cn(
        'pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-lg border bg-surface p-4 shadow-elevated',
        VARIANT_CLASSES[toast.variant]
      )}
    >
      <Icon size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-foreground">{toast.title}</p>
        {toast.description && (
          <p className="mt-0.5 text-sm text-muted-foreground">{toast.description}</p>
        )}
      </div>
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss notification"
        className="shrink-0 rounded-md p-0.5 text-muted-foreground hover:bg-surface-muted hover:text-foreground"
      >
        <X size={14} />
      </button>
    </motion.div>
  );
}
