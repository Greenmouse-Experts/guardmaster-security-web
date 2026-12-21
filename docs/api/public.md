# Public API

- **Folder:** `src/api/public/`
- **Last updated:** 2026-12-21
- **Related features:** [API integration](../features/api-integration.md) · [Public website pages](../features/public-pages.md)
- **Related flows:** [Visitor journey](../flows/visitor-journey.md)
- **Known bugs:** None

## Endpoints

| Method | Path | Auth | Query / Body Params | Response | Hook |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/public/services` | — | — | `NormalizedList<PublicService>` | `usePublicServices()` |
| `GET` | `/api/v1/public/services/:slug` | — | — | `PublicService` | `usePublicService(slug)` |
| `GET` | `/api/v1/public/blogs` | — | — | `NormalizedList<PublicBlog>` | `usePublicBlogs()` |
| `GET` | `/api/v1/public/blogs/:slug` | — | — | `PublicBlog` | `usePublicBlog(slug)` |
| `GET` | `/api/v1/public/faqs` | — | `audience` (`CLIENT`/`GUARD`) via URL searchParams at call sites | `NormalizedList<PublicFaq>` | `usePublicFaqs({ audience })` |
| `GET` | `/api/v1/public/site-info` | — | — | `PublicSiteInfo` (opaque, unprobed shape) | `usePublicSiteInfo()` |

## Relations & Dependencies

- **Reads from:** seed catalogue in `src/lib/site.ts` and FAQ topics in `src/lib/content.ts` are fallbacks only, shown when the API is unreachable/empty (labelled “catalogue preview” where space allows).
- **Invalidates:** none (read-only public data; admin content mutations invalidate their own admin keys — public keys should be invalidated there too once admin content pages are wired).

## Flow

```text
/services or /services/:slug
  └─► usePublicServices/usePublicService → GET /public/services[/:slug]
        ├─► data → API fields (name, shortDescription/description, targetClientUseCase,
        │          typicalDuties, scopeOptions, quoteRequirements, imageUrl)
        └─► error/empty → seed services from src/lib/site.ts (preview)
```

## Notes & Edge Cases

- `site-info` is probed (2026-12-21): `{ brandName, licenceStatement: null, contact: null, coreValues: [...], leadershipProfile: null, qrDestinations: null, affiliations: [] }`. The About page renders live `coreValues` only; licence/leadership/affiliation claims stay hidden while the API returns null/empty (spec §12).
- Public lists are bare arrays (probed); authenticated lists use `{ items, meta }` — `unwrapList` handles both.
- There is **no contact/enquiry endpoint** in the contract; `/contact` remains a scaffold (see [README.md](README.md)).
- Unknown service/blog slug surfaces as a query error → “not found” UI (seed service slugs still render as previews).
