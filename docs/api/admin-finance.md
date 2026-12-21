# admin/finance API

- **Folder:** `src/api/admin/finance/`
- **Last updated:** 2026-12-21
- **Source contract:** Postman collection (request schemas + query params). Response envelopes: see [README.md](README.md) (live-probed 2026-12-21 for representative endpoints; per-domain admin shapes assumed consistent).

## Endpoints

| Method | Path | Auth | Query / Body Params | Response | Hook |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/admin/finance/transactions/:transactionId/refund` | Bearer | — | | |
| `GET` | `/api/v1/admin/finance/transactions` | Bearer | `page`, `limit`, `status`, `bookingId` | | |
| `GET` | `/api/v1/admin/finance/invoices/:invoiceId/pdf` | Bearer | — | | |
| `GET` | `/api/v1/admin/finance/invoices` | Bearer | `page`, `limit`, `status` | | |
| `POST` | `/api/v1/admin/finance/invoices` | Bearer | — | | |
| `POST` | `/api/v1/admin/finance/shifts/:shiftId/accrue-earning` | Bearer | — | | |
| `PATCH` | `/api/v1/admin/finance/payouts/:payoutId/status` | Bearer | — | | |
| `GET` | `/api/v1/admin/finance/payouts` | Bearer | `page`, `limit`, `status`, `guardProfileId` | | |
| `POST` | `/api/v1/admin/finance/payouts` | Bearer | — | | |

## Notes & Edge Cases

Transactions, invoices, payout batches and earning accrual. Money fields are integer cents in request payloads.
Request payload fields are generated from Postman body samples and are all optional in the generated types. List responses are normalized with `unwrapList` (`src/api/params.ts`): bare arrays (public) or `{ items, meta }` (authenticated, probed on client requests).
