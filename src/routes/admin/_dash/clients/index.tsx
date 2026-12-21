import { createFileRoute } from '@tanstack/react-router'
import { useListClients } from '#/api/admin/people/hooks'
import { StatusBadge } from '#/components/scaffold'
import { DataTable, ListControls, PageHeading, Pagination, validateListSearch } from '#/components/admin-ui'

export const Route = createFileRoute('/admin/_dash/clients/')({
  validateSearch: (s: Record<string, unknown>): { page: number; limit: number; search?: string; status?: string; clientType?: string; verificationStatus?: string } => ({
    ...validateListSearch(s),
    clientType: typeof s.clientType === 'string' && s.clientType ? s.clientType : undefined,
    verificationStatus: typeof s.verificationStatus === 'string' && s.verificationStatus ? s.verificationStatus : undefined,
  }),
  component: AdminClientsPage,
})

function AdminClientsPage() {
  const search = Route.useSearch()
  const navigate = Route.useNavigate()
  const query = useListClients({
    page: search.page,
    limit: search.limit,
    search: search.search,
    clientType: search.clientType,
    verificationStatus: search.verificationStatus,
  })

  const update = (patch: Partial<typeof search>) =>
    navigate({ search: (prev) => ({ ...prev, ...patch, page: patch.page ?? 1 }), replace: true })

  return (
    <>
      <PageHeading title="Clients">
        Individual and organisation client accounts with verification status.
      </PageHeading>
      <ListControls
        search={search.search}
        onSearch={(q) => update({ search: q || undefined })}
        status={search.clientType}
        onStatus={(s) => update({ clientType: s || undefined })}
        statusOptions={[
          { value: 'INDIVIDUAL', label: 'Individual' },
          { value: 'ORGANISATION', label: 'Organisation' },
        ]}
      >
        <select
          aria-label="Verification status"
          value={search.verificationStatus ?? ''}
          onChange={(e) => update({ verificationStatus: e.target.value || undefined })}
          className="rounded border px-3 py-2 text-sm"
        >
          <option value="">All verification statuses</option>
          <option value="PROFILE_UNDER_REVIEW">Profile under review</option>
          <option value="PENDING_DOCS">Pending documents</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Rejected</option>
          <option value="UNSUBMITTED">Unsubmitted</option>
        </select>
      </ListControls>
      <DataTable
        columns={[
          { key: 'contactName', label: 'Client' },
          { key: 'clientType', label: 'Type' },
          { key: 'email', label: 'Email' },
          { key: 'city', label: 'City' },
          {
            key: 'verificationStatus',
            label: 'Verification',
            render: (r) => <StatusBadge domain="guardVerification" value={String(r.verificationStatus ?? '')} />,
          },
          {
            key: 'accountStatus',
            label: 'Account',
            render: (r) => <StatusBadge domain="guardAccount" value={String(r.accountStatus ?? r.status ?? '')} />,
          },
        ]}
        rows={query.data?.items as Array<Record<string, unknown>> | undefined}
        isLoading={query.isLoading}
        isError={query.isError}
        error={query.error}
        onRetry={() => query.refetch()}
        emptyMessage="No clients match these filters."
        rowHref={(r) => `/admin/clients/${String(r.clientProfileId ?? r.id)}`}
      />
      <Pagination meta={query.data} onPage={(p) => update({ page: p })} />
    </>
  )
}
