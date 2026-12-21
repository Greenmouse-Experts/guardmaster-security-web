import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createGuardsByGuardProfileIdLicenceCheck, createGuardsInternal, createGuardsRunLicenceExpiryScan, createRbacRoles, createStaff, getClientsByClientProfileId, getGuardsByGuardProfileId, getGuardsByGuardProfileIdOnboardingPrivate, getGuardsByGuardProfileIdPerformance, getRbacPermissions, getRbacRoles, listClients, listGuards, listStaff, setRbacRolesByRoleIdPermissions, updateClientsByClientProfileIdStatus, updateClientsByClientProfileIdVerification, updateGuardsByGuardProfileIdStatus, updateGuardsByGuardProfileIdVerification, updateStaffByUserId, updateStaffByUserIdStatus } from './api'
import { adminPeopleKeys } from './keys'
import type { ListClientsSearch, ListGuardsSearch } from './types'

export function useCreateGuardsRunLicenceExpiryScan() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: () => createGuardsRunLicenceExpiryScan(), onSuccess: () => { queryClient.invalidateQueries({ queryKey: adminPeopleKeys.guards.lists() }) } })
}

export function useCreateGuardsInternal() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createGuardsInternal>[0]) => createGuardsInternal(args), onSuccess: () => { queryClient.invalidateQueries({ queryKey: adminPeopleKeys.guards.lists() }) } })
}

export function useCreateGuardsByGuardProfileIdLicenceCheck() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createGuardsByGuardProfileIdLicenceCheck>[0]) => createGuardsByGuardProfileIdLicenceCheck(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminPeopleKeys.guards.lists() }); queryClient.invalidateQueries({ queryKey: adminPeopleKeys.guards.detail(vars.guardProfileId) }) } })
}

export function useUpdateGuardsByGuardProfileIdVerification() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof updateGuardsByGuardProfileIdVerification>[0]) => updateGuardsByGuardProfileIdVerification(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminPeopleKeys.guards.lists() }); queryClient.invalidateQueries({ queryKey: adminPeopleKeys.guards.detail(vars.guardProfileId) }) } })
}

export function useUpdateGuardsByGuardProfileIdStatus() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof updateGuardsByGuardProfileIdStatus>[0]) => updateGuardsByGuardProfileIdStatus(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminPeopleKeys.guards.lists() }); queryClient.invalidateQueries({ queryKey: adminPeopleKeys.guards.detail(vars.guardProfileId) }) } })
}

export function useGetGuardsByGuardProfileIdOnboardingPrivate(guardProfileId: string) {
  return useQuery({ queryKey: adminPeopleKeys.guards.detail(guardProfileId), queryFn: () => getGuardsByGuardProfileIdOnboardingPrivate({ guardProfileId }) })
}

export function useGetGuardsByGuardProfileIdPerformance(guardProfileId: string) {
  return useQuery({ queryKey: adminPeopleKeys.guards.detail(guardProfileId), queryFn: () => getGuardsByGuardProfileIdPerformance({ guardProfileId }) })
}

export function useGetGuardsByGuardProfileId(guardProfileId: string) {
  return useQuery({ queryKey: adminPeopleKeys.guards.detail(guardProfileId), queryFn: () => getGuardsByGuardProfileId({ guardProfileId }) })
}

export function useListGuards(params: ListGuardsSearch = {}) {
  return useQuery({ queryKey: adminPeopleKeys.guards.list(params), queryFn: () => listGuards(params) })
}

export function useGetRbacPermissions() {
  return useQuery({ queryKey: adminPeopleKeys.rbac.all, queryFn: () => getRbacPermissions() })
}

export function useSetRbacRolesByRoleIdPermissions() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof setRbacRolesByRoleIdPermissions>[0]) => setRbacRolesByRoleIdPermissions(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminPeopleKeys.rbac.lists() }); queryClient.invalidateQueries({ queryKey: adminPeopleKeys.rbac.detail(vars.roleId) }) } })
}

export function useGetRbacRoles() {
  return useQuery({ queryKey: adminPeopleKeys.rbac.all, queryFn: () => getRbacRoles() })
}

export function useCreateRbacRoles() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createRbacRoles>[0]) => createRbacRoles(args), onSuccess: () => { queryClient.invalidateQueries({ queryKey: adminPeopleKeys.rbac.lists() }) } })
}

export function useUpdateStaffByUserIdStatus() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof updateStaffByUserIdStatus>[0]) => updateStaffByUserIdStatus(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminPeopleKeys.staff.lists() }); queryClient.invalidateQueries({ queryKey: adminPeopleKeys.staff.detail(vars.userId) }) } })
}

export function useUpdateStaffByUserId() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof updateStaffByUserId>[0]) => updateStaffByUserId(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminPeopleKeys.staff.lists() }); queryClient.invalidateQueries({ queryKey: adminPeopleKeys.staff.detail(vars.userId) }) } })
}

export function useListStaff() {
  return useQuery({ queryKey: adminPeopleKeys.staff.all, queryFn: () => listStaff() })
}

export function useCreateStaff() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createStaff>[0]) => createStaff(args), onSuccess: () => { queryClient.invalidateQueries({ queryKey: adminPeopleKeys.staff.lists() }) } })
}

export function useUpdateClientsByClientProfileIdVerification() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof updateClientsByClientProfileIdVerification>[0]) => updateClientsByClientProfileIdVerification(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminPeopleKeys.clients.lists() }); queryClient.invalidateQueries({ queryKey: adminPeopleKeys.clients.detail(vars.clientProfileId) }) } })
}

export function useUpdateClientsByClientProfileIdStatus() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof updateClientsByClientProfileIdStatus>[0]) => updateClientsByClientProfileIdStatus(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminPeopleKeys.clients.lists() }); queryClient.invalidateQueries({ queryKey: adminPeopleKeys.clients.detail(vars.clientProfileId) }) } })
}

export function useGetClientsByClientProfileId(clientProfileId: string) {
  return useQuery({ queryKey: adminPeopleKeys.clients.detail(clientProfileId), queryFn: () => getClientsByClientProfileId({ clientProfileId }) })
}

export function useListClients(params: ListClientsSearch = {}) {
  return useQuery({ queryKey: adminPeopleKeys.clients.list(params), queryFn: () => listClients(params) })
}
