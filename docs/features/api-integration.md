# API Integration (Axios + TanStack Query)

- **Status:** Done (foundation + auth/public/admin wiring; client/guard portal pages still scaffolds)
- **Completed:** 2026-12-21
- **Scope:** Frontend
- **Tracker:** [Implementation Status](../implementation/status.md)
- **Flows:** [Visitor journey](../flows/visitor-journey.md) · [Role sign-in](../flows/role-sign-in.md) · [Request to booking](../flows/request-to-booking.md)
- **API docs:** [docs/api/README.md](../api/README.md)

## Overview

REST integration follows `src/api/<domain>/` (types/keys/api/hooks) with a shared Axios client, probe-tailored `extractMessage`, `cleanParams`/`unwrapList`, and URL-driven GET params at call sites. All 165 frontend endpoints from the Postman contract (169 total minus Stripe/PayPal webhooks and health/root) are implemented as typed functions + hooks. Envelopes were live-probed against `https://guardmaster-security-api.onrender.com` on 2026-12-21 (see [docs/api/README.md](../api/README.md)).

## Key files

- `src/api/client.ts` — Axios client (default base = live Render backend, `VITE_API_URL` override; Bearer from Zustand store; 401 clears session)
- `src/api/extract-message.ts`, `src/api/params.ts`, `src/api/types.ts` — error/field extraction, param cleaning, list normalization (`{items,meta}` / bare arrays)
- `src/api/auth/` — login (+`/me` session load, role normalization), refresh, logout, OTP verify/forgot/reset, guard/client registration
- `src/api/public/` — services, blogs, faqs, site-info (wired to home/services/blogs/faqs/about with seed fallbacks)
- `src/api/files/` — presign → PUT → confirm uploads, 60s access URLs
- `src/api/client/`, `src/api/guard/`, `src/api/notifications/`, `src/api/tickets/`, `src/api/admin/{core,people,ops,finance,content}/` — generated from the Postman contract; hooks ready, pages still scaffolds
- `docs/api/` — index + one doc per domain (endpoints, relations, flow)

## Behavior & contracts

- Login: `POST /auth/login` → persist `{accessToken, refreshToken}` → `GET /auth/me` → normalized role/permissions → dashboard redirect (safe `redirect` param wins). Registration returns the same token pair (probed) and auto-logs in.
- Password recovery is OTP-based (`forgot-password` → 6-digit code → `reset-password`); email verification likewise.
- Errors: `{ statusCode, error, message: string | string[], path, timestamp }`; validation arrays map to field errors by leading field token. Success bodies usually have no `message` — callers pass fallbacks to `extractMessage`.
- Public pages fall back to seed content (`src/lib/site.ts`, `src/lib/content.ts`) only when the API errors/returns empty, labelled as preview where shown.
- No contact/enquiry endpoint exists in the contract; `/contact` remains a scaffold.

## Verification

- `bun run typecheck` and `bun run build` pass.
- Live probes (curl): health, public services (bare array), unknown slug 404 envelope, bad-login 401, validation 400 array, register client individual (201 token pair), login, `/me`, client profile, paginated requests list (`{items,meta}`), create request (201 `REQ-...`), refresh, forgot-password.
- Browser against `localhost:3000` + live API: real login with the probe account lands on `/client` with the session email; `/services/mobile-patrol-security` renders live API duties; wrong-credential submit shows the network/API error toast gracefully when the API is unreachable.
- Throwaway probe data on staging: client `probe.client.1797851546@example.com`, request `REQ-20261221-ED43A5` (delete via admin UI if unwanted).

## Related bugs

- None yet.

## Limitations & follow-ups

- Admin workspace is wired to the live API (dashboard KPIs, requests review/quote/shortlist chain, guards/clients verification, services CMS, assignments/shift ops, briefs, reports/incidents review, finance, tickets, content, staff/RBAC, settings, audit logs) with a mobile sidebar drawer; client/guard portal pages still render scaffolds (hooks ready).
- Auto-refresh on 401 is not implemented (interceptor only clears the session); wire `refreshSession()` once the first 401 UX is decided.
- Presign response field names and per-domain admin list shapes are assumed consistent with probed endpoints; tighten when first used live. `site-info` inner objects (contact/leadership/QR) are null today.
- Guard/admin role strings are normalized defensively; only `INDIVIDUAL_CLIENT` was probed live.
