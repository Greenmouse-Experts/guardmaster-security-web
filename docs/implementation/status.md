# Implementation Status

- **Last updated:** 2026-12-21
- **Indexes:** [Features](../features/README.md) · [Bugs](../bugs/README.md) · [App Flows](../flows/README.md)

## Features

| Feature | Status | Doc | Flow | Notes |
| :--- | :--- | :--- | :--- | :--- |
| Auth foundation | Done | [doc](../features/auth-foundation.md) | [flow](../flows/role-sign-in.md) | Dev role switcher only |
| Public website pages | Done | [doc](../features/public-pages.md) | [flow](../flows/visitor-journey.md) | 3-slide shadcn hero carousel, About Us/leadership & Ontario service locations live; FAQ/policy/blog/contact copy pending |
| Role dashboards | Done | [doc](../features/dashboards.md) | [flow](../flows/role-sign-in.md) | Placeholder pages |
| Route scaffold (82 spec routes) | Done (scaffold) | [doc](../features/route-scaffold.md) | [flows](../flows/request-to-booking.md) | All spec routes render; no API data yet |
| API integration | Done (foundation + auth/public) | [doc](../features/api-integration.md) | [flows](../flows/role-sign-in.md) | Live-probed envelopes; see [docs/api](../api/README.md) |
| shadcn/ui + ReUI setup | Done | — | — | base-nova neutral tokens + core components (`src/components/ui`), `@reui` registry wired (free items; premium needs `REUI_LICENSE_KEY`) |
| Registration forms (client, guard) | Done (API-wired) | [doc](../features/api-integration.md) | [flow](../flows/visitor-journey.md) | MVP; verified against live API (client), guard pending probed registration |
| Guard KYC | Pending | — | — | MVP (verification route scaffolded) |
| Service catalogue admin | Pending | — | — | MVP (service routes scaffolded; seed copy in `site.ts`) |
| Requests, approval, dispatch | Pending | — | [flow](../flows/request-to-booking.md) | MVP (routes scaffolded; backend pending) |
| Payments, notifications, reports | Pending | — | — | Later |

## Active Bugs

None.

## App Flows

| Flow | Status | Doc |
| :--- | :--- | :--- |
| Visitor journey | Partial | [visitor-journey.md](../flows/visitor-journey.md) |
| Role sign-in | Partial | [role-sign-in.md](../flows/role-sign-in.md) |
| Request to booking | Partial | [request-to-booking.md](../flows/request-to-booking.md) |
