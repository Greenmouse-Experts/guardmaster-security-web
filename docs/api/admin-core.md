# admin/core API

- **Folder:** `src/api/admin/core/`
- **Last updated:** 2026-12-21
- **Source contract:** Postman collection (request schemas + query params). Response envelopes: see [README.md](README.md) (live-probed 2026-12-21 for representative endpoints; per-domain admin shapes assumed consistent).

## Endpoints

| Method | Path | Auth | Query / Body Params | Response | Hook |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/admin/audit-logs` | Bearer | `page`, `limit`, `actorUserId`, `action`, `entityType`, `sensitiveOnly`, `from`, `to` | | |
| `PUT` | `/api/v1/admin/settings/:key` | Bearer | — | | |
| `GET` | `/api/v1/admin/settings` | Bearer | — | | |
| `PATCH` | `/api/v1/admin/alerts/:alertId/status` | Bearer | — | | |
| `GET` | `/api/v1/admin/alerts` | Bearer | `page`, `limit`, `status`, `severity` | | |
| `PUT` | `/api/v1/admin/notification-templates/:eventKey` | Bearer | — | | |
| `GET` | `/api/v1/admin/notification-templates` | Bearer | — | | |
| `GET` | `/api/v1/admin/feedback` | Bearer | — | | |
| `PATCH` | `/api/v1/admin/tickets/:ticketId` | Bearer | — | | |
| `GET` | `/api/v1/admin/tickets` | Bearer | `page`, `limit`, `status` | | |
| `GET` | `/api/v1/admin/dashboard/summary` | Bearer | — | | |
| `GET` | `/api/v1/admin/reports/operational` | Bearer | `from`, `to` | | |
| `GET` | `/api/v1/admin/reports/financial` | Bearer | `from`, `to` | | |

## Notes & Edge Cases

Dashboard summary is role-scoped; financial KPIs hidden unless the user holds finance permission (per contract description).
Request payload fields are generated from Postman body samples and are all optional in the generated types. List responses are normalized with `unwrapList` (`src/api/params.ts`): bare arrays (public) or `{ items, meta }` (authenticated, probed on client requests).
