import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { Theme } from '@/types';

interface ThemeState {
  /** The user's stored preference — may be 'system'. */
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

/**
 * Persists only the user's *preference*, not the resolved light/dark value.
 * ThemeProvider is responsible for resolving 'system' and writing the
 * `.dark` class to <html>. Storage key must match the inline script in
 * index.html that prevents a flash-of-wrong-theme on load.
 */
export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: 'system',
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'theme-storage',
    }
  )
);
