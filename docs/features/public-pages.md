# Public Website Pages

- **Status:** Done (layout and seed content; copy/images pending)
- **Completed:** 2026-12-21
- **Scope:** Frontend
- **Tracker:** [Implementation Status](../implementation/status.md)
- **Flows:** [Visitor journey](../flows/visitor-journey.md)

## Overview
Header/footer layout and pages following the website concept (primary nav: Home, About Us, Services, Blogs, FAQs, Contact; CTAs: Register as a Guard/Client, Book a Guard, Log In, phone). Services seeded from `src/lib/site.ts` (10 services, seeded use-cases/duties) until the admin-managed catalogue exists. Added scaffolds: `/book-guard`, `/faqs`, `/contact`, `/forgot-password`, `/reset-password`, legal pages (privacy/terms/booking-terms/cancellation-refund, pending approval) and `/blogs/:slug`.

## Key files
- `src/routes/_public/*`, `src/components/site-header.tsx`, `src/components/site-footer.tsx`, `src/lib/site.ts`

## Behavior & contracts
Unknown service slug returns 404. Registration pages are placeholders.

## Verification
Dev server returns 200 for each page and 404 for unknown service; typecheck and build pass.

## Related bugs
- None yet.

## Limitations & follow-ups
Hero imagery, logo asset, full About/Leadership content, approved FAQ/policy copy (scaffolds exist), locations, blog CMS content, contact form submission (scaffold only).
