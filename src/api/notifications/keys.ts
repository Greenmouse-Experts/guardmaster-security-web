const base = ['notifications'] as const

export const notificationsKeys = {
  all: base,
  notifications: {
    all: [...base, 'notifications'] as const,
    lists: () => [...notificationsKeys.notifications.all, 'list'] as const,
    list: (params?: unknown) => [...notificationsKeys.notifications.lists(), params] as const,
    details: () => [...notificationsKeys.notifications.all, 'detail'] as const,
    detail: (id: string) => [...notificationsKeys.notifications.details(), id] as const,
  },
}
