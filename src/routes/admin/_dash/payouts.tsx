import { useState, type FormEvent } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import {
  useCreateFinancePayouts,
  useCreateFinanceShiftsByShiftIdAccrueEarning,
  useListFinancePayouts,
  useUpdateFinancePayoutsByPayoutIdStatus,
} from '#/api/admin/finance/hooks'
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

export const Route = createFileRoute('/admin/_dash/payouts')({
  validateSearch: validateListSearch,
  component: AdminPayoutsPage,
})

type Row = Record<string, unknown>

function AdminPayoutsPage() {
  const search = Route.useSearch()
  const navigate = Route.useNavigate()
  const query = useListFinancePayouts({ page: search.page, limit: search.limit, status: search.status })
  const createPayout = useCreateFinancePayouts()
  const accrue = useCreateFinanceShiftsByShiftIdAccrueEarning()
  const updateStatus = useUpdateFinancePayoutsByPayoutIdStatus()
  const [selected, setSelected] = useState<Row | null>(null)
  const [statusForm, setStatusForm] = useState<Record<string, string>>({ status: 'PAID' })
  const [batchForm, setBatchForm] = useState<Record<string, string>>({})
  const [accrueShiftId, setAccrueShiftId] = useState('')

  const update = (patch: Partial<typeof search>) =>
    navigate({ search: (prev) => ({ ...prev, ...patch, page: patch.page ?? 1 }), replace: true })

  async function onCreateBatch(e: FormEvent) {
    e.preventDefault()
    try {
      const res = await createPayout.mutateAsync({
        body: {
          guardProfileId: batchForm.guardProfileId || undefined,
          earningIds: (batchForm.earningIds ?? '').split(',').map((s) => s.trim()).filter(Boolean),
          notes: batchForm.notes || undefined,
        },
      })
      toastOk(res, 'Payout batch created.')
      query.refetch()
    } catch (err) {
      toastError(err, 'Could not create the payout batch.')
    }
  }

  async function onAccrue(e: FormEvent) {
    e.preventDefault()
    try {
      const res = await accrue.mutateAsync({ shiftId: accrueShiftId })
      toastOk(res, 'Earning accrued for shift.')
    } catch (err) {
      toastError(err, 'Could not accrue earning (shift may already be accrued or incomplete).')
    }
  }

  async function onStatus(e: FormEvent) {
    e.preventDefault()
    if (!selected) return
    try {
      const res = await updateStatus.mutateAsync({
        payoutId: String(selected.id),
        body: {
          status: statusForm.status || undefined,
          externalPayoutReference: statusForm.externalPayoutReference || undefined,
          notes: statusForm.notes || undefined,
        },
      })
      toastOk(res, 'Payout status updated.')
      query.refetch()
    } catch (err) {
      toastError(err, 'Could not update the payout status.')
    }
  }

  return (
    <>
      <PageHeading title="Guard Payouts">
        Payout batches for marketplace guard earnings, from accrual through paid.
      </PageHeading>
      <ListControls
        search={search.search}
        onSearch={(q) => update({ search: q || undefined })}
        status={search.status}
        onStatus={(s) => update({ status: s || undefined })}
        statusOptions={[
          { value: 'PENDING', label: 'Pending' },
          { value: 'PROCESSING', label: 'Processing' },
          { value: 'PAID', label: 'Paid' },
          { value: 'FAILED', label: 'Failed' },
        ]}
      />
      <DataTable
        columns={[
          { key: 'id', label: 'Payout ID' },
          { key: 'guardProfileId', label: 'Guard' },
          { key: 'amountCents', label: 'Amount', render: (r) => money(r.amountCents ?? r.netCents ?? r.totalCents) },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge domain="payment" value={String(r.status ?? '')} /> },
          { key: 'createdAt', label: 'Created', render: (r) => fmtDate(r.createdAt) },
        ]}
        rows={query.data?.items as Array<Record<string, unknown>> | undefined}
        isLoading={query.isLoading}
        isError={query.isError}
        error={query.error}
        onRetry={() => query.refetch()}
        emptyMessage="No payout batches match these filters."
        selectedId={selected ? String(selected.id) : undefined}
        onSelect={(r) => setSelected(r)}
      />
      <Pagination meta={query.data} onPage={(p) => update({ page: p })} />

      {selected && (
        <section className="mt-8 rounded-lg border bg-white p-5">
          <h2 className="font-semibold">Update payout — <span className="font-mono text-sm">{String(selected.id)}</span></h2>
          <form onSubmit={onStatus} className="mt-3 grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="po-status" className={adminLabelCls}>Status</label>
              <select id="po-status" value={statusForm.status ?? 'PAID'} onChange={(e) => setStatusForm((v) => ({ ...v, status: e.target.value }))} className={adminInputCls}>
                <option value="PROCESSING">Processing</option>
                <option value="PAID">Paid</option>
                <option value="FAILED">Failed</option>
              </select>
            </div>
            <div>
              <label htmlFor="po-ref" className={adminLabelCls}>External payout reference (EFT)</label>
              <input id="po-ref" value={statusForm.externalPayoutReference ?? ''} onChange={(e) => setStatusForm((v) => ({ ...v, externalPayoutReference: e.target.value }))} className={adminInputCls} />
            </div>
            <div>
              <label htmlFor="po-notes" className={adminLabelCls}>Notes</label>
              <input id="po-notes" value={statusForm.notes ?? ''} onChange={(e) => setStatusForm((v) => ({ ...v, notes: e.target.value }))} className={adminInputCls} />
            </div>
            <div className="sm:col-span-3">
              <button type="submit" disabled={updateStatus.isPending} className="rounded-lg bg-black px-5 py-2.5 font-semibold text-white disabled:opacity-50">
                {updateStatus.isPending ? 'Saving…' : 'Update payout status'}
              </button>
            </div>
          </form>
        </section>
      )}

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-lg border bg-white p-5">
          <h2 className="font-semibold">Bundle earnings into a payout</h2>
          <form onSubmit={onCreateBatch} className="mt-3 space-y-4">
            <div>
              <label htmlFor="pb-guard" className={adminLabelCls}>Guard profile ID *</label>
              <input id="pb-guard" required value={batchForm.guardProfileId ?? ''} onChange={(e) => setBatchForm((v) => ({ ...v, guardProfileId: e.target.value }))} className={adminInputCls} />
            </div>
            <div>
              <label htmlFor="pb-earnings" className={adminLabelCls}>Earning IDs (comma-separated) *</label>
              <textarea id="pb-earnings" required value={batchForm.earningIds ?? ''} onChange={(e) => setBatchForm((v) => ({ ...v, earningIds: e.target.value }))} className={adminInputCls} rows={2} />
            </div>
            <div>
              <label htmlFor="pb-notes" className={adminLabelCls}>Notes</label>
              <input id="pb-notes" value={batchForm.notes ?? ''} onChange={(e) => setBatchForm((v) => ({ ...v, notes: e.target.value }))} className={adminInputCls} />
            </div>
            <button type="submit" disabled={createPayout.isPending} className="rounded-lg border px-5 py-2.5 font-semibold disabled:opacity-50">
              {createPayout.isPending ? 'Creating…' : 'Create payout batch'}
            </button>
          </form>
        </section>

        <section className="rounded-lg border bg-white p-5">
          <h2 className="font-semibold">Accrue earning for a completed shift</h2>
          <form onSubmit={onAccrue} className="mt-3 space-y-4">
            <div>
              <label htmlFor="acc-shift" className={adminLabelCls}>Shift ID *</label>
              <input id="acc-shift" required value={accrueShiftId} onChange={(e) => setAccrueShiftId(e.target.value)} className={adminInputCls} />
            </div>
            <button type="submit" disabled={accrue.isPending} className="rounded-lg border px-5 py-2.5 font-semibold disabled:opacity-50">
              {accrue.isPending ? 'Accruing…' : 'Accrue earning'}
            </button>
            <p className="text-sm text-neutral-500">Creates the gross / commission / net ledger entry for a completed shift using configured rates.</p>
          </form>
        </section>
      </div>
    </>
  )
}

