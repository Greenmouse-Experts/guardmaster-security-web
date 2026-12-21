# API Integration Index

- **Base URL env:** `VITE_API_URL` (default `http://localhost:8090`; paths include `/api/v1/...`)
- **Last updated:** 2026-12-21
- **Client:** `src/api/client.ts` (SSR-safe Axios; Bearer token read lazily in the browser from the Zustand auth store; 401 on non-auth endpoints clears the local session)
- **Message extractor:** `src/api/extract-message.ts` (`extractMessage(error | data, fallback)` → `{ message, fieldErrors, status }`)
- **Params:** `cleanParams` + defensive `unwrapList` in `src/api/params.ts`
- **Source contract:** `Guardmaster Securityhaus™ Marketplace API.postman_collection.json` (169 endpoints)

## Probe Status (read this first)

**Live-probed 2026-12-21 against `https://guardmaster-security-api.onrender.com`** (Render free tier; first call took ~32s cold-start). Request contracts come from the Postman collection (169 endpoints; saved response bodies there are null, but success codes are recorded). Exact observed envelopes:

- **Health:** `GET /api/health` → `200 { status, runtime, timestamp, services: { postgres, redis } }`; `GET /api` → `200 { name, status, docs }`.
- **Success (single):** bare entity object, no envelope — e.g. `GET /public/services/:slug`, `POST /client/requests` (201, entity with `referenceNo: "REQ-..."`, `status: "PENDING_ADMIN_REVIEW"`).
- **Success (public list):** bare array — `GET /public/services` → `[ ... ]`; `/public/faqs`, `/public/blogs` → `[]` when nothing is published.
- **Success (authenticated paginated list):** `{ items: [...], meta: { page, limit, total, totalPages } }` — probed on `GET /client/requests?page=1&limit=20`. Other authed lists are assumed to share this (same framework) but were not individually probed.
- **Auth mutations:** `POST /auth/login` (200), `POST /auth/register/client/individual` (201) and `POST /auth/refresh` (200) → `{ user: { id, email, role, status, emailVerified, permissions: [] }, accessToken, refreshToken, expiresIn: 900 }` (register's `user` also has `clientProfileId`, `clientType`; refresh omits `user`). Roles probed: `INDIVIDUAL_CLIENT`.
- **Mutation message:** generally **no `message` field** (entity/token body only) — except e.g. `POST /auth/forgot-password` → `200 { success: true, message: "If an account with that email exists, a reset code has been sent." }`. Frontend toasts must pass a fallback (extractMessage does).
- **Validation error (400):** `{ statusCode: 400, error: "Bad Request", message: ["<field> <constraint>", ...], path, timestamp }` — `message` is a string array; `extractMessage` joins it and derives `fieldErrors` from the leading field token.
- **Auth/not-found errors:** same envelope with string `message` — 401 `"Invalid email or password"` / `"Authentication token is required"`, 404 `"Published security service \"<slug>\" not found"`.
- **Site info:** `GET /public/site-info` → `{ brandName, licenceStatement: null, contact: null, coreValues: [...], leadershipProfile: null, qrDestinations: null, affiliations: [] }`.

Verified end-to-end in the browser with a throwaway probe client account against the live API: login → `/me` → `/client` dashboard; public service page renders live API duties. Probe artifacts left on staging: one client account (`probe.client.1797851546@example.com`) and one request (`REQ-20261221-ED43A5`) — delete via admin UI if unwanted.

Still unprobed: per-domain admin list envelopes (assumed `{ items, meta }`), presign-upload response field names (pickers accept common aliases in `src/api/files/api.ts`), `site-info` inner shapes for contact/leadership/QR (null today), guard/admin login role strings (`ORGANISATION_CLIENT`, `GUARD`, `ADMIN`, `SUPER_ADMIN` are normalized defensively in `normalizeRole`).

## Auth Rules

- `POST /api/v1/auth/login { email, password }` → `{ user, accessToken, refreshToken, expiresIn }` (probed). The login hook (`loginAndLoadSession` in `src/api/auth/api.ts`) persists the pair, then fetches `GET /auth/me` so role/permissions come from the profile; backend role strings are normalized (`INDIVIDUAL_CLIENT`/`ORGANISATION_CLIENT`/`GUARD`/`ADMIN`/`SUPER_ADMIN` → frontend roles) and routing uses `dashboardForRole`. Registration returns the same token pair (probed 201), so register pages auto-login via `applyTokenResponse`.
- Authenticated calls send `Authorization: Bearer <accessToken>`. `POST /auth/refresh { refreshToken }` → `{ accessToken, refreshToken, expiresIn }` (probed, no `user`); `refreshSession()` persists the new pair. Refresh is **not** auto-retried by the Axios client yet — the 401 interceptor only clears the local session. `POST /auth/logout` revokes server-side best-effort; sign-out always clears the local session.
- Password recovery is OTP-based: `forgot-password { email }` → emailed 6-digit code → `reset-password { email, code, newPassword }` (revokes sessions, per contract). Email verification likewise uses a 6-digit OTP (`verify-email`, `resend-verification`).
- File download URLs (`GET /files/:fileId/access-url`) are short-lived (60s), RBAC-checked and audit-logged — never put file ids/tokens in URLs beyond the API path itself, and never log sensitive values.

## Domains

| Domain | Base Path | Folder | Doc | Related Features / Flows |
| :--- | :--- | :--- | :--- | :--- |
| Auth | `/api/v1/auth` | `src/api/auth/` | [auth.md](auth.md) | [API integration](../features/api-integration.md) · [Role sign-in](../flows/role-sign-in.md) |
| Public | `/api/v1/public` | `src/api/public/` | [public.md](public.md) | [API integration](../features/api-integration.md) · [Visitor journey](../flows/visitor-journey.md) |
| Client | `/api/v1/client` | `src/api/client/` | [client.md](client.md) | [Request to booking](../flows/request-to-booking.md) |
| Guard | `/api/v1/guard` | `src/api/guard/` | [guard.md](guard.md) | [Request to booking](../flows/request-to-booking.md) |
| Notifications | `/api/v1/notifications` | `src/api/notifications/` | [notifications.md](notifications.md) | — |
| Tickets | `/api/v1/tickets` | `src/api/tickets/` | [tickets.md](tickets.md) | [Request to booking](../flows/request-to-booking.md) |
| Files | `/api/v1/files` | `src/api/files/` | [files.md](files.md) | [Visitor journey](../flows/visitor-journey.md) |
| Admin core | `/api/v1/admin` (dashboard, reports, audit-logs, settings, alerts, templates, feedback, tickets) | `src/api/admin/core/` | [admin-core.md](admin-core.md) | — |
| Admin people | `/api/v1/admin` (guards, clients, staff, rbac) | `src/api/admin/people/` | [admin-people.md](admin-people.md) | — |
| Admin ops | `/api/v1/admin` (requests, quotes, bookings, shifts, change-requests, shift-reports, incidents) | `src/api/admin/ops/` | [admin-ops.md](admin-ops.md) | [Request to booking](../flows/request-to-booking.md) |
| Admin finance | `/api/v1/admin/finance` | `src/api/admin/finance/` | [admin-finance.md](admin-finance.md) | — |
| Admin content | `/api/v1/admin` (services, cms) | `src/api/admin/content/` | [admin-content.md](admin-content.md) | [Visitor journey](../flows/visitor-journey.md) |

Excluded from the frontend layer (server-to-server): `POST /api/v1/webhooks/payments/stripe|paypal`. Health: `GET /api/health`, `GET /api` (no hook yet).

## Conventions

- HTTP functions are pure Axios calls in `api.ts` (no React); `hooks.ts` wraps them with TanStack Query and invalidates the resource's lists (and detail where the mutation carries the id).
- GET list params are driven by route `validateSearch` (URL searchParams) at call sites — see the wired public pages; portal/admin pages are not wired yet, so their future list pages must follow the same rule (never mirror page/status/q in `useState`; transient input state only for debouncing, then write to URL).
- Mutations: `toast.success(extractMessage(data, '...').message)` on success; on error map `fieldErrors` to form fields and toast `message`.
- PDF endpoints return `Blob` (`responseType: 'blob'`); trigger downloads from a mutation hook, never via plain links (they need the Bearer header).
