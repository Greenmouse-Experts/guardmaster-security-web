# Auth API

- **Folder:** `src/api/auth/`
- **Last updated:** 2026-12-21
- **Related features:** [API integration](../features/api-integration.md) · [Auth foundation](../features/auth-foundation.md)
- **Related flows:** [Role sign-in](../flows/role-sign-in.md) · [Visitor journey](../flows/visitor-journey.md)
- **Known bugs:** None

## Endpoints

| Method | Path | Auth | Query / Body Params | Response | Hook |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/auth/login` | — | `{ email, password }` | `TokenResponse` (unprobed; `loginAndLoadSession` then fetches `/me`) | `useLogin()` |
| `POST` | `/api/v1/auth/refresh` | — | `{ refreshToken }` | `TokenResponse` | `useRefreshSession()` |
| `POST` | `/api/v1/auth/logout` | Bearer | — | `MutationResponse` | `useLogout()` |
| `POST` | `/api/v1/auth/logout-all` | Bearer | — | `MutationResponse` | `useLogoutAll()` |
| `GET` | `/api/v1/auth/me` | Bearer | — | `AuthMe` (profile + effective permissions) | `useMe()` |
| `PATCH` | `/api/v1/auth/me/password` | Bearer | `{ currentPassword, newPassword }` | `MutationResponse` | `useChangePassword()` |
| `POST` | `/api/v1/auth/resend-verification` | — | `{ email }` | `MutationResponse` | `useResendVerification()` |
| `POST` | `/api/v1/auth/verify-email` | — | `{ email, code }` (6-digit OTP) | `MutationResponse` | `useVerifyEmail()` |
| `POST` | `/api/v1/auth/forgot-password` | — | `{ email }` (sends 6-digit OTP) | `MutationResponse` | `useForgotPassword()` |
| `POST` | `/api/v1/auth/reset-password` | — | `{ email, code, newPassword }` | `MutationResponse` | `useResetPassword()` |
| `POST` | `/api/v1/auth/register/guard` | — | Stage-1 guard payload (see `RegisterGuardRequest`; résumé via presigned upload first) | `MutationResponse` | `useRegisterGuard()` |
| `POST` | `/api/v1/auth/register/client/individual` | — | `{ fullName, email, phone, password, city, province?, addressLine? }` | `MutationResponse` | `useRegisterClientIndividual()` |
| `POST` | `/api/v1/auth/register/client/organisation` | — | `{ organisationName, contactName, email, phone, password, city, ...billing }` | `MutationResponse` | `useRegisterClientOrganisation()` |

## Relations & Dependencies

- **Reads/sets:** `useLogin` → `loginAndLoadSession` persists access+refresh tokens (`gm_session`/`gm_refresh_token`), fetches `/me`, normalizes role/permissions into the Zustand session; `useMe` re-reads the profile.
- **Invalidates:** login sets `authKeys.me()`; logout hooks clear the whole query cache on settle.
- **Used by:** `LoginForm` (`/login`, `/admin/login`), forgot/reset pages, both register pages, dashboard sign-out.

## Flow

```text
Login form submits { email, password }
  └─► useLogin → loginAndLoadSession
        ├─► POST /auth/login → pick access/refresh token (flexible field names, unprobed)
        ├─► persistSession(...)  (RequireAuth unblocks)
        ├─► GET /auth/me → normalized { role, permissions }
        └─► navigate(redirect ?? dashboardForRole(role))
  Error at any step → extractMessage(error|data) → field errors + toast
```

## Notes & Edge Cases

- Token response probed 2026-12-21: `{ user, accessToken, refreshToken, expiresIn: 900 }` on login/register (201)/refresh (refresh has no `user`). Pickers still accept a `token` alias defensively.
- Registration **does** return a token pair (probed), so the register pages call `applyTokenResponse` and land the user in their portal (guard registration still shows the under-review acknowledgement).
- Guard registration uploads the résumé first via `POST /files/presign-registration-resume` (public) — see [files.md](files.md).
