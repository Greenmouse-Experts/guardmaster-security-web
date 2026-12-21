# Role Dashboards

- **Status:** Done (navigation shell with placeholder pages)
- **Completed:** 2026-12-21
- **Scope:** Frontend
- **Tracker:** [Implementation Status](../implementation/status.md)
- **Flows:** [Role sign-in](../flows/role-sign-in.md)

## Overview
Shared `DashboardShell` sidebar layout for Admin/Super Admin, Client and Guard, each gated by `RequireAuth` before children render.

## Key files
- `src/components/dashboard-shell.tsx`, `src/routes/admin/**`, `src/routes/client/**`, `src/routes/guard/**`

## Behavior & contracts
- `/admin`: overview, requests, guards, clients, services, payments, reports; `/admin/super` (super admin only link).
- `/client`: overview, requests, new request, payments, profile.
- `/guard`: overview, assignments, earnings, KYC, profile.

## Verification
Typecheck, build, dev sign-in per role.

## Related bugs
- None yet.

## Limitations & follow-ups
Pages are placeholders with no data. `/admin/super` is reachable by plain admins by URL (guard to add).
