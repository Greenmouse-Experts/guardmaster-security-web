import { apiClient } from '../client'
import { cleanParams, unwrapList, type NormalizedList } from '../params'
import type { MutationResponse } from '../types'
import type { CreateDispatchesByDispatchIdDeclineRequest, CreateIncidentsRequest, CreateShiftsByShiftIdReportRequest, CreateVerificationLicenceRequest, ListShiftReportsSearch, ListShiftsSearch, SetAvailabilityRequest, SetOnboardingPrivateRequest, UpdateProfileRequest, UpdateShiftsByShiftIdStatusRequest } from './types'

export async function listProfile() {
  
  const { data } = await apiClient.get<any>(`/api/v1/guard/profile`)
  return data as Record<string, unknown>
}

export async function updateProfile(args: { body: UpdateProfileRequest }) {
  const { body } = args;
  const { data } = await apiClient.patch<any>(`/api/v1/guard/profile`, body)
  return data as MutationResponse
}

export async function listAvailability() {
  
  const { data } = await apiClient.get<any>(`/api/v1/guard/availability`)
  return data as Record<string, unknown>
}

export async function setAvailability(args: { body: SetAvailabilityRequest }) {
  const { body } = args;
  const { data } = await apiClient.put<any>(`/api/v1/guard/availability`, body)
  return data as MutationResponse
}

export async function createVerificationLicence(args: { body: CreateVerificationLicenceRequest }) {
  const { body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/guard/verification/licence`, body)
  return data as MutationResponse
}

export async function listVerification() {
  
  const { data } = await apiClient.get<any>(`/api/v1/guard/verification`)
  return data as Record<string, unknown>
}

export async function setOnboardingPrivate(args: { body: SetOnboardingPrivateRequest }) {
  const { body } = args;
  const { data } = await apiClient.put<any>(`/api/v1/guard/onboarding/private`, body)
  return data as MutationResponse
}

export async function createDispatchesByDispatchIdAccept(args: { dispatchId: string }) {
  const { dispatchId } = args;
  const { data } = await apiClient.post<any>(`/api/v1/guard/dispatches/${dispatchId}/accept`)
  return data as MutationResponse
}

export async function createDispatchesByDispatchIdDecline(args: { dispatchId: string; body: CreateDispatchesByDispatchIdDeclineRequest }) {
  const { dispatchId, body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/guard/dispatches/${dispatchId}/decline`, body)
  return data as MutationResponse
}

export async function listDispatches() {
  
  const { data } = await apiClient.get<any>(`/api/v1/guard/dispatches`)
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}

export async function updateShiftsByShiftIdStatus(args: { shiftId: string; body: UpdateShiftsByShiftIdStatusRequest }) {
  const { shiftId, body } = args;
  const { data } = await apiClient.patch<any>(`/api/v1/guard/shifts/${shiftId}/status`, body)
  return data as MutationResponse
}

export async function createShiftsByShiftIdReport(args: { shiftId: string; body: CreateShiftsByShiftIdReportRequest }) {
  const { shiftId, body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/guard/shifts/${shiftId}/report`, body)
  return data as MutationResponse
}

export async function getShiftsByShiftId(args: { shiftId: string }) {
  const { shiftId } = args;
  const { data } = await apiClient.get<any>(`/api/v1/guard/shifts/${shiftId}`)
  return data as Record<string, unknown>
}

export async function listShifts(params: ListShiftsSearch = {}) {
  
  const { data } = await apiClient.get<any>(`/api/v1/guard/shifts` , { params: cleanParams(params) })
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}

export async function listEarnings() {
  
  const { data } = await apiClient.get<any>(`/api/v1/guard/earnings`)
  return data as Record<string, unknown>
}

export async function listPayouts() {
  
  const { data } = await apiClient.get<any>(`/api/v1/guard/payouts`)
  return data as Record<string, unknown>
}

export async function listShiftReports(params: ListShiftReportsSearch = {}) {
  
  const { data } = await apiClient.get<any>(`/api/v1/guard/shift-reports` , { params: cleanParams(params) })
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}

export async function createIncidents(args: { body: CreateIncidentsRequest }) {
  const { body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/guard/incidents`, body)
  return data as MutationResponse
}

export async function listIncidents() {
  
  const { data } = await apiClient.get<any>(`/api/v1/guard/incidents`)
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}
