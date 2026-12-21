# tickets API

- **Folder:** `src/api/tickets/`
- **Last updated:** 2026-12-21
- **Source contract:** Postman collection (request schemas + query params). Response envelopes: see [README.md](README.md) (live-probed 2026-12-21 for representative endpoints; per-domain admin shapes assumed consistent).

## Endpoints

| Method | Path | Auth | Query / Body Params | Response | Hook |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/tickets/:ticketId/messages` | Bearer | — | | |
| `GET` | `/api/v1/tickets/:ticketId` | Bearer | — | | |
| `POST` | `/api/v1/tickets` | Bearer | — | | |
| `GET` | `/api/v1/tickets` | Bearer | `page`, `limit`, `status` | | |

## Notes & Edge Cases

Support tickets shared by client/guard/admin roles (admin list lives under admin/core).
Request payload fields are generated from Postman body samples and are all optional in the generated types. List responses are normalized with `unwrapList` (`src/api/params.ts`): bare arrays (public) or `{ items, meta }` (authenticated, probed on client requests).
