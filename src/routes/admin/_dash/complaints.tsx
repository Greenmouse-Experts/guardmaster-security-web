import { useState, type FormEvent } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { useListFeedback, useListTickets, useUpdateTicketsByTicketId } from '#/api/admin/core/hooks'
import { PageHeading } from '#/components/dashboard-shell'
import { StatusBadge } from '#/components/scaffold'
import {
  DataTable,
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

export const Route = createFileRoute('/admin/_dash/complaints')({
  validateSearch: validateListSearch,
  component: AdminComplaintsPage,
})

type Row = Record<string, unknown>

function AdminComplaintsPage() {
  const search = Route.useSearch()
  const navigate = Route.useNavigate()
  const tickets = useListTickets({ page: search.page, limit: search.limit, status: search.status })
  const feedback = useListFeedback()
  const updateTicket = useUpdateTicketsByTicketId()
  const [selected, setSelected] = useState<Row | null>(null)
  const [form, setForm] = useState<Record<string, string>>({ status: 'IN_PROGRESS' })

  const update = (patch: Partial<typeof search>) =>
    navigate({ search: (prev) => ({ ...prev, ...patch, page: patch.page ?? 1 }), replace: true })
  const setField = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((v) => ({ ...v, [k]: e.target.value }))

  async function onUpdate(e: FormEvent) {
    e.preventDefault()
    if (!selected) return
    try {
      const res = await updateTicket.mutateAsync({
        ticketId: String(selected.id),
        body: { status: form.status || undefined, assignedAdminUserId: form.assignedAdminUserId || undefined, resolutionNotes: form.resolutionNotes || undefined },
      })
      toastOk(res, 'Ticket updated.')
      tickets.refetch()
    } catch (err) {
      toastError(err, 'Could not update the ticket.')
    }
  }

  return (
    <>
      <PageHeading title="Complaints & Support">Review and manage client complaints and support tickets.</PageHeading>
      <ListControls
        search={search.search}
        onSearch={(q) => update({ search: q || undefined })}
        status={search.status}
        onStatus={(s) => update({ status: s || undefined })}
        statusOptions={[
          { value: 'OPEN', label: 'Open' },
          { value: 'IN_PROGRESS', label: 'In progress' },
          { value: 'RESOLVED', label: 'Resolved' },
          { value: 'CLOSED', label: 'Closed' },
        ]}
      />
      <DataTable
        columns={[
          { key: 'id', label: 'Ticket ID' },
          { key: 'category', label: 'Category' },
          { key: 'subject', label: 'Subject' },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge domain="incident" value={String(r.status ?? '')} /> },
          { key: 'createdAt', label: 'Created', render: (r) => fmtDate(r.createdAt) },
        ]}
        rows={tickets.data?.items as Array<Record<string, unknown>> | undefined}
        isLoading={tickets.isLoading}
        isError={tickets.isError}
        error={tickets.error}
        onRetry={() => tickets.refetch()}
        emptyMessage="No tickets match these filters."
        selectedId={selected ? String(selected.id) : undefined}
        onSelect={(r) => setSelected(r)}
      />
      <Pagination meta={tickets.data} onPage={(p) => update({ page: p })} />

      {selected && (
        <section className="mt-6 rounded-lg border bg-white p-5">
          <h2 className="font-semibold">Manage ticket — <span className="font-mono text-sm">{String(selected.id)}</span></h2>
          <p className="mt-2 text-sm whitespace-pre-line text-neutral-700">{String(selected.description ?? '')}</p>
          <form onSubmit={onUpdate} className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="tk-status" className={adminLabelCls}>Status</label>
              <select id="tk-status" value={form.status ?? 'IN_PROGRESS'} onChange={setField('status')} className={adminInputCls}>
                <option value="OPEN">Open</option>
                <option value="IN_PROGRESS">In progress</option>
                <option value="RESOLVED">Resolved</option>
                <option value="CLOSED">Closed</option>
              </select>
            </div>
            <div>
              <label htmlFor="tk-owner" className={adminLabelCls}>Assigned admin user ID</label>
              <input id="tk-owner" value={form.assignedAdminUserId ?? ''} onChange={setField('assignedOwnerUserId')} className={adminInputCls} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="tk-notes" className={adminLabelCls}>Resolution notes</label>
              <textarea id="tk-notes" value={form.resolutionNotes ?? ''} onChange={setField('resolutionNotes')} className={adminInputCls} rows={3} />
            </div>
            <div className="sm:col-span-2">
              <button type="submit" disabled={updateTicket.isPending} className="rounded-lg bg-black px-5 py-2.5 font-semibold text-white disabled:opacity-50">
                {updateTicket.isPending ? 'Saving…' : 'Save ticket'}
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="mt-10">
        <h2 className="mb-3 text-xl font-bold">Client feedback &amp; ratings</h2>
        <JsonSection title="Feedback records" value={feedback.data?.items ?? []} />
        {feedback.isLoading && <p className="text-sm text-neutral-500">Loading feedback…</p>}
      </section>
    </>
  )
}
