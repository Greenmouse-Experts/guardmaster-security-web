// Generated from the Postman collection request contracts (docs/api/README.md).
// Request payload fields are all optional until a live backend is probed;
// response envelopes are unprobed (`Record<string, unknown>` / MutationResponse).

import type { MutationResponse } from '../../types'
export type { MutationResponse }

export interface EntityRecord {
  id?: string
  [key: string]: unknown
}

export interface UpdateServicesByIdStatusRequest {
  status?: string
}

export interface UpdateServicesByIdRequest {
  name?: string
  shortDescription?: string
  description?: string
  targetClientUseCase?: string
  typicalDuties?: Array<string>
  scopeOptions?: Array<string>
  quoteRequirements?: Array<string>
  enquiryFieldsSchema?: Array<string>
  imageUrl?: string
  imageFileId?: string
  displayOrder?: number
}

export interface ListServicesSearch {
  status?: string
  search?: string
}

export interface CreateServicesRequest {
  slug?: string
  name?: string
  shortDescription?: string
  description?: string
  targetClientUseCase?: string
  typicalDuties?: Array<string>
  scopeOptions?: Array<string>
  quoteRequirements?: Array<string>
  enquiryFieldsSchema?: Array<string>
  imageUrl?: string
  imageFileId?: string
  status?: string
  displayOrder?: number
}

export interface UpdateCmsFaqsByIdRequest {
  audience?: string
  question?: string
  answer?: string
  displayOrder?: number
  status?: string
}

export interface CreateCmsFaqsRequest {
  audience?: string
  question?: string
  answer?: string
  displayOrder?: number
  status?: string
}

export interface UpdateCmsBlogsByIdRequest {
  title?: string
  excerpt?: string
  content?: string
  coverImageUrl?: string
  authorName?: string
  status?: string
}

export interface CreateCmsBlogsRequest {
  slug?: string
  title?: string
  excerpt?: string
  content?: string
  coverImageUrl?: string
  authorName?: string
  status?: string
}

export interface UpdateCmsAffiliationsByIdRequest {
  name?: string
  designationLabel?: string
  logoUrl?: string
  websiteUrl?: string
  isVerifiedForPublicDisplay?: boolean
  displayOrder?: number
}

export interface CreateCmsAffiliationsRequest {
  name?: string
  designationLabel?: string
  logoUrl?: string
  websiteUrl?: string
  isVerifiedForPublicDisplay?: boolean
  displayOrder?: number
}

export interface SetCmsSiteInfoRequest {
  siteInfo?: Record<string, unknown>
}
