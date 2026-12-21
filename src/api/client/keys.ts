const base = ['client'] as const

export const clientKeys = {
  all: base,
  bookings: {
    all: [...base, 'bookings'] as const,
    lists: () => [...clientKeys.bookings.all, 'list'] as const,
    list: (params?: unknown) => [...clientKeys.bookings.lists(), params] as const,
    details: () => [...clientKeys.bookings.all, 'detail'] as const,
    detail: (id: string) => [...clientKeys.bookings.details(), id] as const,
  },
  incidents: {
    all: [...base, 'incidents'] as const,
    lists: () => [...clientKeys.incidents.all, 'list'] as const,
    list: (params?: unknown) => [...clientKeys.incidents.lists(), params] as const,
    details: () => [...clientKeys.incidents.all, 'detail'] as const,
    detail: (id: string) => [...clientKeys.incidents.details(), id] as const,
  },
  invoices: {
    all: [...base, 'invoices'] as const,
    lists: () => [...clientKeys.invoices.all, 'list'] as const,
    list: (params?: unknown) => [...clientKeys.invoices.lists(), params] as const,
    details: () => [...clientKeys.invoices.all, 'detail'] as const,
    detail: (id: string) => [...clientKeys.invoices.details(), id] as const,
  },
  payments: {
    all: [...base, 'payments'] as const,
    lists: () => [...clientKeys.payments.all, 'list'] as const,
    list: (params?: unknown) => [...clientKeys.payments.lists(), params] as const,
    details: () => [...clientKeys.payments.all, 'detail'] as const,
    detail: (id: string) => [...clientKeys.payments.details(), id] as const,
  },
  profile: {
    all: [...base, 'profile'] as const,
    lists: () => [...clientKeys.profile.all, 'list'] as const,
    list: (params?: unknown) => [...clientKeys.profile.lists(), params] as const,
    details: () => [...clientKeys.profile.all, 'detail'] as const,
    detail: (id: string) => [...clientKeys.profile.details(), id] as const,
  },
  quotes: {
    all: [...base, 'quotes'] as const,
    lists: () => [...clientKeys.quotes.all, 'list'] as const,
    list: (params?: unknown) => [...clientKeys.quotes.lists(), params] as const,
    details: () => [...clientKeys.quotes.all, 'detail'] as const,
    detail: (id: string) => [...clientKeys.quotes.details(), id] as const,
  },
  requests: {
    all: [...base, 'requests'] as const,
    lists: () => [...clientKeys.requests.all, 'list'] as const,
    list: (params?: unknown) => [...clientKeys.requests.lists(), params] as const,
    details: () => [...clientKeys.requests.all, 'detail'] as const,
    detail: (id: string) => [...clientKeys.requests.details(), id] as const,
  },
  shiftReports: {
    all: [...base, 'shift-reports'] as const,
    lists: () => [...clientKeys.shiftReports.all, 'list'] as const,
    list: (params?: unknown) => [...clientKeys.shiftReports.lists(), params] as const,
    details: () => [...clientKeys.shiftReports.all, 'detail'] as const,
    detail: (id: string) => [...clientKeys.shiftReports.details(), id] as const,
  },
  verification: {
    all: [...base, 'verification'] as const,
    lists: () => [...clientKeys.verification.all, 'list'] as const,
    list: (params?: unknown) => [...clientKeys.verification.lists(), params] as const,
    details: () => [...clientKeys.verification.all, 'detail'] as const,
    detail: (id: string) => [...clientKeys.verification.details(), id] as const,
  },
}
