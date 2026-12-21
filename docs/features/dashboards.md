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
- `/admin`: full spec module nav (requests, quotes, shortlists, assignments, shifts, site-briefs, shift-reports, incidents, verification, guards, clients, services, payments, payouts, complaints, reports, notifications, content, team, roles, settings, audit-logs). Super Admin uses the same workspace with elevated permissions; `/admin/super` redirects to `/admin`. Nav items carry `module:action` permission keys and are hidden when the user's permission list lacks them (backend still enforces).
- `/client`: overview, requests (+new/detail), quotes (+detail), shortlist detail, bookings (+detail), shifts, reports, billing, support, profile. `/client/payments` redirects to `/client/billing`.
- `/guard`: overview, profile, verification, availability, offers (+detail), shifts (+detail/report), reports, incidents/new, earnings, notifications. `/guard/assignments` → `/guard/offers`, `/guard/kyc` → `/guard/verification`.

## Verification
Typecheck, build, dev sign-in per role.

## Related bugs
- None yet.

## Limitations & follow-ups
Pages are scaffolds with no data (see [Route scaffold](route-scaffold.md)). Granular per-route permission guards still need the backend permission model; role checks above are the current enforcement.
