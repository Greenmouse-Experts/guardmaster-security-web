# Public Website Pages

- **Status:** Done (About/Leadership & Service Locations updated; FAQ/policy/blog/contact copy pending)
- **Completed:** 2026-12-21
- **Scope:** Frontend
- **Tracker:** [Implementation Status](../implementation/status.md)
- **Flows:** [Visitor journey](../flows/visitor-journey.md)

## Overview
Header/footer layout and pages following the website concept (primary nav: Home, About Us, Services, Blogs, FAQs, Contact; CTAs: Register as a Guard/Client, Book a Guard, Log In, phone). Services seeded from `src/lib/site.ts` (10 services, seeded use-cases/duties) until the admin-managed catalogue exists. Added scaffolds: `/book-guard`, `/faqs`, `/contact`, `/forgot-password`, `/reset-password`, legal pages (privacy/terms/booking-terms/cancellation-refund, pending approval) and `/blogs/:slug`.

The `/about` page contains the full approved About Us copy (firm overview, office signage image, mission and four goals, six Guardmaster Securityhaus Advantage items, and Dr. Adegbenga William Koko leadership bio and portrait). The `/services` page includes the **Our Service Locations** section (`#locations`) covering Windsor & Essex County and Ontario service areas.

## Key files
- `src/routes/_public/*`, `src/components/site-header.tsx`, `src/components/site-footer.tsx`, `src/lib/site.ts`
- `src/routes/_public/about.tsx` — full About Us, Mission, Advantage, and Corporate Leadership page
- `src/routes/_public/services/index.tsx` — services grid and `#locations` Ontario service areas table
- `public/images/about/office-signage.png`, `public/images/about/leadership-coo.png` — About Us images

## Behavior & contracts
Unknown service slug returns 404. Registration pages are placeholders.

## Verification
Dev server returns 200 for each page and 404 for unknown service; `bun run typecheck` and `bun run build` pass.

## Related bugs
- None yet.

## Limitations & follow-ups
Approved FAQ/policy copy (scaffolds exist), blog CMS content, contact form submission (scaffold only), and admin-managed service catalogue.
