# Public Website Pages

- **Status:** Done (About/Leadership & Service Locations updated; FAQ/policy/blog/contact copy pending)
- **Completed:** 2026-12-21
- **Scope:** Frontend
- **Tracker:** [Implementation Status](../implementation/status.md)
- **Flows:** [Visitor journey](../flows/visitor-journey.md)

## Overview
Header/footer layout following the approved header design (two rows: logo-mark + stacked wordmark, Search pill, Register As A Guard / Register As A Client / Log In pills, then centered nav — About Us, Our Services, Service Areas, FAQs, Blogs, Academy, JobCentre, Contact Us; mobile menu contains search, CTAs incl. Book a Guard, nav, phone). Services seeded from `src/lib/site.ts` (10 services, seeded use-cases/duties) until the admin-managed catalogue exists. Added scaffolds: `/book-guard`, `/faqs`, `/contact`, `/forgot-password`, `/reset-password`, legal pages (privacy/terms/booking-terms/cancellation-refund, pending approval) and `/blogs/:slug`.

The homepage (`/`) uses a three-slide shadcn `Carousel` (`embla-carousel-react` + `embla-carousel-autoplay`) with full-bleed background imagery (`/images/home/slide_1.png`, `/images/home/slide_2.png`, and `/images/home/slide_3.png`), looping auto-advance (paused on hover and disabled for reduced motion), previous/next buttons, and indicator tabs (white controls at bottom-right; every slide uses a cream angled left panel with dark heading, two-column hollow-circle list, black CTA and a note — Slide 1's note is the Ontario licence number). Slide 1 keeps the live/seeded service list, booking CTAs, and Ontario licence copy; Slide 2 highlights planning security coverage around client needs with Flexible Scheduling, Site-Specific Coverage, and Clear Quotes; Slide 3 highlights *Find & Book Trusted Security Personnel* (*Quick. Reliable. Professional.*) with six trust/booking features and *Your Safety, Our Priority*.

The `/about` page contains the full approved About Us copy (firm overview, office signage image, mission and four goals, six Guardmaster Securityhaus Advantage items, and Dr. Adegbenga William Koko leadership bio and portrait). The `/services` page includes the **Our Service Locations** section (`#locations`) covering Windsor & Essex County and Ontario service areas.

## Key files
- `src/routes/_public/*`, `src/components/site-header.tsx`, `src/components/site-footer.tsx`, `src/lib/site.ts`
- `src/components/ui/carousel.tsx` — shadcn `Carousel` component (Embla)
- `src/routes/_public/index.tsx` — homepage with three-slide shadcn background hero carousel
- `public/images/home/slide_1.png`, `public/images/home/slide_2.png`, `public/images/home/slide_3.png` — homepage hero background slides
- `src/routes/_public/about.tsx` — full About Us, Mission, Advantage, and Corporate Leadership page
- `src/routes/_public/services/index.tsx` — services grid and `#locations` Ontario service areas table
- `public/images/about/office-signage.png`, `public/images/about/leadership-coo.png` — About Us images

## Behavior & contracts
Unknown service slug returns 404 (when neither live API nor seed has it). Registration pages are wired to the API (see [API integration](api-integration.md)). Header search submits to `/services?search=<q>` and filters the catalogue client-side (URL param, clearable). `/service-areas` renders the `serviceAreas` data in `src/lib/site.ts`; `/academy` and `/jobcentre` are pending-content scaffolds (no courses/listings invented).

## Verification
Dev server returns 200 for each page and 404 for unknown service; `bun run typecheck` and `bun run build` pass.

## Related bugs
- None yet.

## Limitations & follow-ups
Approved FAQ/policy copy (scaffolds exist), blog CMS content, contact form submission (scaffold only), and admin-managed service catalogue.
