import { useState, type FormEvent } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import {
  useCreateShiftsByShiftIdAssign,
  useCreateShiftsByShiftIdCancel,
  useCreateShiftsByShiftIdDispatch,
  useCreateShiftsByShiftIdReassign,
  useGetShiftsByShiftIdHistory,
} from '#/api/admin/ops/hooks'
import { extractMessage } from '#/api/extract-message'
import { StatusBadge } from '#/components/scaffold'
import {
  FieldGrid,
  JsonSection,
  adminInputCls,
  adminLabelCls,
  fmtDate,
  toastError,
  toastOk,
} from '#/components/admin-ui'

export const Route = createFileRoute('/admin/_dash/assignments/$id')({ component: AssignmentDetailPage })

type Row = Record<string, unknown>
const cents = (v: string) => (v ? Math.round(Number(v) * 100) : undefined)
const ids = (v: string) => v.split(',').map((s) => s.trim()).filter(Boolean)

function AssignmentDetailPage() {
  const { id } = Route.useParams()
  const history = useGetShiftsByShiftIdHistory(id)
  const assign = useCreateShiftsByShiftIdAssign()
  const dispatch = useCreateShiftsByShiftIdDispatch()
  const reassign = useCreateShiftsByShiftIdReassign()
  const cancel = useCreateShiftsByShiftIdCancel()
  const [a, setA] = useState<Record<string, string>>({})
  const [d, setD] = useState<Record<string, string>>({})
  const [r, setR] = useState<Record<string, string>>({})
  const [c, setC] = useState<Record<string, string>>({})

  const setAField = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setA((v) => ({ ...v, [k]: e.target.value }))
  const setDField = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setD((v) => ({ ...v, [k]: e.target.value }))
  const setRField = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setR((v) => ({ ...v, [k]: e.target.value }))
  const setCField = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setC((v) => ({ ...v, [k]: e.target.value }))

  async function onAssign(e: FormEvent) {
    e.preventDefault()
    try {
      const res = await assign.mutateAsync({
        shiftId: id,
        body: {
          guardProfileId: a.guardProfileId ?? '',
          source: a.source ?? 'INTERNAL_DIRECT',
          agreedGrossPayCents: cents(a.pay ?? ''),
          notes: a.notes || undefined,
        },
      })
      toastOk(res, 'Guard assigned.')
      history.refetch()
    } catch (err) {
      toastError(err, 'Could not assign this guard (eligibility/conflict checks may have failed).')
    }
  }

  async function onDispatch(e: FormEvent) {
    e.preventDefault()
    try {
      const res = await dispatch.mutateAsync({
        shiftId: id,
        body: {
          guardProfileIds: ids(d.guardProfileIds ?? ''),
          offeredGrossPayCents: cents(d.pay ?? ''),
          expiresAt: d.expiresAt || undefined,
        },
      })
      toastOk(res, 'Offer(s) dispatched.')
      history.refetch()
    } catch (err) {
      toastError(err, 'Could not dispatch offers.')
    }
  }

  async function onReassign(e: FormEvent) {
    e.preventDefault()
    try {
      const res = await reassign.mutateAsync({
        shiftId: id,
        body: { replacementGuardProfileId: r.replacementGuardProfileId ?? '', reason: r.reason || undefined, agreedGrossPayCents: cents(r.pay ?? '') },
      })
      toastOk(res, 'Shift reassigned.')
      history.refetch()
    } catch (err) {
      toastError(err, 'Could not reassign this shift.')
    }
  }

  async function onCancel(e: FormEvent) {
    e.preventDefault()
    try {
      const res = await cancel.mutateAsync({ shiftId: id, body: { reason: c.reason || undefined } })
      toastOk(res, 'Shift cancelled.')
      history.refetch()
    } catch (err) {
      toastError(err, 'Could not cancel this shift.')
    }
  }

  if (history.isLoading) return <p className="text-sm text-neutral-500" role="status">Loading assignment…</p>
  if (history.isError || !history.data) {
    return (
      <div role="alert">
        <p className="text-sm text-red-700">{extractMessage(history.error, 'Assignment not found.').message}</p>
      </div>
    )
  }

  const data = history.data as Row
  const shift = (data.shift ?? data) as Row
  const dispatches = Array.isArray(data.dispatches) ? (data.dispatches as Row[]) : []

  return (
    <>
      <Link to="/admin/assignments" search={{ page: 1, limit: 20 }} className="text-sm underline">← Assignments</Link>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold">Assignment</h1>
        <StatusBadge domain="assignment" value={String(shift.status ?? '')} />
      </div>
      <p className="mt-1 font-mono text-sm text-neutral-600">{id}</p>

      <section className="mt-6 rounded-lg border bg-white p-5">
        <h2 className="mb-3 font-semibold">Shift</h2>
        <FieldGrid
          fields={[
            ['Booking', shift.bookingId],
            ['Starts', fmtDate(shift.scheduledStartAt)],
            ['Ends', fmtDate(shift.scheduledEndAt)],
            ['Guards count', shift.guardsCount],
            ['Assigned guard', shift.guardProfileId],
            ['Assignment source', shift.source],
            ['Agreed gross pay', typeof shift.agreedGrossPayCents === 'number' ? `$${(shift.agreedGrossPayCents / 100).toFixed(2)}` : shift.agreedGrossPayCents],
            ['Notes', shift.notes],
          ]}
        />
        {dispatches.length > 0 && (
          <>
            <h3 className="mt-5 font-medium">Dispatch responses</h3>
            <ul className="mt-2 space-y-2 text-sm">
              {dispatches.map((dsp, i) => (
                <li key={i} className="rounded border p-3">
                  Guard <span className="font-mono">{String(dsp.guardProfileId)}</span> ·{' '}
                  <StatusBadge domain="assignment" value={String(dsp.status ?? '')} /> · offered{' '}
                  {typeof dsp.offeredGrossPayCents === 'number' ? `$${(dsp.offeredGrossPayCents / 100).toFixed(2)}` : '—'}
                  {typeof dsp.expiresAt === 'string' ? ` · expires ${fmtDate(dsp.expiresAt)}` : ''}
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-lg border bg-white p-5">
          <h2 className="font-semibold">Direct assign</h2>
          <form onSubmit={onAssign} className="mt-3 space-y-3">
            <div>
              <label htmlFor="as-guard" className={adminLabelCls}>Guard profile ID *</label>
              <input id="as-guard" required value={a.guardProfileId ?? ''} onChange={setAField('guardProfileId')} className={adminInputCls} />
            </div>
            <div>
              <label htmlFor="as-source" className={adminLabelCls}>Source</label>
              <select id="as-source" value={a.source ?? 'INTERNAL_DIRECT'} onChange={setAField('source')} className={adminInputCls}>
                <option value="INTERNAL_DIRECT">Internal direct</option>
                <option value="SHORTLIST_CONFIRMED">Shortlist confirmed</option>
                <option value="MARKETPLACE_ACCEPTED">Marketplace accepted</option>
              </select>
            </div>
            <div>
              <label htmlFor="as-pay" className={adminLabelCls}>Agreed gross pay ($)</label>
              <input id="as-pay" type="number" min={0} step="0.01" value={a.pay ?? ''} onChange={setAField('pay')} className={adminInputCls} />
            </div>
            <div>
              <label htmlFor="as-notes" className={adminLabelCls}>Notes</label>
              <input id="as-notes" value={a.notes ?? ''} onChange={setAField('notes')} className={adminInputCls} />
            </div>
            <button type="submit" disabled={assign.isPending} className="rounded-lg bg-black px-5 py-2.5 font-semibold text-white disabled:opacity-50">
              {assign.isPending ? 'Assigning…' : 'Assign guard'}
            </button>
          </form>
        </section>

        <section className="rounded-lg border bg-white p-5">
          <h2 className="font-semibold">Dispatch to marketplace guards</h2>
          <form onSubmit={onDispatch} className="mt-3 space-y-3">
            <div>
              <label htmlFor="di-guards" className={adminLabelCls}>Guard profile IDs (comma-separated) *</label>
              <textarea id="di-guards" required value={d.guardProfileIds ?? ''} onChange={setDField('guardProfileIds')} className={adminInputCls} rows={2} />
            </div>
            <div>
              <label htmlFor="di-pay" className={adminLabelCls}>Offered gross pay ($)</label>
              <input id="di-pay" type="number" min={0} step="0.01" value={d.pay ?? ''} onChange={setDField('pay')} className={adminInputCls} />
            </div>
            <div>
              <label htmlFor="di-exp" className={adminLabelCls}>Offer expires at</label>
              <input id="di-exp" type="datetime-local" value={d.expiresAt ?? ''} onChange={setDField('expiresAt')} className={adminInputCls} />
            </div>
            <button type="submit" disabled={dispatch.isPending} className="rounded-lg border px-5 py-2.5 font-semibold disabled:opacity-50">
              {dispatch.isPending ? 'Dispatching…' : 'Dispatch offers'}
            </button>
          </form>
        </section>

        <section className="rounded-lg border bg-white p-5">
          <h2 className="font-semibold">Reassign (replacement coverage)</h2>
          <form onSubmit={onReassign} className="mt-3 space-y-3">
            <div>
              <label htmlFor="re-guard" className={adminLabelCls}>Replacement guard profile ID *</label>
              <input id="re-guard" required value={r.replacementGuardProfileId ?? ''} onChange={setRField('replacementGuardProfileId')} className={adminInputCls} />
            </div>
            <div>
              <label htmlFor="re-reason" className={adminLabelCls}>Reason</label>
              <input id="re-reason" value={r.reason ?? ''} onChange={setRField('reason')} className={adminInputCls} />
            </div>
            <div>
              <label htmlFor="re-pay" className={adminLabelCls}>Agreed gross pay ($)</label>
              <input id="re-pay" type="number" min={0} step="0.01" value={r.pay ?? ''} onChange={setRField('pay')} className={adminInputCls} />
            </div>
            <button type="submit" disabled={reassign.isPending} className="rounded-lg border px-5 py-2.5 font-semibold disabled:opacity-50">
              {reassign.isPending ? 'Reassigning…' : 'Reassign shift'}
            </button>
          </form>
        </section>

        <section className="rounded-lg border border-red-200 bg-white p-5">
          <h2 className="font-semibold">Cancel shift</h2>
          <form onSubmit={onCancel} className="mt-3 space-y-3">
            <div>
              <label htmlFor="ca-reason2" className={adminLabelCls}>Reason (audited)</label>
              <input id="ca-reason2" value={c.reason ?? ''} onChange={setCField('reason')} className={adminInputCls} />
            </div>
            <button type="submit" disabled={cancel.isPending} className="rounded-lg border border-red-300 px-5 py-2.5 font-semibold text-red-700 disabled:opacity-50">
              {cancel.isPending ? 'Cancelling…' : 'Cancel shift'}
            </button>
          </form>
        </section>
      </div>

      <div className="mt-6">
        <JsonSection title="Full assignment lineage & status history" value={history.data} />
      </div>
    </>
  )
}
