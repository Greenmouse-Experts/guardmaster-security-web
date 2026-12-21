import { useState, type FormEvent } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { useCreateRequestsByRequestIdShortlist, useGetRequestsByRequestIdShortlist } from '#/api/admin/ops/hooks'
import { extractMessage } from '#/api/extract-message'
import { PageHeading } from '#/components/dashboard-shell'
import { JsonSection, adminInputCls, adminLabelCls, toastError, toastOk } from '#/components/admin-ui'

export const Route = createFileRoute('/admin/_dash/shortlists')({
  validateSearch: (s: Record<string, unknown>): { requestId?: string } =>
    typeof s.requestId === 'string' && s.requestId ? { requestId: s.requestId } : {},
  component: AdminShortlistsPage,
})

function AdminShortlistsPage() {
  const { requestId: fromSearch } = Route.useSearch()
  const navigate = Route.useNavigate()
  const [requestId, setRequestId] = useState(fromSearch ?? '')
  const [submittedId, setSubmittedId] = useState(fromSearch ?? '')
  const shortlist = useGetRequestsByRequestIdShortlist(submittedId)
  const saveShortlist = useCreateRequestsByRequestIdShortlist()
  const [form, setForm] = useState<Record<string, string>>({})
  const [publish, setPublish] = useState(true)

  const setField = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((v) => ({ ...v, [k]: e.target.value }))

  function onLookup(e: FormEvent) {
    e.preventDefault()
    const id = requestId.trim()
    setSubmittedId(id)
    navigate({ search: id ? { requestId: id } : {}, replace: true })
  }

  async function onSave(e: FormEvent) {
    e.preventDefault()
    const targetId = submittedId || requestId.trim()
    if (!targetId) return
    const guards = (form.guardIds ?? '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .map((guardProfileId) => ({ guardProfileId, adminHighlightNote: form.highlightNote || undefined }))
    if (guards.length === 0) {
      toastError(new Error('Enter at least one guard profile ID.'), 'Enter at least one guard profile ID.')
      return
    }
    try {
      const res = await saveShortlist.mutateAsync({
        requestId: targetId,
        body: { guards, quoteId: form.quoteId || undefined, instructionsForClient: form.instructions || undefined, publishToClient: publish },
      })
      toastOk(res, 'Shortlist saved.')
      shortlist.refetch()
    } catch (err) {
      toastError(err, 'Could not save the shortlist (guards must be licence-valid and service-eligible).')
    }
  }

  return (
    <>
      <PageHeading title="Guard Shortlists">
        Prepare or update the curated guard shortlist for a request and view client preference rankings. The client
        may express a preference; Guardmaster retains final assignment authority.
      </PageHeading>

      <form onSubmit={onLookup} className="mb-6 flex max-w-xl items-end gap-3">
        <div className="flex-1">
          <label htmlFor="sl-req" className={adminLabelCls}>Request ID</label>
          <input id="sl-req" value={requestId} onChange={(e) => setRequestId(e.target.value)} className={adminInputCls} placeholder="UUID" />
        </div>
        <button type="submit" className="rounded-lg bg-black px-5 py-2.5 font-semibold text-white">Load shortlist</button>
      </form>

      {submittedId && shortlist.isLoading && <p className="text-sm text-neutral-500" role="status">Loading shortlist…</p>}
      {submittedId && shortlist.isError && (
        <p className="text-sm text-red-700" role="alert">{extractMessage(shortlist.error, 'No shortlist found for this request yet.').message}</p>
      )}
      {submittedId && shortlist.data && (
        <JsonSection title="Current shortlist & client preference rankings" value={shortlist.data} />
      )}

      <section className="mt-8 max-w-3xl rounded-lg border bg-white p-5">
        <h2 className="font-semibold">Prepare / update shortlist</h2>
        <form onSubmit={onSave} className="mt-3 space-y-4">
          <div>
            <label htmlFor="sl-guards" className={adminLabelCls}>Guard profile IDs (comma-separated) *</label>
            <textarea id="sl-guards" required value={form.guardIds ?? ''} onChange={setField('guardIds')} className={adminInputCls} rows={2} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="sl-quote2" className={adminLabelCls}>Quote ID (optional)</label>
              <input id="sl-quote2" value={form.quoteId ?? ''} onChange={setField('quoteId')} className={adminInputCls} />
            </div>
            <div>
              <label htmlFor="sl-highlight" className={adminLabelCls}>Admin highlight note (applied to all)</label>
              <input id="sl-highlight" value={form.highlightNote ?? ''} onChange={setField('highlightNote')} className={adminInputCls} />
            </div>
          </div>
          <div>
            <label htmlFor="sl-instructions" className={adminLabelCls}>Instructions for client</label>
            <textarea id="sl-instructions" value={form.instructions ?? ''} onChange={setField('instructions')} className={adminInputCls} rows={2} />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={publish} onChange={(e) => setPublish(e.target.checked)} />
            Publish to client
          </label>
          <button type="submit" disabled={saveShortlist.isPending} className="rounded-lg bg-black px-5 py-2.5 font-semibold text-white disabled:opacity-50">
            {saveShortlist.isPending ? 'Saving…' : 'Save shortlist'}
          </button>
        </form>
      </section>
    </>
  )
}
