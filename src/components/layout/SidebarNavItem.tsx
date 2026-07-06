import { NavLink } from 'react-router-dom';

import { cn } from '@/lib/utils';
import type { NavItem } from '@/types';

interface SidebarNavItemProps {
  item: NavItem;
  collapsed: boolean;
  onNavigate?: () => void;
}

export function SidebarNavItem({
  item,
  collapsed,
  onNavigate,
}: SidebarNavItemProps) {
  const { label, to, icon: Icon, badge } = item;

  return (
    <NavLink
      to={to}
      end={to === '/'}
      onClick={onNavigate}
      title={collapsed ? label : undefined}
      className={({ isActive }) =>
        cn(
          'group relative flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
          collapsed && 'justify-center px-0',
          isActive
            ? 'bg-accent/10 text-accent'
            : 'text-muted-foreground hover:bg-surface-muted hover:text-foreground'
        )
      }
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <span className="absolute left-0 h-5 w-0.5 rounded-full bg-accent" />
          )}
          <Icon size={18} strokeWidth={2} className="shrink-0" />
          {!collapsed && <span className="truncate">{label}</span>}
          {!collapsed && badge !== undefined && (
            <span className="ml-auto rounded-full bg-accent px-1.5 py-0.5 text-[11px] font-semibold leading-none text-accent-foreground">
              {badge}
            </span>
          )}
        </>
      )}
    </NavLink>
  );
}
