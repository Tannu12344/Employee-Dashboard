import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UIState {
  /** Desktop: whether the sidebar is collapsed to icon-only width. */
  isSidebarCollapsed: boolean;
  toggleSidebarCollapsed: () => void;

  /** Mobile: whether the off-canvas sidebar drawer is open. */
  isMobileNavOpen: boolean;
  setMobileNavOpen: (open: boolean) => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set, get) => ({
      isSidebarCollapsed: false,
      toggleSidebarCollapsed: () =>
        set({ isSidebarCollapsed: !get().isSidebarCollapsed }),

      isMobileNavOpen: false,
      setMobileNavOpen: (open) => set({ isMobileNavOpen: open }),
    }),
    {
      name: 'ui-storage',
      // Mobile drawer state should never persist across page loads.
      partialize: (state) => ({
        isSidebarCollapsed: state.isSidebarCollapsed,
      }),
    }
  )
);
