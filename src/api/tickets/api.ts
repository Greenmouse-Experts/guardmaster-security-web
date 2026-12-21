import { apiClient } from '../client'
import { cleanParams, unwrapList, type NormalizedList } from '../params'
import type { MutationResponse } from '../types'
import type { CreateByTicketIdMessagesRequest, CreateRequest, ListSearch } from './types'

export async function createByTicketIdMessages(args: { ticketId: string; body: CreateByTicketIdMessagesRequest }) {
  const { ticketId, body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/tickets/${ticketId}/messages`, body)
  return data as MutationResponse
}

export async function getByTicketId(args: { ticketId: string }) {
  const { ticketId } = args;
  const { data } = await apiClient.get<any>(`/api/v1/tickets/${ticketId}`)
  return data as Record<string, unknown>
}

export async function create(args: { body: CreateRequest }) {
  const { body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/tickets`, body)
  return data as MutationResponse
}

export async function list(params: ListSearch = {}) {
  
  const { data } = await apiClient.get<any>(`/api/v1/tickets` , { params: cleanParams(params) })
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}
