# client API

- **Folder:** `src/api/client/`
- **Last updated:** 2026-12-21
- **Source contract:** Postman collection (request schemas + query params). Response envelopes: see [README.md](README.md) (live-probed 2026-12-21 for representative endpoints; per-domain admin shapes assumed consistent).

## Endpoints

| Method | Path | Auth | Query / Body Params | Response | Hook |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/client/profile` | Bearer | — | | |
| `PATCH` | `/api/v1/client/profile` | Bearer | — | | |
| `GET` | `/api/v1/client/verification/documents` | Bearer | — | | |
| `POST` | `/api/v1/client/verification/documents` | Bearer | — | | |
| `POST` | `/api/v1/client/requests/:requestId/shortlist/preference` | Bearer | — | | |
| `GET` | `/api/v1/client/requests/:requestId/shortlist` | Bearer | — | | |
| `GET` | `/api/v1/client/requests/:requestId` | Bearer | — | | |
| `POST` | `/api/v1/client/requests` | Bearer | — | | |
| `GET` | `/api/v1/client/requests` | Bearer | `page`, `limit`, `status`, `serviceId`, `clientProfileId`, `fromDate`, `toDate`, `search` | | |
| `GET` | `/api/v1/client/quotes/:quoteId/pdf` | Bearer | — | | |
| `POST` | `/api/v1/client/quotes/:quoteId/accept` | Bearer | — | | |
| `POST` | `/api/v1/client/quotes/:quoteId/request-changes` | Bearer | — | | |
| `POST` | `/api/v1/client/quotes/:quoteId/decline` | Bearer | — | | |
| `GET` | `/api/v1/client/quotes/:quoteId` | Bearer | — | | |
| `GET` | `/api/v1/client/bookings/:bookingId/brief` | Bearer | — | | |
| `PUT` | `/api/v1/client/bookings/:bookingId/brief` | Bearer | — | | |
| `GET` | `/api/v1/client/bookings/:bookingId/change-requests` | Bearer | — | | |
| `POST` | `/api/v1/client/bookings/:bookingId/change-requests` | Bearer | — | | |
| `GET` | `/api/v1/client/bookings/:bookingId/shifts` | Bearer | — | | |
| `POST` | `/api/v1/client/bookings/:bookingId/feedback` | Bearer | — | | |
| `GET` | `/api/v1/client/bookings/:bookingId` | Bearer | — | | |
| `GET` | `/api/v1/client/bookings` | Bearer | `page`, `limit`, `status` | | |
| `POST` | `/api/v1/client/payments/checkout` | Bearer | — | | |
| `GET` | `/api/v1/client/payments` | Bearer | `page`, `limit`, `status`, `bookingId` | | |
| `GET` | `/api/v1/client/invoices/:invoiceId/pdf` | Bearer | — | | |
| `GET` | `/api/v1/client/invoices` | Bearer | `page`, `limit`, `status` | | |
| `GET` | `/api/v1/client/shift-reports` | Bearer | `page`, `limit`, `status`, `bookingId` | | |
| `GET` | `/api/v1/client/incidents` | Bearer | — | | |

## Notes & Edge Cases

Client portal endpoints. Booking brief GET may return redacted/decrypted fields per backend rules; access codes in briefs are sensitive.
Request payload fields are generated from Postman body samples and are all optional in the generated types. List responses are normalized with `unwrapList` (`src/api/params.ts`): bare arrays (public) or `{ items, meta }` (authenticated, probed on client requests).
