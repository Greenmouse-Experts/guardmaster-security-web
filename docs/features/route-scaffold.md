# Route Scaffold (82 Spec Routes)

- **Status:** Done (scaffold — pages render with spec-accurate structure, navigation and states; no API data yet)
- **Completed:** 2026-12-21
- **Scope:** Frontend
- **Tracker:** [Implementation Status](../implementation/status.md)
- **Flows:** [Visitor journey](../flows/visitor-journey.md) · [Role sign-in](../flows/role-sign-in.md) · [Request to booking](../flows/request-to-booking.md)

## Overview

All 82 route patterns from `guardmaster-frontend-spec.md` §3 now exist as TanStack file routes: 27 public URLs (the ten service pages are served by one `/services/$slug` pattern), 13 client portal, 13 guard portal and 29 administration routes. Super Admin uses the admin workspace with elevated permissions. Pages are scaffolds built from shared components — disabled forms, table/empty states, detail timelines and restricted-access notices — with no invented prices, policies, clients, guards or records.

## Key files

- `src/routes/_public/**` — home, about, services, blogs (`index` + `$slug`), faqs, contact, book-guard, login, forgot/reset password, register (guard/client), legal pages
- `src/routes/client/**` — dashboard, requests (+ new/detail), quotes (+ detail), shortlist detail, bookings (+ detail), shifts, reports, billing, support, profile
- `src/routes/guard/**` — dashboard, profile, verification, availability, offers (+ detail), shifts (+ detail/report), reports, incidents/new, earnings, notifications
- `src/routes/admin/_dash/**` — operations dashboard plus requests, quotes, shortlists, assignments, shifts, site-briefs, shift-reports, incidents, verification, guards (+new/detail), clients (+detail), services (+detail), payments, payouts, complaints, reports, notifications, content, team, roles, settings, audit-logs
- `src/components/scaffold.tsx` — `ScaffoldPage`, `DetailScaffold`, `ScaffoldForm`, `StatusBadge`, `EmptyState`, `PendingNotice`, `RestrictedNotice`, `LegalPage`
- `src/lib/statuses.ts` — status label/tone maps for every domain in spec §8
- `src/lib/content.ts` — blog/FAQ/legal content scaffolds (topics only, pending approval)

## Behavior & contracts

- Route patterns mirror spec §3 exactly, including `/client/shortlist/:id`, `/guard/shifts/:id/report` and `/guard/incidents/new`.
- Unknown routes render the branded 404 (`notFoundComponent` in `src/routes/__root.tsx`); unknown service/blog slugs 404.
- Legacy URLs redirect to spec routes: `/client/payments` → `/client/billing`, `/guard/assignments` → `/guard/offers`, `/guard/kyc` → `/guard/verification`, `/admin/super` → `/admin`.
- Admin navigation is permission-aware (`NavItem.permission`, `module:action` keys): when the signed-in user carries a permissions list, items without their permission are hidden (`*` = all). Hiding is not access control — the backend must enforce it (spec §2.2, §9).
- Legal pages (privacy, terms, booking terms, cancellation/refund), FAQs and the contact form are explicitly marked pending client/legal approval; no clauses, prices, licence claims beyond the existing seed, or policies are published (§12, §13).
- Forms are disabled skeletons whose fields mirror the spec (request fields §5.3, incident fields §5.6 with a "not an emergency channel" notice, shift report fields). Nothing submits yet.

## Verification

- `bun run build` and `bun run typecheck` pass.
- Dev server returns 200 for every public URL (all 10 service slugs included) and 404 for unknown routes/slugs.
- In-browser checks: dev sign-in as guard renders the spec guard nav and `/guard/offers/:id`; incident page shows the emergency disclaimer; super_admin dev sign-in (`permissions: ['*']`) shows all 23 admin nav items, `/admin/quotes/:id`, `/admin/guards/new` and `/admin/audit-logs` render, `/admin/super` redirects to `/admin`; signed-out visit to `/client/quotes` redirects to `/login`.

## Related bugs

- None yet.

## Limitations & follow-ups

- No API wiring: lists/details are empty states, forms disabled, dashboards show "—" values.
- Exact client registration fields, booking-confirmation trigger, pricing, cancellation windows and incident escalation remain TBC (§13) and are shown as pending notices, not defaults.
- Blog listing is an empty state until CMS/API posts exist; `/blogs/:slug` 404s for unpublished slugs.
- `/client/profile` and `/admin/login` predate this scaffold and are retained (spec §3.2 allows profile as a nested page).
