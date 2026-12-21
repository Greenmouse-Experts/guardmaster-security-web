import { useState, type FormEvent } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import {
  useCreateGuardsByGuardProfileIdLicenceCheck,
  useGetGuardsByGuardProfileId,
  useGetGuardsByGuardProfileIdOnboardingPrivate,
  useGetGuardsByGuardProfileIdPerformance,
  useUpdateGuardsByGuardProfileIdStatus,
  useUpdateGuardsByGuardProfileIdVerification,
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

export const Route = createFileRoute('/admin/_dash/guards/$id')({ component: GuardDetailPage })

type Row = Record<string, unknown>

function GuardDetailPage() {
  const { id } = Route.useParams()
  const query = useGetGuardsByGuardProfileId(id)
  const performance = useGetGuardsByGuardProfileIdPerformance(id)
  const verify = useUpdateGuardsByGuardProfileIdVerification()
  const licenceCheck = useCreateGuardsByGuardProfileIdLicenceCheck()
  const setStatus = useUpdateGuardsByGuardProfileIdStatus()
  const [showPrivate, setShowPrivate] = useState(false)
  const onboarding = useGetGuardsByGuardProfileIdOnboardingPrivate(id)
  const [vStatus, setVStatus] = useState('APPROVED')
  const [vNotes, setVNotes] = useState('')
  const [override, setOverride] = useState(false)
  const [registryStatus, setRegistryStatus] = useState('VERIFIED_VALID')
  const [registryNotes, setRegistryNotes] = useState('')
  const [evidence, setEvidence] = useState('')
  const [accStatus, setAccStatus] = useState('ACTIVE')
  const [accReason, setAccReason] = useState('')

  const guard = query.data as Row | undefined

  async function onVerify(e: FormEvent) {
    e.preventDefault()
    try {
      const res = await verify.mutateAsync({
        guardProfileId: id,
        body: { status: vStatus, notes: vNotes || undefined, overrideLicenceCheck: override },
      })
      toastOk(res, 'Verification updated.')
      query.refetch()
    } catch (err) {
      toastError(err, 'Could not update verification (a valid licence check may be required first).')
    }
  }

  async function onLicenceCheck(e: FormEvent) {
    e.preventDefault()
    try {
      const res = await licenceCheck.mutateAsync({
        guardProfileId: id,
        body: { registryCheckStatus: registryStatus, registryNotes: registryNotes || undefined, evidenceNoteOrFileId: evidence || undefined },
      })
      toastOk(res, 'Licence check recorded.')
      query.refetch()
    } catch (err) {
      toastError(err, 'Could not record the licence check.')
    }
  }

  async function onAccountStatus(e: FormEvent) {
    e.preventDefault()
    try {
      const res = await setStatus.mutateAsync({ guardProfileId: id, body: { status: accStatus, reason: accReason || undefined } })
      toastOk(res, 'Guard account status updated.')
      query.refetch()
    } catch (err) {
      toastError(err, 'Could not update the account status.')
    }
  }

  if (query.isLoading) return <p className="text-sm text-neutral-500" role="status">Loading guard…</p>
  if (query.isError || !guard) {
    return (
      <div role="alert">
        <p className="text-sm text-red-700">{extractMessage(query.error, 'Guard not found.').message}</p>
      </div>
    )
  }

  const licences = Array.isArray(guard.licences) ? (guard.licences as Row[]) : []
  const services = Array.isArray(guard.services) ? (guard.services as Row[]) : []

  return (
    <>
      <Link to="/admin/guards" search={{ page: 1, limit: 20 }} className="text-sm underline">← Guards</Link>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold">{String(guard.fullLegalName ?? 'Guard')}</h1>
        <StatusBadge domain="guardVerification" value={String(guard.verificationStatus ?? '')} />
        <StatusBadge domain="guardAccount" value={String(guard.accountStatus ?? guard.status ?? '')} />
      </div>
      <p className="mt-1 text-sm text-neutral-600">
        {String(guard.guardType ?? '')} · {fmtVal(guard.email)} · {fmtVal(guard.mobileNumber)}
      </p>

      <section className="mt-6 rounded-lg border bg-white p-5">
        <h2 className="mb-3 font-semibold">Profile</h2>
        <FieldGrid
          fields={[
            ['City', guard.city],
            ['Experience years', guard.experienceYears],
            ['Newly licensed', guard.isNewlyLicensed],
            ['Duties summary', guard.dutiesSummary],
            ['Service areas', Array.isArray(guard.serviceAreas) ? (guard.serviceAreas as string[]).join(', ') : guard.serviceAreas],
            ['Max travel (km)', guard.maxTravelDistanceKm],
            ['Driving available', guard.drivingAvailable],
            ['Languages', Array.isArray(guard.languages) ? (guard.languages as string[]).join(', ') : guard.languages],
            ['Assignment types', Array.isArray(guard.assignmentTypesExperience) ? (guard.assignmentTypesExperience as string[]).join(', ') : guard.assignmentTypesExperience],
            ['Verification notes', guard.verificationNotes],
            ['Registered', fmtDate(guard.createdAt)],
          ]}
        />
        {services.length > 0 && (
          <p className="mt-4 text-sm">
            <span className="font-medium">Services offered:</span>{' '}
            {services.map((s) => String(s.name ?? s.serviceName ?? s.id)).join(', ')}
          </p>
        )}
        {licences.length > 0 && (
          <div className="mt-4">
            <h3 className="font-medium">Licences</h3>
            <ul className="mt-2 space-y-2 text-sm">
              {licences.map((l, i) => (
                <li key={i} className="rounded border p-3">
                  {fmtVal(l.licenceNumber ?? l.number)} · {fmtVal(l.licenceType ?? l.type)} · expires {fmtDate(l.expiryDate ?? l.licenceExpiryDate)} ·{' '}
                  {fmtVal(l.registryCheckStatus ?? l.status)}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section className="mt-6 rounded-lg border bg-white p-5">
        <h2 className="font-semibold">Licence registry check (ServiceOntario)</h2>
        <form onSubmit={onLicenceCheck} className="mt-3 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="reg-status" className={adminLabelCls}>Registry check status</label>
            <select id="reg-status" value={registryStatus} onChange={(e) => setRegistryStatus(e.target.value)} className={adminInputCls}>
              <option value="VERIFIED_VALID">Verified valid</option>
              <option value="NOT_FOUND">Not found</option>
              <option value="INVALID">Invalid</option>
              <option value="UNABLE_TO_VERIFY">Unable to verify</option>
            </select>
          </div>
          <div>
            <label htmlFor="reg-evidence" className={adminLabelCls}>Evidence note or file ID</label>
            <input id="reg-evidence" value={evidence} onChange={(e) => setEvidence(e.target.value)} className={adminInputCls} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="reg-notes" className={adminLabelCls}>Registry notes</label>
            <textarea id="reg-notes" value={registryNotes} onChange={(e) => setRegistryNotes(e.target.value)} className={adminInputCls} rows={2} />
          </div>
          <div className="sm:col-span-2">
            <button type="submit" disabled={licenceCheck.isPending} className="rounded-lg border px-5 py-2.5 font-semibold disabled:opacity-50">
              {licenceCheck.isPending ? 'Recording…' : 'Record licence check'}
            </button>
          </div>
        </form>
      </section>

      <section className="mt-6 rounded-lg border bg-white p-5">
        <h2 className="font-semibold">Verification decision</h2>
        <form onSubmit={onVerify} className="mt-3 space-y-4">
          <div>
            <label htmlFor="v-status" className={adminLabelCls}>Status</label>
            <select id="v-status" value={vStatus} onChange={(e) => setVStatus(e.target.value)} className={adminInputCls}>
              <option value="APPROVED">Approve</option>
              <option value="REJECTED">Reject</option>
              <option value="ADDITIONAL_INFO_REQUIRED">Additional information required</option>
              <option value="PENDING_DOCS">Pending documents</option>
            </select>
          </div>
          <div>
            <label htmlFor="v-notes" className={adminLabelCls}>Notes</label>
            <textarea id="v-notes" value={vNotes} onChange={(e) => setVNotes(e.target.value)} className={adminInputCls} rows={2} />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={override} onChange={(e) => setOverride(e.target.checked)} />
            Override licence-check requirement (audited — use only where policy allows)
          </label>
          <button type="submit" disabled={verify.isPending} className="rounded-lg bg-black px-5 py-2.5 font-semibold text-white disabled:opacity-50">
            {verify.isPending ? 'Saving…' : 'Save verification decision'}
          </button>
        </form>
      </section>

      <section className="mt-6 rounded-lg border bg-white p-5">
        <h2 className="font-semibold">Account status</h2>
        <form onSubmit={onAccountStatus} className="mt-3 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="a-status" className={adminLabelCls}>Status</label>
            <select id="a-status" value={accStatus} onChange={(e) => setAccStatus(e.target.value)} className={adminInputCls}>
              <option value="ACTIVE">Active</option>
              <option value="SUSPENDED">Suspended</option>
              <option value="DEACTIVATED">Deactivated</option>
            </select>
          </div>
          <div>
            <label htmlFor="a-reason" className={adminLabelCls}>Reason</label>
            <input id="a-reason" value={accReason} onChange={(e) => setAccReason(e.target.value)} className={adminInputCls} />
          </div>
          <div className="sm:col-span-2">
            <button type="submit" disabled={setStatus.isPending} className="rounded-lg border px-5 py-2.5 font-semibold disabled:opacity-50">
              {setStatus.isPending ? 'Saving…' : 'Update account status'}
            </button>
          </div>
        </form>
      </section>

      <section className="mt-6 rounded-lg border bg-white p-5">
        <h2 className="font-semibold">Assignments &amp; performance</h2>
        {performance.isLoading ? (
          <p className="mt-2 text-sm text-neutral-500">Loading performance…</p>
        ) : performance.isError ? (
          <p className="mt-2 text-sm text-red-700">{extractMessage(performance.error).message}</p>
        ) : (
          <div className="mt-3">
            <JsonSection title="Performance record" value={performance.data} />
          </div>
        )}
      </section>

      <section className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-5">
        <RestrictedNoticeBox>
          Restricted Stage-2 onboarding (SIN, banking, screening, emergency contact). Access requires the payroll
          permission and is audit-logged. Values are masked here; use the secure record for full details only where authorised.
        </RestrictedNoticeBox>
        {!showPrivate ? (
          <button
            onClick={() => {
              setShowPrivate(true)
              onboarding.refetch()
            }}
            className="mt-3 rounded-lg border px-4 py-2 text-sm font-semibold"
          >
            Load restricted onboarding record
          </button>
        ) : onboarding.isLoading ? (
          <p className="mt-3 text-sm text-neutral-600">Loading restricted record…</p>
        ) : onboarding.isError ? (
          <p className="mt-3 text-sm text-red-700">{extractMessage(onboarding.error, 'Access denied or record unavailable.').message}</p>
        ) : (
          <div className="mt-3">
            <JsonSection title="Restricted onboarding (masked)" value={maskPrivate(onboarding.data)} />
          </div>
        )}
      </section>
    </>
  )
}

function maskPrivate(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(maskPrivate)
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value as Row).map(([k, v]) => {
        if (/(sin|accountnumber|transitnumber|institutionnumber)/i.test(k) && v) {
          const s = String(v)
          return [k, s.length > 4 ? `••••${s.slice(-4)}` : '••••']
        }
        return [k, maskPrivate(v)]
      }),
    )
  }
  return value
}

function RestrictedNoticeBox({ children }: { children: React.ReactNode }) {
  return <p className="text-sm text-amber-900">{children}</p>
}

