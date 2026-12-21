# Auth Foundation

- **Status:** Done
- **Completed:** 2026-12-21
- **Scope:** Frontend
- **Tracker:** [Implementation Status](../implementation/status.md)
- **Flows:** [Role sign-in](../flows/role-sign-in.md)

## Overview
Session mirror with `ready` flag, `RequireAuth` role gating with single-shot safe redirects, Axios client.

## Key files
- `src/stores/auth.ts`, `src/components/require-auth.tsx`, `src/components/auth-sync.tsx`, `src/lib/redirect.ts`, `src/lib/api.ts`, `src/components/dev-login.tsx`

## Behavior & contracts
Roles: `client`, `guard`, `admin`, `super_admin`. Wrong role redirects to `/`. Session in `localStorage` key `gm_session`.

## Verification
`bun run typecheck`; dev sign-in per role.

## Related bugs
- None yet.

## Limitations & follow-ups
No real backend login; dev role switcher is DEV-only.
