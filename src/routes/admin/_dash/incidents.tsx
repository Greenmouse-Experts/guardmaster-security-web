import { useState, type FormEvent } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { useGetIncidentsByIncidentId, useListIncidents, useUpdateIncidentsByIncidentId } from '#/api/admin/ops/hooks'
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

export const Route = createFileRoute('/admin/_dash/incidents')({
  validateSearch: (s: Record<string, unknown>): { page: number; limit: number; search?: string; status?: string; severity?: string } => ({
    ...validateListSearch(s),
    severity: typeof s.severity === 'string' && s.severity ? s.severity : undefined,
  }),
  component: AdminIncidentsPage,
})

type Row = Record<string, unknown>

function AdminIncidentsPage() {
  const search = Route.useSearch()
  const navigate = Route.useNavigate()
  const query = useListIncidents({ page: search.page, limit: search.limit, status: search.status, severity: search.severity })
  const [selectedId, setSelectedId] = useState<string | undefined>(undefined)
  const detail = useGetIncidentsByIncidentId(selectedId ?? '')
  const triage = useUpdateIncidentsByIncidentId()
  const [form, setForm] = useState<Record<string, string>>({ status: 'IN_PROGRESS' })
  const [flags, setFlags] = useState({ clientNotified: false, dispatchNow: false })

  const update = (patch: Partial<typeof search>) =>
    navigate({ search: (prev) => ({ ...prev, ...patch, page: patch.page ?? 1 }), replace: true })
  const setField = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((v) => ({ ...v, [k]: e.target.value }))

  async function onTriage(e: FormEvent) {
    e.preventDefault()
    if (!selectedId) return
    try {
      const res = await triage.mutateAsync({
        incidentId: selectedId,
        body: {
          status: form.status || undefined,
          assignedOwnerUserId: form.assignedOwnerUserId || undefined,
          clientIncidentContactNotified: flags.clientNotified || undefined,
          dispatchClientIncidentNotificationNow: flags.dispatchNow || undefined,
          clientVisibleSummary: form.clientVisibleSummary || undefined,
          followUpNotes: form.followUpNotes || undefined,
          closureSummary: form.closureSummary || undefined,
        },
      })
      toastOk(res, 'Incident updated.')
      detail.refetch()
      query.refetch()
    } catch (err) {
      toastError(err, 'Could not update the incident.')
    }
  }

  const incident = detail.data as Row | undefined

  return (
    <>
      <PageHeading title="Incidents">
        Triage incident notifications, assign an owner, record follow-up and close with an audit trail. Select an
        incident to manage it.
      </PageHeading>
      <ListControls
        search={search.search}
        onSearch={(q) => update({ search: q || undefined })}
        status={search.status}
        onStatus={(s) => update({ status: s || undefined })}
        statusOptions={[
          { value: 'REPORTED', label: 'Reported' },
          { value: 'IN_PROGRESS', label: 'In progress' },
          { value: 'CLOSED', label: 'Closed' },
        ]}
      >
        <select
          aria-label="Severity"
          value={search.severity ?? ''}
          onChange={(e) => update({ severity: e.target.value || undefined })}
          className="rounded border px-3 py-2 text-sm"
        >
          <option value="">All severities</option>
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
          <option value="CRITICAL">Critical</option>
        </select>
      </ListControls>
      <DataTable
        columns={[
          { key: 'id', label: 'Incident ID' },
          { key: 'category', label: 'Category' },
          { key: 'severity', label: 'Severity', render: (r) => <StatusBadge domain="incident" value={String(r.severity ?? '')} /> },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge domain="incident" value={String(r.status ?? '')} /> },
          { key: 'bookingId', label: 'Booking' },
          { key: 'occurredAt', label: 'Occurred', render: (r) => fmtDate(r.occurredAt ?? r.createdAt) },
        ]}
        rows={query.data?.items as Array<Record<string, unknown>> | undefined}
        isLoading={query.isLoading}
        isError={query.isError}
        error={query.error}
        onRetry={() => query.refetch()}
        emptyMessage="No incidents match these filters."
        selectedId={selectedId}
        onSelect={(r) => setSelectedId(String(r.id))}
      />
      <Pagination meta={query.data} onPage={(p) => update({ page: p })} />

      {selectedId && (
        <section className="mt-8 rounded-lg border bg-white p-5">
          <h2 className="font-semibold">Incident detail &amp; triage</h2>
          {detail.isLoading ? (
            <p className="mt-2 text-sm text-neutral-500">Loading incident…</p>
          ) : detail.isError || !incident ? (
            <p className="mt-2 text-sm text-red-700" role="alert">{extractMessage(detail.error, 'Incident not found.').message}</p>
          ) : (
            <>
              <div className="mt-3">
                <FieldGrid
                  fields={[
                    ['Category', incident.category],
                    ['Severity', incident.severity],
                    ['Status', incident.status],
                    ['Occurred', fmtDate(incident.occurredAt)],
                    ['Description', incident.description],
                    ['Immediate actions', incident.immediateActionsTaken],
                    ['Persons notified on site', Array.isArray(incident.personsNotifiedOnSite) ? (incident.personsNotifiedOnSite as string[]).join(', ') : incident.personsNotifiedOnSite],
                    ['Owner', incident.assignedOwnerUserId],
                    ['Client notified', incident.clientIncidentContactNotified],
                    ['Client-visible summary', incident.clientVisibleSummary],
                    ['Follow-up notes', incident.followUpNotes],
                    ['Closure summary', incident.closureSummary],
                  ]}
                />
              </div>
              <form onSubmit={onTriage} className="mt-5 grid gap-4 border-t pt-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="in-status" className={adminLabelCls}>Status</label>
                  <select id="in-status" value={form.status ?? 'IN_PROGRESS'} onChange={setField('status')} className={adminInputCls}>
                    <option value="REPORTED">Reported</option>
                    <option value="UNDER_REVIEW">Under review</option>
                    <option value="IN_PROGRESS">In progress</option>
                    <option value="CLOSED">Closed</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="in-owner" className={adminLabelCls}>Assigned owner user ID</label>
                  <input id="in-owner" value={form.assignedOwnerUserId ?? ''} onChange={setField('assignedOwnerUserId')} className={adminInputCls} />
                </div>
                <div>
                  <label htmlFor="in-client-summary" className={adminLabelCls}>Client-visible summary</label>
                  <textarea id="in-client-summary" value={form.clientVisibleSummary ?? ''} onChange={setField('clientVisibleSummary')} className={adminInputCls} rows={2} />
                </div>
                <div>
                  <label htmlFor="in-followup" className={adminLabelCls}>Follow-up notes</label>
                  <textarea id="in-followup" value={form.followUpNotes ?? ''} onChange={setField('followUpNotes')} className={adminInputCls} rows={2} />
                </div>
                <div>
                  <label htmlFor="in-closure" className={adminLabelCls}>Closure summary</label>
                  <textarea id="in-closure" value={form.closureSummary ?? ''} onChange={setField('closureSummary')} className={adminInputCls} rows={2} />
                </div>
                <div className="space-y-2 pt-6">
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={flags.clientNotified} onChange={(e) => setFlags((f) => ({ ...f, clientNotified: e.target.checked }))} />
                    Client incident contact notified
                  </label>
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={flags.dispatchNow} onChange={(e) => setFlags((f) => ({ ...f, dispatchNow: e.target.checked }))} />
                    Dispatch client incident notification now
                  </label>
                </div>
                <div className="sm:col-span-2">
                  <button type="submit" disabled={triage.isPending} className="rounded-lg bg-black px-5 py-2.5 font-semibold text-white disabled:opacity-50">
                    {triage.isPending ? 'Saving…' : 'Save triage'}
                  </button>
                </div>
              </form>
              <div className="mt-5">
                <JsonSection title="Full incident record" value={incident} />
              </div>
            </>
          )}
        </section>
      )}
    </>
  )
}
