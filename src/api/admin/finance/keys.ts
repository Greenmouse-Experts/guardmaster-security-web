const base = ['admin/finance'] as const

export const adminFinanceKeys = {
  all: base,
  invoices: {
    all: [...base, 'invoices'] as const,
    lists: () => [...adminFinanceKeys.invoices.all, 'list'] as const,
    list: (params?: unknown) => [...adminFinanceKeys.invoices.lists(), params] as const,
    details: () => [...adminFinanceKeys.invoices.all, 'detail'] as const,
    detail: (id: string) => [...adminFinanceKeys.invoices.details(), id] as const,
  },
  payouts: {
    all: [...base, 'payouts'] as const,
    lists: () => [...adminFinanceKeys.payouts.all, 'list'] as const,
    list: (params?: unknown) => [...adminFinanceKeys.payouts.lists(), params] as const,
    details: () => [...adminFinanceKeys.payouts.all, 'detail'] as const,
    detail: (id: string) => [...adminFinanceKeys.payouts.details(), id] as const,
  },
  shifts: {
    all: [...base, 'shifts'] as const,
    lists: () => [...adminFinanceKeys.shifts.all, 'list'] as const,
    list: (params?: unknown) => [...adminFinanceKeys.shifts.lists(), params] as const,
    details: () => [...adminFinanceKeys.shifts.all, 'detail'] as const,
    detail: (id: string) => [...adminFinanceKeys.shifts.details(), id] as const,
  },
  transactions: {
    all: [...base, 'transactions'] as const,
    lists: () => [...adminFinanceKeys.transactions.all, 'list'] as const,
    list: (params?: unknown) => [...adminFinanceKeys.transactions.lists(), params] as const,
    details: () => [...adminFinanceKeys.transactions.all, 'detail'] as const,
    detail: (id: string) => [...adminFinanceKeys.transactions.details(), id] as const,
  },
}
