import { apiClient } from '../client'
import { cleanParams, unwrapList, type NormalizedList } from '../params'
import type { MutationResponse } from '../types'
import type { CreateBookingsByBookingIdChangeRequestsRequest, CreateBookingsByBookingIdFeedbackRequest, CreatePaymentsCheckoutRequest, CreateQuotesByQuoteIdAcceptRequest, CreateQuotesByQuoteIdDeclineRequest, CreateQuotesByQuoteIdRequestChangesRequest, CreateRequestsByRequestIdShortlistPreferenceRequest, CreateRequestsRequest, CreateVerificationDocumentsRequest, ListBookingsSearch, ListInvoicesSearch, ListPaymentsSearch, ListRequestsSearch, ListShiftReportsSearch, SetBookingsByBookingIdBriefRequest, UpdateProfileRequest } from './types'

export async function listProfile() {
  
  const { data } = await apiClient.get<any>(`/api/v1/client/profile`)
  return data as Record<string, unknown>
}

export async function updateProfile(args: { body: UpdateProfileRequest }) {
  const { body } = args;
  const { data } = await apiClient.patch<any>(`/api/v1/client/profile`, body)
  return data as MutationResponse
}

export async function getVerificationDocuments() {
  
  const { data } = await apiClient.get<any>(`/api/v1/client/verification/documents`)
  return data as Record<string, unknown>
}

export async function createVerificationDocuments(args: { body: CreateVerificationDocumentsRequest }) {
  const { body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/client/verification/documents`, body)
  return data as MutationResponse
}

export async function createRequestsByRequestIdShortlistPreference(args: { requestId: string; body: CreateRequestsByRequestIdShortlistPreferenceRequest }) {
  const { requestId, body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/client/requests/${requestId}/shortlist/preference`, body)
  return data as MutationResponse
}

export async function getRequestsByRequestIdShortlist(args: { requestId: string }) {
  const { requestId } = args;
  const { data } = await apiClient.get<any>(`/api/v1/client/requests/${requestId}/shortlist`)
  return data as Record<string, unknown>
}

export async function getRequestsByRequestId(args: { requestId: string }) {
  const { requestId } = args;
  const { data } = await apiClient.get<any>(`/api/v1/client/requests/${requestId}`)
  return data as Record<string, unknown>
}

export async function createRequests(args: { body: CreateRequestsRequest }) {
  const { body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/client/requests`, body)
  return data as MutationResponse
}

export async function listRequests(params: ListRequestsSearch = {}) {
  
  const { data } = await apiClient.get<any>(`/api/v1/client/requests` , { params: cleanParams(params) })
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}

export async function getQuotesByQuoteIdPdf(args: { quoteId: string }) {
  const { quoteId } = args;
  const { data } = await apiClient.get<any>(`/api/v1/client/quotes/${quoteId}/pdf`, { responseType: 'blob' })
  return data as Blob
}

export async function createQuotesByQuoteIdAccept(args: { quoteId: string; body: CreateQuotesByQuoteIdAcceptRequest }) {
  const { quoteId, body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/client/quotes/${quoteId}/accept`, body)
  return data as MutationResponse
}

export async function createQuotesByQuoteIdRequestChanges(args: { quoteId: string; body: CreateQuotesByQuoteIdRequestChangesRequest }) {
  const { quoteId, body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/client/quotes/${quoteId}/request-changes`, body)
  return data as MutationResponse
}

export async function createQuotesByQuoteIdDecline(args: { quoteId: string; body: CreateQuotesByQuoteIdDeclineRequest }) {
  const { quoteId, body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/client/quotes/${quoteId}/decline`, body)
  return data as MutationResponse
}

export async function getQuotesByQuoteId(args: { quoteId: string }) {
  const { quoteId } = args;
  const { data } = await apiClient.get<any>(`/api/v1/client/quotes/${quoteId}`)
  return data as Record<string, unknown>
}

export async function getBookingsByBookingIdBrief(args: { bookingId: string }) {
  const { bookingId } = args;
  const { data } = await apiClient.get<any>(`/api/v1/client/bookings/${bookingId}/brief`)
  return data as Record<string, unknown>
}

export async function setBookingsByBookingIdBrief(args: { bookingId: string; body: SetBookingsByBookingIdBriefRequest }) {
  const { bookingId, body } = args;
  const { data } = await apiClient.put<any>(`/api/v1/client/bookings/${bookingId}/brief`, body)
  return data as MutationResponse
}

export async function getBookingsByBookingIdChangeRequests(args: { bookingId: string }) {
  const { bookingId } = args;
  const { data } = await apiClient.get<any>(`/api/v1/client/bookings/${bookingId}/change-requests`)
  return data as Record<string, unknown>
}

export async function createBookingsByBookingIdChangeRequests(args: { bookingId: string; body: CreateBookingsByBookingIdChangeRequestsRequest }) {
  const { bookingId, body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/client/bookings/${bookingId}/change-requests`, body)
  return data as MutationResponse
}

export async function getBookingsByBookingIdShifts(args: { bookingId: string }) {
  const { bookingId } = args;
  const { data } = await apiClient.get<any>(`/api/v1/client/bookings/${bookingId}/shifts`)
  return data as Record<string, unknown>
}

export async function createBookingsByBookingIdFeedback(args: { bookingId: string; body: CreateBookingsByBookingIdFeedbackRequest }) {
  const { bookingId, body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/client/bookings/${bookingId}/feedback`, body)
  return data as MutationResponse
}

export async function getBookingsByBookingId(args: { bookingId: string }) {
  const { bookingId } = args;
  const { data } = await apiClient.get<any>(`/api/v1/client/bookings/${bookingId}`)
  return data as Record<string, unknown>
}

export async function listBookings(params: ListBookingsSearch = {}) {
  
  const { data } = await apiClient.get<any>(`/api/v1/client/bookings` , { params: cleanParams(params) })
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}

export async function createPaymentsCheckout(args: { body: CreatePaymentsCheckoutRequest }) {
  const { body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/client/payments/checkout`, body)
  return data as MutationResponse
}

export async function listPayments(params: ListPaymentsSearch = {}) {
  
  const { data } = await apiClient.get<any>(`/api/v1/client/payments` , { params: cleanParams(params) })
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}

export async function getInvoicesByInvoiceIdPdf(args: { invoiceId: string }) {
  const { invoiceId } = args;
  const { data } = await apiClient.get<any>(`/api/v1/client/invoices/${invoiceId}/pdf`, { responseType: 'blob' })
  return data as Blob
}

export async function listInvoices(params: ListInvoicesSearch = {}) {
  
  const { data } = await apiClient.get<any>(`/api/v1/client/invoices` , { params: cleanParams(params) })
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}

export async function listShiftReports(params: ListShiftReportsSearch = {}) {
  
  const { data } = await apiClient.get<any>(`/api/v1/client/shift-reports` , { params: cleanParams(params) })
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}

export async function listIncidents() {
  
  const { data } = await apiClient.get<any>(`/api/v1/client/incidents`)
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}
