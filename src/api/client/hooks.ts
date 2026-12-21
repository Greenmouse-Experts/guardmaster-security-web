import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createBookingsByBookingIdChangeRequests, createBookingsByBookingIdFeedback, createPaymentsCheckout, createQuotesByQuoteIdAccept, createQuotesByQuoteIdDecline, createQuotesByQuoteIdRequestChanges, createRequests, createRequestsByRequestIdShortlistPreference, createVerificationDocuments, getBookingsByBookingId, getBookingsByBookingIdBrief, getBookingsByBookingIdChangeRequests, getBookingsByBookingIdShifts, getInvoicesByInvoiceIdPdf, getQuotesByQuoteId, getQuotesByQuoteIdPdf, getRequestsByRequestId, getRequestsByRequestIdShortlist, getVerificationDocuments, listBookings, listIncidents, listInvoices, listPayments, listProfile, listRequests, listShiftReports, setBookingsByBookingIdBrief, updateProfile } from './api'
import { clientKeys } from './keys'
import type { ListBookingsSearch, ListInvoicesSearch, ListPaymentsSearch, ListRequestsSearch, ListShiftReportsSearch } from './types'

export function useListProfile() {
  return useQuery({ queryKey: clientKeys.profile.all, queryFn: () => listProfile() })
}

export function useUpdateProfile() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof updateProfile>[0]) => updateProfile(args), onSuccess: () => { queryClient.invalidateQueries({ queryKey: clientKeys.profile.lists() }) } })
}

export function useGetVerificationDocuments() {
  return useQuery({ queryKey: clientKeys.verification.all, queryFn: () => getVerificationDocuments() })
}

export function useCreateVerificationDocuments() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createVerificationDocuments>[0]) => createVerificationDocuments(args), onSuccess: () => { queryClient.invalidateQueries({ queryKey: clientKeys.verification.lists() }) } })
}

export function useCreateRequestsByRequestIdShortlistPreference() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createRequestsByRequestIdShortlistPreference>[0]) => createRequestsByRequestIdShortlistPreference(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: clientKeys.requests.lists() }); queryClient.invalidateQueries({ queryKey: clientKeys.requests.detail(vars.requestId) }) } })
}

export function useGetRequestsByRequestIdShortlist(requestId: string) {
  return useQuery({ queryKey: clientKeys.requests.detail(requestId), queryFn: () => getRequestsByRequestIdShortlist({ requestId }) })
}

export function useGetRequestsByRequestId(requestId: string) {
  return useQuery({ queryKey: clientKeys.requests.detail(requestId), queryFn: () => getRequestsByRequestId({ requestId }) })
}

export function useCreateRequests() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createRequests>[0]) => createRequests(args), onSuccess: () => { queryClient.invalidateQueries({ queryKey: clientKeys.requests.lists() }) } })
}

export function useListRequests(params: ListRequestsSearch = {}) {
  return useQuery({ queryKey: clientKeys.requests.list(params), queryFn: () => listRequests(params) })
}

export function useGetQuotesByQuoteIdPdf() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof getQuotesByQuoteIdPdf>[0]) => getQuotesByQuoteIdPdf(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: clientKeys.quotes.lists() }); queryClient.invalidateQueries({ queryKey: clientKeys.quotes.detail(vars.quoteId) }) } })
}

export function useCreateQuotesByQuoteIdAccept() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createQuotesByQuoteIdAccept>[0]) => createQuotesByQuoteIdAccept(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: clientKeys.quotes.lists() }); queryClient.invalidateQueries({ queryKey: clientKeys.quotes.detail(vars.quoteId) }) } })
}

export function useCreateQuotesByQuoteIdRequestChanges() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createQuotesByQuoteIdRequestChanges>[0]) => createQuotesByQuoteIdRequestChanges(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: clientKeys.quotes.lists() }); queryClient.invalidateQueries({ queryKey: clientKeys.quotes.detail(vars.quoteId) }) } })
}

export function useCreateQuotesByQuoteIdDecline() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createQuotesByQuoteIdDecline>[0]) => createQuotesByQuoteIdDecline(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: clientKeys.quotes.lists() }); queryClient.invalidateQueries({ queryKey: clientKeys.quotes.detail(vars.quoteId) }) } })
}

export function useGetQuotesByQuoteId(quoteId: string) {
  return useQuery({ queryKey: clientKeys.quotes.detail(quoteId), queryFn: () => getQuotesByQuoteId({ quoteId }) })
}

export function useGetBookingsByBookingIdBrief(bookingId: string) {
  return useQuery({ queryKey: clientKeys.bookings.detail(bookingId), queryFn: () => getBookingsByBookingIdBrief({ bookingId }) })
}

export function useSetBookingsByBookingIdBrief() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof setBookingsByBookingIdBrief>[0]) => setBookingsByBookingIdBrief(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: clientKeys.bookings.lists() }); queryClient.invalidateQueries({ queryKey: clientKeys.bookings.detail(vars.bookingId) }) } })
}

export function useGetBookingsByBookingIdChangeRequests(bookingId: string) {
  return useQuery({ queryKey: clientKeys.bookings.detail(bookingId), queryFn: () => getBookingsByBookingIdChangeRequests({ bookingId }) })
}

export function useCreateBookingsByBookingIdChangeRequests() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createBookingsByBookingIdChangeRequests>[0]) => createBookingsByBookingIdChangeRequests(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: clientKeys.bookings.lists() }); queryClient.invalidateQueries({ queryKey: clientKeys.bookings.detail(vars.bookingId) }) } })
}

export function useGetBookingsByBookingIdShifts(bookingId: string) {
  return useQuery({ queryKey: clientKeys.bookings.detail(bookingId), queryFn: () => getBookingsByBookingIdShifts({ bookingId }) })
}

export function useCreateBookingsByBookingIdFeedback() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createBookingsByBookingIdFeedback>[0]) => createBookingsByBookingIdFeedback(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: clientKeys.bookings.lists() }); queryClient.invalidateQueries({ queryKey: clientKeys.bookings.detail(vars.bookingId) }) } })
}

export function useGetBookingsByBookingId(bookingId: string) {
  return useQuery({ queryKey: clientKeys.bookings.detail(bookingId), queryFn: () => getBookingsByBookingId({ bookingId }) })
}

export function useListBookings(params: ListBookingsSearch = {}) {
  return useQuery({ queryKey: clientKeys.bookings.list(params), queryFn: () => listBookings(params) })
}

export function useCreatePaymentsCheckout() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createPaymentsCheckout>[0]) => createPaymentsCheckout(args), onSuccess: () => { queryClient.invalidateQueries({ queryKey: clientKeys.payments.lists() }) } })
}

export function useListPayments(params: ListPaymentsSearch = {}) {
  return useQuery({ queryKey: clientKeys.payments.list(params), queryFn: () => listPayments(params) })
}

export function useGetInvoicesByInvoiceIdPdf() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof getInvoicesByInvoiceIdPdf>[0]) => getInvoicesByInvoiceIdPdf(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: clientKeys.invoices.lists() }); queryClient.invalidateQueries({ queryKey: clientKeys.invoices.detail(vars.invoiceId) }) } })
}

export function useListInvoices(params: ListInvoicesSearch = {}) {
  return useQuery({ queryKey: clientKeys.invoices.list(params), queryFn: () => listInvoices(params) })
}

export function useListShiftReports(params: ListShiftReportsSearch = {}) {
  return useQuery({ queryKey: clientKeys.shiftReports.list(params), queryFn: () => listShiftReports(params) })
}

export function useListIncidents() {
  return useQuery({ queryKey: clientKeys.incidents.all, queryFn: () => listIncidents() })
}
