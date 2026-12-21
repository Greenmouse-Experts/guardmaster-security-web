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
  mobileNumber?: string
  city?: string
  resumeFileId?: string
  experienceYears?: number
  dutiesSummary?: string
  serviceAreas?: Array<string>
  maxTravelDistanceKm?: number
  drivingAvailable?: boolean
  languages?: Array<string>
  serviceIds?: Array<string>
  certifications?: Array<{
    courseName?: string
    expiryDate?: string
    certificateFileId?: string
  }>
}

export interface SetAvailabilityRequest {
  earliestStartDate?: string
  availableDays?: Array<string>
  preferredShifts?: Array<string>
  assignmentPreference?: string
  blackoutDates?: Array<string>
  isAvailable?: boolean
}

export interface CreateVerificationLicenceRequest {
  licenceNumber?: string
  licenceType?: string
  expiryDate?: string
  licenceCopyFileId?: string
}

export interface SetOnboardingPrivateRequest {
  photoIdFileId?: string
  references?: Array<{
    name?: string
    relationship?: string
    organisation?: string
    phone?: string
    email?: string
  }>
  screeningAuthorized?: boolean
  readinessConfirmed?: boolean
  accommodationNotes?: string
  sin?: string
  bankDetails?: {
    institutionName?: string
    institutionNumber?: string
    transitNumber?: string
    accountNumber?: string
  }
  emergencyContactName?: string
  emergencyContactPhone?: string
  emergencyContactRelationship?: string
}

export interface CreateDispatchesByDispatchIdDeclineRequest {
  reason?: string
}

export interface UpdateShiftsByShiftIdStatusRequest {
  status?: string
  notes?: string
}

export interface CreateShiftsByShiftIdReportRequest {
  attendanceConfirmed?: boolean
  dutiesPerformedSummary?: string
  submit?: boolean
  observations?: string
  handoverNotes?: string
  attachmentFileIds?: Array<string>
}

export interface ListShiftsSearch {
  page?: number
  limit?: number
  status?: string
  bookingId?: string
}

export interface ListShiftReportsSearch {
  page?: number
  limit?: number
  status?: string
  bookingId?: string
}

export interface CreateIncidentsRequest {
  bookingId?: string
  occurredAt?: string
  category?: string
  severity?: string
  description?: string
  immediateActionsTaken?: string
  shiftId?: string
  personsNotifiedOnSite?: Array<string>
  attachmentFileIds?: Array<string>
}
