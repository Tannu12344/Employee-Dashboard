import { Bell, CalendarCheck, LayoutDashboard, Settings, Users, CalendarDays } from 'lucide-react';

import type { NavItem } from '@/types';

export const PRIMARY_NAV: NavItem[] = [
  { label: 'Dashboard', to: '/', icon: LayoutDashboard },
  { label: 'Attendance', to: '/attendance', icon: CalendarCheck },
  { label: 'Employees', to: '/employees', icon: Users, matchPrefix: true },
  { label: 'Leave', to: '/leave', icon: CalendarDays },
  { label: 'Announcements', to: '/announcements', icon: Bell },
  { label: 'Settings', to: '/settings', icon: Settings },
];
