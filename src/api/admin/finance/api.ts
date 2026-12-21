import { apiClient } from '../../client'
import { cleanParams, unwrapList, type NormalizedList } from '../../params'
import type { MutationResponse } from '../../types'
import type { CreateFinanceInvoicesRequest, CreateFinancePayoutsRequest, CreateFinanceTransactionsByTransactionIdRefundRequest, ListFinanceInvoicesSearch, ListFinancePayoutsSearch, ListFinanceTransactionsSearch, UpdateFinancePayoutsByPayoutIdStatusRequest } from './types'

export async function createFinanceTransactionsByTransactionIdRefund(args: { transactionId: string; body: CreateFinanceTransactionsByTransactionIdRefundRequest }) {
  const { transactionId, body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/admin/finance/transactions/${transactionId}/refund`, body)
  return data as MutationResponse
}

export async function listFinanceTransactions(params: ListFinanceTransactionsSearch = {}) {
  
  const { data } = await apiClient.get<any>(`/api/v1/admin/finance/transactions` , { params: cleanParams(params) })
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}

export async function getFinanceInvoicesByInvoiceIdPdf(args: { invoiceId: string }) {
  const { invoiceId } = args;
  const { data } = await apiClient.get<any>(`/api/v1/admin/finance/invoices/${invoiceId}/pdf`, { responseType: 'blob' })
  return data as Blob
}

export async function listFinanceInvoices(params: ListFinanceInvoicesSearch = {}) {
  
  const { data } = await apiClient.get<any>(`/api/v1/admin/finance/invoices` , { params: cleanParams(params) })
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}

export async function createFinanceInvoices(args: { body: CreateFinanceInvoicesRequest }) {
  const { body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/admin/finance/invoices`, body)
  return data as MutationResponse
}

export async function createFinanceShiftsByShiftIdAccrueEarning(args: { shiftId: string }) {
  const { shiftId } = args;
  const { data } = await apiClient.post<any>(`/api/v1/admin/finance/shifts/${shiftId}/accrue-earning`)
  return data as MutationResponse
}

export async function updateFinancePayoutsByPayoutIdStatus(args: { payoutId: string; body: UpdateFinancePayoutsByPayoutIdStatusRequest }) {
  const { payoutId, body } = args;
  const { data } = await apiClient.patch<any>(`/api/v1/admin/finance/payouts/${payoutId}/status`, body)
  return data as MutationResponse
}

export async function listFinancePayouts(params: ListFinancePayoutsSearch = {}) {
  
  const { data } = await apiClient.get<any>(`/api/v1/admin/finance/payouts` , { params: cleanParams(params) })
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}

export async function createFinancePayouts(args: { body: CreateFinancePayoutsRequest }) {
  const { body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/admin/finance/payouts`, body)
  return data as MutationResponse
}
