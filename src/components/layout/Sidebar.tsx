import { AnimatePresence, motion } from 'framer-motion';
import { ChevronsLeft, X } from 'lucide-react';

import { SidebarNavItem } from '@/components/layout/SidebarNavItem';
import { PRIMARY_NAV } from '@/config/navigation';
import { cn } from '@/lib/utils';
import { useUIStore } from '@/store/useUIStore';

const SIDEBAR_WIDTH_EXPANDED = 240;
const SIDEBAR_WIDTH_COLLAPSED = 72;

function SidebarBrand({ collapsed }: { collapsed: boolean }) {
  return (
    <div
      className={cn(
        'flex h-14 shrink-0 items-center gap-2 border-b border-border px-4',
        collapsed && 'justify-center px-0'
      )}
    >
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary font-mono text-xs font-bold text-primary-foreground">
        ED
      </div>
      {!collapsed && (
        <span className="truncate text-sm font-semibold tracking-tight">
          Employee Dashboard
        </span>
      )}
    </div>
  );
}

function SidebarContent({ collapsed }: { collapsed: boolean }) {
  const setMobileNavOpen = useUIStore((state) => state.setMobileNavOpen);

  return (
    <>
      <SidebarBrand collapsed={collapsed} />
      <nav className="flex-1 space-y-1 overflow-y-auto p-3 scrollbar-thin">
        {PRIMARY_NAV.map((item) => (
          <SidebarNavItem
            key={item.to}
            item={item}
            collapsed={collapsed}
            onNavigate={() => setMobileNavOpen(false)}
          />
        ))}
      </nav>
    </>
  );
}

/** Persistent sidebar for md+ viewports; collapses to an icon rail. */
function DesktopSidebar() {
  const isCollapsed = useUIStore((state) => state.isSidebarCollapsed);
  const toggleSidebarCollapsed = useUIStore(
    (state) => state.toggleSidebarCollapsed
  );

  return (
    <motion.aside
      initial={false}
      animate={{
        width: isCollapsed ? SIDEBAR_WIDTH_COLLAPSED : SIDEBAR_WIDTH_EXPANDED,
      }}
      transition={{ type: 'tween', duration: 0.18, ease: 'easeOut' }}
      className="relative hidden shrink-0 flex-col border-r border-border bg-surface md:flex"
    >
      <SidebarContent collapsed={isCollapsed} />

      <button
        type="button"
        onClick={toggleSidebarCollapsed}
        aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        className="absolute -right-3 top-16 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-surface text-muted-foreground shadow-panel hover:text-foreground"
      >
        <ChevronsLeft
          size={14}
          className={cn('transition-transform', isCollapsed && 'rotate-180')}
        />
      </button>
    </motion.aside>
  );
}

/** Off-canvas drawer for small viewports, opened from the Navbar's menu button. */
function MobileSidebar() {
  const isOpen = useUIStore((state) => state.isMobileNavOpen);
  const setMobileNavOpen = useUIStore((state) => state.setMobileNavOpen);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-0 bg-foreground/30"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden="true"
          />
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.2, ease: 'easeOut' }}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
            className="relative flex h-full w-[260px] flex-col bg-surface shadow-elevated"
          >
            <button
              type="button"
              onClick={() => setMobileNavOpen(false)}
              aria-label="Close navigation"
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-surface-muted"
            >
              <X size={18} />
            </button>
            <SidebarContent collapsed={false} />
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

export function Sidebar() {
  return (
    <>
      <DesktopSidebar />
      <MobileSidebar />
    </>
  );
}
