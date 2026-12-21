# Request → Quote → Booking → Assignment → Service

- **Status:** Partial (all routes scaffolded; backend/API pending)
- **Actor:** Client / Guard / Admin
- **Last updated:** 2026-12-21
- **Previous flow:** [Visitor journey](visitor-journey.md)
- **Next flow:** Final state (completion, earnings/payout, released reports)
- **Master map:** [App Flows](README.md) · [Implementation Status](../implementation/status.md)
- **Feature:** [Route scaffold](../features/route-scaffold.md)

## Preconditions

Client account registered and signed in; service published in the catalogue. Backend endpoints for requests, quotes, shortlists, assignments, shifts and payments do not exist yet — every step below is a rendered scaffold until the API is connected.

## Steps

### Step 1: Submit service request *(Route Live, submit Planned)*

- **Route / Trigger:** `/client/requests/new` (public entry: `/book-guard`)
- **Action:** Client provides service, site/location, schedule, duration, guard quantity and instructions; gets a reference number and pending-review status.
- **Next / Branch:** Admin review; client tracks it at `/client/requests` and `/client/requests/:id`.
- **Feature:** [Route scaffold](../features/route-scaffold.md)
- **Known bugs:** None

### Step 2: Admin review and quote *(Route Live, processing Planned)*

- **Route / Trigger:** `/admin/requests`, `/admin/requests/:id` → `/admin/quotes`, `/admin/quotes/:id`
- **Action:** Admin reviews/approves or rejects with reason, prepares and sends a quote (statuses per spec §8).
- **Next / Branch:** Client acts on the quote.
- **Feature:** [Route scaffold](../features/route-scaffold.md)
- **Known bugs:** None

### Step 3: Client quote decision *(Route Live, actions Planned)*

- **Route / Trigger:** `/client/quotes`, `/client/quotes/:id`
- **Action:** Accept, decline or request changes. A quote is not a confirmed booking; the exact confirmation trigger is TBC (spec §13.2).
- **Next / Branch:** Shortlist where offered, then final assignment.
- **Feature:** [Route scaffold](../features/route-scaffold.md)
- **Known bugs:** None

### Step 4: Shortlist preference and final assignment *(Route Live, matching Planned)*

- **Route / Trigger:** `/admin/shortlists`, `/client/shortlist/:id`, `/admin/assignments`, `/admin/assignments/:id`
- **Action:** Admin prepares a curated shortlist; client may submit a preference (not a direct appointment). Guardmaster assigns an internal guard directly or dispatches to eligible marketplace guards.
- **Next / Branch:** Booking confirmed at `/client/bookings/:id`; guard receives an offer.
- **Feature:** [Route scaffold](../features/route-scaffold.md)
- **Known bugs:** None

### Step 5: Guard offer, shift delivery and reports *(Route Live, dispatch Planned)*

- **Route / Trigger:** `/guard/offers/:id`, `/guard/shifts`, `/guard/shifts/:id/report`, `/guard/incidents/new`
- **Action:** Guard accepts/declines, serves the shift, submits a routine report; incidents use the separate incident workflow.
- **Next / Branch:** Admin reviews at `/admin/shift-reports` and `/admin/incidents`; released reports appear at `/client/reports`.
- **Feature:** [Route scaffold](../features/route-scaffold.md)
- **Known bugs:** None

## Exit & Terminal States

Completed shifts, released reports, invoices at `/client/billing`, guard earnings/payouts at `/guard/earnings` and `/admin/payouts`. Cancellation/change paths exist as placeholders on booking detail pages.

## Edge Cases & Recovery

Declined/unfulfilled assignments surface in the admin operations queues (`/admin`); sensitive site-brief content is restricted to assigned/authorised users; unauthenticated visits redirect to login with a safe return path.
