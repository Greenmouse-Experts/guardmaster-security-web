# admin/ops API

- **Folder:** `src/api/admin/ops/`
- **Last updated:** 2026-12-21
- **Source contract:** Postman collection (request schemas + query params). Response envelopes: see [README.md](README.md) (live-probed 2026-12-21 for representative endpoints; per-domain admin shapes assumed consistent).

## Endpoints

| Method | Path | Auth | Query / Body Params | Response | Hook |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/admin/requests/:requestId/review` | Bearer | — | | |
| `POST` | `/api/v1/admin/requests/:requestId/quotes` | Bearer | — | | |
| `POST` | `/api/v1/admin/requests/:requestId/shortlist` | Bearer | — | | |
| `GET` | `/api/v1/admin/requests/:requestId/shortlist` | Bearer | — | | |
| `GET` | `/api/v1/admin/requests/:requestId` | Bearer | — | | |
| `PATCH` | `/api/v1/admin/requests/:requestId` | Bearer | — | | |
| `GET` | `/api/v1/admin/requests` | Bearer | `page`, `limit`, `status`, `serviceId`, `clientProfileId`, `fromDate`, `toDate`, `search` | | |
| `GET` | `/api/v1/admin/quotes/:quoteId/pdf` | Bearer | — | | |
| `POST` | `/api/v1/admin/quotes/:quoteId/send` | Bearer | — | | |
| `GET` | `/api/v1/admin/quotes/:quoteId` | Bearer | — | | |
| `PATCH` | `/api/v1/admin/quotes/:quoteId` | Bearer | — | | |
| `POST` | `/api/v1/admin/bookings/:bookingId/confirm` | Bearer | — | | |
| `PATCH` | `/api/v1/admin/bookings/:bookingId/brief/verify` | Bearer | — | | |
| `GET` | `/api/v1/admin/bookings/:bookingId/brief` | Bearer | — | | |
| `GET` | `/api/v1/admin/bookings/:bookingId/eligible-guards` | Bearer | `guardType`, `shiftId`, `minExperienceYears`, `city` | | |
| `POST` | `/api/v1/admin/bookings/:bookingId/shifts` | Bearer | — | | |
| `PATCH` | `/api/v1/admin/change-requests/:changeRequestId` | Bearer | — | | |
| `GET` | `/api/v1/admin/change-requests` | Bearer | — | | |
| `GET` | `/api/v1/admin/shifts/:shiftId/history` | Bearer | — | | |
| `POST` | `/api/v1/admin/shifts/:shiftId/assign` | Bearer | — | | |
| `POST` | `/api/v1/admin/shifts/:shiftId/dispatch` | Bearer | — | | |
| `POST` | `/api/v1/admin/shifts/:shiftId/reassign` | Bearer | — | | |
| `POST` | `/api/v1/admin/shifts/:shiftId/cancel` | Bearer | — | | |
| `GET` | `/api/v1/admin/shifts` | Bearer | `page`, `limit`, `status`, `bookingId` | | |
| `PATCH` | `/api/v1/admin/shift-reports/:reportId/review` | Bearer | — | | |
| `GET` | `/api/v1/admin/shift-reports/:reportId` | Bearer | — | | |
| `GET` | `/api/v1/admin/shift-reports` | Bearer | `page`, `limit`, `status`, `bookingId` | | |
| `GET` | `/api/v1/admin/incidents/:incidentId` | Bearer | — | | |
| `PATCH` | `/api/v1/admin/incidents/:incidentId` | Bearer | — | | |
| `GET` | `/api/v1/admin/incidents` | Bearer | `page`, `limit`, `status`, `severity`, `bookingId` | | |

## Notes & Edge Cases

Request→quote→booking→assignment operations. Quote send supersedes prior active revisions (per contract description).
Request payload fields are generated from Postman body samples and are all optional in the generated types. List responses are normalized with `unwrapList` (`src/api/params.ts`): bare arrays (public) or `{ items, meta }` (authenticated, probed on client requests).
