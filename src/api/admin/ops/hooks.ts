import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createBookingsByBookingIdConfirm, createBookingsByBookingIdShifts, createQuotesByQuoteIdSend, createRequestsByRequestIdQuotes, createRequestsByRequestIdReview, createRequestsByRequestIdShortlist, createShiftsByShiftIdAssign, createShiftsByShiftIdCancel, createShiftsByShiftIdDispatch, createShiftsByShiftIdReassign, getBookingsByBookingIdBrief, getBookingsByBookingIdEligibleGuards, getIncidentsByIncidentId, getQuotesByQuoteId, getQuotesByQuoteIdPdf, getRequestsByRequestId, getRequestsByRequestIdShortlist, getShiftReportsByReportId, getShiftsByShiftIdHistory, listChangeRequests, listIncidents, listRequests, listShiftReports, listShifts, updateBookingsByBookingIdBriefVerify, updateChangeRequestsByChangeRequestId, updateIncidentsByIncidentId, updateQuotesByQuoteId, updateRequestsByRequestId, updateShiftReportsByReportIdReview } from './api'
import { adminOpsKeys } from './keys'
import type { ListIncidentsSearch, ListRequestsSearch, ListShiftReportsSearch, ListShiftsSearch } from './types'

export function useCreateRequestsByRequestIdReview() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createRequestsByRequestIdReview>[0]) => createRequestsByRequestIdReview(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminOpsKeys.requests.lists() }); queryClient.invalidateQueries({ queryKey: adminOpsKeys.requests.detail(vars.requestId) }) } })
}

export function useCreateRequestsByRequestIdQuotes() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createRequestsByRequestIdQuotes>[0]) => createRequestsByRequestIdQuotes(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminOpsKeys.requests.lists() }); queryClient.invalidateQueries({ queryKey: adminOpsKeys.requests.detail(vars.requestId) }) } })
}

export function useCreateRequestsByRequestIdShortlist() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createRequestsByRequestIdShortlist>[0]) => createRequestsByRequestIdShortlist(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminOpsKeys.requests.lists() }); queryClient.invalidateQueries({ queryKey: adminOpsKeys.requests.detail(vars.requestId) }) } })
}

export function useGetRequestsByRequestIdShortlist(requestId: string) {
  return useQuery({ queryKey: adminOpsKeys.requests.detail(requestId), queryFn: () => getRequestsByRequestIdShortlist({ requestId }) })
}

export function useGetRequestsByRequestId(requestId: string) {
  return useQuery({ queryKey: adminOpsKeys.requests.detail(requestId), queryFn: () => getRequestsByRequestId({ requestId }) })
}

export function useUpdateRequestsByRequestId() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof updateRequestsByRequestId>[0]) => updateRequestsByRequestId(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminOpsKeys.requests.lists() }); queryClient.invalidateQueries({ queryKey: adminOpsKeys.requests.detail(vars.requestId) }) } })
}

export function useListRequests(params: ListRequestsSearch = {}) {
  return useQuery({ queryKey: adminOpsKeys.requests.list(params), queryFn: () => listRequests(params) })
}

export function useGetQuotesByQuoteIdPdf() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof getQuotesByQuoteIdPdf>[0]) => getQuotesByQuoteIdPdf(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminOpsKeys.quotes.lists() }); queryClient.invalidateQueries({ queryKey: adminOpsKeys.quotes.detail(vars.quoteId) }) } })
}

export function useCreateQuotesByQuoteIdSend() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createQuotesByQuoteIdSend>[0]) => createQuotesByQuoteIdSend(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminOpsKeys.quotes.lists() }); queryClient.invalidateQueries({ queryKey: adminOpsKeys.quotes.detail(vars.quoteId) }) } })
}

export function useGetQuotesByQuoteId(quoteId: string) {
  return useQuery({ queryKey: adminOpsKeys.quotes.detail(quoteId), queryFn: () => getQuotesByQuoteId({ quoteId }) })
}

export function useUpdateQuotesByQuoteId() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof updateQuotesByQuoteId>[0]) => updateQuotesByQuoteId(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminOpsKeys.quotes.lists() }); queryClient.invalidateQueries({ queryKey: adminOpsKeys.quotes.detail(vars.quoteId) }) } })
}

export function useCreateBookingsByBookingIdConfirm() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createBookingsByBookingIdConfirm>[0]) => createBookingsByBookingIdConfirm(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminOpsKeys.bookings.lists() }); queryClient.invalidateQueries({ queryKey: adminOpsKeys.bookings.detail(vars.bookingId) }) } })
}

export function useUpdateBookingsByBookingIdBriefVerify() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof updateBookingsByBookingIdBriefVerify>[0]) => updateBookingsByBookingIdBriefVerify(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminOpsKeys.bookings.lists() }); queryClient.invalidateQueries({ queryKey: adminOpsKeys.bookings.detail(vars.bookingId) }) } })
}

export function useGetBookingsByBookingIdBrief(bookingId: string) {
  return useQuery({ queryKey: adminOpsKeys.bookings.detail(bookingId), queryFn: () => getBookingsByBookingIdBrief({ bookingId }) })
}

export function useGetBookingsByBookingIdEligibleGuards(bookingId: string) {
  return useQuery({ queryKey: adminOpsKeys.bookings.detail(bookingId), queryFn: () => getBookingsByBookingIdEligibleGuards({ bookingId }) })
}

export function useCreateBookingsByBookingIdShifts() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createBookingsByBookingIdShifts>[0]) => createBookingsByBookingIdShifts(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminOpsKeys.bookings.lists() }); queryClient.invalidateQueries({ queryKey: adminOpsKeys.bookings.detail(vars.bookingId) }) } })
}

export function useUpdateChangeRequestsByChangeRequestId() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof updateChangeRequestsByChangeRequestId>[0]) => updateChangeRequestsByChangeRequestId(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminOpsKeys.changeRequests.lists() }); queryClient.invalidateQueries({ queryKey: adminOpsKeys.changeRequests.detail(vars.changeRequestId) }) } })
}

export function useListChangeRequests() {
  return useQuery({ queryKey: adminOpsKeys.changeRequests.all, queryFn: () => listChangeRequests() })
}

export function useGetShiftsByShiftIdHistory(shiftId: string) {
  return useQuery({ queryKey: adminOpsKeys.shifts.detail(shiftId), queryFn: () => getShiftsByShiftIdHistory({ shiftId }) })
}

export function useCreateShiftsByShiftIdAssign() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createShiftsByShiftIdAssign>[0]) => createShiftsByShiftIdAssign(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminOpsKeys.shifts.lists() }); queryClient.invalidateQueries({ queryKey: adminOpsKeys.shifts.detail(vars.shiftId) }) } })
}

export function useCreateShiftsByShiftIdDispatch() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createShiftsByShiftIdDispatch>[0]) => createShiftsByShiftIdDispatch(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminOpsKeys.shifts.lists() }); queryClient.invalidateQueries({ queryKey: adminOpsKeys.shifts.detail(vars.shiftId) }) } })
}

export function useCreateShiftsByShiftIdReassign() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createShiftsByShiftIdReassign>[0]) => createShiftsByShiftIdReassign(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminOpsKeys.shifts.lists() }); queryClient.invalidateQueries({ queryKey: adminOpsKeys.shifts.detail(vars.shiftId) }) } })
}

export function useCreateShiftsByShiftIdCancel() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createShiftsByShiftIdCancel>[0]) => createShiftsByShiftIdCancel(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminOpsKeys.shifts.lists() }); queryClient.invalidateQueries({ queryKey: adminOpsKeys.shifts.detail(vars.shiftId) }) } })
}

export function useListShifts(params: ListShiftsSearch = {}) {
  return useQuery({ queryKey: adminOpsKeys.shifts.list(params), queryFn: () => listShifts(params) })
}

export function useUpdateShiftReportsByReportIdReview() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof updateShiftReportsByReportIdReview>[0]) => updateShiftReportsByReportIdReview(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminOpsKeys.shiftReports.lists() }); queryClient.invalidateQueries({ queryKey: adminOpsKeys.shiftReports.detail(vars.reportId) }) } })
}

export function useGetShiftReportsByReportId(reportId: string) {
  return useQuery({ queryKey: adminOpsKeys.shiftReports.detail(reportId), queryFn: () => getShiftReportsByReportId({ reportId }) })
}

export function useListShiftReports(params: ListShiftReportsSearch = {}) {
  return useQuery({ queryKey: adminOpsKeys.shiftReports.list(params), queryFn: () => listShiftReports(params) })
}

export function useGetIncidentsByIncidentId(incidentId: string) {
  return useQuery({ queryKey: adminOpsKeys.incidents.detail(incidentId), queryFn: () => getIncidentsByIncidentId({ incidentId }) })
}

export function useUpdateIncidentsByIncidentId() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof updateIncidentsByIncidentId>[0]) => updateIncidentsByIncidentId(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminOpsKeys.incidents.lists() }); queryClient.invalidateQueries({ queryKey: adminOpsKeys.incidents.detail(vars.incidentId) }) } })
}

export function useListIncidents(params: ListIncidentsSearch = {}) {
  return useQuery({ queryKey: adminOpsKeys.incidents.list(params), queryFn: () => listIncidents(params) })
}
