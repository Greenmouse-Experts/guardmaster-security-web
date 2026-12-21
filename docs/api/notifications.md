# notifications API

- **Folder:** `src/api/notifications/`
- **Last updated:** 2026-12-21
- **Source contract:** Postman collection (request schemas + query params). Response envelopes: see [README.md](README.md) (live-probed 2026-12-21 for representative endpoints; per-domain admin shapes assumed consistent).

## Endpoints

| Method | Path | Auth | Query / Body Params | Response | Hook |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `PATCH` | `/api/v1/notifications/:notificationId/read` | Bearer | — | | |
| `POST` | `/api/v1/notifications/read-all` | Bearer | — | | |
| `GET` | `/api/v1/notifications` | Bearer | `page`, `limit`, `unreadOnly` | | |

## Notes & Edge Cases

Own notifications only; `unreadOnly` filter supported.
Request payload fields are generated from Postman body samples and are all optional in the generated types. List responses are normalized with `unwrapList` (`src/api/params.ts`): bare arrays (public) or `{ items, meta }` (authenticated, probed on client requests).
