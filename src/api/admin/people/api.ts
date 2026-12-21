import { apiClient } from '../../client'
import { cleanParams, unwrapList, type NormalizedList } from '../../params'
import type { MutationResponse } from '../../types'
import type { CreateGuardsByGuardProfileIdLicenceCheckRequest, CreateGuardsInternalRequest, CreateRbacRolesRequest, CreateStaffRequest, ListClientsSearch, ListGuardsSearch, SetRbacRolesByRoleIdPermissionsRequest, UpdateClientsByClientProfileIdStatusRequest, UpdateClientsByClientProfileIdVerificationRequest, UpdateGuardsByGuardProfileIdStatusRequest, UpdateGuardsByGuardProfileIdVerificationRequest, UpdateStaffByUserIdRequest, UpdateStaffByUserIdStatusRequest } from './types'

export async function createGuardsRunLicenceExpiryScan() {
  
  const { data } = await apiClient.post<any>(`/api/v1/admin/guards/run-licence-expiry-scan`)
  return data as MutationResponse
}

export async function createGuardsInternal(args: { body: CreateGuardsInternalRequest }) {
  const { body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/admin/guards/internal`, body)
  return data as MutationResponse
}

export async function createGuardsByGuardProfileIdLicenceCheck(args: { guardProfileId: string; body: CreateGuardsByGuardProfileIdLicenceCheckRequest }) {
  const { guardProfileId, body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/admin/guards/${guardProfileId}/licence-check`, body)
  return data as MutationResponse
}

export async function updateGuardsByGuardProfileIdVerification(args: { guardProfileId: string; body: UpdateGuardsByGuardProfileIdVerificationRequest }) {
  const { guardProfileId, body } = args;
  const { data } = await apiClient.patch<any>(`/api/v1/admin/guards/${guardProfileId}/verification`, body)
  return data as MutationResponse
}

export async function updateGuardsByGuardProfileIdStatus(args: { guardProfileId: string; body: UpdateGuardsByGuardProfileIdStatusRequest }) {
  const { guardProfileId, body } = args;
  const { data } = await apiClient.patch<any>(`/api/v1/admin/guards/${guardProfileId}/status`, body)
  return data as MutationResponse
}

export async function getGuardsByGuardProfileIdOnboardingPrivate(args: { guardProfileId: string }) {
  const { guardProfileId } = args;
  const { data } = await apiClient.get<any>(`/api/v1/admin/guards/${guardProfileId}/onboarding-private`)
  return data as Record<string, unknown>
}

export async function getGuardsByGuardProfileIdPerformance(args: { guardProfileId: string }) {
  const { guardProfileId } = args;
  const { data } = await apiClient.get<any>(`/api/v1/admin/guards/${guardProfileId}/performance`)
  return data as Record<string, unknown>
}

export async function getGuardsByGuardProfileId(args: { guardProfileId: string }) {
  const { guardProfileId } = args;
  const { data } = await apiClient.get<any>(`/api/v1/admin/guards/${guardProfileId}`)
  return data as Record<string, unknown>
}

export async function listGuards(params: ListGuardsSearch = {}) {
  
  const { data } = await apiClient.get<any>(`/api/v1/admin/guards` , { params: cleanParams(params) })
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}

export async function getRbacPermissions() {
  
  const { data } = await apiClient.get<any>(`/api/v1/admin/rbac/permissions`)
  return data as Record<string, unknown>
}

export async function setRbacRolesByRoleIdPermissions(args: { roleId: string; body: SetRbacRolesByRoleIdPermissionsRequest }) {
  const { roleId, body } = args;
  const { data } = await apiClient.put<any>(`/api/v1/admin/rbac/roles/${roleId}/permissions`, body)
  return data as MutationResponse
}

export async function getRbacRoles() {
  
  const { data } = await apiClient.get<any>(`/api/v1/admin/rbac/roles`)
  return data as Record<string, unknown>
}

export async function createRbacRoles(args: { body: CreateRbacRolesRequest }) {
  const { body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/admin/rbac/roles`, body)
  return data as MutationResponse
}

export async function updateStaffByUserIdStatus(args: { userId: string; body: UpdateStaffByUserIdStatusRequest }) {
  const { userId, body } = args;
  const { data } = await apiClient.patch<any>(`/api/v1/admin/staff/${userId}/status`, body)
  return data as MutationResponse
}

export async function updateStaffByUserId(args: { userId: string; body: UpdateStaffByUserIdRequest }) {
  const { userId, body } = args;
  const { data } = await apiClient.patch<any>(`/api/v1/admin/staff/${userId}`, body)
  return data as MutationResponse
}

export async function listStaff() {
  
  const { data } = await apiClient.get<any>(`/api/v1/admin/staff`)
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}

export async function createStaff(args: { body: CreateStaffRequest }) {
  const { body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/admin/staff`, body)
  return data as MutationResponse
}

export async function updateClientsByClientProfileIdVerification(args: { clientProfileId: string; body: UpdateClientsByClientProfileIdVerificationRequest }) {
  const { clientProfileId, body } = args;
  const { data } = await apiClient.patch<any>(`/api/v1/admin/clients/${clientProfileId}/verification`, body)
  return data as MutationResponse
}

export async function updateClientsByClientProfileIdStatus(args: { clientProfileId: string; body: UpdateClientsByClientProfileIdStatusRequest }) {
  const { clientProfileId, body } = args;
  const { data } = await apiClient.patch<any>(`/api/v1/admin/clients/${clientProfileId}/status`, body)
  return data as MutationResponse
}

export async function getClientsByClientProfileId(args: { clientProfileId: string }) {
  const { clientProfileId } = args;
  const { data } = await apiClient.get<any>(`/api/v1/admin/clients/${clientProfileId}`)
  return data as Record<string, unknown>
}

export async function listClients(params: ListClientsSearch = {}) {
  
  const { data } = await apiClient.get<any>(`/api/v1/admin/clients` , { params: cleanParams(params) })
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}
