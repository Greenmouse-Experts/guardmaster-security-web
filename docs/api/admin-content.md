# admin/content API

- **Folder:** `src/api/admin/content/`
- **Last updated:** 2026-12-21
- **Source contract:** Postman collection (request schemas + query params). Response envelopes: see [README.md](README.md) (live-probed 2026-12-21 for representative endpoints; per-domain admin shapes assumed consistent).

## Endpoints

| Method | Path | Auth | Query / Body Params | Response | Hook |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `PATCH` | `/api/v1/admin/services/:id/status` | Bearer | — | | |
| `PATCH` | `/api/v1/admin/services/:id` | Bearer | — | | |
| `GET` | `/api/v1/admin/services` | Bearer | `status`, `search` | | |
| `POST` | `/api/v1/admin/services` | Bearer | — | | |
| `PATCH` | `/api/v1/admin/cms/faqs/:id` | Bearer | — | | |
| `DELETE` | `/api/v1/admin/cms/faqs/:id` | Bearer | — | | |
| `GET` | `/api/v1/admin/cms/faqs` | Bearer | — | | |
| `POST` | `/api/v1/admin/cms/faqs` | Bearer | — | | |
| `PATCH` | `/api/v1/admin/cms/blogs/:id` | Bearer | — | | |
| `GET` | `/api/v1/admin/cms/blogs` | Bearer | — | | |
| `POST` | `/api/v1/admin/cms/blogs` | Bearer | — | | |
| `PATCH` | `/api/v1/admin/cms/affiliations/:id` | Bearer | — | | |
| `GET` | `/api/v1/admin/cms/affiliations` | Bearer | — | | |
| `POST` | `/api/v1/admin/cms/affiliations` | Bearer | — | | |
| `PUT` | `/api/v1/admin/cms/site-info` | Bearer | — | | |

## Notes & Edge Cases

Service catalogue + CMS (faqs, blogs, affiliations, site-info). Deactivated services preserve historical request references.
Request payload fields are generated from Postman body samples and are all optional in the generated types. List responses are normalized with `unwrapList` (`src/api/params.ts`): bare arrays (public) or `{ items, meta }` (authenticated, probed on client requests).
