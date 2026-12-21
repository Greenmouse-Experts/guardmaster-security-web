import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createFinanceInvoices, createFinancePayouts, createFinanceShiftsByShiftIdAccrueEarning, createFinanceTransactionsByTransactionIdRefund, getFinanceInvoicesByInvoiceIdPdf, listFinanceInvoices, listFinancePayouts, listFinanceTransactions, updateFinancePayoutsByPayoutIdStatus } from './api'
import { adminFinanceKeys } from './keys'
import type { ListFinanceInvoicesSearch, ListFinancePayoutsSearch, ListFinanceTransactionsSearch } from './types'

export function useCreateFinanceTransactionsByTransactionIdRefund() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createFinanceTransactionsByTransactionIdRefund>[0]) => createFinanceTransactionsByTransactionIdRefund(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminFinanceKeys.transactions.lists() }); queryClient.invalidateQueries({ queryKey: adminFinanceKeys.transactions.detail(vars.transactionId) }) } })
}

export function useListFinanceTransactions(params: ListFinanceTransactionsSearch = {}) {
  return useQuery({ queryKey: adminFinanceKeys.transactions.list(params), queryFn: () => listFinanceTransactions(params) })
}

export function useGetFinanceInvoicesByInvoiceIdPdf() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof getFinanceInvoicesByInvoiceIdPdf>[0]) => getFinanceInvoicesByInvoiceIdPdf(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminFinanceKeys.invoices.lists() }); queryClient.invalidateQueries({ queryKey: adminFinanceKeys.invoices.detail(vars.invoiceId) }) } })
}

export function useListFinanceInvoices(params: ListFinanceInvoicesSearch = {}) {
  return useQuery({ queryKey: adminFinanceKeys.invoices.list(params), queryFn: () => listFinanceInvoices(params) })
}

export function useCreateFinanceInvoices() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createFinanceInvoices>[0]) => createFinanceInvoices(args), onSuccess: () => { queryClient.invalidateQueries({ queryKey: adminFinanceKeys.invoices.lists() }) } })
}

export function useCreateFinanceShiftsByShiftIdAccrueEarning() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createFinanceShiftsByShiftIdAccrueEarning>[0]) => createFinanceShiftsByShiftIdAccrueEarning(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminFinanceKeys.shifts.lists() }); queryClient.invalidateQueries({ queryKey: adminFinanceKeys.shifts.detail(vars.shiftId) }) } })
}

export function useUpdateFinancePayoutsByPayoutIdStatus() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof updateFinancePayoutsByPayoutIdStatus>[0]) => updateFinancePayoutsByPayoutIdStatus(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminFinanceKeys.payouts.lists() }); queryClient.invalidateQueries({ queryKey: adminFinanceKeys.payouts.detail(vars.payoutId) }) } })
}

export function useListFinancePayouts(params: ListFinancePayoutsSearch = {}) {
  return useQuery({ queryKey: adminFinanceKeys.payouts.list(params), queryFn: () => listFinancePayouts(params) })
}

export function useCreateFinancePayouts() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createFinancePayouts>[0]) => createFinancePayouts(args), onSuccess: () => { queryClient.invalidateQueries({ queryKey: adminFinanceKeys.payouts.lists() }) } })
}
