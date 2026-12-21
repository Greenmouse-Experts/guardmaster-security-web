import { useState, type FormEvent } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { toast } from 'sonner'
import {
  useCreateFinanceInvoices,
  useCreateFinanceTransactionsByTransactionIdRefund,
  useGetFinanceInvoicesByInvoiceIdPdf,
  useListFinanceInvoices,
  useListFinanceTransactions,
} from '#/api/admin/finance/hooks'
import { extractMessage } from '#/api/extract-message'
import { PageHeading } from '#/components/dashboard-shell'
import { StatusBadge } from '#/components/scaffold'
import {
  DataTable,
  ListControls,
  Pagination,
  adminInputCls,
  adminLabelCls,
  fmtDate,
  money,
  toastError,
  toastOk,
  validateListSearch,
} from '#/components/admin-ui'

export const Route = createFileRoute('/admin/_dash/payments')({
  validateSearch: validateListSearch,
  component: AdminPaymentsPage,
})

type Row = Record<string, unknown>

function AdminPaymentsPage() {
  const search = Route.useSearch()
  const navigate = Route.useNavigate()
  const transactions = useListFinanceTransactions({ page: search.page, limit: search.limit, status: search.status })
  const invoices = useListFinanceInvoices({ page: search.page, limit: search.limit })
  const refund = useCreateFinanceTransactionsByTransactionIdRefund()
  const issueInvoice = useCreateFinanceInvoices()
  const invoicePdf = useGetFinanceInvoicesByInvoiceIdPdf()
  const [selectedTx, setSelectedTx] = useState<Row | null>(null)
  const [refundForm, setRefundForm] = useState<Record<string, string>>({})
  const [invoiceForm, setInvoiceForm] = useState<Record<string, string>>({})

  const update = (patch: Partial<typeof search>) =>
    navigate({ search: (prev) => ({ ...prev, ...patch, page: patch.page ?? 1 }), replace: true })

  async function onRefund(e: FormEvent) {
    e.preventDefault()
    if (!selectedTx) return
    try {
      const res = await refund.mutateAsync({
        transactionId: String(selectedTx.id),
        body: {
          amountCents: refundForm.amount ? Math.round(Number(refundForm.amount) * 100) : undefined,
          reason: refundForm.reason || undefined,
        },
      })
      toastOk(res, 'Refund recorded.')
      transactions.refetch()
    } catch (err) {
      toastError(err, 'Could not record the refund.')
    }
  }

  async function onIssueInvoice(e: FormEvent) {
    e.preventDefault()
    try {
      const res = await issueInvoice.mutateAsync({
        body: {
          bookingId: invoiceForm.bookingId || undefined,
          dueDate: invoiceForm.dueDate || undefined,
          purchaseOrderNumber: invoiceForm.purchaseOrderNumber || undefined,
        },
      })
      toastOk(res, 'Invoice issued.')
      invoices.refetch()
    } catch (err) {
      toastError(err, 'Could not issue the invoice.')
    }
  }

  async function onInvoicePdf(invoiceId: string) {
    try {
      const blob = await invoicePdf.mutateAsync({ invoiceId })
      const url = URL.createObjectURL(blob as Blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `invoice-${invoiceId}.pdf`
      a.click()
      URL.revokeObjectURL(url)
    } catch (err) {
      toast.error(extractMessage(err, 'Could not download the invoice PDF.').message)
    }
  }

  return (
    <>
      <PageHeading title="Transactions">
        Search and filter successful, pending, failed and refunded payments. Amounts are shown as returned by the
        payment provider records (cents converted to dollars).
      </PageHeading>
      <ListControls
        search={search.search}
        onSearch={(q) => update({ search: q || undefined })}
        status={search.status}
        onStatus={(s) => update({ status: s || undefined })}
        statusOptions={[
          { value: 'PENDING', label: 'Pending' },
          { value: 'SUCCEEDED', label: 'Succeeded' },
          { value: 'FAILED', label: 'Failed' },
          { value: 'REFUNDED', label: 'Refunded' },
        ]}
      />
      <DataTable
        columns={[
          { key: 'id', label: 'Transaction ID' },
          { key: 'bookingId', label: 'Booking' },
          { key: 'provider', label: 'Provider' },
          { key: 'amountCents', label: 'Amount', render: (r) => money(r.amountCents) },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge domain="payment" value={String(r.status ?? '')} /> },
          { key: 'createdAt', label: 'Created', render: (r) => fmtDate(r.createdAt) },
        ]}
        rows={transactions.data?.items as Array<Record<string, unknown>> | undefined}
        isLoading={transactions.isLoading}
        isError={transactions.isError}
        error={transactions.error}
        onRetry={() => transactions.refetch()}
        emptyMessage="No transactions match these filters."
        selectedId={selectedTx ? String(selectedTx.id) : undefined}
        onSelect={(r) => setSelectedTx(r)}
      />
      <Pagination meta={transactions.data} onPage={(p) => update({ page: p })} />

      {selectedTx && (
        <section className="mt-8 rounded-lg border bg-white p-5">
          <h2 className="font-semibold">Record refund — <span className="font-mono text-sm">{String(selectedTx.id)}</span></h2>
          <form onSubmit={onRefund} className="mt-3 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="rf-amount" className={adminLabelCls}>Amount ($) — leave empty for full refund where supported</label>
              <input id="rf-amount" type="number" min={0} step="0.01" value={refundForm.amount ?? ''} onChange={(e) => setRefundForm((v) => ({ ...v, amount: e.target.value }))} className={adminInputCls} />
            </div>
            <div>
              <label htmlFor="rf-reason" className={adminLabelCls}>Reason</label>
              <input id="rf-reason" value={refundForm.reason ?? ''} onChange={(e) => setRefundForm((v) => ({ ...v, reason: e.target.value }))} className={adminInputCls} />
            </div>
            <div className="sm:col-span-2">
              <button type="submit" disabled={refund.isPending} className="rounded-lg border px-5 py-2.5 font-semibold disabled:opacity-50">
                {refund.isPending ? 'Recording…' : 'Record refund'}
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="mt-10">
        <h2 className="mb-3 text-xl font-bold">Invoices</h2>
        <DataTable
          columns={[
            { key: 'id', label: 'Invoice ID' },
            { key: 'bookingId', label: 'Booking' },
            { key: 'status', label: 'Status', render: (r) => <StatusBadge domain="payment" value={String(r.status ?? '')} /> },
            { key: 'totalCents', label: 'Total', render: (r) => money(r.totalCents ?? r.amountCents) },
            { key: 'dueDate', label: 'Due', render: (r) => fmtDate(r.dueDate) },
            {
              key: '__actions',
              label: '',
              render: (r) => (
                <button onClick={() => onInvoicePdf(String(r.id))} disabled={invoicePdf.isPending} className="underline disabled:opacity-50">
                  PDF
                </button>
              ),
            },
          ]}
          rows={invoices.data?.items as Array<Record<string, unknown>> | undefined}
          isLoading={invoices.isLoading}
          isError={invoices.isError}
          error={invoices.error}
          onRetry={() => invoices.refetch()}
          emptyMessage="No invoices issued yet."
        />
        <form onSubmit={onIssueInvoice} className="mt-6 grid max-w-3xl gap-4 rounded-lg border bg-white p-5 sm:grid-cols-3">
          <div>
            <label htmlFor="inv-booking" className={adminLabelCls}>Booking ID *</label>
            <input id="inv-booking" required value={invoiceForm.bookingId ?? ''} onChange={(e) => setInvoiceForm((v) => ({ ...v, bookingId: e.target.value }))} className={adminInputCls} />
          </div>
          <div>
            <label htmlFor="inv-due" className={adminLabelCls}>Due date</label>
            <input id="inv-due" type="date" value={invoiceForm.dueDate ?? ''} onChange={(e) => setInvoiceForm((v) => ({ ...v, dueDate: e.target.value }))} className={adminInputCls} />
          </div>
          <div>
            <label htmlFor="inv-po" className={adminLabelCls}>Purchase order no.</label>
            <input id="inv-po" value={invoiceForm.purchaseOrderNumber ?? ''} onChange={(e) => setInvoiceForm((v) => ({ ...v, purchaseOrderNumber: e.target.value }))} className={adminInputCls} />
          </div>
          <div className="sm:col-span-3">
            <button type="submit" disabled={issueInvoice.isPending} className="rounded-lg bg-black px-5 py-2.5 font-semibold text-white disabled:opacity-50">
              {issueInvoice.isPending ? 'Issuing…' : 'Issue invoice'}
            </button>
          </div>
        </form>
      </section>
    </>
  )
}
