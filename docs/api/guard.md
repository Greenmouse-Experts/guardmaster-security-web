# guard API

- **Folder:** `src/api/guard/`
- **Last updated:** 2026-12-21
- **Source contract:** Postman collection (request schemas + query params). Response envelopes: see [README.md](README.md) (live-probed 2026-12-21 for representative endpoints; per-domain admin shapes assumed consistent).

## Endpoints

| Method | Path | Auth | Query / Body Params | Response | Hook |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/guard/profile` | Bearer | — | | |
| `PATCH` | `/api/v1/guard/profile` | Bearer | — | | |
| `GET` | `/api/v1/guard/availability` | Bearer | — | | |
| `PUT` | `/api/v1/guard/availability` | Bearer | — | | |
| `POST` | `/api/v1/guard/verification/licence` | Bearer | — | | |
| `GET` | `/api/v1/guard/verification` | Bearer | — | | |
| `PUT` | `/api/v1/guard/onboarding/private` | Bearer | — | | |
| `POST` | `/api/v1/guard/dispatches/:dispatchId/accept` | Bearer | — | | |
| `POST` | `/api/v1/guard/dispatches/:dispatchId/decline` | Bearer | — | | |
| `GET` | `/api/v1/guard/dispatches` | Bearer | — | | |
| `PATCH` | `/api/v1/guard/shifts/:shiftId/status` | Bearer | — | | |
| `POST` | `/api/v1/guard/shifts/:shiftId/report` | Bearer | — | | |
| `GET` | `/api/v1/guard/shifts/:shiftId` | Bearer | — | | |
| `GET` | `/api/v1/guard/shifts` | Bearer | `page`, `limit`, `status`, `bookingId` | | |
| `GET` | `/api/v1/guard/earnings` | Bearer | — | | |
| `GET` | `/api/v1/guard/payouts` | Bearer | — | | |
| `GET` | `/api/v1/guard/shift-reports` | Bearer | `page`, `limit`, `status`, `bookingId` | | |
| `POST` | `/api/v1/guard/incidents` | Bearer | — | | |
| `GET` | `/api/v1/guard/incidents` | Bearer | — | | |

## Notes & Edge Cases

Guard portal endpoints. Dispatch list withholds site access codes/post orders until acceptance (per contract description).
Request payload fields are generated from Postman body samples and are all optional in the generated types. List responses are normalized with `unwrapList` (`src/api/params.ts`): bare arrays (public) or `{ items, meta }` (authenticated, probed on client requests).
