import type { MutationResponse } from '../types'

export interface LoginRequest {
  email: string
  password: string
}

/**
 * Probed 2026-12-21 on login, register and refresh:
 * `{ user?: { id, email, role, status, emailVerified, permissions }, accessToken, refreshToken, expiresIn }`
 * (refresh omits `user`; register's user also carries `clientProfileId`/`clientType`).
 * `token` remains as a defensive fallback alias only.
 */
export interface TokenResponse extends MutationResponse {
  accessToken?: string
  token?: string
  refreshToken?: string
  expiresIn?: number
  user?: AuthMe
  [key: string]: unknown
}

export interface RefreshRequest {
  refreshToken: string
}

/** Probed `GET /auth/me` shape (2026-12-21); extra fields pass through. */
export interface AuthMe {
  id?: string
  email?: string
  fullName?: string
  phone?: string
  role?: string
  status?: string
  emailVerified?: boolean
  emailVerifiedAt?: string | null
  lastLoginAt?: string
  createdAt?: string
  clientProfileId?: string
  clientType?: string
  permissions?: string[]
  [key: string]: unknown
}

export interface ChangePasswordRequest {
  currentPassword: string
  newPassword: string
}

export interface EmailRequest {
  email: string
}

export interface VerifyEmailRequest {
  email: string
  code: string
}

export interface ResetPasswordRequest {
  email: string
  code: string
  newPassword: string
}

// --- Registration payloads (field-for-field from the Postman contract) ---

export interface GuardCertificationInput {
  courseName: string
  expiryDate?: string
  certificateFileId?: string
}

export interface GuardAvailabilityInput {
  earliestStartDate?: string
  availableDays?: string[]
  preferredShifts?: string[]
  assignmentPreference?: 'OCCASIONAL' | 'RECURRING' | 'BOTH' | string
  blackoutDates?: string[]
  isAvailable?: boolean
}

export interface GuardDeclarationInput {
  accuracyConfirmed: boolean
  privacyAccepted: boolean
  licenceVerifyAuthorized: boolean
}

export interface RegisterGuardRequest {
  fullLegalName: string
  email: string
  mobileNumber: string
  password: string
  city: string
  ontarioLicenceNumber: string
  licenceType: 'SECURITY_GUARD' | 'DUAL' | string
  licenceExpiryDate: string
  experienceYears?: number
  isNewlyLicensed?: boolean
  assignmentTypesExperience?: string[]
  dutiesSummary?: string
  serviceIds: string[]
  availability: GuardAvailabilityInput
  serviceAreas: string[]
  maxTravelDistanceKm?: number
  declaration: GuardDeclarationInput
  resumeFileId?: string
  resumeSupplement?: string
  certifications?: GuardCertificationInput[]
  languages?: string[]
  drivingAvailable?: boolean
}

export interface RegisterClientIndividualRequest {
  fullName: string
  email: string
  phone: string
  password: string
  city: string
  province?: string
  addressLine?: string
}

export interface RegisterClientOrganisationRequest {
  organisationName: string
  contactName: string
  email: string
  phone: string
  password: string
  city: string
  businessRegistrationNumber?: string
  industry?: string
  websiteUrl?: string
  province?: string
  addressLine?: string
  billingLegalName?: string
  billingEmail?: string
  billingAddress?: string
}
