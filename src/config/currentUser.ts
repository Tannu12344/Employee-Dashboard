/**
 * There is no auth phase yet. Every "my attendance" / "my leave balance"
 * view on the dashboard needs *some* employee id to key off of, so we hard
 * -code the logged-in user here. Swapping this for a real session/auth
 * context later is a one-line change at each call site.
 */
export const CURRENT_EMPLOYEE_ID = 'emp-001';
