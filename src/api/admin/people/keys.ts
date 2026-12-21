const base = ['admin/people'] as const

export const adminPeopleKeys = {
  all: base,
  clients: {
    all: [...base, 'clients'] as const,
    lists: () => [...adminPeopleKeys.clients.all, 'list'] as const,
    list: (params?: unknown) => [...adminPeopleKeys.clients.lists(), params] as const,
    details: () => [...adminPeopleKeys.clients.all, 'detail'] as const,
    detail: (id: string) => [...adminPeopleKeys.clients.details(), id] as const,
  },
  guards: {
    all: [...base, 'guards'] as const,
    lists: () => [...adminPeopleKeys.guards.all, 'list'] as const,
    list: (params?: unknown) => [...adminPeopleKeys.guards.lists(), params] as const,
    details: () => [...adminPeopleKeys.guards.all, 'detail'] as const,
    detail: (id: string) => [...adminPeopleKeys.guards.details(), id] as const,
  },
  rbac: {
    all: [...base, 'rbac'] as const,
    lists: () => [...adminPeopleKeys.rbac.all, 'list'] as const,
    list: (params?: unknown) => [...adminPeopleKeys.rbac.lists(), params] as const,
    details: () => [...adminPeopleKeys.rbac.all, 'detail'] as const,
    detail: (id: string) => [...adminPeopleKeys.rbac.details(), id] as const,
  },
  staff: {
    all: [...base, 'staff'] as const,
    lists: () => [...adminPeopleKeys.staff.all, 'list'] as const,
    list: (params?: unknown) => [...adminPeopleKeys.staff.lists(), params] as const,
    details: () => [...adminPeopleKeys.staff.all, 'detail'] as const,
    detail: (id: string) => [...adminPeopleKeys.staff.details(), id] as const,
  },
}
