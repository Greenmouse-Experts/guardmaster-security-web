import { useState, type FormEvent } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import {
  useGetShiftReportsByReportId,
  useListShiftReports,
  useUpdateShiftReportsByReportIdReview,
} from '#/api/admin/ops/hooks'
import { extractMessage } from '#/api/extract-message'
import { PageHeading } from '#/components/dashboard-shell'
import { StatusBadge } from '#/components/scaffold'
import {
  DataTable,
  FieldGrid,
  JsonSection,
  ListControls,
  Pagination,
  adminInputCls,
  adminLabelCls,
  fmtDate,
  toastError,
  toastOk,
  validateListSearch,
} from '#/components/admin-ui'

export const Route = createFileRoute('/admin/_dash/shift-reports')({
  validateSearch: validateListSearch,
  component: AdminShiftReportsPage,
})

type Row = Record<string, unknown>

function AdminShiftReportsPage() {
  const search = Route.useSearch()
  const navigate = Route.useNavigate()
  const query = useListShiftReports({ page: search.page, limit: search.limit, status: search.status })
  const [selectedId, setSelectedId] = useState<string | undefined>(undefined)
  const detail = useGetShiftReportsByReportId(selectedId ?? '')
  const review = useUpdateShiftReportsByReportIdReview()
  const [decision, setDecision] = useState('RELEASED_TO_CLIENT')
  const [notes, setNotes] = useState('')

  const update = (patch: Partial<typeof search>) =>
    navigate({ search: (prev) => ({ ...prev, ...patch, page: patch.page ?? 1 }), replace: true })

  async function onReview(e: FormEvent) {
    e.preventDefault()
    if (!selectedId) return
    try {
      const res = await review.mutateAsync({ reportId: selectedId, body: { decision, adminReviewNotes: notes || undefined } })
      toastOk(res, 'Shift report review saved.')
      detail.refetch()
      query.refetch()
    } catch (err) {
      toastError(err, 'Could not save the review decision.')
    }
  }

  const report = detail.data as Row | undefined

  return (
    <>
      <PageHeading title="Shift Report Review">
        Review submitted reports, request clarification or mark reviewed. Clients only see reports after release.
        Select a report to inspect it and record a review decision.
      </PageHeading>
      <ListControls
        status={search.status}
        onStatus={(s) => update({ status: s || undefined })}
        statusOptions={[
          { value: 'DRAFT', label: 'Draft' },
          { value: 'SUBMITTED', label: 'Submitted' },
          { value: 'CLARIFICATION_REQUESTED', label: 'Clarification requested' },
          { value: 'REVIEWED', label: 'Reviewed' },
          { value: 'RELEASED_TO_CLIENT', label: 'Released to client' },
        ]}
      />
      <DataTable
        columns={[
          { key: 'id', label: 'Report ID' },
          { key: 'shiftId', label: 'Shift' },
          { key: 'bookingId', label: 'Booking' },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge domain="shiftReport" value={String(r.status ?? '')} /> },
          { key: 'submittedAt', label: 'Submitted', render: (r) => fmtDate(r.submittedAt ?? r.createdAt) },
        ]}
        rows={query.data?.items as Array<Record<string, unknown>> | undefined}
        isLoading={query.isLoading}
        isError={query.isError}
        error={query.error}
        onRetry={() => query.refetch()}
        emptyMessage="No shift reports match these filters."
        selectedId={selectedId}
        onSelect={(r) => setSelectedId(String(r.id))}
      />
      <Pagination meta={query.data} onPage={(p) => update({ page: p })} />

      {selectedId && (
        <section className="mt-8 rounded-lg border bg-white p-5">
          <h2 className="font-semibold">Report detail</h2>
          {detail.isLoading ? (
            <p className="mt-2 text-sm text-neutral-500">Loading report…</p>
          ) : detail.isError || !report ? (
            <p className="mt-2 text-sm text-red-700" role="alert">{extractMessage(detail.error, 'Report not found.').message}</p>
          ) : (
            <>
              <div className="mt-3">
                <FieldGrid
                  fields={[
                    ['Status', report.status],
                    ['Booking', report.bookingId],
                    ['Shift', report.shiftId],
                    ['Guard', report.guardProfileId],
                    ['Attendance confirmed', report.attendanceConfirmed],
                    ['Duties performed', report.dutiesPerformedSummary],
                    ['Observations', report.observations],
                    ['Handover notes', report.handoverNotes],
                    ['Submitted', fmtDate(report.submittedAt ?? report.createdAt)],
                  ]}
                />
              </div>
              <form onSubmit={onReview} className="mt-5 grid gap-4 border-t pt-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="sr-decision" className={adminLabelCls}>Review decision</label>
                  <select id="sr-decision" value={decision} onChange={(e) => setDecision(e.target.value)} className={adminInputCls}>
                    <option value="RELEASED_TO_CLIENT">Release to client</option>
                    <option value="REVIEWED">Mark reviewed</option>
                    <option value="CLARIFICATION_REQUESTED">Request clarification from guard</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="sr-notes" className={adminLabelCls}>Admin review notes</label>
                  <input id="sr-notes" value={notes} onChange={(e) => setNotes(e.target.value)} className={adminInputCls} />
                </div>
                <div className="sm:col-span-2">
                  <button type="submit" disabled={review.isPending} className="rounded-lg bg-black px-5 py-2.5 font-semibold text-white disabled:opacity-50">
                    {review.isPending ? 'Saving…' : 'Save review decision'}
                  </button>
                </div>
              </form>
              <div className="mt-5">
                <JsonSection title="Full report & review history" value={report} />
              </div>
            </>
          )}
        </section>
      )}
    </>
  )
}
