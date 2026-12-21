// Public catalogue types. Field names mirror the admin service/blog/faq
// write payloads in the Postman contract; response-only fields are optional
// until a live response is probed (docs/api/README.md).

export interface PublicService {
  id?: string
  slug: string
  name: string
  shortDescription?: string
  description?: string
  targetClientUseCase?: string
  typicalDuties?: string[]
  scopeOptions?: string[]
  quoteRequirements?: string[]
  enquiryFieldsSchema?: string[]
  imageUrl?: string
  imageFileId?: string
  status?: string
  displayOrder?: number
  [key: string]: unknown
}

export interface PublicBlog {
  id?: string
  slug: string
  title: string
  excerpt?: string
  content?: string
  coverImageUrl?: string
  authorName?: string
  status?: string
  publishedAt?: string
  createdAt?: string
  [key: string]: unknown
}

export type FaqAudience = 'CLIENT' | 'GUARD'

export interface PublicFaq {
  id?: string
  audience: FaqAudience | string
  question: string
  answer: string
  displayOrder?: number
  status?: string
  [key: string]: unknown
}

export interface PublicFaqsSearch {
  audience?: FaqAudience
}

/**
 * Probed `GET /public/site-info` shape (2026-12-21):
 * `{ brandName, licenceStatement, contact, coreValues, leadershipProfile, qrDestinations, affiliations }`
 * with licence/contact/leadership/QR currently `null` until approved.
 * `contact`/`leadershipProfile`/`qrDestinations` inner shapes remain unprobed (null today).
 */
export interface PublicSiteInfo {
  brandName?: string
  licenceStatement?: string | null
  contact?: Record<string, unknown> | null
  coreValues?: string[]
  leadershipProfile?: Record<string, unknown> | null
  qrDestinations?: Record<string, unknown> | null
  affiliations?: Array<Record<string, unknown>>
  [key: string]: unknown
}
