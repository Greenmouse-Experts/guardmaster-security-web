import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createDispatchesByDispatchIdAccept, createDispatchesByDispatchIdDecline, createIncidents, createShiftsByShiftIdReport, createVerificationLicence, getShiftsByShiftId, listAvailability, listDispatches, listEarnings, listIncidents, listPayouts, listProfile, listShiftReports, listShifts, listVerification, setAvailability, setOnboardingPrivate, updateProfile, updateShiftsByShiftIdStatus } from './api'
import { guardKeys } from './keys'
import type { ListShiftReportsSearch, ListShiftsSearch } from './types'

export function useListProfile() {
  return useQuery({ queryKey: guardKeys.profile.all, queryFn: () => listProfile() })
}

export function useUpdateProfile() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof updateProfile>[0]) => updateProfile(args), onSuccess: () => { queryClient.invalidateQueries({ queryKey: guardKeys.profile.lists() }) } })
}

export function useListAvailability() {
  return useQuery({ queryKey: guardKeys.availability.all, queryFn: () => listAvailability() })
}

export function useSetAvailability() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof setAvailability>[0]) => setAvailability(args), onSuccess: () => { queryClient.invalidateQueries({ queryKey: guardKeys.availability.lists() }) } })
}

export function useCreateVerificationLicence() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createVerificationLicence>[0]) => createVerificationLicence(args), onSuccess: () => { queryClient.invalidateQueries({ queryKey: guardKeys.verification.lists() }) } })
}

export function useListVerification() {
  return useQuery({ queryKey: guardKeys.verification.all, queryFn: () => listVerification() })
}

export function useSetOnboardingPrivate() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof setOnboardingPrivate>[0]) => setOnboardingPrivate(args), onSuccess: () => { queryClient.invalidateQueries({ queryKey: guardKeys.onboarding.lists() }) } })
}

export function useCreateDispatchesByDispatchIdAccept() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createDispatchesByDispatchIdAccept>[0]) => createDispatchesByDispatchIdAccept(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: guardKeys.dispatches.lists() }); queryClient.invalidateQueries({ queryKey: guardKeys.dispatches.detail(vars.dispatchId) }) } })
}

export function useCreateDispatchesByDispatchIdDecline() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createDispatchesByDispatchIdDecline>[0]) => createDispatchesByDispatchIdDecline(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: guardKeys.dispatches.lists() }); queryClient.invalidateQueries({ queryKey: guardKeys.dispatches.detail(vars.dispatchId) }) } })
}

export function useListDispatches() {
  return useQuery({ queryKey: guardKeys.dispatches.all, queryFn: () => listDispatches() })
}

export function useUpdateShiftsByShiftIdStatus() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof updateShiftsByShiftIdStatus>[0]) => updateShiftsByShiftIdStatus(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: guardKeys.shifts.lists() }); queryClient.invalidateQueries({ queryKey: guardKeys.shifts.detail(vars.shiftId) }) } })
}

export function useCreateShiftsByShiftIdReport() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createShiftsByShiftIdReport>[0]) => createShiftsByShiftIdReport(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: guardKeys.shifts.lists() }); queryClient.invalidateQueries({ queryKey: guardKeys.shifts.detail(vars.shiftId) }) } })
}

export function useGetShiftsByShiftId(shiftId: string) {
  return useQuery({ queryKey: guardKeys.shifts.detail(shiftId), queryFn: () => getShiftsByShiftId({ shiftId }) })
}

export function useListShifts(params: ListShiftsSearch = {}) {
  return useQuery({ queryKey: guardKeys.shifts.list(params), queryFn: () => listShifts(params) })
}

export function useListEarnings() {
  return useQuery({ queryKey: guardKeys.earnings.all, queryFn: () => listEarnings() })
}

export function useListPayouts() {
  return useQuery({ queryKey: guardKeys.payouts.all, queryFn: () => listPayouts() })
}

export function useListShiftReports(params: ListShiftReportsSearch = {}) {
  return useQuery({ queryKey: guardKeys.shiftReports.list(params), queryFn: () => listShiftReports(params) })
}

export function useCreateIncidents() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createIncidents>[0]) => createIncidents(args), onSuccess: () => { queryClient.invalidateQueries({ queryKey: guardKeys.incidents.lists() }) } })
}

export function useListIncidents() {
  return useQuery({ queryKey: guardKeys.incidents.all, queryFn: () => listIncidents() })
}
