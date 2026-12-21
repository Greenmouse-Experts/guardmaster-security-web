import { useEffect, useState, type FormEvent } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { toast } from 'sonner'
import {
  useCreateQuotesByQuoteIdSend,
  useGetQuotesByQuoteId,
  useGetQuotesByQuoteIdPdf,
  useUpdateQuotesByQuoteId,
} from '#/api/admin/ops/hooks'
import { extractMessage } from '#/api/extract-message'
import { StatusBadge } from '#/components/scaffold'
import {
  FieldGrid,
  JsonSection,
  adminInputCls,
  adminLabelCls,
  fmtVal,
  money,
  toastError,
  toastOk,
} from '#/components/admin-ui'

export const Route = createFileRoute('/admin/_dash/quotes/$id')({ component: QuoteDetailPage })

type Row = Record<string, unknown>
interface LineItem { description: string; quantity: string; price: string }

function QuoteDetailPage() {
  const { id } = Route.useParams()
  const query = useGetQuotesByQuoteId(id)
  const updateQuote = useUpdateQuotesByQuoteId()
  const sendQuote = useCreateQuotesByQuoteIdSend()
  const downloadPdf = useGetQuotesByQuoteIdPdf()
  const [items, setItems] = useState<LineItem[]>([])
  const [fields, setFields] = useState<Record<string, string>>({})
  const [allowShortlist, setAllowShortlist] = useState(false)

  const quote = query.data as Row | undefined
  const rawItems = (Array.isArray(quote?.lineItems) ? quote.lineItems : []) as Row[]

  useEffect(() => {
    if (quote) {
      setItems(
        rawItems.map((li) => ({
          description: String(li.description ?? ''),
          quantity: String(li.quantity ?? 1),
          price: typeof li.unitPriceCents === 'number' ? String(li.unitPriceCents / 100) : '',
        })),
      )
      setFields({
        agreedScopeSummary: String(quote.agreedScopeSummary ?? ''),
        validUntil: String(quote.validUntil ?? '').slice(0, 10),
        overtimeHolidayTerms: String(quote.overtimeHolidayTerms ?? ''),
        paymentTerms: String(quote.paymentTerms ?? ''),
        travelCharge: typeof quote.travelChargeCents === 'number' ? String(quote.travelChargeCents / 100) : '',
        clientServiceChargePct: String(quote.clientServiceChargePct ?? ''),
        taxRatePct: String(quote.taxRatePct ?? ''),
        depositRequired: typeof quote.depositRequiredCents === 'number' ? String(quote.depositRequiredCents / 100) : '',
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query.data])

  async function onSave(e: FormEvent) {
    e.preventDefault()
    try {
      const res = await updateQuote.mutateAsync({
        quoteId: id,
        body: {
          lineItems: items.map((li) => ({
            description: li.description,
            quantity: Number(li.quantity) || 1,
            unitPriceCents: Math.round((Number(li.price) || 0) * 100),
          })),
          travelChargeCents: fields.travelCharge ? Math.round(Number(fields.travelCharge) * 100) : undefined,
          clientServiceChargePct: fields.clientServiceChargePct ? Number(fields.clientServiceChargePct) : undefined,
          taxRatePct: fields.taxRatePct ? Number(fields.taxRatePct) : undefined,
          depositRequiredCents: fields.depositRequired ? Math.round(Number(fields.depositRequired) * 100) : undefined,
          agreedScopeSummary: fields.agreedScopeSummary || undefined,
          overtimeHolidayTerms: fields.overtimeHolidayTerms || undefined,
          paymentTerms: fields.paymentTerms || undefined,
          validUntil: fields.validUntil || undefined,
        },
      })
      toastOk(res, 'Quote saved.')
      query.refetch()
    } catch (err) {
      toastError(err, 'Could not save the quote (only drafts can be edited).')
    }
  }

  async function onSend() {
    try {
      const res = await sendQuote.mutateAsync({ quoteId: id, body: { allowClientShortlistPreference: allowShortlist } })
      toastOk(res, 'Quote sent to client.')
      query.refetch()
    } catch (err) {
      toastError(err, 'Could not send the quote.')
    }
  }

  async function onPdf() {
    try {
      const blob = await downloadPdf.mutateAsync({ quoteId: id })
      const url = URL.createObjectURL(blob as Blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `quote-${id}.pdf`
      a.click()
      URL.revokeObjectURL(url)
    } catch (err) {
      toast.error(extractMessage(err, 'Could not download the quote PDF.').message)
    }
  }

  if (query.isLoading) return <p className="text-sm text-neutral-500" role="status">Loading quote…</p>
  if (query.isError || !quote) {
    return (
      <div role="alert">
        <p className="text-sm text-red-700">{extractMessage(query.error, 'Quote not found.').message}</p>
      </div>
    )
  }

  const isDraft = String(quote.status ?? '') === 'DRAFT'
  const setField = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFields((v) => ({ ...v, [k]: e.target.value }))

  return (
    <>
      <Link to="/admin/quotes" className="text-sm underline">← Quotes</Link>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold">Quote</h1>
        <StatusBadge domain="quote" value={String(quote.status ?? '')} />
        <button onClick={onPdf} disabled={downloadPdf.isPending} className="rounded border px-3 py-1.5 text-sm font-medium disabled:opacity-50">
          {downloadPdf.isPending ? 'Preparing…' : 'Download PDF'}
        </button>
      </div>
      <p className="mt-1 font-mono text-sm text-neutral-600">{id}</p>

      <section className="mt-6 rounded-lg border bg-white p-5">
        <h2 className="mb-3 font-semibold">Summary</h2>
        <FieldGrid
          fields={[
            ['Request ID', quote.requestId],
            ['Scope', quote.agreedScopeSummary],
            ['Valid until', quote.validUntil],
            ['Subtotal', money(quote.subtotalCents)],
            ['Travel', money(quote.travelChargeCents)],
            ['Client service charge %', quote.clientServiceChargePct],
            ['Client service charge', money(quote.clientServiceChargeCents)],
            ['Tax rate %', quote.taxRatePct],
            ['Tax', money(quote.taxCents)],
            ['Deposit required', money(quote.depositRequiredCents)],
            ['Total', money(quote.totalCents ?? quote.grandTotalCents)],
            ['Overtime / holiday terms', quote.overtimeHolidayTerms],
            ['Payment terms', quote.paymentTerms],
            ['Created', quote.createdAt],
            ['Updated', quote.updatedAt],
          ]}
        />
        {rawItems.length > 0 && (
          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b text-neutral-600">
                  <th className="py-2 pr-4 font-medium">Description</th>
                  <th className="py-2 pr-4 font-medium">Qty</th>
                  <th className="py-2 font-medium">Unit price</th>
                  <th className="py-2 font-medium">Line total</th>
                </tr>
              </thead>
              <tbody>
                {rawItems.map((li, i) => (
                  <tr key={i} className="border-b last:border-0">
                    <td className="py-2 pr-4">{fmtVal(li.description)}</td>
                    <td className="py-2 pr-4">{fmtVal(li.quantity)}</td>
                    <td className="py-2">{money(li.unitPriceCents)}</td>
                    <td className="py-2">
                      {typeof li.quantity === 'number' && typeof li.unitPriceCents === 'number'
                        ? money(li.quantity * li.unitPriceCents)
                        : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {isDraft ? (
        <section className="mt-6 rounded-lg border bg-white p-5">
          <h2 className="font-semibold">Edit draft &amp; send</h2>
          <form onSubmit={onSave} className="mt-3 space-y-4">
            {items.map((li, i) => (
              <div key={i} className="grid gap-3 sm:grid-cols-[1fr_100px_140px_auto]">
                <div>
                  <label htmlFor={`qli-desc-${i}`} className={adminLabelCls}>Description</label>
                  <input id={`qli-desc-${i}`} required value={li.description} onChange={(e) => setItems((prev) => prev.map((x, xi) => (xi === i ? { ...x, description: e.target.value } : x)))} className={adminInputCls} />
                </div>
                <div>
                  <label htmlFor={`qli-qty-${i}`} className={adminLabelCls}>Qty</label>
                  <input id={`qli-qty-${i}`} type="number" min={1} value={li.quantity} onChange={(e) => setItems((prev) => prev.map((x, xi) => (xi === i ? { ...x, quantity: e.target.value } : x)))} className={adminInputCls} />
                </div>
                <div>
                  <label htmlFor={`qli-price-${i}`} className={adminLabelCls}>Unit price ($)</label>
                  <input id={`qli-price-${i}`} type="number" min={0} step="0.01" required value={li.price} onChange={(e) => setItems((prev) => prev.map((x, xi) => (xi === i ? { ...x, price: e.target.value } : x)))} className={adminInputCls} />
                </div>
                <button type="button" className="self-end rounded border px-3 py-2 text-sm" onClick={() => setItems((prev) => prev.filter((_, xi) => xi !== i))} disabled={items.length === 1}>
                  Remove
                </button>
              </div>
            ))}
            <button type="button" className="rounded border px-3 py-1.5 text-sm" onClick={() => setItems((prev) => [...prev, { description: '', quantity: '1', price: '' }])}>
              + Add line item
            </button>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="q2-scope" className={adminLabelCls}>Agreed scope summary</label>
                <textarea id="q2-scope" value={fields.agreedScopeSummary ?? ''} onChange={setField('agreedScopeSummary')} className={adminInputCls} rows={2} />
              </div>
              <div>
                <label htmlFor="q2-valid" className={adminLabelCls}>Valid until</label>
                <input id="q2-valid" type="date" value={fields.validUntil ?? ''} onChange={setField('validUntil')} className={adminInputCls} />
              </div>
              <div>
                <label htmlFor="q2-travel" className={adminLabelCls}>Travel charge ($)</label>
                <input id="q2-travel" type="number" min={0} step="0.01" value={fields.travelCharge ?? ''} onChange={setField('travelCharge')} className={adminInputCls} />
              </div>
              <div>
                <label htmlFor="q2-deposit" className={adminLabelCls}>Deposit required ($)</label>
                <input id="q2-deposit" type="number" min={0} step="0.01" value={fields.depositRequired ?? ''} onChange={setField('depositRequired')} className={adminInputCls} />
              </div>
              <div>
                <label htmlFor="q2-cscp" className={adminLabelCls}>Client service charge %</label>
                <input id="q2-cscp" type="number" min={0} step="0.01" value={fields.clientServiceChargePct ?? ''} onChange={setField('clientServiceChargePct')} className={adminInputCls} />
              </div>
              <div>
                <label htmlFor="q2-tax" className={adminLabelCls}>Tax rate %</label>
                <input id="q2-tax" type="number" min={0} step="0.01" value={fields.taxRatePct ?? ''} onChange={setField('taxRatePct')} className={adminInputCls} />
              </div>
              <div>
                <label htmlFor="q2-ot" className={adminLabelCls}>Overtime / holiday terms</label>
                <input id="q2-ot" value={fields.overtimeHolidayTerms ?? ''} onChange={setField('overtimeHolidayTerms')} className={adminInputCls} />
              </div>
              <div>
                <label htmlFor="q2-pay" className={adminLabelCls}>Payment terms</label>
                <input id="q2-pay" value={fields.paymentTerms ?? ''} onChange={setField('paymentTerms')} className={adminInputCls} />
              </div>
            </div>
            <button type="submit" disabled={updateQuote.isPending} className="rounded-lg border px-5 py-2.5 font-semibold disabled:opacity-50">
              {updateQuote.isPending ? 'Saving…' : 'Save draft'}
            </button>
          </form>

          <div className="mt-6 border-t pt-4">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={allowShortlist} onChange={(e) => setAllowShortlist(e.target.checked)} />
              Allow client shortlist preference on this quote
            </label>
            <button onClick={onSend} disabled={sendQuote.isPending} className="mt-3 rounded-lg bg-black px-5 py-2.5 font-semibold text-white disabled:opacity-50">
              {sendQuote.isPending ? 'Sending…' : 'Approve & send to client'}
            </button>
            <p className="mt-2 text-sm text-neutral-600">Sending supersedes any prior active quote revision for the same request.</p>
          </div>
        </section>
      ) : (
        <p className="mt-6 text-sm text-neutral-600">This quote is {String(quote.status)} and can no longer be edited. Create a revision from the request detail.</p>
      )}

      <div className="mt-6">
        <JsonSection title="Full quote record" value={quote} />
      </div>
    </>
  )
}
