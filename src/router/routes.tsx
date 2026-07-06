import { createBrowserRouter } from 'react-router-dom';

import { AppLayout } from '@/layouts/AppLayout';
import { AuthLayout } from '@/layouts/AuthLayout';
import { Announcements } from '@/pages/Announcements';
import { Attendance } from '@/pages/Attendance';
import { Dashboard } from '@/pages/Dashboard';
import { EmployeeDetail } from '@/pages/EmployeeDetail';
import { Employees } from '@/pages/Employees';
import { Leave } from '@/pages/Leave';
import { Login } from '@/pages/Login';
import { NotFound } from '@/pages/NotFound';
import { Settings } from '@/pages/Settings';

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'attendance', element: <Attendance /> },
      { path: 'employees', element: <Employees /> },
      { path: 'employees/:employeeId', element: <EmployeeDetail /> },
      { path: 'leave', element: <Leave /> },
      { path: 'announcements', element: <Announcements /> },
      { path: 'settings', element: <Settings /> },
    ],
  },
  {
    element: <AuthLayout />,
    children: [{ path: 'login', element: <Login /> }],
  },
  { path: '*', element: <NotFound /> },
]);
