import { apiClient } from '../../client'
import { cleanParams, unwrapList, type NormalizedList } from '../../params'
import type { MutationResponse } from '../../types'
import type { GetReportsFinancialSearch, GetReportsOperationalSearch, ListAlertsSearch, ListAuditLogsSearch, ListTicketsSearch, SetNotificationTemplatesByEventKeyRequest, SetSettingsByKeyRequest, UpdateAlertsByAlertIdStatusRequest, UpdateTicketsByTicketIdRequest } from './types'

export async function listAuditLogs(params: ListAuditLogsSearch = {}) {
  
  const { data } = await apiClient.get<any>(`/api/v1/admin/audit-logs` , { params: cleanParams(params) })
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}

export async function setSettingsByKey(args: { key: string; body: SetSettingsByKeyRequest }) {
  const { key, body } = args;
  const { data } = await apiClient.put<any>(`/api/v1/admin/settings/${key}`, body)
  return data as MutationResponse
}

export async function listSettings() {
  
  const { data } = await apiClient.get<any>(`/api/v1/admin/settings`)
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}

export async function updateAlertsByAlertIdStatus(args: { alertId: string; body: UpdateAlertsByAlertIdStatusRequest }) {
  const { alertId, body } = args;
  const { data } = await apiClient.patch<any>(`/api/v1/admin/alerts/${alertId}/status`, body)
  return data as MutationResponse
}

export async function listAlerts(params: ListAlertsSearch = {}) {
  
  const { data } = await apiClient.get<any>(`/api/v1/admin/alerts` , { params: cleanParams(params) })
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}

export async function setNotificationTemplatesByEventKey(args: { eventKey: string; body: SetNotificationTemplatesByEventKeyRequest }) {
  const { eventKey, body } = args;
  const { data } = await apiClient.put<any>(`/api/v1/admin/notification-templates/${eventKey}`, body)
  return data as MutationResponse
}

export async function listNotificationTemplates() {
  
  const { data } = await apiClient.get<any>(`/api/v1/admin/notification-templates`)
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}

export async function listFeedback() {
  
  const { data } = await apiClient.get<any>(`/api/v1/admin/feedback`)
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}

export async function updateTicketsByTicketId(args: { ticketId: string; body: UpdateTicketsByTicketIdRequest }) {
  const { ticketId, body } = args;
  const { data } = await apiClient.patch<any>(`/api/v1/admin/tickets/${ticketId}`, body)
  return data as MutationResponse
}

export async function listTickets(params: ListTicketsSearch = {}) {
  
  const { data } = await apiClient.get<any>(`/api/v1/admin/tickets` , { params: cleanParams(params) })
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}

export async function getDashboardSummary() {
  
  const { data } = await apiClient.get<any>(`/api/v1/admin/dashboard/summary`)
  return data as Record<string, unknown>
}

export async function getReportsOperational(params: GetReportsOperationalSearch = {}) {
  
  const { data } = await apiClient.get<any>(`/api/v1/admin/reports/operational` , { params: cleanParams(params) })
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}

export async function getReportsFinancial(params: GetReportsFinancialSearch = {}) {
  
  const { data } = await apiClient.get<any>(`/api/v1/admin/reports/financial` , { params: cleanParams(params) })
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}
