import { useState, type FormEvent } from 'react'
import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import { toast } from 'sonner'
import { useCreateGuardsInternal } from '#/api/admin/people/hooks'
import { usePublicServices } from '#/api/public/hooks'
import { extractMessage } from '#/api/extract-message'
import { PageHeading } from '#/components/dashboard-shell'
import { adminInputCls, adminLabelCls, toastError } from '#/components/admin-ui'

export const Route = createFileRoute('/admin/_dash/guards/new')({ component: CreateInternalGuardPage })

function CreateInternalGuardPage() {
  const navigate = useNavigate()
  const createGuard = useCreateGuardsInternal()
  const servicesQuery = usePublicServices()
  const [values, setValues] = useState<Record<string, string>>({ licenceType: 'SECURITY_GUARD' })
  const [serviceIds, setServiceIds] = useState<string[]>([])
  const [markVerified, setMarkVerified] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }))
  const toggleService = (id: string) =>
    setServiceIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setFieldErrors({})
    try {
      const res = await createGuard.mutateAsync({
        body: {
          fullLegalName: values.fullLegalName ?? '',
          email: values.email ?? '',
          mobileNumber: values.mobileNumber ?? '',
          password: values.password ?? '',
          city: values.city ?? '',
          ontarioLicenceNumber: values.ontarioLicenceNumber ?? '',
          licenceType: values.licenceType ?? 'SECURITY_GUARD',
          licenceExpiryDate: values.licenceExpiryDate ?? '',
          serviceIds,
          experienceYears: values.experienceYears ? Number(values.experienceYears) : undefined,
          dutiesSummary: values.dutiesSummary || undefined,
          serviceAreas: (values.serviceAreas ?? '').split(',').map((s) => s.trim()).filter(Boolean),
          markVerifiedImmediately: markVerified,
        },
      })
      toast.success(extractMessage(res, 'Internal guard created.').message)
      const newId = (res as Record<string, unknown>)?.id
      await navigate({ to: typeof newId === 'string' ? '/admin/guards/$id' : '/admin/guards', params: typeof newId === 'string' ? { id: newId } : undefined } as never)
    } catch (err) {
      setFieldErrors(toastError(err, 'Could not create the internal guard.'))
    }
  }

  const serviceOptions = (servicesQuery.data?.items ?? []).map((s) => ({ id: String(s.id ?? s.slug), label: s.name }))

  return (
    <>
      <Link to="/admin/guards" search={{ page: 1, limit: 20 }} className="text-sm underline">← Guards</Link>
      <div className="mt-2">
        <PageHeading title="Create Internal Guard">
          Internal guards are created and managed by Guardmaster administrators and assigned directly — they do not
          self-register.
        </PageHeading>
      </div>
      <form onSubmit={onSubmit} className="max-w-3xl space-y-4 rounded-lg border bg-white p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="ig-name" className={adminLabelCls}>Full legal name *</label>
            <input id="ig-name" required value={values.fullLegalName ?? ''} onChange={set('fullLegalName')} className={adminInputCls} />
          </div>
          <div>
            <label htmlFor="ig-email" className={adminLabelCls}>Email *</label>
            <input id="ig-email" type="email" required value={values.email ?? ''} onChange={set('email')} className={adminInputCls} />
          </div>
          <div>
            <label htmlFor="ig-mobile" className={adminLabelCls}>Mobile *</label>
            <input id="ig-mobile" type="tel" required value={values.mobileNumber ?? ''} onChange={set('mobileNumber')} className={adminInputCls} />
          </div>
          <div>
            <label htmlFor="ig-password" className={adminLabelCls}>Password *</label>
            <input id="ig-password" type="password" required minLength={8} value={values.password ?? ''} onChange={set('password')} className={adminInputCls} />
          </div>
          <div>
            <label htmlFor="ig-city" className={adminLabelCls}>City *</label>
            <input id="ig-city" required value={values.city ?? ''} onChange={set('city')} className={adminInputCls} />
          </div>
          <div>
            <label htmlFor="ig-exp" className={adminLabelCls}>Experience years</label>
            <input id="ig-exp" type="number" min={0} value={values.experienceYears ?? ''} onChange={set('experienceYears')} className={adminInputCls} />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="ig-licence" className={adminLabelCls}>Ontario licence number *</label>
            <input id="ig-licence" required value={values.ontarioLicenceNumber ?? ''} onChange={set('ontarioLicenceNumber')} className={adminInputCls} />
          </div>
          <div>
            <label htmlFor="ig-lictype" className={adminLabelCls}>Licence type *</label>
            <select id="ig-lictype" value={values.licenceType ?? 'SECURITY_GUARD'} onChange={set('licenceType')} className={adminInputCls}>
              <option value="SECURITY_GUARD">Security guard</option>
              <option value="DUAL">Dual licence</option>
            </select>
          </div>
          <div>
            <label htmlFor="ig-licexp" className={adminLabelCls}>Licence expiry *</label>
            <input id="ig-licexp" type="date" required value={values.licenceExpiryDate ?? ''} onChange={set('licenceExpiryDate')} className={adminInputCls} />
          </div>
        </div>
        <div>
          <label htmlFor="ig-duties" className={adminLabelCls}>Duties summary</label>
          <textarea id="ig-duties" value={values.dutiesSummary ?? ''} onChange={set('dutiesSummary')} className={adminInputCls} rows={2} />
        </div>
        <div>
          <label htmlFor="ig-areas" className={adminLabelCls}>Service areas (comma-separated)</label>
          <input id="ig-areas" value={values.serviceAreas ?? ''} onChange={set('serviceAreas')} className={adminInputCls} placeholder="Toronto, Mississauga" />
        </div>
        <div>
          <p className={adminLabelCls}>Services</p>
          {servicesQuery.isLoading ? (
            <p className="text-sm text-neutral-500">Loading published services…</p>
          ) : serviceOptions.length === 0 ? (
            <p className="text-sm text-red-700">Published services unavailable — the service catalogue could not be loaded.</p>
          ) : (
            <div className="grid gap-2 sm:grid-cols-2">
              {serviceOptions.map((s) => (
                <label key={s.id} className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={serviceIds.includes(s.id)} onChange={() => toggleService(s.id)} />
                  {s.label}
                </label>
              ))}
            </div>
          )}
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={markVerified} onChange={(e) => setMarkVerified(e.target.checked)} />
          Mark verified immediately (audited — only where licence has been checked)
        </label>
        {Object.values(fieldErrors).map((m, i) => (
          <p key={i} className="text-sm text-red-600">{m}</p>
        ))}
        <button type="submit" disabled={createGuard.isPending} className="rounded-lg bg-black px-6 py-3 font-semibold text-white disabled:opacity-50">
          {createGuard.isPending ? 'Creating…' : 'Create internal guard'}
        </button>
      </form>
    </>
  )
}
