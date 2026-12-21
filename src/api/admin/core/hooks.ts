import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getDashboardSummary, getReportsFinancial, getReportsOperational, listAlerts, listAuditLogs, listFeedback, listNotificationTemplates, listSettings, listTickets, setNotificationTemplatesByEventKey, setSettingsByKey, updateAlertsByAlertIdStatus, updateTicketsByTicketId } from './api'
import { adminCoreKeys } from './keys'
import type { GetReportsFinancialSearch, GetReportsOperationalSearch, ListAlertsSearch, ListAuditLogsSearch, ListTicketsSearch } from './types'

export function useListAuditLogs(params: ListAuditLogsSearch = {}) {
  return useQuery({ queryKey: adminCoreKeys.auditLogs.list(params), queryFn: () => listAuditLogs(params) })
}

export function useSetSettingsByKey() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof setSettingsByKey>[0]) => setSettingsByKey(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminCoreKeys.settings.lists() }); queryClient.invalidateQueries({ queryKey: adminCoreKeys.settings.detail(vars.key) }) } })
}

export function useListSettings() {
  return useQuery({ queryKey: adminCoreKeys.settings.all, queryFn: () => listSettings() })
}

export function useUpdateAlertsByAlertIdStatus() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof updateAlertsByAlertIdStatus>[0]) => updateAlertsByAlertIdStatus(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminCoreKeys.alerts.lists() }); queryClient.invalidateQueries({ queryKey: adminCoreKeys.alerts.detail(vars.alertId) }) } })
}

export function useListAlerts(params: ListAlertsSearch = {}) {
  return useQuery({ queryKey: adminCoreKeys.alerts.list(params), queryFn: () => listAlerts(params) })
}

export function useSetNotificationTemplatesByEventKey() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof setNotificationTemplatesByEventKey>[0]) => setNotificationTemplatesByEventKey(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminCoreKeys.notificationTemplates.lists() }); queryClient.invalidateQueries({ queryKey: adminCoreKeys.notificationTemplates.detail(vars.eventKey) }) } })
}

export function useListNotificationTemplates() {
  return useQuery({ queryKey: adminCoreKeys.notificationTemplates.all, queryFn: () => listNotificationTemplates() })
}

export function useListFeedback() {
  return useQuery({ queryKey: adminCoreKeys.feedback.all, queryFn: () => listFeedback() })
}

export function useUpdateTicketsByTicketId() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof updateTicketsByTicketId>[0]) => updateTicketsByTicketId(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminCoreKeys.tickets.lists() }); queryClient.invalidateQueries({ queryKey: adminCoreKeys.tickets.detail(vars.ticketId) }) } })
}

export function useListTickets(params: ListTicketsSearch = {}) {
  return useQuery({ queryKey: adminCoreKeys.tickets.list(params), queryFn: () => listTickets(params) })
}

export function useGetDashboardSummary() {
  return useQuery({ queryKey: adminCoreKeys.dashboard.all, queryFn: () => getDashboardSummary() })
}

export function useGetReportsOperational(params: GetReportsOperationalSearch = {}) {
  return useQuery({ queryKey: adminCoreKeys.reports.list(params), queryFn: () => getReportsOperational(params) })
}

export function useGetReportsFinancial(params: GetReportsFinancialSearch = {}) {
  return useQuery({ queryKey: adminCoreKeys.reports.list(params), queryFn: () => getReportsFinancial(params) })
}
