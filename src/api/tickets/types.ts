// Generated from the Postman collection request contracts (docs/api/README.md).
// Request payload fields are all optional until a live backend is probed;
// response envelopes are unprobed (`Record<string, unknown>` / MutationResponse).

import type { MutationResponse } from '../types'
export type { MutationResponse }

export interface EntityRecord {
  id?: string
  [key: string]: unknown
}

export interface CreateByTicketIdMessagesRequest {
  message?: string
}

export interface CreateRequest {
  category?: string
  subject?: string
  description?: string
  bookingId?: string
  guardProfileId?: string
}

export interface ListSearch {
  page?: number
  limit?: number
  status?: string
}
