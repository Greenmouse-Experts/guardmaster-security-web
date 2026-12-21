const base = ['admin/ops'] as const

export const adminOpsKeys = {
  all: base,
  bookings: {
    all: [...base, 'bookings'] as const,
    lists: () => [...adminOpsKeys.bookings.all, 'list'] as const,
    list: (params?: unknown) => [...adminOpsKeys.bookings.lists(), params] as const,
    details: () => [...adminOpsKeys.bookings.all, 'detail'] as const,
    detail: (id: string) => [...adminOpsKeys.bookings.details(), id] as const,
  },
  changeRequests: {
    all: [...base, 'change-requests'] as const,
    lists: () => [...adminOpsKeys.changeRequests.all, 'list'] as const,
    list: (params?: unknown) => [...adminOpsKeys.changeRequests.lists(), params] as const,
    details: () => [...adminOpsKeys.changeRequests.all, 'detail'] as const,
    detail: (id: string) => [...adminOpsKeys.changeRequests.details(), id] as const,
  },
  incidents: {
    all: [...base, 'incidents'] as const,
    lists: () => [...adminOpsKeys.incidents.all, 'list'] as const,
    list: (params?: unknown) => [...adminOpsKeys.incidents.lists(), params] as const,
    details: () => [...adminOpsKeys.incidents.all, 'detail'] as const,
    detail: (id: string) => [...adminOpsKeys.incidents.details(), id] as const,
  },
  quotes: {
    all: [...base, 'quotes'] as const,
    lists: () => [...adminOpsKeys.quotes.all, 'list'] as const,
    list: (params?: unknown) => [...adminOpsKeys.quotes.lists(), params] as const,
    details: () => [...adminOpsKeys.quotes.all, 'detail'] as const,
    detail: (id: string) => [...adminOpsKeys.quotes.details(), id] as const,
  },
  requests: {
    all: [...base, 'requests'] as const,
    lists: () => [...adminOpsKeys.requests.all, 'list'] as const,
    list: (params?: unknown) => [...adminOpsKeys.requests.lists(), params] as const,
    details: () => [...adminOpsKeys.requests.all, 'detail'] as const,
    detail: (id: string) => [...adminOpsKeys.requests.details(), id] as const,
  },
  shiftReports: {
    all: [...base, 'shift-reports'] as const,
    lists: () => [...adminOpsKeys.shiftReports.all, 'list'] as const,
    list: (params?: unknown) => [...adminOpsKeys.shiftReports.lists(), params] as const,
    details: () => [...adminOpsKeys.shiftReports.all, 'detail'] as const,
    detail: (id: string) => [...adminOpsKeys.shiftReports.details(), id] as const,
  },
  shifts: {
    all: [...base, 'shifts'] as const,
    lists: () => [...adminOpsKeys.shifts.all, 'list'] as const,
    list: (params?: unknown) => [...adminOpsKeys.shifts.lists(), params] as const,
    details: () => [...adminOpsKeys.shifts.all, 'detail'] as const,
    detail: (id: string) => [...adminOpsKeys.shifts.details(), id] as const,
  },
}
