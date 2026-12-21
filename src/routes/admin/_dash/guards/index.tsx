import { Link, createFileRoute } from '@tanstack/react-router'
import { useCreateGuardsRunLicenceExpiryScan, useListGuards } from '#/api/admin/people/hooks'
import { PageHeading } from '#/components/dashboard-shell'
import { StatusBadge } from '#/components/scaffold'
import { DataTable, ListControls, Pagination, fmtDate, toastError, toastOk, validateListSearch } from '#/components/admin-ui'

export const Route = createFileRoute('/admin/_dash/guards/')({
  validateSearch: (s: Record<string, unknown>): { page: number; limit: number; search?: string; status?: string; guardType?: string; verificationStatus?: string } => ({
    ...validateListSearch(s),
    guardType: typeof s.guardType === 'string' && s.guardType ? s.guardType : undefined,
    verificationStatus: typeof s.verificationStatus === 'string' && s.verificationStatus ? s.verificationStatus : undefined,
  }),
  component: AdminGuardsPage,
})

function AdminGuardsPage() {
  const search = Route.useSearch()
  const navigate = Route.useNavigate()
  const query = useListGuards({
    page: search.page,
    limit: search.limit,
    search: search.search,
    guardType: search.guardType,
    verificationStatus: search.verificationStatus,
  })
  const scan = useCreateGuardsRunLicenceExpiryScan()

  const update = (patch: Partial<typeof search>) =>
    navigate({ search: (prev) => ({ ...prev, ...patch, page: patch.page ?? 1 }), replace: true })

  async function runScan() {
    try {
      const res = await scan.mutateAsync(undefined as never)
      toastOk(res, 'Licence expiry scan triggered.')
      query.refetch()
    } catch (err) {
      toastError(err, 'Could not run the licence expiry scan.')
    }
  }

  return (
    <>
      <PageHeading title="Guards">
        Internal and marketplace guards with search and filters by type, verification and account status.
      </PageHeading>
      <div className="mb-4 flex flex-wrap gap-2">
        <Link to="/admin/guards/new" className="rounded-lg bg-black px-4 py-2 text-sm font-semibold text-white">
          Create internal guard
        </Link>
        <button onClick={runScan} disabled={scan.isPending} className="rounded-lg border px-4 py-2 text-sm font-medium disabled:opacity-50">
          {scan.isPending ? 'Scanning…' : 'Run licence expiry scan'}
        </button>
      </div>
      <ListControls
        search={search.search}
        onSearch={(q) => update({ search: q || undefined })}
        status={search.guardType}
        onStatus={(s) => update({ guardType: s || undefined })}
        statusOptions={[
          { value: 'INTERNAL', label: 'Internal' },
          { value: 'MARKETPLACE', label: 'Marketplace' },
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
          <option value="PENDING">Pending</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Rejected</option>
          <option value="ADDITIONAL_INFO_REQUIRED">Additional info required</option>
        </select>
      </ListControls>
      <DataTable
        columns={[
          { key: 'fullLegalName', label: 'Guard' },
          { key: 'guardType', label: 'Type' },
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
          { key: 'city', label: 'City' },
          { key: 'licenceExpiryDate', label: 'Licence expiry', render: (r) => fmtDate(r.licenceExpiryDate ?? r.currentLicenceExpiryDate) },
        ]}
        rows={query.data?.items as Array<Record<string, unknown>> | undefined}
        isLoading={query.isLoading}
        isError={query.isError}
        error={query.error}
        onRetry={() => query.refetch()}
        emptyMessage="No guards match these filters."
        rowHref={(r) => `/admin/guards/${String(r.id ?? r.guardProfileId)}`}
      />
      <Pagination meta={query.data} onPage={(p) => update({ page: p })} />
    </>
  )
}
