import { useState, type FormEvent } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { toast } from 'sonner'
import { useCreateBookingsByBookingIdShifts, useListShifts } from '#/api/admin/ops/hooks'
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
  toastError,
  validateListSearch,
} from '#/components/admin-ui'

export const Route = createFileRoute('/admin/_dash/shifts')({
  validateSearch: (s: Record<string, unknown>): { page: number; limit: number; search?: string; status?: string; bookingId?: string } => ({
    ...validateListSearch(s),
    bookingId: typeof s.bookingId === 'string' && s.bookingId ? s.bookingId : undefined,
  }),
  component: ShiftOperationsPage,
})

function ShiftOperationsPage() {
  const search = Route.useSearch()
  const navigate = Route.useNavigate()
  const query = useListShifts({ page: search.page, limit: search.limit, status: search.status, bookingId: search.bookingId })
  const generate = useCreateBookingsByBookingIdShifts()
  const [g, setG] = useState<Record<string, string>>({})

  const update = (patch: Partial<typeof search>) =>
    navigate({ search: (prev) => ({ ...prev, ...patch, page: patch.page ?? 1 }), replace: true })
  const setGField = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setG((v) => ({ ...v, [k]: e.target.value }))

  async function onGenerate(e: FormEvent) {
    e.preventDefault()
    try {
      const res = await generate.mutateAsync({
        bookingId: g.bookingId ?? '',
        body: {
          windows: [
            {
              shiftDate: g.shiftDate || undefined,
              scheduledStartAt: g.scheduledStartAt ? new Date(g.scheduledStartAt).toISOString() : undefined,
              scheduledEndAt: g.scheduledEndAt ? new Date(g.scheduledEndAt).toISOString() : undefined,
              guardsCount: g.guardsCount ? Number(g.guardsCount) : undefined,
              agreedGrossPayCents: g.pay ? Math.round(Number(g.pay) * 100) : undefined,
              notes: g.notes || undefined,
            },
          ],
        },
      })
      toast.success(extractMessage(res, 'Shift coverage generated.').message)
      query.refetch()
    } catch (err) {
      toastError(err, 'Could not generate shifts (booking must be confirmed).')
    }
  }

  return (
    <>
      <PageHeading title="Shift Operations">
        Shift schedule, coverage and replacement needs across confirmed bookings. Open a shift under Assignments to
        assign, dispatch, reassign or cancel it.
      </PageHeading>

      <section className="mb-6 rounded-lg border bg-white p-5">
        <h2 className="font-semibold">Generate coverage for a booking</h2>
        <form onSubmit={onGenerate} className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label htmlFor="gs-booking" className={adminLabelCls}>Booking ID *</label>
            <input id="gs-booking" required value={g.bookingId ?? ''} onChange={setGField('bookingId')} className={adminInputCls} />
          </div>
          <div>
            <label htmlFor="gs-date" className={adminLabelCls}>Shift date</label>
            <input id="gs-date" type="date" value={g.shiftDate ?? ''} onChange={setGField('shiftDate')} className={adminInputCls} />
          </div>
          <div>
            <label htmlFor="gs-count" className={adminLabelCls}>Guards count</label>
            <input id="gs-count" type="number" min={1} value={g.guardsCount ?? ''} onChange={setGField('guardsCount')} className={adminInputCls} />
          </div>
          <div>
            <label htmlFor="gs-start" className={adminLabelCls}>Scheduled start</label>
            <input id="gs-start" type="datetime-local" value={g.scheduledStartAt ?? ''} onChange={setGField('scheduledStartAt')} className={adminInputCls} />
          </div>
          <div>
            <label htmlFor="gs-end" className={adminLabelCls}>Scheduled end</label>
            <input id="gs-end" type="datetime-local" value={g.scheduledEndAt ?? ''} onChange={setGField('scheduledEndAt')} className={adminInputCls} />
          </div>
          <div>
            <label htmlFor="gs-pay" className={adminLabelCls}>Agreed gross pay ($)</label>
            <input id="gs-pay" type="number" min={0} step="0.01" value={g.pay ?? ''} onChange={setGField('pay')} className={adminInputCls} />
          </div>
          <div className="sm:col-span-2 lg:col-span-3">
            <button type="submit" disabled={generate.isPending} className="rounded-lg bg-black px-5 py-2.5 font-semibold text-white disabled:opacity-50">
              {generate.isPending ? 'Generating…' : 'Generate shifts'}
            </button>
          </div>
        </form>
      </section>

      <ListControls
        search={search.search}
        onSearch={(q) => update({ search: q || undefined })}
        status={search.status}
        onStatus={(s) => update({ status: s || undefined })}
        statusOptions={[
          { value: 'AWAITING_ASSIGNMENT', label: 'Awaiting assignment' },
          { value: 'DISPATCHED', label: 'Dispatched' },
          { value: 'ACCEPTED', label: 'Accepted' },
          { value: 'ACTIVELY_SERVING', label: 'Actively serving' },
          { value: 'COMPLETED', label: 'Completed' },
          { value: 'REASSIGNMENT_REQUIRED', label: 'Reassignment required' },
        ]}
      >
        <input
          aria-label="Booking ID filter"
          placeholder="Booking ID"
          value={search.bookingId ?? ''}
          onChange={(e) => update({ bookingId: e.target.value || undefined })}
          className="rounded border px-3 py-2 text-sm"
        />
      </ListControls>
      <DataTable
        columns={[
          { key: 'id', label: 'Shift ID' },
          { key: 'bookingId', label: 'Booking' },
          { key: 'scheduledStartAt', label: 'Starts', render: (r) => fmtDate(r.scheduledStartAt) },
          { key: 'scheduledEndAt', label: 'Ends', render: (r) => fmtDate(r.scheduledEndAt) },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge domain="assignment" value={String(r.status ?? '')} /> },
          { key: 'guardProfileId', label: 'Guard' },
        ]}
        rows={query.data?.items as Array<Record<string, unknown>> | undefined}
        isLoading={query.isLoading}
        isError={query.isError}
        error={query.error}
        onRetry={() => query.refetch()}
        emptyMessage="No shifts match these filters."
        rowHref={(r) => `/admin/assignments/${String(r.id)}`}
      />
      <Pagination meta={query.data} onPage={(p) => update({ page: p })} />
    </>
  )
}
