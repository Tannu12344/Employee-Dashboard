import { Monitor, Moon, Sun } from 'lucide-react';

import { cn } from '@/lib/utils';
import { useThemeStore } from '@/store/useThemeStore';
import type { Theme } from '@/types';

const THEME_OPTIONS: { value: Theme; label: string; icon: typeof Sun }[] = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Monitor },
];

export function Settings() {
  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);

  return (
    <div className="max-w-xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Appearance is live now; profile and notification settings arrive
          with the forms phase (React Hook Form + Zod).
        </p>
      </div>

      <div className="rounded-lg border border-border bg-surface p-5 shadow-panel">
        <h2 className="text-sm font-medium">Appearance</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Choose how the dashboard looks on this device.
        </p>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {THEME_OPTIONS.map(({ value, label, icon: Icon }) => {
            const isActive = theme === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => setTheme(value)}
                aria-pressed={isActive}
                className={cn(
                  'flex flex-col items-center gap-2 rounded-md border px-3 py-3 text-sm transition-colors',
                  isActive
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-border text-muted-foreground hover:bg-surface-muted'
                )}
              >
                <Icon size={18} />
                {label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
