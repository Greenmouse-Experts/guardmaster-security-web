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
### Step 2: Sign in *(Live wiring)*
- Real credentials via `POST /auth/login` + `GET /auth/me` (probed 2026-12-21); role-normalized redirect to the right workspace. A DEV-only role switcher remains for local work without an account.
### Step 3: Land on dashboard *(Live, scaffold pages)*
- `/client`, `/guard`, `/admin` (Super Admin uses the admin workspace; `/admin/super` redirects to `/admin`). All spec portal/admin routes render as scaffolds. **Feature:** [Dashboards](../features/dashboards.md), [Route scaffold](../features/route-scaffold.md)

## Exit & Terminal States
Sign out clears the session and returns to `/`.

## Edge Cases & Recovery
SSR renders a loading state until the session is hydrated (`ready`).
