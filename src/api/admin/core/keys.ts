const base = ['admin/core'] as const

export const adminCoreKeys = {
  all: base,
  alerts: {
    all: [...base, 'alerts'] as const,
    lists: () => [...adminCoreKeys.alerts.all, 'list'] as const,
    list: (params?: unknown) => [...adminCoreKeys.alerts.lists(), params] as const,
    details: () => [...adminCoreKeys.alerts.all, 'detail'] as const,
    detail: (id: string) => [...adminCoreKeys.alerts.details(), id] as const,
  },
  auditLogs: {
    all: [...base, 'audit-logs'] as const,
    lists: () => [...adminCoreKeys.auditLogs.all, 'list'] as const,
    list: (params?: unknown) => [...adminCoreKeys.auditLogs.lists(), params] as const,
    details: () => [...adminCoreKeys.auditLogs.all, 'detail'] as const,
    detail: (id: string) => [...adminCoreKeys.auditLogs.details(), id] as const,
  },
  dashboard: {
    all: [...base, 'dashboard'] as const,
    lists: () => [...adminCoreKeys.dashboard.all, 'list'] as const,
    list: (params?: unknown) => [...adminCoreKeys.dashboard.lists(), params] as const,
    details: () => [...adminCoreKeys.dashboard.all, 'detail'] as const,
    detail: (id: string) => [...adminCoreKeys.dashboard.details(), id] as const,
  },
  feedback: {
    all: [...base, 'feedback'] as const,
    lists: () => [...adminCoreKeys.feedback.all, 'list'] as const,
    list: (params?: unknown) => [...adminCoreKeys.feedback.lists(), params] as const,
    details: () => [...adminCoreKeys.feedback.all, 'detail'] as const,
    detail: (id: string) => [...adminCoreKeys.feedback.details(), id] as const,
  },
  notificationTemplates: {
    all: [...base, 'notification-templates'] as const,
    lists: () => [...adminCoreKeys.notificationTemplates.all, 'list'] as const,
    list: (params?: unknown) => [...adminCoreKeys.notificationTemplates.lists(), params] as const,
    details: () => [...adminCoreKeys.notificationTemplates.all, 'detail'] as const,
    detail: (id: string) => [...adminCoreKeys.notificationTemplates.details(), id] as const,
  },
  reports: {
    all: [...base, 'reports'] as const,
    lists: () => [...adminCoreKeys.reports.all, 'list'] as const,
    list: (params?: unknown) => [...adminCoreKeys.reports.lists(), params] as const,
    details: () => [...adminCoreKeys.reports.all, 'detail'] as const,
    detail: (id: string) => [...adminCoreKeys.reports.details(), id] as const,
  },
  settings: {
    all: [...base, 'settings'] as const,
    lists: () => [...adminCoreKeys.settings.all, 'list'] as const,
    list: (params?: unknown) => [...adminCoreKeys.settings.lists(), params] as const,
    details: () => [...adminCoreKeys.settings.all, 'detail'] as const,
    detail: (id: string) => [...adminCoreKeys.settings.details(), id] as const,
  },
  tickets: {
    all: [...base, 'tickets'] as const,
    lists: () => [...adminCoreKeys.tickets.all, 'list'] as const,
    list: (params?: unknown) => [...adminCoreKeys.tickets.lists(), params] as const,
    details: () => [...adminCoreKeys.tickets.all, 'detail'] as const,
    detail: (id: string) => [...adminCoreKeys.tickets.details(), id] as const,
  },
}
