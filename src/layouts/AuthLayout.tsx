import { Outlet } from 'react-router-dom';

export function AuthLayout() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-background px-4 text-foreground">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex items-center justify-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary font-mono text-xs font-bold text-primary-foreground">
            ED
          </div>
          <span className="text-sm font-semibold tracking-tight">
            Employee Dashboard
          </span>
        </div>
        <Outlet />
      </div>
    </div>
  );
}
