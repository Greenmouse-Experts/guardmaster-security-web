// Generated from the Postman collection request contracts (docs/api/README.md).
// Request payload fields are all optional until a live backend is probed;
// response envelopes are unprobed (`Record<string, unknown>` / MutationResponse).

import type { MutationResponse } from '../../types'
export type { MutationResponse }

export interface EntityRecord {
  id?: string
  [key: string]: unknown
}

export interface ListAuditLogsSearch {
  page?: number
  limit?: number
  actorUserId?: string
  action?: string
  entityType?: string
  sensitiveOnly?: boolean
  from?: string
  to?: string
}

export interface SetSettingsByKeyRequest {
  value?: Record<string, unknown>
  category?: string
  description?: string
}

export interface UpdateAlertsByAlertIdStatusRequest {
  status?: string
}

export interface ListAlertsSearch {
  page?: number
  limit?: number
  status?: string
  severity?: string
}

export interface SetNotificationTemplatesByEventKeyRequest {
  channel?: string
  subjectTemplate?: string
  bodyTemplate?: string
  isActive?: boolean
}

export interface UpdateTicketsByTicketIdRequest {
  status?: string
  assignedAdminUserId?: string
  resolutionNotes?: string
}

export interface ListTicketsSearch {
  page?: number
  limit?: number
  status?: string
}

export interface GetReportsOperationalSearch {
  from?: string
  to?: string
}

export interface GetReportsFinancialSearch {
  from?: string
  to?: string
}
