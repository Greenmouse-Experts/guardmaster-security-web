import { useState, type FormEvent } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { toast } from 'sonner'
import { applyTokenResponse } from '#/api/auth/api'
import { useRegisterGuard } from '#/api/auth/hooks'
import { useUploadFile } from '#/api/files/hooks'
import { usePublicServices } from '#/api/public/hooks'
import { extractMessage } from '#/api/extract-message'
import { PublicScaffold } from '#/components/scaffold'

export const Route = createFileRoute('/_public/register/guard')({ component: RegisterGuard })

const inputCls = 'w-full rounded border px-3 py-2 text-sm'
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const SHIFTS = ['DAY', 'EVENING', 'NIGHT']

function splitList(v: string): string[] {
  return v.split(',').map((s) => s.trim()).filter(Boolean)
}

function RegisterGuard() {
  const servicesQuery = usePublicServices()
  const registerGuard = useRegisterGuard()
  const uploadFile = useUploadFile()
  const [submitted, setSubmitted] = useState(false)
  const [values, setValues] = useState<Record<string, string>>({})
  const [serviceIds, setServiceIds] = useState<string[]>([])
  const [availableDays, setAvailableDays] = useState<string[]>([])
  const [preferredShifts, setPreferredShifts] = useState<string[]>([])
  const [declaration, setDeclaration] = useState({ accuracyConfirmed: false, privacyAccepted: false, licenceVerifyAuthorized: false })
  const [isNewlyLicensed, setIsNewlyLicensed] = useState(false)
  const [drivingAvailable, setDrivingAvailable] = useState(false)
  const [isAvailable, setIsAvailable] = useState(true)
  const [resumeFile, setResumeFile] = useState<File | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const pending = registerGuard.isPending || uploadFile.isPending

  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [key]: e.target.value }))
  const toggle = (setter: React.Dispatch<React.SetStateAction<string[]>>) => (value: string) =>
    setter((prev) => (prev.includes(value) ? prev.filter((x) => x !== value) : [...prev, value]))

  const apiServices = servicesQuery.data?.items ?? []
  const serviceOptions = apiServices.map((s) => ({ id: String(s.id ?? s.slug), label: s.name }))

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setFieldErrors({})
    try {
      let resumeFileId: string | undefined
      if (resumeFile) {
        resumeFileId = await uploadFile.mutateAsync({ file: resumeFile, registrationResume: true })
      }
      const res = await registerGuard.mutateAsync({
        fullLegalName: values.fullLegalName ?? '',
        email: values.email ?? '',
        mobileNumber: values.mobileNumber ?? '',
        password: values.password ?? '',
        city: values.city ?? '',
        ontarioLicenceNumber: values.ontarioLicenceNumber ?? '',
        licenceType: values.licenceType ?? 'SECURITY_GUARD',
        licenceExpiryDate: values.licenceExpiryDate ?? '',
        experienceYears: values.experienceYears ? Number(values.experienceYears) : undefined,
        isNewlyLicensed,
        assignmentTypesExperience: splitList(values.assignmentTypesExperience ?? ''),
        dutiesSummary: values.dutiesSummary || undefined,
        serviceIds,
        availability: {
          earliestStartDate: values.earliestStartDate || undefined,
          availableDays,
          preferredShifts,
          assignmentPreference: values.assignmentPreference ?? 'BOTH',
          isAvailable,
        },
        serviceAreas: splitList(values.serviceAreas ?? ''),
        maxTravelDistanceKm: values.maxTravelDistanceKm ? Number(values.maxTravelDistanceKm) : undefined,
        declaration,
        resumeFileId,
        resumeSupplement: values.resumeSupplement || undefined,
        certifications: values.courseName
          ? [{ courseName: values.courseName, expiryDate: values.certExpiryDate || undefined }]
          : undefined,
        languages: splitList(values.languages ?? ''),
        drivingAvailable,
      })
      toast.success(extractMessage(res, 'Registration received — your profile is under review.').message)
      // Probed: registration returns a token pair — establish the session so
      // the guard lands in their portal (verification still pending review).
      await applyTokenResponse(res, values.email)
      setSubmitted(true)
    } catch (error) {
      const { message, fieldErrors: errs } = extractMessage(error, 'Could not submit your registration. Please try again.')
      setFieldErrors(errs)
      toast.error(message)
    }
  }

  if (submitted) {
    return (
      <PublicScaffold title="Registration received" intro="Your registration is free and does not guarantee an assignment.">
        <p className="mt-4 text-neutral-700">
          Your profile is now under review. Guardmaster will contact you about verification next steps — including
          licence checks and, when enabled, the restricted onboarding stage. You may be asked to verify your email
          address with a 6-digit code.
        </p>
        <Link to="/guard" className="mt-6 inline-block rounded-lg bg-black px-6 py-3 font-semibold text-white">
          Go to your guard portal
        </Link>
      </PublicScaffold>
    )
  }

  return (
    <PublicScaffold
      title="Register as a Guard"
      intro="Registration is free and does not guarantee an assignment. Your legal name must match your Ontario security licence. Sensitive documents, references and payroll details are collected later in verification — never in this form."
    >
      <form onSubmit={onSubmit} className="mt-6 space-y-6 rounded-lg border bg-white p-6">
        <fieldset className="space-y-4" disabled={pending}>
          <div>
            <label htmlFor="fullLegalName" className="mb-1 block text-sm font-medium">Full legal name *</label>
            <input id="fullLegalName" required value={values.fullLegalName ?? ''} onChange={set('fullLegalName')} className={inputCls} autoComplete="name" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-medium">Email address *</label>
              <input id="email" type="email" required value={values.email ?? ''} onChange={set('email')} className={inputCls} autoComplete="email" />
            </div>
            <div>
              <label htmlFor="mobileNumber" className="mb-1 block text-sm font-medium">Mobile number *</label>
              <input id="mobileNumber" type="tel" required value={values.mobileNumber ?? ''} onChange={set('mobileNumber')} className={inputCls} autoComplete="tel" />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="password" className="mb-1 block text-sm font-medium">Password *</label>
              <input id="password" type="password" required value={values.password ?? ''} onChange={set('password')} className={inputCls} autoComplete="new-password" />
            </div>
            <div>
              <label htmlFor="city" className="mb-1 block text-sm font-medium">City or municipality *</label>
              <input id="city" required value={values.city ?? ''} onChange={set('city')} className={inputCls} />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="ontarioLicenceNumber" className="mb-1 block text-sm font-medium">Ontario licence number *</label>
              <input id="ontarioLicenceNumber" required value={values.ontarioLicenceNumber ?? ''} onChange={set('ontarioLicenceNumber')} className={inputCls} />
            </div>
            <div>
              <label htmlFor="licenceType" className="mb-1 block text-sm font-medium">Licence type *</label>
              <select id="licenceType" value={values.licenceType ?? 'SECURITY_GUARD'} onChange={set('licenceType')} className={inputCls}>
                <option value="SECURITY_GUARD">Security guard</option>
                <option value="DUAL">Dual licence</option>
              </select>
            </div>
            <div>
              <label htmlFor="licenceExpiryDate" className="mb-1 block text-sm font-medium">Licence expiry date *</label>
              <input id="licenceExpiryDate" type="date" required value={values.licenceExpiryDate ?? ''} onChange={set('licenceExpiryDate')} className={inputCls} />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="experienceYears" className="mb-1 block text-sm font-medium">Years of security experience</label>
              <input id="experienceYears" type="number" min={0} value={values.experienceYears ?? ''} onChange={set('experienceYears')} className={inputCls} />
            </div>
            <label className="flex items-center gap-2 pt-6 text-sm">
              <input type="checkbox" checked={isNewlyLicensed} onChange={(e) => setIsNewlyLicensed(e.target.checked)} />
              Newly licensed (no experience yet)
            </label>
          </div>
          <div>
            <label htmlFor="assignmentTypesExperience" className="mb-1 block text-sm font-medium">Assignment types experienced (comma-separated)</label>
            <input id="assignmentTypesExperience" value={values.assignmentTypesExperience ?? ''} onChange={set('assignmentTypesExperience')} className={inputCls} placeholder="e.g. mobile patrol, event security" />
          </div>
          <div>
            <label htmlFor="dutiesSummary" className="mb-1 block text-sm font-medium">Brief duties summary</label>
            <textarea id="dutiesSummary" rows={3} value={values.dutiesSummary ?? ''} onChange={set('dutiesSummary')} className={inputCls} />
          </div>

          <div>
            <p className="mb-1 text-sm font-medium">Services you offer *</p>
            {servicesQuery.isLoading ? (
              <p className="text-sm text-neutral-500">Loading published services…</p>
            ) : serviceOptions.length === 0 ? (
              <p className="text-sm text-neutral-500">Published services are unavailable right now (API unreachable). Please try again later.</p>
            ) : (
              <div className="grid gap-2 sm:grid-cols-2">
                {serviceOptions.map((s) => (
                  <label key={s.id} className="flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={serviceIds.includes(s.id)} onChange={() => toggle(setServiceIds)(s.id)} />
                    {s.label}
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="earliestStartDate" className="mb-1 block text-sm font-medium">Earliest start date</label>
              <input id="earliestStartDate" type="date" value={values.earliestStartDate ?? ''} onChange={set('earliestStartDate')} className={inputCls} />
            </div>
            <div>
              <label htmlFor="assignmentPreference" className="mb-1 block text-sm font-medium">Assignment preference</label>
              <select id="assignmentPreference" value={values.assignmentPreference ?? 'BOTH'} onChange={set('assignmentPreference')} className={inputCls}>
                <option value="OCCASIONAL">Occasional</option>
                <option value="RECURRING">Recurring</option>
                <option value="BOTH">Both</option>
              </select>
            </div>
          </div>
          <div>
            <p className="mb-1 text-sm font-medium">Available days</p>
            <div className="flex flex-wrap gap-3">
              {DAYS.map((d) => (
                <label key={d} className="flex items-center gap-1.5 text-sm">
                  <input type="checkbox" checked={availableDays.includes(d)} onChange={() => toggle(setAvailableDays)(d)} />
                  {d}
                </label>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-1 text-sm font-medium">Preferred shifts</p>
            <div className="flex flex-wrap gap-3">
              {SHIFTS.map((s) => (
                <label key={s} className="flex items-center gap-1.5 text-sm capitalize">
                  <input type="checkbox" checked={preferredShifts.includes(s)} onChange={() => toggle(setPreferredShifts)(s)} />
                  {s.toLowerCase()}
                </label>
              ))}
            </div>
            <label className="mt-3 flex items-center gap-2 text-sm">
              <input type="checkbox" checked={isAvailable} onChange={(e) => setIsAvailable(e.target.checked)} />
              Currently available for dispatch
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="serviceAreas" className="mb-1 block text-sm font-medium">Service areas (comma-separated) *</label>
              <input id="serviceAreas" required value={values.serviceAreas ?? ''} onChange={set('serviceAreas')} className={inputCls} placeholder="e.g. Toronto, Mississauga" />
            </div>
            <div>
              <label htmlFor="maxTravelDistanceKm" className="mb-1 block text-sm font-medium">Maximum travel distance (km)</label>
              <input id="maxTravelDistanceKm" type="number" min={0} value={values.maxTravelDistanceKm ?? ''} onChange={set('maxTravelDistanceKm')} className={inputCls} />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="languages" className="mb-1 block text-sm font-medium">Languages (comma-separated)</label>
              <input id="languages" value={values.languages ?? ''} onChange={set('languages')} className={inputCls} />
            </div>
            <label className="flex items-center gap-2 pt-6 text-sm">
              <input type="checkbox" checked={drivingAvailable} onChange={(e) => setDrivingAvailable(e.target.checked)} />
              Available to drive (mobile patrol)
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="courseName" className="mb-1 block text-sm font-medium">Training / certification (optional)</label>
              <input id="courseName" value={values.courseName ?? ''} onChange={set('courseName')} className={inputCls} placeholder="Course name" />
            </div>
            <div>
              <label htmlFor="certExpiryDate" className="mb-1 block text-sm font-medium">Certification expiry</label>
              <input id="certExpiryDate" type="date" value={values.certExpiryDate ?? ''} onChange={set('certExpiryDate')} className={inputCls} />
            </div>
          </div>

          <div>
            <label htmlFor="resumeFile" className="mb-1 block text-sm font-medium">Résumé upload</label>
            <input
              id="resumeFile" type="file" accept=".pdf,.doc,.docx"
              onChange={(e) => setResumeFile(e.target.files?.[0] ?? null)} className={inputCls}
            />
            <p className="mt-1 text-xs text-neutral-500">Uploaded via a presigned private URL before registration (API contract). Leave empty to add later in your profile if Guardmaster does not require it upfront.</p>
          </div>
          <div>
            <label htmlFor="resumeSupplement" className="mb-1 block text-sm font-medium">Résumé supplement (optional)</label>
            <textarea id="resumeSupplement" rows={2} value={values.resumeSupplement ?? ''} onChange={set('resumeSupplement')} className={inputCls} />
          </div>

          <div className="space-y-2 rounded border p-4">
            <p className="text-sm font-medium">Declaration *</p>
            <label className="flex items-start gap-2 text-sm">
              <input type="checkbox" required checked={declaration.accuracyConfirmed} onChange={(e) => setDeclaration((d) => ({ ...d, accuracyConfirmed: e.target.checked }))} />
              I confirm the information provided is accurate.
            </label>
            <label className="flex items-start gap-2 text-sm">
              <input type="checkbox" required checked={declaration.privacyAccepted} onChange={(e) => setDeclaration((d) => ({ ...d, privacyAccepted: e.target.checked }))} />
              I acknowledge the privacy notice.
            </label>
            <label className="flex items-start gap-2 text-sm">
              <input type="checkbox" required checked={declaration.licenceVerifyAuthorized} onChange={(e) => setDeclaration((d) => ({ ...d, licenceVerifyAuthorized: e.target.checked }))} />
              I authorize Guardmaster to verify my Ontario security licence.
            </label>
          </div>
        </fieldset>

        {Object.values(fieldErrors).map((m, i) => (
          <p key={i} className="text-sm text-red-600">{m}</p>
        ))}
        <button type="submit" disabled={pending} className="rounded-lg bg-black px-6 py-3 font-semibold text-white disabled:opacity-50">
          {uploadFile.isPending ? 'Uploading résumé…' : registerGuard.isPending ? 'Submitting…' : 'Submit registration'}
        </button>
      </form>
    </PublicScaffold>
  )
}
