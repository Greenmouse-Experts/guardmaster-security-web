import { apiClient } from '../client'
import { cleanParams, unwrapList, type NormalizedList } from '../params'
import type { MutationResponse } from '../types'
import type { ListSearch } from './types'

export async function updateByNotificationIdRead(args: { notificationId: string }) {
  const { notificationId } = args;
  const { data } = await apiClient.patch<any>(`/api/v1/notifications/${notificationId}/read`)
  return data as MutationResponse
}

export async function createReadAll() {
  
  const { data } = await apiClient.post<any>(`/api/v1/notifications/read-all`)
  return data as MutationResponse
}

export async function list(params: ListSearch = {}) {
  
  const { data } = await apiClient.get<any>(`/api/v1/notifications` , { params: cleanParams(params) })
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}
