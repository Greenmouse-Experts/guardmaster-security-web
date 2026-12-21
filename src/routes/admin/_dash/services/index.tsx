import { useState, type FormEvent } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { toast } from 'sonner'
import { useCreateServices, useListServices } from '#/api/admin/content/hooks'
import { extractMessage } from '#/api/extract-message'
import { PageHeading } from '#/components/dashboard-shell'
import { DataTable, ListControls, adminInputCls, adminLabelCls, toastError, validateListSearch } from '#/components/admin-ui'

export const Route = createFileRoute('/admin/_dash/services/')({
  validateSearch: validateListSearch,
  component: AdminServicesPage,
})

const splitLines = (v: string) => v.split('\n').map((s) => s.trim()).filter(Boolean)

function AdminServicesPage() {
  const search = Route.useSearch()
  const navigate = Route.useNavigate()
  const query = useListServices({ status: search.status, search: search.search })
  const createService = useCreateServices()
  const [slug, setSlug] = useState('')
  const [name, setName] = useState('')
  const [shortDescription, setShortDescription] = useState('')
  const [duties, setDuties] = useState('')
  const [status, setStatus] = useState('DRAFT')

  const update = (patch: Partial<typeof search>) =>
    navigate({ search: (prev) => ({ ...prev, ...patch, page: 1 }), replace: true })

  async function onCreate(e: FormEvent) {
    e.preventDefault()
    try {
      const res = await createService.mutateAsync({
        body: { slug, name, shortDescription: shortDescription || undefined, typicalDuties: splitLines(duties), status },
      })
      toast.success(extractMessage(res, 'Service created.').message)
      setSlug('')
      setName('')
      setShortDescription('')
      setDuties('')
      query.refetch()
    } catch (err) {
      toastError(err, 'Could not create the service.')
    }
  }

  return (
    <>
      <PageHeading title="Service Catalogue">
        Create, edit, publish and deactivate published security services. Deactivated services cannot be selected for
        new requests; historical requests keep their original service reference.
      </PageHeading>
      <ListControls
        search={search.search}
        onSearch={(q) => update({ search: q || undefined })}
        status={search.status}
        onStatus={(s) => update({ status: s || undefined })}
        statusOptions={[
          { value: 'PUBLISHED', label: 'Published' },
          { value: 'DRAFT', label: 'Draft' },
          { value: 'DEACTIVATED', label: 'Deactivated' },
        ]}
      />
      <DataTable
        columns={[
          { key: 'name', label: 'Service' },
          { key: 'slug', label: 'Slug' },
          { key: 'status', label: 'Status' },
          { key: 'displayOrder', label: 'Order' },
          { key: 'shortDescription', label: 'Summary' },
        ]}
        rows={query.data?.items as Array<Record<string, unknown>> | undefined}
        isLoading={query.isLoading}
        isError={query.isError}
        error={query.error}
        onRetry={() => query.refetch()}
        emptyMessage="No services match these filters."
        rowHref={(r) => `/admin/services/${String(r.id)}`}
      />

      <section className="mt-8 max-w-3xl rounded-lg border bg-white p-5">
        <h2 className="font-semibold">Create service</h2>
        <form onSubmit={onCreate} className="mt-3 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="svc-name" className={adminLabelCls}>Name *</label>
              <input id="svc-name" required value={name} onChange={(e) => setName(e.target.value)} className={adminInputCls} />
            </div>
            <div>
              <label htmlFor="svc-slug" className={adminLabelCls}>Slug *</label>
              <input id="svc-slug" required value={slug} onChange={(e) => setSlug(e.target.value)} className={adminInputCls} placeholder="mobile-patrol-security" />
            </div>
          </div>
          <div>
            <label htmlFor="svc-short" className={adminLabelCls}>Short description</label>
            <input id="svc-short" value={shortDescription} onChange={(e) => setShortDescription(e.target.value)} className={adminInputCls} />
          </div>
          <div>
            <label htmlFor="svc-duties" className={adminLabelCls}>Typical duties (one per line)</label>
            <textarea id="svc-duties" value={duties} onChange={(e) => setDuties(e.target.value)} className={adminInputCls} rows={3} />
          </div>
          <div>
            <label htmlFor="svc-status" className={adminLabelCls}>Initial status</label>
            <select id="svc-status" value={status} onChange={(e) => setStatus(e.target.value)} className={adminInputCls}>
              <option value="DRAFT">Draft</option>
              <option value="PUBLISHED">Published</option>
            </select>
          </div>
          <button type="submit" disabled={createService.isPending} className="rounded-lg bg-black px-5 py-2.5 font-semibold text-white disabled:opacity-50">
            {createService.isPending ? 'Creating…' : 'Create service'}
          </button>
        </form>
      </section>
    </>
  )
}
