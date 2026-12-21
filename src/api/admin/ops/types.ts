// Generated from the Postman collection request contracts (docs/api/README.md).
// Request payload fields are all optional until a live backend is probed;
// response envelopes are unprobed (`Record<string, unknown>` / MutationResponse).

import type { MutationResponse } from '../../types'
export type { MutationResponse }

export interface EntityRecord {
  id?: string
  [key: string]: unknown
}

export interface CreateRequestsByRequestIdReviewRequest {
  decision?: string
  rejectionReason?: string
  allowClientShortlistPreference?: boolean
}

export interface CreateRequestsByRequestIdQuotesRequest {
  lineItems?: Array<{
    description?: string
    quantity?: number
    unitPriceCents?: number
  }>
  agreedScopeSummary?: string
  validUntil?: string
  travelChargeCents?: number
  clientServiceChargePct?: number
  taxRatePct?: number
  depositRequiredCents?: number
  overtimeHolidayTerms?: string
  paymentTerms?: string
}

export interface CreateRequestsByRequestIdShortlistRequest {
  guards?: Array<{
    guardProfileId?: string
    adminHighlightNote?: string
  }>
  quoteId?: string
  instructionsForClient?: string
  publishToClient?: boolean
}

export interface UpdateRequestsByRequestIdRequest {
  siteName?: string
  siteAddress?: string
  city?: string
  siteContactName?: string
  siteContactPhone?: string
  authorisedRepresentative?: string
  startDate?: string
  endDate?: string
  shiftStartTime?: string
  shiftEndTime?: string
  durationHours?: number
  guardsRequired?: number
  roleExperienceRequirements?: string
  initialInstructions?: string
  allowClientShortlistPreference?: boolean
  changeNotes?: string
}

export interface ListRequestsSearch {
  page?: number
  limit?: number
  status?: string
  serviceId?: string
  clientProfileId?: string
  fromDate?: string
  toDate?: string
  search?: string
}

export interface CreateQuotesByQuoteIdSendRequest {
  allowClientShortlistPreference?: boolean
}

export interface UpdateQuotesByQuoteIdRequest {
  lineItems?: Array<{
    description?: string
    quantity?: number
    unitPriceCents?: number
  }>
  travelChargeCents?: number
  clientServiceChargePct?: number
  taxRatePct?: number
  depositRequiredCents?: number
  agreedScopeSummary?: string
  overtimeHolidayTerms?: string
  paymentTerms?: string
  validUntil?: string
}

export interface UpdateBookingsByBookingIdBriefVerifyRequest {
  status?: string
  adminReviewNotes?: string
}

export interface GetBookingsByBookingIdEligibleGuardsSearch {
  guardType?: string
  shiftId?: string
  minExperienceYears?: number
  city?: string
}

export interface CreateBookingsByBookingIdShiftsRequest {
  windows?: Array<{
    shiftDate?: string
    scheduledStartAt?: string
    scheduledEndAt?: string
    guardsCount?: number
    agreedGrossPayCents?: number
    notes?: string
  }>
}

export interface UpdateChangeRequestsByChangeRequestIdRequest {
  status?: string
  adminResponseNotes?: string
}

export interface CreateShiftsByShiftIdAssignRequest {
  guardProfileId?: string
  source?: string
  agreedGrossPayCents?: number
  notes?: string
}

export interface CreateShiftsByShiftIdDispatchRequest {
  guardProfileIds?: Array<string>
  offeredGrossPayCents?: number
  expiresAt?: string
}

export interface CreateShiftsByShiftIdReassignRequest {
  replacementGuardProfileId?: string
  reason?: string
  agreedGrossPayCents?: number
}

export interface CreateShiftsByShiftIdCancelRequest {
  reason?: string
}

export interface ListShiftsSearch {
  page?: number
  limit?: number
  status?: string
  bookingId?: string
}

export interface UpdateShiftReportsByReportIdReviewRequest {
  decision?: string
  adminReviewNotes?: string
}

export interface ListShiftReportsSearch {
  page?: number
  limit?: number
  status?: string
  bookingId?: string
}

export interface UpdateIncidentsByIncidentIdRequest {
  status?: string
  assignedOwnerUserId?: string
  clientIncidentContactNotified?: boolean
  dispatchClientIncidentNotificationNow?: boolean
  clientVisibleSummary?: string
  followUpNotes?: string
  closureSummary?: string
}

export interface ListIncidentsSearch {
  page?: number
  limit?: number
  status?: string
  severity?: string
  bookingId?: string
}
