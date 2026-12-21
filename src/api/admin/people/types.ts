// Generated from the Postman collection request contracts (docs/api/README.md).
// Request payload fields are all optional until a live backend is probed;
// response envelopes are unprobed (`Record<string, unknown>` / MutationResponse).

import type { MutationResponse } from '../../types'
export type { MutationResponse }

export interface EntityRecord {
  id?: string
  [key: string]: unknown
}

export interface CreateGuardsInternalRequest {
  fullLegalName?: string
  email?: string
  mobileNumber?: string
  password?: string
  city?: string
  ontarioLicenceNumber?: string
  licenceType?: string
  licenceExpiryDate?: string
  serviceIds?: Array<string>
  experienceYears?: number
  dutiesSummary?: string
  serviceAreas?: Array<string>
  markVerifiedImmediately?: boolean
}

export interface CreateGuardsByGuardProfileIdLicenceCheckRequest {
  registryCheckStatus?: string
  registryNotes?: string
  evidenceNoteOrFileId?: string
}

export interface UpdateGuardsByGuardProfileIdVerificationRequest {
  status?: string
  notes?: string
  overrideLicenceCheck?: boolean
}

export interface UpdateGuardsByGuardProfileIdStatusRequest {
  status?: string
  reason?: string
}

export interface ListGuardsSearch {
  page?: number
  limit?: number
  guardType?: string
  verificationStatus?: string
  city?: string
  search?: string
  expiringWithinDays?: number
}

export interface SetRbacRolesByRoleIdPermissionsRequest {
  permissionCodes?: Array<string>
}

export interface CreateRbacRolesRequest {
  slug?: string
  name?: string
  permissionCodes?: Array<string>
  description?: string
}

export interface UpdateStaffByUserIdStatusRequest {
  status?: string
}

export interface UpdateStaffByUserIdRequest {
  fullName?: string
  jobTitle?: string
  roleId?: string
  extraPermissions?: Array<string>
  revokedPermissions?: Array<string>
}

export interface CreateStaffRequest {
  email?: string
  fullName?: string
  password?: string
  jobTitle?: string
  roleId?: string
  extraPermissions?: Array<string>
}

export interface UpdateClientsByClientProfileIdVerificationRequest {
  status?: string
  notes?: string
  invoiceAllowed?: boolean
}

export interface UpdateClientsByClientProfileIdStatusRequest {
  status?: string
  reason?: string
}

export interface ListClientsSearch {
  page?: number
  limit?: number
  clientType?: string
  verificationStatus?: string
  search?: string
}
