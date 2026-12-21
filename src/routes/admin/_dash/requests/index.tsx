import { createFileRoute } from '@tanstack/react-router'
import { useListRequests } from '#/api/admin/ops/hooks'
import { StatusBadge } from '#/components/scaffold'
import { DataTable, ListControls, PageHeading, Pagination, fmtDate, validateListSearch } from '#/components/admin-ui'

export const Route = createFileRoute('/admin/_dash/requests/')({
  validateSearch: validateListSearch,
  component: AdminRequestsPage,
})

const STATUS_OPTIONS = [
  { value: 'PENDING_ADMIN_REVIEW', label: 'Pending review' },
  { value: 'APPROVED', label: 'Approved' },
  { value: 'REJECTED', label: 'Rejected' },
  { value: 'CANCELLED', label: 'Cancelled' },
]

function AdminRequestsPage() {
  const search = Route.useSearch()
  const navigate = Route.useNavigate()
  const query = useListRequests({ page: search.page, limit: search.limit, status: search.status, search: search.search })

  const update = (patch: Partial<typeof search>) =>
    navigate({ search: (prev) => ({ ...prev, ...patch, page: patch.page ?? 1 }), replace: true })

  return (
    <>
      <PageHeading title="Request Queue">
        Search and filter client requests by status; open a request to review, edit where authorised, and approve or reject with a reason.
      </PageHeading>
      <ListControls
        search={search.search}
        onSearch={(q) => update({ search: q || undefined })}
        status={search.status}
        onStatus={(s) => update({ status: s || undefined })}
        statusOptions={STATUS_OPTIONS}
      />
      <DataTable
        columns={[
          { key: 'referenceNo', label: 'Reference' },
          { key: 'serviceNameSnapshot', label: 'Service' },
          { key: 'siteName', label: 'Site' },
          { key: 'city', label: 'City' },
          { key: 'startDate', label: 'Start' },
          { key: 'guardsRequired', label: 'Guards' },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge domain="request" value={String(r.status ?? '')} /> },
          { key: 'createdAt', label: 'Submitted', render: (r) => fmtDate(r.createdAt) },
        ]}
        rows={query.data?.items as Array<Record<string, unknown>> | undefined}
        isLoading={query.isLoading}
        isError={query.isError}
        error={query.error}
        onRetry={() => query.refetch()}
        emptyMessage="No service requests match these filters."
        rowHref={(r) => `/admin/requests/${String(r.id)}`}
      />
      <Pagination meta={query.data} onPage={(p) => update({ page: p })} />
    </>
  )
}
