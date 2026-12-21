# Visitor Journey

- **Status:** Partial
- **Actor:** Visitor
- **Last updated:** 2026-12-21
- **Previous flow:** Entry point
- **Next flow:** [Role sign-in](role-sign-in.md)
- **Master map:** [App Flows](README.md) · [Implementation Status](../implementation/status.md)

## Steps
### Step 1: Land on home *(Live)*
- **Route:** `/` · **Feature:** [Public pages](../features/public-pages.md) · **Known bugs:** None
### Step 2: Review About Us & leadership *(Live)*
- **Route:** `/about` — company overview, office signage, mission, six advantages, and COO bio/portrait · **Feature:** [Public pages](../features/public-pages.md) · **Known bugs:** None
### Step 3: Browse services, service areas & open detail *(Live)*
- **Route:** `/services`, `/services#locations`, `/services/:slug` (unknown slug: 404) · **Feature:** [Public pages](../features/public-pages.md) · **Known bugs:** None
### Step 4: Register as client or guard *(Live wiring)*
- **Route:** `/register/client`, `/register/guard` wired to `POST /auth/register/*` (probed token-pair response auto-logs in; guard résumé uploads via presigned R2 flow first). **Feature:** [API integration](../features/api-integration.md)
### Step 5: Book a guard / submit request *(Scaffold Live)*
- **Route:** `/book-guard` explains request → quote → final assignment; submission continues in [Request to booking](request-to-booking.md)
### Step 6: FAQs, contact and legal pages *(Scaffold Live)*
- **Route:** `/faqs`, `/contact`, `/privacy`, `/terms`, `/booking-terms`, `/cancellation-refund` (copy pending approval)

## Exit & Terminal States
Registration then [Role sign-in](role-sign-in.md).

## Edge Cases & Recovery
Unknown service shows a not-found message.
