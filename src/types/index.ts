import type { LucideIcon } from 'lucide-react';

/** Resolved theme value the user picks. 'system' follows the OS preference. */
export type Theme = 'light' | 'dark' | 'system';

/** The theme actually applied to the DOM after resolving 'system'. */
export type ResolvedTheme = 'light' | 'dark';

/** A single entry in the primary sidebar navigation. */
export interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
  /** Optional badge count, e.g. pending approvals. */
  badge?: number;
  /** Set for parent items that are considered active on nested routes too. */
  matchPrefix?: boolean;
}

/**
 * Core employee record. Extended fields (hire date, manager, etc.) were
 * added in the data-fetching phase — every mock record populates them.
 */
export interface Employee {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  avatarUrl?: string;
  status: 'active' | 'on-leave' | 'offboarded';
  phone: string;
  location: string;
  hireDate: string;
  birthDate: string;
  managerId: string | null;
  employmentType: 'full-time' | 'part-time' | 'contractor';
}

export * from './domain';
