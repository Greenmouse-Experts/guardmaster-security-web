// Public content scaffolds (frontend-spec §12).
// Everything here is placeholder structure pending approved API/CMS content.
// Do not publish unverified legal, licensing, pricing or policy copy.

export interface BlogPost {
  slug: string
  title: string
  summary: string
  category: string
  publishedAt: string
}

/** No posts are published yet; the listing shows an empty state and any
 *  blog detail slug 404s until the CMS/API supplies published posts. */
export const blogPosts: BlogPost[] = []

export interface FaqGroup {
  audience: 'Clients' | 'Guards'
  topics: string[]
}

/** FAQ topics from the PRD concept; answers require policy approval (§13.15). */
export const faqGroups: FaqGroup[] = [
  {
    audience: 'Clients',
    topics: [
      'How requesting a guard works — request, quote, approval, then final assignment',
      'What information Guardmaster needs to prepare a quote',
      'How quotes, validity and charges are presented',
      'How confirmed bookings, changes and cancellations are handled',
      'What shift reports and incident updates clients receive',
      'How invoices and payments work',
      'Which areas Guardmaster covers (TBC)',
      'How to contact support or raise a complaint',
    ],
  },
  {
    audience: 'Guards',
    topics: [
      'Who can register as a marketplace guard and what licence is required',
      'How registration, profile review and verification work',
      'How assignment offers are dispatched, accepted or declined',
      'How availability and service-area preferences are used',
      'How shifts, site briefs and shift reports work',
      'How incidents are reported separately from routine reports',
      'How earnings and payouts are presented',
    ],
  },
]

export interface LegalPage {
  slug: string
  title: string
  summary: string
  topics: string[]
}

/** Legal/policy pages are pending client approval (§13.15). Headings only —
 *  no clauses are invented here. */
export const legalPages: Record<string, LegalPage> = {
  privacy: {
    slug: 'privacy',
    title: 'Privacy Notice',
    summary: 'How Guardmaster Securityhaus™ collects, uses and protects personal information.',
    topics: [
      'Information we collect and why',
      'Verification, screening and document handling',
      'Sharing with clients, guards and service providers',
      'Retention, security and your rights',
      'Cookies and analytics',
      'Contacting us about privacy',
    ],
  },
  terms: {
    slug: 'terms',
    title: 'General Terms',
    summary: 'General terms for using the Guardmaster Securityhaus™ platform.',
    topics: [
      'Accounts and eligibility',
      'Acceptable use',
      'Marketplace and internal guard arrangements',
      'Liability and service limitations',
      'Changes to these terms',
    ],
  },
  'booking-terms': {
    slug: 'booking-terms',
    title: 'Booking Terms',
    summary: 'Terms that apply when a booking is confirmed by Guardmaster.',
    topics: [
      'Requests, quotes and when a booking is confirmed (TBC — §13.2)',
      'Pricing, minimum billable hours, travel, taxes and overtime (TBC — §13.3)',
      'Changes, extensions and replacement coverage (TBC — §13.5)',
      'Client and guard responsibilities on site',
    ],
  },
  'cancellation-refund': {
    slug: 'cancellation-refund',
    title: 'Cancellation and Refund Policy',
    summary: 'How cancellations and refunds are handled.',
    topics: [
      'Cancellation windows and fees (TBC — §13.5)',
      'Refunds, deposits and payment timing (TBC — §13.6)',
      'No-shows and early release',
      'How to request a cancellation or refund',
    ],
  },
}
