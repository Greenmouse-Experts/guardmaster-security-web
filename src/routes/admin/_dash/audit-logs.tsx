import { createFileRoute } from '@tanstack/react-router'
import { useListAuditLogs } from '#/api/admin/core/hooks'
import { PageHeading } from '#/components/dashboard-shell'
import { DataTable, ListControls, Pagination, fmtDate, validateListSearch } from '#/components/admin-ui'

export const Route = createFileRoute('/admin/_dash/audit-logs')({
  validateSearch: (s: Record<string, unknown>) => ({
    ...validateListSearch(s),
    action: typeof s.action === 'string' && s.action ? s.action : undefined,
    entityType: typeof s.entityType === 'string' && s.entityType ? s.entityType : undefined,
    actorUserId: typeof s.actorUserId === 'string' && s.actorUserId ? s.actorUserId : undefined,
    sensitiveOnly: s.sensitiveOnly === 'true' || s.sensitiveOnly === true ? true : undefined,
    from: typeof s.from === 'string' && s.from ? s.from : undefined,
    to: typeof s.to === 'string' && s.to ? s.to : undefined,
  }),
  component: AdminAuditLogsPage,
})

function AdminAuditLogsPage() {
  const search = Route.useSearch()
  const navigate = Route.useNavigate()
  const query = useListAuditLogs({
    page: search.page,
    limit: search.limit,
    action: search.action,
    entityType: search.entityType,
    actorUserId: search.actorUserId,
    sensitiveOnly: search.sensitiveOnly,
    from: search.from,
    to: search.to,
  })

  const update = (patch: Partial<typeof search>) =>
    navigate({ search: (prev) => ({ ...prev, ...patch, page: patch.page ?? 1 }), replace: true })

  return (
    <>
      <PageHeading title="Audit Logs">
        Administrative and system activity by actor, action and date — including role/permission changes and
        high-risk sensitive-record access.
      </PageHeading>
      <ListControls onSearch={(q) => update({ action: q || undefined })}>
        <input
          aria-label="Entity type"
          placeholder="Entity type (e.g. STORED_FILE)"
          value={search.entityType ?? ''}
          onChange={(e) => update({ entityType: e.target.value || undefined })}
          className="rounded border px-3 py-2 text-sm"
        />
        <label className="flex items-center gap-2 pb-2 text-sm">
          <input
            type="checkbox"
            checked={Boolean(search.sensitiveOnly)}
            onChange={(e) => update({ sensitiveOnly: e.target.checked ? true : undefined })}
          />
          Sensitive only
        </label>
      </ListControls>
      <DataTable
        columns={[
          { key: 'createdAt', label: 'Time', render: (r) => fmtDate(r.createdAt) },
          { key: 'actorRole', label: 'Actor role' },
          { key: 'action', label: 'Action' },
          { key: 'entityType', label: 'Entity' },
          { key: 'entityId', label: 'Entity ID' },
          { key: 'isSensitiveAccess', label: 'Sensitive', render: (r) => (r.isSensitiveAccess ? 'Yes' : '—') },
        ]}
        rows={query.data?.items as Array<Record<string, unknown>> | undefined}
        isLoading={query.isLoading}
        isError={query.isError}
        error={query.error}
        onRetry={() => query.refetch()}
        emptyMessage="No audit log entries match these filters."
      />
      <Pagination meta={query.data} onPage={(p) => update({ page: p })} />
    </>
  )
}
