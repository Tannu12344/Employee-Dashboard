import { Moon, Sun } from 'lucide-react';

import { useTheme } from '@/providers/ThemeProvider';
import { useThemeStore } from '@/store/useThemeStore';

/**
 * Toggles between explicit light/dark. Intentionally does not cycle through
 * 'system' here — that finer-grained choice lives on the Settings page.
 * Reads the resolved theme (not the raw preference) so the icon always
 * matches what's on screen, even when the preference is 'system'.
 */
export function ThemeToggle() {
  const { resolvedTheme } = useTheme();
  const setTheme = useThemeStore((state) => state.setTheme);

  const nextTheme = resolvedTheme === 'dark' ? 'light' : 'dark';

  return (
    <button
      type="button"
      onClick={() => setTheme(nextTheme)}
      aria-label={`Switch to ${nextTheme} mode`}
      className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
    >
      {resolvedTheme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
