import { useEffect, useState, type FormEvent } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { useListServices, useUpdateServicesById, useUpdateServicesByIdStatus } from '#/api/admin/content/hooks'
import { extractMessage } from '#/api/extract-message'
import { adminInputCls, adminLabelCls, fmtVal, toastError, toastOk } from '#/components/admin-ui'

export const Route = createFileRoute('/admin/_dash/services/$id')({ component: ServiceEditorPage })

type Row = Record<string, unknown>
const lines = (v: unknown) => (Array.isArray(v) ? (v as string[]).join('\n') : '')
const splitLines = (v: string) => v.split('\n').map((s) => s.trim()).filter(Boolean)

function ServiceEditorPage() {
  const { id } = Route.useParams()
  // No admin single-service GET exists; resolve from the catalogue list.
  const list = useListServices()
  const updateService = useUpdateServicesById()
  const updateStatus = useUpdateServicesByIdStatus()
  const [values, setValues] = useState<Record<string, string>>({})

  const service = (list.data?.items as Row[] | undefined)?.find((s) => String(s.id) === id)

  useEffect(() => {
    if (service) {
      setValues({
        name: String(service.name ?? ''),
        shortDescription: String(service.shortDescription ?? ''),
        description: String(service.description ?? ''),
        targetClientUseCase: String(service.targetClientUseCase ?? ''),
        typicalDuties: lines(service.typicalDuties),
        scopeOptions: lines(service.scopeOptions),
        quoteRequirements: lines(service.quoteRequirements),
        imageUrl: String(service.imageUrl ?? ''),
        displayOrder: String(service.displayOrder ?? 0),
      })
    }
  }, [service])

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }))

  async function onSave(e: FormEvent) {
    e.preventDefault()
    try {
      const res = await updateService.mutateAsync({
        id,
        body: {
          name: values.name || undefined,
          shortDescription: values.shortDescription || undefined,
          description: values.description || undefined,
          targetClientUseCase: values.targetClientUseCase || undefined,
          typicalDuties: splitLines(values.typicalDuties ?? ''),
          scopeOptions: splitLines(values.scopeOptions ?? ''),
          quoteRequirements: splitLines(values.quoteRequirements ?? ''),
          imageUrl: values.imageUrl || undefined,
          displayOrder: values.displayOrder ? Number(values.displayOrder) : undefined,
        },
      })
      toastOk(res, 'Service saved.')
      list.refetch()
    } catch (err) {
      toastError(err, 'Could not save the service.')
    }
  }

  async function onStatus(status: string) {
    try {
      const res = await updateStatus.mutateAsync({ id, body: { status } })
      toastOk(res, status === 'PUBLISHED' ? 'Service published.' : 'Service deactivated.')
      list.refetch()
    } catch (err) {
      toastError(err, 'Could not update the service status.')
    }
  }

  if (list.isLoading) return <p className="text-sm text-neutral-500" role="status">Loading service…</p>
  if (list.isError || !service) {
    return (
      <div role="alert">
        <p className="text-sm text-red-700">{extractMessage(list.error, 'Service not found.').message}</p>
      </div>
    )
  }

  return (
    <>
      <Link to="/admin/services" search={{ page: 1, limit: 20 }} className="text-sm underline">← Service catalogue</Link>
      <h1 className="mt-2 text-2xl font-bold">{String(service.name)}</h1>
      <p className="mt-1 text-sm text-neutral-600">
        Slug <span className="font-mono">{String(service.slug)}</span> · Status {fmtVal(service.status)}
        {typeof service.id === 'string' && (
          <>
            {' '}·{' '}
            <Link to="/services/$slug" params={{ slug: String(service.slug) }} className="underline">
              View public page
            </Link>
          </>
        )}
      </p>

      <form onSubmit={onSave} className="mt-6 max-w-3xl space-y-4 rounded-lg border bg-white p-6">
        <div>
          <label htmlFor="se-name" className={adminLabelCls}>Name</label>
          <input id="se-name" value={values.name ?? ''} onChange={set('name')} className={adminInputCls} />
        </div>
        <div>
          <label htmlFor="se-short" className={adminLabelCls}>Short description</label>
          <input id="se-short" value={values.shortDescription ?? ''} onChange={set('shortDescription')} className={adminInputCls} />
        </div>
        <div>
          <label htmlFor="se-desc" className={adminLabelCls}>Description</label>
          <textarea id="se-desc" rows={4} value={values.description ?? ''} onChange={set('description')} className={adminInputCls} />
        </div>
        <div>
          <label htmlFor="se-use" className={adminLabelCls}>Target client / use case</label>
          <textarea id="se-use" rows={2} value={values.targetClientUseCase ?? ''} onChange={set('targetClientUseCase')} className={adminInputCls} />
        </div>
        <div>
          <label htmlFor="se-duties" className={adminLabelCls}>Typical duties (one per line)</label>
          <textarea id="se-duties" rows={4} value={values.typicalDuties ?? ''} onChange={set('typicalDuties')} className={adminInputCls} />
        </div>
        <div>
          <label htmlFor="se-scope" className={adminLabelCls}>Scope options (one per line)</label>
          <textarea id="se-scope" rows={3} value={values.scopeOptions ?? ''} onChange={set('scopeOptions')} className={adminInputCls} />
        </div>
        <div>
          <label htmlFor="se-quote" className={adminLabelCls}>Quote requirements (one per line)</label>
          <textarea id="se-quote" rows={3} value={values.quoteRequirements ?? ''} onChange={set('quoteRequirements')} className={adminInputCls} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="se-image" className={adminLabelCls}>Image URL</label>
            <input id="se-image" value={values.imageUrl ?? ''} onChange={set('imageUrl')} className={adminInputCls} />
          </div>
          <div>
            <label htmlFor="se-order" className={adminLabelCls}>Display order</label>
            <input id="se-order" type="number" value={values.displayOrder ?? ''} onChange={set('displayOrder')} className={adminInputCls} />
          </div>
        </div>
        <button type="submit" disabled={updateService.isPending} className="rounded-lg bg-black px-6 py-3 font-semibold text-white disabled:opacity-50">
          {updateService.isPending ? 'Saving…' : 'Save service'}
        </button>
      </form>

      <section className="mt-6 max-w-3xl rounded-lg border bg-white p-5">
        <h2 className="font-semibold">Publication</h2>
        <p className="mt-1 text-sm text-neutral-600">
          Deactivating preserves historical service references on existing requests and removes the service from new requests.
        </p>
        <div className="mt-3 flex gap-2">
          <button onClick={() => onStatus('PUBLISHED')} disabled={updateStatus.isPending} className="rounded-lg border px-4 py-2 text-sm font-medium disabled:opacity-50">
            Publish
          </button>
          <button onClick={() => onStatus('DEACTIVATED')} disabled={updateStatus.isPending} className="rounded-lg border px-4 py-2 text-sm font-medium disabled:opacity-50">
            Deactivate
          </button>
          <button onClick={() => onStatus('DRAFT')} disabled={updateStatus.isPending} className="rounded-lg border px-4 py-2 text-sm font-medium disabled:opacity-50">
            Move to draft
          </button>
        </div>
      </section>
    </>
  )
}
