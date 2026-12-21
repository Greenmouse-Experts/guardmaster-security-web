# Public Website Pages

- **Status:** Done (layout and seed content; copy/images pending)
- **Completed:** 2026-12-21
- **Scope:** Frontend
- **Tracker:** [Implementation Status](../implementation/status.md)
- **Flows:** [Visitor journey](../flows/visitor-journey.md)

## Overview
Header/footer layout and pages following the website concept (nav: Register As a Guard, Register As A Client, Services, About Us, Blogs, Log In, phone). Services seeded from `src/lib/site.ts` (10 services) until the admin-managed catalogue exists.

## Key files
- `src/routes/_public/*`, `src/components/site-header.tsx`, `src/components/site-footer.tsx`, `src/lib/site.ts`

## Behavior & contracts
Unknown service slug returns 404. Registration pages are placeholders.

## Verification
Dev server returns 200 for each page and 404 for unknown service; typecheck and build pass.

## Related bugs
- None yet.

## Limitations & follow-ups
Hero imagery, logo asset, full About/Leadership content, FAQs, policies, locations, blog CMS, contact page.
