import { apiClient } from '../../client'
import { cleanParams, unwrapList, type NormalizedList } from '../../params'
import type { MutationResponse } from '../../types'
import type { CreateBookingsByBookingIdShiftsRequest, CreateQuotesByQuoteIdSendRequest, CreateRequestsByRequestIdQuotesRequest, CreateRequestsByRequestIdReviewRequest, CreateRequestsByRequestIdShortlistRequest, CreateShiftsByShiftIdAssignRequest, CreateShiftsByShiftIdCancelRequest, CreateShiftsByShiftIdDispatchRequest, CreateShiftsByShiftIdReassignRequest, GetBookingsByBookingIdEligibleGuardsSearch, ListIncidentsSearch, ListRequestsSearch, ListShiftReportsSearch, ListShiftsSearch, UpdateBookingsByBookingIdBriefVerifyRequest, UpdateChangeRequestsByChangeRequestIdRequest, UpdateIncidentsByIncidentIdRequest, UpdateQuotesByQuoteIdRequest, UpdateRequestsByRequestIdRequest, UpdateShiftReportsByReportIdReviewRequest } from './types'

export async function createRequestsByRequestIdReview(args: { requestId: string; body: CreateRequestsByRequestIdReviewRequest }) {
  const { requestId, body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/admin/requests/${requestId}/review`, body)
  return data as MutationResponse
}

export async function createRequestsByRequestIdQuotes(args: { requestId: string; body: CreateRequestsByRequestIdQuotesRequest }) {
  const { requestId, body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/admin/requests/${requestId}/quotes`, body)
  return data as MutationResponse
}

export async function createRequestsByRequestIdShortlist(args: { requestId: string; body: CreateRequestsByRequestIdShortlistRequest }) {
  const { requestId, body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/admin/requests/${requestId}/shortlist`, body)
  return data as MutationResponse
}

export async function getRequestsByRequestIdShortlist(args: { requestId: string }) {
  const { requestId } = args;
  const { data } = await apiClient.get<any>(`/api/v1/admin/requests/${requestId}/shortlist`)
  return data as Record<string, unknown>
}

export async function getRequestsByRequestId(args: { requestId: string }) {
  const { requestId } = args;
  const { data } = await apiClient.get<any>(`/api/v1/admin/requests/${requestId}`)
  return data as Record<string, unknown>
}

export async function updateRequestsByRequestId(args: { requestId: string; body: UpdateRequestsByRequestIdRequest }) {
  const { requestId, body } = args;
  const { data } = await apiClient.patch<any>(`/api/v1/admin/requests/${requestId}`, body)
  return data as MutationResponse
}

export async function listRequests(params: ListRequestsSearch = {}) {
  
  const { data } = await apiClient.get<any>(`/api/v1/admin/requests` , { params: cleanParams(params) })
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}

export async function getQuotesByQuoteIdPdf(args: { quoteId: string }) {
  const { quoteId } = args;
  const { data } = await apiClient.get<any>(`/api/v1/admin/quotes/${quoteId}/pdf`, { responseType: 'blob' })
  return data as Blob
}

export async function createQuotesByQuoteIdSend(args: { quoteId: string; body: CreateQuotesByQuoteIdSendRequest }) {
  const { quoteId, body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/admin/quotes/${quoteId}/send`, body)
  return data as MutationResponse
}

export async function getQuotesByQuoteId(args: { quoteId: string }) {
  const { quoteId } = args;
  const { data } = await apiClient.get<any>(`/api/v1/admin/quotes/${quoteId}`)
  return data as Record<string, unknown>
}

export async function updateQuotesByQuoteId(args: { quoteId: string; body: UpdateQuotesByQuoteIdRequest }) {
  const { quoteId, body } = args;
  const { data } = await apiClient.patch<any>(`/api/v1/admin/quotes/${quoteId}`, body)
  return data as MutationResponse
}

export async function createBookingsByBookingIdConfirm(args: { bookingId: string }) {
  const { bookingId } = args;
  const { data } = await apiClient.post<any>(`/api/v1/admin/bookings/${bookingId}/confirm`)
  return data as MutationResponse
}

export async function updateBookingsByBookingIdBriefVerify(args: { bookingId: string; body: UpdateBookingsByBookingIdBriefVerifyRequest }) {
  const { bookingId, body } = args;
  const { data } = await apiClient.patch<any>(`/api/v1/admin/bookings/${bookingId}/brief/verify`, body)
  return data as MutationResponse
}

export async function getBookingsByBookingIdBrief(args: { bookingId: string }) {
  const { bookingId } = args;
  const { data } = await apiClient.get<any>(`/api/v1/admin/bookings/${bookingId}/brief`)
  return data as Record<string, unknown>
}

export async function getBookingsByBookingIdEligibleGuards(args: { bookingId: string; params?: GetBookingsByBookingIdEligibleGuardsSearch }) {
  const { bookingId } = args;
  const { data } = await apiClient.get<any>(`/api/v1/admin/bookings/${bookingId}/eligible-guards` , { params: cleanParams(args.params ?? {}) })
  return data as Record<string, unknown>
}

export async function createBookingsByBookingIdShifts(args: { bookingId: string; body: CreateBookingsByBookingIdShiftsRequest }) {
  const { bookingId, body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/admin/bookings/${bookingId}/shifts`, body)
  return data as MutationResponse
}

export async function updateChangeRequestsByChangeRequestId(args: { changeRequestId: string; body: UpdateChangeRequestsByChangeRequestIdRequest }) {
  const { changeRequestId, body } = args;
  const { data } = await apiClient.patch<any>(`/api/v1/admin/change-requests/${changeRequestId}`, body)
  return data as MutationResponse
}

export async function listChangeRequests() {
  
  const { data } = await apiClient.get<any>(`/api/v1/admin/change-requests`)
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}

export async function getShiftsByShiftIdHistory(args: { shiftId: string }) {
  const { shiftId } = args;
  const { data } = await apiClient.get<any>(`/api/v1/admin/shifts/${shiftId}/history`)
  return data as Record<string, unknown>
}

export async function createShiftsByShiftIdAssign(args: { shiftId: string; body: CreateShiftsByShiftIdAssignRequest }) {
  const { shiftId, body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/admin/shifts/${shiftId}/assign`, body)
  return data as MutationResponse
}

export async function createShiftsByShiftIdDispatch(args: { shiftId: string; body: CreateShiftsByShiftIdDispatchRequest }) {
  const { shiftId, body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/admin/shifts/${shiftId}/dispatch`, body)
  return data as MutationResponse
}

export async function createShiftsByShiftIdReassign(args: { shiftId: string; body: CreateShiftsByShiftIdReassignRequest }) {
  const { shiftId, body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/admin/shifts/${shiftId}/reassign`, body)
  return data as MutationResponse
}

export async function createShiftsByShiftIdCancel(args: { shiftId: string; body: CreateShiftsByShiftIdCancelRequest }) {
  const { shiftId, body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/admin/shifts/${shiftId}/cancel`, body)
  return data as MutationResponse
}

export async function listShifts(params: ListShiftsSearch = {}) {
  
  const { data } = await apiClient.get<any>(`/api/v1/admin/shifts` , { params: cleanParams(params) })
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}

export async function updateShiftReportsByReportIdReview(args: { reportId: string; body: UpdateShiftReportsByReportIdReviewRequest }) {
  const { reportId, body } = args;
  const { data } = await apiClient.patch<any>(`/api/v1/admin/shift-reports/${reportId}/review`, body)
  return data as MutationResponse
}

export async function getShiftReportsByReportId(args: { reportId: string }) {
  const { reportId } = args;
  const { data } = await apiClient.get<any>(`/api/v1/admin/shift-reports/${reportId}`)
  return data as Record<string, unknown>
}

export async function listShiftReports(params: ListShiftReportsSearch = {}) {
  
  const { data } = await apiClient.get<any>(`/api/v1/admin/shift-reports` , { params: cleanParams(params) })
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}

export async function getIncidentsByIncidentId(args: { incidentId: string }) {
  const { incidentId } = args;
  const { data } = await apiClient.get<any>(`/api/v1/admin/incidents/${incidentId}`)
  return data as Record<string, unknown>
}

export async function updateIncidentsByIncidentId(args: { incidentId: string; body: UpdateIncidentsByIncidentIdRequest }) {
  const { incidentId, body } = args;
  const { data } = await apiClient.patch<any>(`/api/v1/admin/incidents/${incidentId}`, body)
  return data as MutationResponse
}

export async function listIncidents(params: ListIncidentsSearch = {}) {
  
  const { data } = await apiClient.get<any>(`/api/v1/admin/incidents` , { params: cleanParams(params) })
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}
