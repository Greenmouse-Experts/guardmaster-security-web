// Generated from the Postman collection request contracts (docs/api/README.md).
// Request payload fields are all optional until a live backend is probed;
// response envelopes are unprobed (`Record<string, unknown>` / MutationResponse).

import type { MutationResponse } from '../../types'
export type { MutationResponse }

export interface EntityRecord {
  id?: string
  [key: string]: unknown
}

export interface CreateFinanceTransactionsByTransactionIdRefundRequest {
  amountCents?: number
  reason?: string
}

export interface ListFinanceTransactionsSearch {
  page?: number
  limit?: number
  status?: string
  bookingId?: string
}

export interface ListFinanceInvoicesSearch {
  page?: number
  limit?: number
  status?: string
}

export interface CreateFinanceInvoicesRequest {
  bookingId?: string
  dueDate?: string
  purchaseOrderNumber?: string
}

export interface UpdateFinancePayoutsByPayoutIdStatusRequest {
  status?: string
  externalPayoutReference?: string
  notes?: string
}

export interface ListFinancePayoutsSearch {
  page?: number
  limit?: number
  status?: string
  guardProfileId?: string
}

export interface CreateFinancePayoutsRequest {
  guardProfileId?: string
  earningIds?: Array<string>
  notes?: string
}
