const base = ['tickets'] as const

export const ticketsKeys = {
  all: base,
  tickets: {
    all: [...base, 'tickets'] as const,
    lists: () => [...ticketsKeys.tickets.all, 'list'] as const,
    list: (params?: unknown) => [...ticketsKeys.tickets.lists(), params] as const,
    details: () => [...ticketsKeys.tickets.all, 'detail'] as const,
    detail: (id: string) => [...ticketsKeys.tickets.details(), id] as const,
  },
}
