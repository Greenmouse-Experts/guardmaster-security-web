# Role Sign-in

- **Status:** Partial
- **Actor:** Client / Guard / Admin / Super Admin
- **Last updated:** 2026-12-21
- **Previous flow:** [Visitor journey](visitor-journey.md)
- **Next flow:** Final state (dashboards are placeholders)
- **Master map:** [App Flows](README.md) · [Implementation Status](../implementation/status.md)

## Steps
### Step 1: Open protected route *(Live)*
- Unauthenticated users go to `/login?redirect=...` (admin routes: `/admin/login`); wrong role goes to `/`. **Feature:** [Auth](../features/auth-foundation.md)
### Step 2: Sign in *(Planned)*
- Real credentials. Today a DEV-only role switcher is used.
### Step 3: Land on dashboard *(Live, placeholder)*
- `/client`, `/guard`, `/admin`, `/admin/super`. **Feature:** [Dashboards](../features/dashboards.md)

## Exit & Terminal States
Sign out clears the session and returns to `/`.

## Edge Cases & Recovery
SSR renders a loading state until the session is hydrated (`ready`).
