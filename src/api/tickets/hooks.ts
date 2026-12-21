import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { create, createByTicketIdMessages, getByTicketId, list } from './api'
import { ticketsKeys } from './keys'
import type { ListSearch } from './types'

export function useCreateByTicketIdMessages() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createByTicketIdMessages>[0]) => createByTicketIdMessages(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: ticketsKeys.tickets.lists() }); queryClient.invalidateQueries({ queryKey: ticketsKeys.tickets.detail(vars.ticketId) }) } })
}

export function useGetByTicketId(ticketId: string) {
  return useQuery({ queryKey: ticketsKeys.tickets.detail(ticketId), queryFn: () => getByTicketId({ ticketId }) })
}

export function useCreate() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof create>[0]) => create(args), onSuccess: () => { queryClient.invalidateQueries({ queryKey: ticketsKeys.tickets.lists() }) } })
}

export function useList(params: ListSearch = {}) {
  return useQuery({ queryKey: ticketsKeys.tickets.list(params), queryFn: () => list(params) })
}
