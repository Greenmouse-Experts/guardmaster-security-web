// Generated from the Postman collection request contracts (docs/api/README.md).
// Request payload fields are all optional until a live backend is probed;
// response envelopes are unprobed (`Record<string, unknown>` / MutationResponse).

import type { MutationResponse } from '../types'
export type { MutationResponse }

export interface EntityRecord {
  id?: string
  [key: string]: unknown
}

export interface UpdateProfileRequest {
  contactName?: string
  contactPhone?: string
  city?: string
  province?: string
  addressLine?: string
  organisationName?: string
  businessRegistrationNumber?: string
  industry?: string
  websiteUrl?: string
  billingLegalName?: string
  billingEmail?: string
  billingAddress?: string
}

export interface CreateVerificationDocumentsRequest {
  fileId?: string
  documentType?: string
  notes?: string
}

export interface CreateRequestsByRequestIdShortlistPreferenceRequest {
  preferredShortlistItemIds?: Array<string>
  notes?: string
}

export interface CreateRequestsRequest {
  serviceId?: string
  siteName?: string
  siteAddress?: string
  city?: string
  siteContactName?: string
  siteContactPhone?: string
  startDate?: string
  shiftStartTime?: string
  shiftEndTime?: string
  durationHours?: number
  guardsRequired?: number
  authorisedRepresentative?: string
  endDate?: string
  isRecurring?: boolean
  recurringSchedule?: Record<string, unknown>
  roleExperienceRequirements?: string
  initialInstructions?: string
  serviceSpecificAnswers?: Record<string, unknown>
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

export interface CreateQuotesByQuoteIdAcceptRequest {
  notes?: string
}

export interface CreateQuotesByQuoteIdRequestChangesRequest {
  notes?: string
}

export interface CreateQuotesByQuoteIdDeclineRequest {
  notes?: string
}

export interface SetBookingsByBookingIdBriefRequest {
  reportingPoint?: string
  parkingInstructions?: string
  checkInProcedure?: string
  postOrders?: string
  siteSpecificDuties?: string
  authorisedContacts?: Array<{
    name?: string
    role?: string
    phone?: string
    email?: string
  }>
  escalationProcedures?: string
  accessArrangements?: {
    keyBadgeOrCodeIssuer?: string
    returnInstructions?: string
    accessCredentialDetails?: string
  }
  overtimeApprovers?: Array<{
    name?: string
    phone?: string
    canApproveOvertime?: boolean
    canRequestExtraGuards?: boolean
    canAmendDutiesOrEarlyRelease?: boolean
    title?: string
    email?: string
  }>
  billingLegalName?: string
  invoiceEmail?: string
  billingAddress?: string
  purchaseOrderNumber?: string
  routineReportRecipients?: Array<string>
  incidentNotificationRecipients?: Array<string>
  preferredUrgentContactMethod?: string
  urgencyEscalationExpectations?: string
}

export interface CreateBookingsByBookingIdChangeRequestsRequest {
  type?: string
  reason?: string
  requestedChanges?: Record<string, unknown>
}

export interface CreateBookingsByBookingIdFeedbackRequest {
  rating?: number
  guardProfileId?: string
  comments?: string
}

export interface ListBookingsSearch {
  page?: number
  limit?: number
  status?: string
}

export interface CreatePaymentsCheckoutRequest {
  bookingId?: string
  provider?: string
  paymentType?: string
  invoiceId?: string
  successUrl?: string
  cancelUrl?: string
}

export interface ListPaymentsSearch {
  page?: number
  limit?: number
  status?: string
  bookingId?: string
}

export interface ListInvoicesSearch {
  page?: number
  limit?: number
  status?: string
}

export interface ListShiftReportsSearch {
  page?: number
  limit?: number
  status?: string
  bookingId?: string
}
