export type AttendanceStatus = 'present' | 'absent' | 'late' | 'half-day' | 'holiday' | 'weekend';

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  date: string; // ISO date, yyyy-MM-dd
  status: AttendanceStatus;
  checkIn: string | null; // ISO datetime
  checkOut: string | null; // ISO datetime
  hoursWorked: number;
}

export type LeaveType = 'annual' | 'sick' | 'unpaid' | 'parental' | 'bereavement';
export type LeaveStatus = 'pending' | 'approved' | 'rejected' | 'cancelled';

export interface LeaveRequest {
  id: string;
  employeeId: string;
  type: LeaveType;
  status: LeaveStatus;
  startDate: string; // ISO date
  endDate: string; // ISO date
  days: number;
  reason: string;
  appliedOn: string; // ISO date
  reviewedBy: string | null;
  reviewedOn: string | null;
}

export type AnnouncementCategory = 'general' | 'policy' | 'event' | 'urgent' | 'celebration';

export interface Announcement {
  id: string;
  title: string;
  body: string;
  category: AnnouncementCategory;
  author: string;
  publishedAt: string; // ISO datetime
  pinned: boolean;
}

export interface Holiday {
  id: string;
  name: string;
  date: string; // ISO date
  type: 'public' | 'company';
}

export type NotificationType =
  | 'leave-approved'
  | 'leave-rejected'
  | 'announcement'
  | 'attendance'
  | 'system';

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  createdAt: string; // ISO datetime
  read: boolean;
  link?: string;
}
