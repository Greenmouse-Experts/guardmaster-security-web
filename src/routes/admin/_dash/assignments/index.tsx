import { createFileRoute } from '@tanstack/react-router'
import { useListShifts } from '#/api/admin/ops/hooks'
import { StatusBadge } from '#/components/scaffold'
import { DataTable, ListControls, PageHeading, Pagination, fmtDate, validateListSearch } from '#/components/admin-ui'

export const Route = createFileRoute('/admin/_dash/assignments/')({
  validateSearch: validateListSearch,
  component: AdminAssignmentsPage,
})

const STATUS_OPTIONS = [
  { value: 'AWAITING_ASSIGNMENT', label: 'Awaiting assignment' },
  { value: 'DISPATCHED', label: 'Dispatched' },
  { value: 'ACCEPTED', label: 'Accepted' },
  { value: 'ACTIVELY_SERVING', label: 'Actively serving' },
  { value: 'COMPLETED', label: 'Completed' },
  { value: 'REASSIGNMENT_REQUIRED', label: 'Reassignment required' },
]

function AdminAssignmentsPage() {
  const search = Route.useSearch()
  const navigate = Route.useNavigate()
  const query = useListShifts({ page: search.page, limit: search.limit, status: search.status })

  const update = (patch: Partial<typeof search>) =>
    navigate({ search: (prev) => ({ ...prev, ...patch, page: patch.page ?? 1 }), replace: true })

  return (
    <>
      <PageHeading title="Assignments">
        Assign internal guards directly, dispatch approved work to eligible marketplace guards, monitor responses and
        reassign where needed. Open an assignment (shift) to act on it.
      </PageHeading>
      <ListControls
        status={search.status}
        onStatus={(s) => update({ status: s || undefined })}
        statusOptions={STATUS_OPTIONS}
      />
      <DataTable
        columns={[
          { key: 'id', label: 'Shift ID' },
          { key: 'bookingId', label: 'Booking' },
          { key: 'scheduledStartAt', label: 'Starts', render: (r) => fmtDate(r.scheduledStartAt) },
          { key: 'scheduledEndAt', label: 'Ends', render: (r) => fmtDate(r.scheduledEndAt) },
          {
            key: 'status',
            label: 'Status',
            render: (r) => <StatusBadge domain="assignment" value={String(r.status ?? '')} />,
          },
          { key: 'guardProfileId', label: 'Guard' },
        ]}
        rows={query.data?.items as Array<Record<string, unknown>> | undefined}
        isLoading={query.isLoading}
        isError={query.isError}
        error={query.error}
        onRetry={() => query.refetch()}
        emptyMessage="No assignments (shifts) match these filters."
        rowHref={(r) => `/admin/assignments/${String(r.id)}`}
      />
      <Pagination meta={query.data} onPage={(p) => update({ page: p })} />
    </>
  )
}
