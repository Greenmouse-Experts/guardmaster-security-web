import { useState, type FormEvent } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import {
  useCreateBookingsByBookingIdConfirm,
  useGetBookingsByBookingIdBrief,
  useGetBookingsByBookingIdEligibleGuards,
  useListChangeRequests,
  useUpdateBookingsByBookingIdBriefVerify,
  useUpdateChangeRequestsByChangeRequestId,
} from '#/api/admin/ops/hooks'
import { extractMessage } from '#/api/extract-message'
import { PageHeading } from '#/components/dashboard-shell'
import {
  FieldGrid,
  JsonSection,
  adminInputCls,
  adminLabelCls,
  maskSensitiveRecord,
  toastError,
  toastOk,
} from '#/components/admin-ui'

export const Route = createFileRoute('/admin/_dash/site-briefs')({
  validateSearch: (s: Record<string, unknown>): { bookingId?: string } =>
    typeof s.bookingId === 'string' && s.bookingId ? { bookingId: s.bookingId } : {},
  component: SiteBriefsPage,
})

type Row = Record<string, unknown>

function SiteBriefsPage() {
  const { bookingId: bookingFromSearch } = Route.useSearch()
  const navigate = Route.useNavigate()
  const [bookingId, setBookingId] = useState(bookingFromSearch ?? '')
  const [submittedId, setSubmittedId] = useState(bookingFromSearch ?? '')
  const brief = useGetBookingsByBookingIdBrief(submittedId)
  const eligible = useGetBookingsByBookingIdEligibleGuards(submittedId)
  const confirm = useCreateBookingsByBookingIdConfirm()
  const verifyBrief = useUpdateBookingsByBookingIdBriefVerify()
  const changeRequests = useListChangeRequests()
  const decideChange = useUpdateChangeRequestsByChangeRequestId()
  const [vStatus, setVStatus] = useState('VERIFIED')
  const [vNotes, setVNotes] = useState('')
  const [crStatus, setCrStatus] = useState('APPROVED')
  const [crNotes, setCrNotes] = useState('')
  const [selectedCr, setSelectedCr] = useState<Row | null>(null)

  function onLookup(e: FormEvent) {
    e.preventDefault()
    const id = bookingId.trim()
    setSubmittedId(id)
    navigate({ search: id ? { bookingId: id } : {}, replace: true })
  }

  async function onConfirm() {
    try {
      const res = await confirm.mutateAsync({ bookingId: submittedId })
      toastOk(res, 'Booking confirmed.')
      brief.refetch()
    } catch (err) {
      toastError(err, 'Could not confirm this booking.')
    }
  }

  async function onVerifyBrief(e: FormEvent) {
    e.preventDefault()
    try {
      const res = await verifyBrief.mutateAsync({
        bookingId: submittedId,
        body: { status: vStatus, adminReviewNotes: vNotes || undefined },
      })
      toastOk(res, 'Site brief review saved.')
      brief.refetch()
    } catch (err) {
      toastError(err, 'Could not save the brief review.')
    }
  }

  async function onDecideChange(e: FormEvent) {
    e.preventDefault()
    if (!selectedCr) return
    try {
      const res = await decideChange.mutateAsync({
        changeRequestId: String(selectedCr.id),
        body: { status: crStatus, adminResponseNotes: crNotes || undefined },
      })
      toastOk(res, 'Change request updated.')
      changeRequests.refetch()
    } catch (err) {
      toastError(err, 'Could not update the change request.')
    }
  }

  const briefData = brief.data as Row | undefined
  const eligibleItems = Array.isArray(eligible.data) ? (eligible.data as Row[]) : ((eligible.data as Row)?.items as Row[] | undefined) ?? []

  return (
    <>
      <PageHeading title="Site Briefs & Booking Operations">
        Enter a booking ID to confirm the booking, review its post-confirmation site brief, and check eligible
        guards. Access codes in briefs are decrypted only with the briefs permission and access is audit-logged.
      </PageHeading>

      <form onSubmit={onLookup} className="mb-6 flex max-w-xl items-end gap-3">
        <div className="flex-1">
          <label htmlFor="sb-booking" className={adminLabelCls}>Booking ID</label>
          <input id="sb-booking" value={bookingId} onChange={(e) => setBookingId(e.target.value)} className={adminInputCls} placeholder="UUID" />
        </div>
        <button type="submit" className="rounded-lg bg-black px-5 py-2.5 font-semibold text-white">Load booking</button>
      </form>

      {submittedId && brief.isLoading && <p className="text-sm text-neutral-500" role="status">Loading brief…</p>}
      {submittedId && brief.isError && (
        <p className="text-sm text-red-700" role="alert">{extractMessage(brief.error, 'No brief found for this booking yet.').message}</p>
      )}
      {submittedId && briefData && (
        <>
          <section className="rounded-lg border bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-semibold">Site brief</h2>
              <button onClick={onConfirm} disabled={confirm.isPending} className="rounded-lg border px-4 py-2 text-sm font-medium disabled:opacity-50">
                {confirm.isPending ? 'Confirming…' : 'Confirm booking'}
              </button>
            </div>
            <div className="mt-3">
              <FieldGrid
                fields={[
                  ['Status', briefData.status],
                  ['Reporting point', briefData.reportingPoint],
                  ['Parking', briefData.parkingInstructions],
                  ['Check-in', briefData.checkInProcedure],
                  ['Post orders', briefData.postOrders],
                  ['Site duties', briefData.siteSpecificDuties],
                  ['Escalation', briefData.escalationProcedures],
                  ['Billing name', briefData.billingLegalName],
                  ['Invoice email', briefData.invoiceEmail],
                  ['PO number', briefData.purchaseOrderNumber],
                ]}
              />
            </div>
            <p className="mt-3 text-xs text-amber-700">
              Sensitive access arrangements (keys/badges/codes) are only shown to authorised users — see the full record below with values masked.
            </p>
            <form onSubmit={onVerifyBrief} className="mt-4 grid gap-4 border-t pt-4 sm:grid-cols-2">
              <div>
                <label htmlFor="sb-vstatus" className={adminLabelCls}>Brief review status</label>
                <select id="sb-vstatus" value={vStatus} onChange={(e) => setVStatus(e.target.value)} className={adminInputCls}>
                  <option value="VERIFIED">Verified</option>
                  <option value="INCOMPLETE">Incomplete — request details</option>
                </select>
              </div>
              <div>
                <label htmlFor="sb-vnotes" className={adminLabelCls}>Admin review notes</label>
                <input id="sb-vnotes" value={vNotes} onChange={(e) => setVNotes(e.target.value)} className={adminInputCls} />
              </div>
              <div className="sm:col-span-2">
                <button type="submit" disabled={verifyBrief.isPending} className="rounded-lg border px-5 py-2.5 font-semibold disabled:opacity-50">
                  {verifyBrief.isPending ? 'Saving…' : 'Save brief review'}
                </button>
              </div>
            </form>
          </section>

          <section className="mt-6 rounded-lg border bg-white p-5">
            <h2 className="font-semibold">Eligible guards</h2>
            {eligible.isLoading ? (
              <p className="mt-2 text-sm text-neutral-500">Checking eligibility…</p>
            ) : eligible.isError ? (
              <p className="mt-2 text-sm text-red-700">{extractMessage(eligible.error).message}</p>
            ) : eligibleItems.length === 0 ? (
              <p className="mt-2 text-sm text-neutral-500">No eligible guards returned for this booking.</p>
            ) : (
              <ul className="mt-3 space-y-2 text-sm">
                {eligibleItems.map((gRow, i) => (
                  <li key={i} className="rounded border p-3">
                    <span className="font-mono">{String(gRow.guardProfileId ?? gRow.id)}</span> · {String(gRow.fullLegalName ?? gRow.name ?? '')} ·{' '}
                    {String(gRow.guardType ?? '')} · {String(gRow.city ?? '')}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}

      <section className="mt-8 rounded-lg border bg-white p-5">
        <h2 className="font-semibold">Client change &amp; cancellation requests</h2>
        {changeRequests.isLoading ? (
          <p className="mt-2 text-sm text-neutral-500">Loading…</p>
        ) : changeRequests.isError ? (
          <p className="mt-2 text-sm text-red-700">{extractMessage(changeRequests.error).message}</p>
        ) : ((changeRequests.data?.items ?? []).length === 0 ? (
          <p className="mt-2 text-sm text-neutral-500">No change or cancellation requests.</p>
        ) : (
          <ul className="mt-3 space-y-2 text-sm">
            {(changeRequests.data?.items ?? []).map((cr) => (
              <li key={String(cr.id)} className="flex flex-wrap items-center gap-3 rounded border p-3">
                <span className="font-mono">{String(cr.id)}</span>
                <span>{String(cr.type ?? '')}</span>
                <span>{String(cr.status ?? '')}</span>
                <button onClick={() => setSelectedCr(cr as Row)} className="underline">Manage</button>
              </li>
            ))}
          </ul>
        ))}
        {selectedCr && (
          <form onSubmit={onDecideChange} className="mt-4 grid gap-4 border-t pt-4 sm:grid-cols-2">
            <div>
              <label htmlFor="cr-status" className={adminLabelCls}>Decision for {String(selectedCr.id).slice(0, 8)}…</label>
              <select id="cr-status" value={crStatus} onChange={(e) => setCrStatus(e.target.value)} className={adminInputCls}>
                <option value="APPROVED">Approve</option>
                <option value="REJECTED">Reject</option>
              </select>
            </div>
            <div>
              <label htmlFor="cr-notes" className={adminLabelCls}>Admin response notes</label>
              <input id="cr-notes" value={crNotes} onChange={(e) => setCrNotes(e.target.value)} className={adminInputCls} />
            </div>
            <div className="sm:col-span-2">
              <button type="submit" disabled={decideChange.isPending} className="rounded-lg bg-black px-5 py-2.5 font-semibold text-white disabled:opacity-50">
                {decideChange.isPending ? 'Saving…' : 'Save decision'}
              </button>
            </div>
          </form>
        )}
      </section>

      {brief.data && (
        <div className="mt-6">
          <JsonSection title="Full brief record (sensitive values masked)" value={maskSensitiveRecord(brief.data)} />
        </div>
      )}
    </>
  )
}
