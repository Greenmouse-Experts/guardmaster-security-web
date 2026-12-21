import { useState, type FormEvent } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import {
  useGetClientsByClientProfileId,
  useUpdateClientsByClientProfileIdStatus,
  useUpdateClientsByClientProfileIdVerification,
} from '#/api/admin/people/hooks'
import { extractMessage } from '#/api/extract-message'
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

export const Route = createFileRoute('/admin/_dash/clients/$id')({ component: ClientDetailPage })

type Row = Record<string, unknown>

function ClientDetailPage() {
  const { id } = Route.useParams()
  const query = useGetClientsByClientProfileId(id)
  const verify = useUpdateClientsByClientProfileIdVerification()
  const setStatus = useUpdateClientsByClientProfileIdStatus()
  const [vStatus, setVStatus] = useState('APPROVED')
  const [vNotes, setVNotes] = useState('')
  const [invoiceAllowed, setInvoiceAllowed] = useState(false)
  const [accStatus, setAccStatus] = useState('ACTIVE')
  const [accReason, setAccReason] = useState('')

  const client = query.data as Row | undefined

  async function onVerify(e: FormEvent) {
    e.preventDefault()
    try {
      const res = await verify.mutateAsync({
        clientProfileId: id,
        body: { status: vStatus, notes: vNotes || undefined, invoiceAllowed },
      })
      toastOk(res, 'Client verification updated.')
      query.refetch()
    } catch (err) {
      toastError(err, 'Could not update client verification.')
    }
  }

  async function onStatus(e: FormEvent) {
    e.preventDefault()
    try {
      const res = await setStatus.mutateAsync({ clientProfileId: id, body: { status: accStatus, reason: accReason || undefined } })
      toastOk(res, 'Client account status updated.')
      query.refetch()
    } catch (err) {
      toastError(err, 'Could not update the account status.')
    }
  }

  if (query.isLoading) return <p className="text-sm text-neutral-500" role="status">Loading client…</p>
  if (query.isError || !client) {
    return (
      <div role="alert">
        <p className="text-sm text-red-700">{extractMessage(query.error, 'Client not found.').message}</p>
      </div>
    )
  }

  const documents = Array.isArray(client.documents) ? (client.documents as Row[]) : []

  return (
    <>
      <Link to="/admin/clients" search={{ page: 1, limit: 20 }} className="text-sm underline">← Clients</Link>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold">{String(client.organisationName ?? client.contactName ?? 'Client')}</h1>
        <StatusBadge domain="guardVerification" value={String(client.verificationStatus ?? '')} />
        <StatusBadge domain="guardAccount" value={String(client.accountStatus ?? client.status ?? '')} />
      </div>
      <p className="mt-1 text-sm text-neutral-600">{fmtVal(client.clientType)} · {fmtVal(client.email)}</p>

      <section className="mt-6 rounded-lg border bg-white p-5">
        <h2 className="mb-3 font-semibold">Profile</h2>
        <FieldGrid
          fields={[
            ['Contact name', client.contactName],
            ['Contact phone', client.contactPhone],
            ['City', client.city],
            ['Province', client.province],
            ['Address', client.addressLine],
            ['Organisation', client.organisationName],
            ['Business reg. no.', client.businessRegistrationNumber],
            ['Industry', client.industry],
            ['Website', client.websiteUrl],
            ['Billing legal name', client.billingLegalName],
            ['Billing email', client.billingEmail],
            ['Billing address', client.billingAddress],
            ['Invoice allowed (B2B)', client.invoiceAllowed],
            ['Verification notes', client.verificationNotes],
            ['Verified at', fmtDate(client.verifiedAt)],
            ['Member since', fmtDate(client.createdAt)],
          ]}
        />
      </section>

      <section className="mt-6 rounded-lg border bg-white p-5">
        <h2 className="font-semibold">KYB / identity documents</h2>
        {documents.length === 0 ? (
          <p className="mt-2 text-sm text-neutral-500">No documents submitted.</p>
        ) : (
          <ul className="mt-3 space-y-2 text-sm">
            {documents.map((d, i) => (
              <li key={i} className="rounded border p-3">
                {fmtVal(d.documentType ?? d.type)} · {fmtVal(d.status)} · {fmtDate(d.createdAt ?? d.uploadedAt)}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-6 rounded-lg border bg-white p-5">
        <h2 className="font-semibold">Verification decision</h2>
        <form onSubmit={onVerify} className="mt-3 space-y-4">
          <div>
            <label htmlFor="cv-status" className={adminLabelCls}>Status</label>
            <select id="cv-status" value={vStatus} onChange={(e) => setVStatus(e.target.value)} className={adminInputCls}>
              <option value="APPROVED">Approve</option>
              <option value="REJECTED">Reject</option>
              <option value="PENDING_DOCS">Request additional documents</option>
              <option value="PROFILE_UNDER_REVIEW">Profile under review</option>
            </select>
          </div>
          <div>
            <label htmlFor="cv-notes" className={adminLabelCls}>Notes</label>
            <textarea id="cv-notes" value={vNotes} onChange={(e) => setVNotes(e.target.value)} className={adminInputCls} rows={2} />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={invoiceAllowed} onChange={(e) => setInvoiceAllowed(e.target.checked)} />
            Invoice allowed (B2B invoicing eligibility)
          </label>
          <button type="submit" disabled={verify.isPending} className="rounded-lg bg-black px-5 py-2.5 font-semibold text-white disabled:opacity-50">
            {verify.isPending ? 'Saving…' : 'Save verification decision'}
          </button>
        </form>
      </section>

      <section className="mt-6 rounded-lg border bg-white p-5">
        <h2 className="font-semibold">Account status</h2>
        <form onSubmit={onStatus} className="mt-3 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="ca-status" className={adminLabelCls}>Status</label>
            <select id="ca-status" value={accStatus} onChange={(e) => setAccStatus(e.target.value)} className={adminInputCls}>
              <option value="ACTIVE">Active</option>
              <option value="SUSPENDED">Suspended</option>
              <option value="DEACTIVATED">Deactivated</option>
            </select>
          </div>
          <div>
            <label htmlFor="ca-reason" className={adminLabelCls}>Reason</label>
            <input id="ca-reason" value={accReason} onChange={(e) => setAccReason(e.target.value)} className={adminInputCls} />
          </div>
          <div className="sm:col-span-2">
            <button type="submit" disabled={setStatus.isPending} className="rounded-lg border px-5 py-2.5 font-semibold disabled:opacity-50">
              {setStatus.isPending ? 'Saving…' : 'Update account status'}
            </button>
          </div>
        </form>
      </section>

      <div className="mt-6">
        <JsonSection title="Full client record" value={client} />
      </div>
    </>
  )
}
