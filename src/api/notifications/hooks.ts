import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createReadAll, list, updateByNotificationIdRead } from './api'
import { notificationsKeys } from './keys'
import type { ListSearch } from './types'

export function useUpdateByNotificationIdRead() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof updateByNotificationIdRead>[0]) => updateByNotificationIdRead(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: notificationsKeys.notifications.lists() }); queryClient.invalidateQueries({ queryKey: notificationsKeys.notifications.detail(vars.notificationId) }) } })
}

export function useCreateReadAll() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: () => createReadAll(), onSuccess: () => { queryClient.invalidateQueries({ queryKey: notificationsKeys.notifications.lists() }) } })
}

export function useList(params: ListSearch = {}) {
  return useQuery({ queryKey: notificationsKeys.notifications.list(params), queryFn: () => list(params) })
}
