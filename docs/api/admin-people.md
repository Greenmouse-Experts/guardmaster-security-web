# admin/people API

- **Folder:** `src/api/admin/people/`
- **Last updated:** 2026-12-21
- **Source contract:** Postman collection (request schemas + query params). Response envelopes: see [README.md](README.md) (live-probed 2026-12-21 for representative endpoints; per-domain admin shapes assumed consistent).

## Endpoints

| Method | Path | Auth | Query / Body Params | Response | Hook |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/admin/guards/run-licence-expiry-scan` | Bearer | — | | |
| `POST` | `/api/v1/admin/guards/internal` | Bearer | — | | |
| `POST` | `/api/v1/admin/guards/:guardProfileId/licence-check` | Bearer | — | | |
| `PATCH` | `/api/v1/admin/guards/:guardProfileId/verification` | Bearer | — | | |
| `PATCH` | `/api/v1/admin/guards/:guardProfileId/status` | Bearer | — | | |
| `GET` | `/api/v1/admin/guards/:guardProfileId/onboarding-private` | Bearer | — | | |
| `GET` | `/api/v1/admin/guards/:guardProfileId/performance` | Bearer | — | | |
| `GET` | `/api/v1/admin/guards/:guardProfileId` | Bearer | — | | |
| `GET` | `/api/v1/admin/guards` | Bearer | `page`, `limit`, `guardType`, `verificationStatus`, `city`, `search`, `expiringWithinDays` | | |
| `GET` | `/api/v1/admin/rbac/permissions` | Bearer | — | | |
| `PUT` | `/api/v1/admin/rbac/roles/:roleId/permissions` | Bearer | — | | |
| `GET` | `/api/v1/admin/rbac/roles` | Bearer | — | | |
| `POST` | `/api/v1/admin/rbac/roles` | Bearer | — | | |
| `PATCH` | `/api/v1/admin/staff/:userId/status` | Bearer | — | | |
| `PATCH` | `/api/v1/admin/staff/:userId` | Bearer | — | | |
| `GET` | `/api/v1/admin/staff` | Bearer | — | | |
| `POST` | `/api/v1/admin/staff` | Bearer | — | | |
| `PATCH` | `/api/v1/admin/clients/:clientProfileId/verification` | Bearer | — | | |
| `PATCH` | `/api/v1/admin/clients/:clientProfileId/status` | Bearer | — | | |
| `GET` | `/api/v1/admin/clients/:clientProfileId` | Bearer | — | | |
| `GET` | `/api/v1/admin/clients` | Bearer | `page`, `limit`, `clientType`, `verificationStatus`, `search` | | |

## Notes & Edge Cases

Includes restricted onboarding-private reads (SIN/banking/screening) — audit-logged, super-permission gated.
Request payload fields are generated from Postman body samples and are all optional in the generated types. List responses are normalized with `unwrapList` (`src/api/params.ts`): bare arrays (public) or `{ items, meta }` (authenticated, probed on client requests).
