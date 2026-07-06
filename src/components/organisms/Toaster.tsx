import { AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';

import { Toast } from '@/components/molecules/Toast';
import { useToastStore } from '@/store/useToastStore';

/**
 * Mounted once (in AppLayout) and driven entirely by useToastStore, so any
 * code anywhere — including outside React, like a query mutation's
 * onSuccess — can trigger a toast via `toast.success(...)` without prop
 * drilling or context wiring.
 */
export function Toaster() {
  const toasts = useToastStore((state) => state.toasts);
  const removeToast = useToastStore((state) => state.removeToast);

  useEffect(() => {
    const timers = toasts.map((t) =>
      setTimeout(() => removeToast(t.id), t.duration)
    );
    return () => timers.forEach(clearTimeout);
  }, [toasts, removeToast]);

  return createPortal(
    <div
      aria-label="Notifications"
      className="pointer-events-none fixed bottom-4 right-4 z-[100] flex w-full max-w-sm flex-col gap-2"
    >
      <AnimatePresence>
        {toasts.map((t) => (
          <Toast key={t.id} toast={t} onDismiss={removeToast} />
        ))}
      </AnimatePresence>
    </div>,
    document.body
  );
}
