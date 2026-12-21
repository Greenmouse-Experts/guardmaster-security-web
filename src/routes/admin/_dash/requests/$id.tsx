import { useState, type FormEvent } from 'react'
import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import { toast } from 'sonner'
import {
  useCreateRequestsByRequestIdQuotes,
  useCreateRequestsByRequestIdReview,
  useCreateRequestsByRequestIdShortlist,
  useGetRequestsByRequestId,
  useGetRequestsByRequestIdShortlist,
  useUpdateRequestsByRequestId,
} from '#/api/admin/ops/hooks'
import { extractMessage } from '#/api/extract-message'
import { PageHeading } from '#/components/dashboard-shell'
import { StatusBadge } from '#/components/scaffold'
import {
  FieldGrid,
  JsonSection,
  adminInputCls,
  adminLabelCls,
  fmtDate,
  fmtVal,
  toastError,
  toastOk,
} from '#/components/admin-ui'

export const Route = createFileRoute('/admin/_dash/requests/$id')({ component: RequestDetailPage })

type Row = Record<string, unknown>
const arr = (v: unknown): Row[] => (Array.isArray(v) ? (v as Row[]) : [])

function RequestDetailPage() {
  const { id } = Route.useParams()
  const navigate = useNavigate()
  const query = useGetRequestsByRequestId(id)
  const shortlist = useGetRequestsByRequestIdShortlist(id)
  const review = useCreateRequestsByRequestIdReview()
  const updateRequest = useUpdateRequestsByRequestId()
  const createQuote = useCreateRequestsByRequestIdQuotes()
  const createShortlist = useCreateRequestsByRequestIdShortlist()

  const [decision, setDecision] = useState('APPROVED')
  const [rejectionReason, setRejectionReason] = useState('')
  const [allowShortlist, setAllowShortlist] = useState(false)
  const [edit, setEdit] = useState<Record<string, string>>({})
  const [changeNotes, setChangeNotes] = useState('')
  const [lineItems, setLineItems] = useState([{ description: '', quantity: '1', price: '' }])
  const [quote, setQuote] = useState<Record<string, string>>({})
  const [shortlistIds, setShortlistIds] = useState('')
  const [shortlistQuoteId, setShortlistQuoteId] = useState('')
  const [shortlistNotes, setShortlistNotes] = useState('')
  const [publishShortlist, setPublishShortlist] = useState(true)

  const req = query.data as Row | undefined
  const client = (req?.client ?? {}) as Row
  const quotes = arr(req?.quotes)
  const history = arr(req?.history)
  const pending = String(req?.status ?? '') === 'PENDING_ADMIN_REVIEW'

  async function onReview(e: FormEvent) {
    e.preventDefault()
    if (decision === 'REJECTED' && !rejectionReason.trim()) {
      toast.error('A rejection reason is required.')
      return
    }
    try {
      const res = await review.mutateAsync({
        requestId: id,
        body: {
          decision,
          rejectionReason: decision === 'REJECTED' ? rejectionReason : undefined,
          allowClientShortlistPreference: allowShortlist,
        },
      })
      toastOk(res, decision === 'REJECTED' ? 'Request rejected.' : 'Request approved.')
      query.refetch()
    } catch (err) {
      toastError(err, 'Could not save the review decision.')
    }
  }

  async function onUpdate(e: FormEvent) {
    e.preventDefault()
    try {
      const res = await updateRequest.mutateAsync({
        requestId: id,
        body: {
          siteName: edit.siteName || undefined,
          siteAddress: edit.siteAddress || undefined,
          city: edit.city || undefined,
          siteContactName: edit.siteContactName || undefined,
          siteContactPhone: edit.siteContactPhone || undefined,
          authorisedRepresentative: edit.authorisedRepresentative || undefined,
          startDate: edit.startDate || undefined,
          endDate: edit.endDate || undefined,
          shiftStartTime: edit.shiftStartTime || undefined,
          shiftEndTime: edit.shiftEndTime || undefined,
          durationHours: edit.durationHours ? Number(edit.durationHours) : undefined,
          guardsRequired: edit.guardsRequired ? Number(edit.guardsRequired) : undefined,
          roleExperienceRequirements: edit.roleExperienceRequirements || undefined,
          initialInstructions: edit.initialInstructions || undefined,
          changeNotes: changeNotes || undefined,
        },
      })
      toastOk(res, 'Request updated.')
      query.refetch()
    } catch (err) {
      toastError(err, 'Could not update the request.')
    }
  }

  async function onCreateQuote(e: FormEvent) {
    e.preventDefault()
    try {
      const res = await createQuote.mutateAsync({
        requestId: id,
        body: {
          lineItems: lineItems.map((li) => ({
            description: li.description,
            quantity: Number(li.quantity) || 1,
            unitPriceCents: Math.round((Number(li.price) || 0) * 100),
          })),
          agreedScopeSummary: quote.agreedScopeSummary || undefined,
          validUntil: quote.validUntil || undefined,
          travelChargeCents: quote.travelCharge ? Math.round(Number(quote.travelCharge) * 100) : undefined,
          clientServiceChargePct: quote.clientServiceChargePct ? Number(quote.clientServiceChargePct) : undefined,
          taxRatePct: quote.taxRatePct ? Number(quote.taxRatePct) : undefined,
          depositRequiredCents: quote.depositRequired ? Math.round(Number(quote.depositRequired) * 100) : undefined,
          overtimeHolidayTerms: quote.overtimeHolidayTerms || undefined,
          paymentTerms: quote.paymentTerms || undefined,
        },
      })
      toastOk(res, 'Draft quote created.')
      const newId = (res as Row)?.id
      if (typeof newId === 'string') {
        await navigate({ to: '/admin/quotes/$id', params: { id: newId } })
      } else {
        query.refetch()
      }
    } catch (err) {
      toastError(err, 'Could not create the quote.')
    }
  }

  async function onCreateShortlist(e: FormEvent) {
    e.preventDefault()
    const guards = shortlistIds.split(',').map((s) => s.trim()).filter(Boolean).map((guardProfileId) => ({ guardProfileId }))
    if (guards.length === 0) {
      toast.error('Enter at least one guard profile ID.')
      return
    }
    try {
      const res = await createShortlist.mutateAsync({
        requestId: id,
        body: {
          guards,
          quoteId: shortlistQuoteId || undefined,
          instructionsForClient: shortlistNotes || undefined,
          publishToClient: publishShortlist,
        },
      })
      toastOk(res, 'Shortlist saved.')
      shortlist.refetch()
    } catch (err) {
      toastError(err, 'Could not save the shortlist.')
    }
  }

  if (query.isLoading) return <p className="text-sm text-neutral-500" role="status">Loading request…</p>
  if (query.isError || !req) {
    return (
      <div role="alert">
        <PageHeading title="Request not found">Could not load this request.</PageHeading>
        <p className="text-sm text-red-700">{extractMessage(query.error).message}</p>
      </div>
    )
  }

  const setField = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setEdit((v) => ({ ...v, [k]: e.target.value }))
  const setQuoteField = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setQuote((v) => ({ ...v, [k]: e.target.value }))

  return (
    <>
      <Link to="/admin/requests" search={{ page: 1, limit: 20 }} className="text-sm underline">← Request queue</Link>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold">{String(req.referenceNo ?? 'Request')}</h1>
        <StatusBadge domain="request" value={String(req.status ?? '')} />
      </div>
      <p className="mt-1 text-sm text-neutral-600">
        Submitted {fmtDate(req.createdAt)} · {String(req.serviceNameSnapshot ?? '')}
      </p>

      <section className="mt-6 rounded-lg border bg-white p-5">
        <h2 className="mb-3 font-semibold">Request details</h2>
        <FieldGrid
          fields={[
            ['Site', req.siteName],
            ['Address', req.siteAddress],
            ['City', req.city],
            ['Start date', req.startDate],
            ['End date', req.endDate],
            ['Shift', `${fmtVal(req.shiftStartTime)} – ${fmtVal(req.shiftEndTime)}`],
            ['Duration (hours)', req.durationHours],
            ['Guards required', req.guardsRequired],
            ['Recurring', req.isRecurring],
            ['Site contact', req.siteContactName],
            ['Site contact phone', req.siteContactPhone],
            ['Authorised representative', req.authorisedRepresentative],
            ['Role / experience needs', req.roleExperienceRequirements],
            ['Initial instructions', req.initialInstructions],
            ['Client shortlist preference allowed', req.allowClientShortlistPreference],
            ['Rejection reason', req.rejectionReason],
          ]}
        />
      </section>

      <section className="mt-6 rounded-lg border bg-white p-5">
        <h2 className="mb-3 font-semibold">Client</h2>
        <FieldGrid
          fields={[
            ['Name', client.contactName],
            ['Type', client.clientType],
            ['Email', client.billingEmail],
            ['Phone', client.contactPhone],
            ['City', client.city],
            ['Organisation', client.organisationName],
            ['Verification', client.verificationStatus],
            ['Account status', client.accountStatus ?? (client as Row).status],
            ['Invoice allowed (B2B)', client.invoiceAllowed],
          ]}
        />
        {typeof client.id === 'string' && (
          <Link to="/admin/clients/$id" params={{ id: String(client.id) }} className="mt-3 inline-block text-sm underline">
            Open client profile →
          </Link>
        )}
      </section>

      {pending && (
        <section className="mt-6 rounded-lg border bg-white p-5">
          <h2 className="font-semibold">Administrative review</h2>
          <form onSubmit={onReview} className="mt-3 space-y-4">
            <div>
              <label htmlFor="decision" className={adminLabelCls}>Decision</label>
              <select id="decision" value={decision} onChange={(e) => setDecision(e.target.value)} className={adminInputCls}>
                <option value="APPROVED">Approve</option>
                <option value="REJECTED">Reject</option>
              </select>
            </div>
            {decision === 'REJECTED' && (
              <div>
                <label htmlFor="rejectionReason" className={adminLabelCls}>Rejection reason *</label>
                <textarea id="rejectionReason" required value={rejectionReason} onChange={(e) => setRejectionReason(e.target.value)} className={adminInputCls} rows={3} />
              </div>
            )}
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={allowShortlist} onChange={(e) => setAllowShortlist(e.target.checked)} />
              Allow client shortlist preference
            </label>
            <button type="submit" disabled={review.isPending} className="rounded-lg bg-black px-5 py-2.5 font-semibold text-white disabled:opacity-50">
              {review.isPending ? 'Saving…' : 'Submit review'}
            </button>
          </form>
        </section>
      )}

      <section className="mt-6 rounded-lg border bg-white p-5">
        <h2 className="mb-3 font-semibold">Edit request details</h2>
        <form onSubmit={onUpdate} className="grid gap-4 sm:grid-cols-2">
          {[
            ['siteName', 'Site name'],
            ['siteAddress', 'Site address'],
            ['city', 'City'],
            ['siteContactName', 'Site contact'],
            ['siteContactPhone', 'Site contact phone'],
            ['authorisedRepresentative', 'Authorised representative'],
            ['startDate', 'Start date'],
            ['endDate', 'End date'],
            ['shiftStartTime', 'Shift start (HH:MM)'],
            ['shiftEndTime', 'Shift end (HH:MM)'],
            ['durationHours', 'Duration hours'],
            ['guardsRequired', 'Guards required'],
          ].map(([k, label]) => (
            <div key={k}>
              <label htmlFor={`edit-${k}`} className={adminLabelCls}>{label}</label>
              <input id={`edit-${k}`} value={edit[k] ?? ''} placeholder={fmtVal(req[k])} onChange={setField(k)} className={adminInputCls} />
            </div>
          ))}
          <div className="sm:col-span-2">
            <label htmlFor="edit-role" className={adminLabelCls}>Role / experience requirements</label>
            <textarea id="edit-role" value={edit.roleExperienceRequirements ?? ''} onChange={setField('roleExperienceRequirements')} className={adminInputCls} rows={2} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="edit-instructions" className={adminLabelCls}>Initial instructions</label>
            <textarea id="edit-instructions" value={edit.initialInstructions ?? ''} onChange={setField('initialInstructions')} className={adminInputCls} rows={2} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="changeNotes" className={adminLabelCls}>Change notes (logged to history)</label>
            <input id="changeNotes" value={changeNotes} onChange={(e) => setChangeNotes(e.target.value)} className={adminInputCls} />
          </div>
          <div className="sm:col-span-2">
            <button type="submit" disabled={updateRequest.isPending} className="rounded-lg border px-5 py-2.5 font-semibold disabled:opacity-50">
              {updateRequest.isPending ? 'Saving…' : 'Save changes'}
            </button>
          </div>
        </form>
      </section>

      <section className="mt-6 rounded-lg border bg-white p-5">
        <h2 className="font-semibold">Quotes</h2>
        {quotes.length === 0 ? (
          <p className="mt-2 text-sm text-neutral-500">No quotes yet for this request.</p>
        ) : (
          <ul className="mt-3 space-y-2 text-sm">
            {quotes.map((q) => (
              <li key={String(q.id)} className="flex flex-wrap items-center gap-3 rounded border p-3">
                <span className="font-mono">{String(q.id)}</span>
                <StatusBadge domain="quote" value={String(q.status ?? '')} />
                <span>{fmtVal(q.totalCents ?? q.grandTotalCents ?? q.total)}</span>
                <Link to="/admin/quotes/$id" params={{ id: String(q.id) }} className="underline">Open quote →</Link>
              </li>
            ))}
          </ul>
        )}

        <h3 className="mt-6 font-medium">Create draft quote / revision</h3>
        <form onSubmit={onCreateQuote} className="mt-3 space-y-4">
          {lineItems.map((li, i) => (
            <div key={i} className="grid gap-3 sm:grid-cols-[1fr_100px_140px_auto]">
              <div>
                <label htmlFor={`li-desc-${i}`} className={adminLabelCls}>Description</label>
                <input id={`li-desc-${i}`} required value={li.description} onChange={(e) => setLineItems((prev) => prev.map((x, xi) => (xi === i ? { ...x, description: e.target.value } : x)))} className={adminInputCls} />
              </div>
              <div>
                <label htmlFor={`li-qty-${i}`} className={adminLabelCls}>Qty</label>
                <input id={`li-qty-${i}`} type="number" min={1} value={li.quantity} onChange={(e) => setLineItems((prev) => prev.map((x, xi) => (xi === i ? { ...x, quantity: e.target.value } : x)))} className={adminInputCls} />
              </div>
              <div>
                <label htmlFor={`li-price-${i}`} className={adminLabelCls}>Unit price ($)</label>
                <input id={`li-price-${i}`} type="number" min={0} step="0.01" required value={li.price} onChange={(e) => setLineItems((prev) => prev.map((x, xi) => (xi === i ? { ...x, price: e.target.value } : x)))} className={adminInputCls} />
              </div>
              <button type="button" className="self-end rounded border px-3 py-2 text-sm" onClick={() => setLineItems((prev) => prev.filter((_, xi) => xi !== i))} disabled={lineItems.length === 1}>
                Remove
              </button>
            </div>
          ))}
          <button type="button" className="rounded border px-3 py-1.5 text-sm" onClick={() => setLineItems((prev) => [...prev, { description: '', quantity: '1', price: '' }])}>
            + Add line item
          </button>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="q-scope" className={adminLabelCls}>Agreed scope summary</label>
              <textarea id="q-scope" value={quote.agreedScopeSummary ?? ''} onChange={setQuoteField('agreedScopeSummary')} className={adminInputCls} rows={2} />
            </div>
            <div>
              <label htmlFor="q-valid" className={adminLabelCls}>Valid until</label>
              <input id="q-valid" type="date" value={quote.validUntil ?? ''} onChange={setQuoteField('validUntil')} className={adminInputCls} />
            </div>
            <div>
              <label htmlFor="q-travel" className={adminLabelCls}>Travel charge ($)</label>
              <input id="q-travel" type="number" min={0} step="0.01" value={quote.travelCharge ?? ''} onChange={setQuoteField('travelCharge')} className={adminInputCls} />
            </div>
            <div>
              <label htmlFor="q-deposit" className={adminLabelCls}>Deposit required ($)</label>
              <input id="q-deposit" type="number" min={0} step="0.01" value={quote.depositRequired ?? ''} onChange={setQuoteField('depositRequired')} className={adminInputCls} />
            </div>
            <div>
              <label htmlFor="q-cscp" className={adminLabelCls}>Client service charge %</label>
              <input id="q-cscp" type="number" min={0} step="0.01" value={quote.clientServiceChargePct ?? ''} onChange={setQuoteField('clientServiceChargePct')} className={adminInputCls} />
            </div>
            <div>
              <label htmlFor="q-tax" className={adminLabelCls}>Tax rate %</label>
              <input id="q-tax" type="number" min={0} step="0.01" value={quote.taxRatePct ?? ''} onChange={setQuoteField('taxRatePct')} className={adminInputCls} />
            </div>
            <div>
              <label htmlFor="q-ot" className={adminLabelCls}>Overtime / holiday terms</label>
              <input id="q-ot" value={quote.overtimeHolidayTerms ?? ''} onChange={setQuoteField('overtimeHolidayTerms')} className={adminInputCls} />
            </div>
            <div>
              <label htmlFor="q-pay" className={adminLabelCls}>Payment terms</label>
              <input id="q-pay" value={quote.paymentTerms ?? ''} onChange={setQuoteField('paymentTerms')} className={adminInputCls} />
            </div>
          </div>
          <button type="submit" disabled={createQuote.isPending} className="rounded-lg bg-black px-5 py-2.5 font-semibold text-white disabled:opacity-50">
            {createQuote.isPending ? 'Creating…' : 'Create draft quote'}
          </button>
        </form>
      </section>

      <section className="mt-6 rounded-lg border bg-white p-5">
        <h2 className="font-semibold">Guard shortlist</h2>
        {shortlist.isLoading ? (
          <p className="mt-2 text-sm text-neutral-500">Loading shortlist…</p>
        ) : shortlist.data ? (
          <div className="mt-3">
            <JsonSection title="Current shortlist & client preferences" value={shortlist.data} />
          </div>
        ) : (
          <p className="mt-2 text-sm text-neutral-500">No shortlist has been prepared for this request yet.</p>
        )}
        <form onSubmit={onCreateShortlist} className="mt-4 space-y-4">
          <div>
            <label htmlFor="sl-ids" className={adminLabelCls}>Guard profile IDs (comma-separated)</label>
            <textarea id="sl-ids" required value={shortlistIds} onChange={(e) => setShortlistIds(e.target.value)} className={adminInputCls} rows={2} placeholder="uuid, uuid" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="sl-quote" className={adminLabelCls}>Quote ID (optional)</label>
              <input id="sl-quote" value={shortlistQuoteId} onChange={(e) => setShortlistQuoteId(e.target.value)} className={adminInputCls} />
            </div>
            <div>
              <label htmlFor="sl-notes" className={adminLabelCls}>Instructions for client</label>
              <input id="sl-notes" value={shortlistNotes} onChange={(e) => setShortlistNotes(e.target.value)} className={adminInputCls} />
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={publishShortlist} onChange={(e) => setPublishShortlist(e.target.checked)} />
            Publish to client
          </label>
          <button type="submit" disabled={createShortlist.isPending} className="rounded-lg border px-5 py-2.5 font-semibold disabled:opacity-50">
            {createShortlist.isPending ? 'Saving…' : 'Save shortlist'}
          </button>
        </form>
      </section>

      <div className="mt-6">
        <JsonSection title="Request history" value={history} />
      </div>
    </>
  )
}
