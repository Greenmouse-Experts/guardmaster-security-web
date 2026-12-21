import { useState, type FormEvent } from 'react'
import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import { toast } from 'sonner'
import { applyTokenResponse } from '#/api/auth/api'
import { dashboardForRole, useRegisterClientIndividual, useRegisterClientOrganisation } from '#/api/auth/hooks'
import { extractMessage } from '#/api/extract-message'
import { PublicScaffold } from '#/components/scaffold'

export const Route = createFileRoute('/_public/register/client')({ component: RegisterClient })

const inputCls = 'w-full rounded border px-3 py-2 text-sm'

function Field({ id, label, required, ...props }: { id: string; label: string; required?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">
        {label}{required && <span aria-hidden className="text-red-600"> *</span>}
      </label>
      <input id={id} name={id} {...props} className={inputCls} />
    </div>
  )
}

function RegisterClient() {
  const [accountType, setAccountType] = useState<'individual' | 'organisation'>('individual')
  const [values, setValues] = useState<Record<string, string>>({ province: 'Ontario' })
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const registerIndividual = useRegisterClientIndividual()
  const registerOrganisation = useRegisterClientOrganisation()
  const navigate = useNavigate()
  const pending = registerIndividual.isPending || registerOrganisation.isPending

  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setValues((v) => ({ ...v, [key]: e.target.value }))

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setFieldErrors({})
    try {
      const res =
        accountType === 'individual'
          ? await registerIndividual.mutateAsync({
              fullName: values.fullName ?? '',
              email: values.email ?? '',
              phone: values.phone ?? '',
              password: values.password ?? '',
              city: values.city ?? '',
              province: values.province || 'Ontario',
              addressLine: values.addressLine || undefined,
            })
          : await registerOrganisation.mutateAsync({
              organisationName: values.organisationName ?? '',
              contactName: values.contactName ?? '',
              email: values.email ?? '',
              phone: values.phone ?? '',
              password: values.password ?? '',
              city: values.city ?? '',
              businessRegistrationNumber: values.businessRegistrationNumber || undefined,
              industry: values.industry || undefined,
              websiteUrl: values.websiteUrl || undefined,
              province: values.province || 'Ontario',
              addressLine: values.addressLine || undefined,
              billingLegalName: values.billingLegalName || undefined,
              billingEmail: values.billingEmail || undefined,
              billingAddress: values.billingAddress || undefined,
            })
      toast.success(extractMessage(res, 'Account created.').message)
      // Probed: registration returns a token pair — sign the user in directly.
      const user = await applyTokenResponse(res, values.email)
      await navigate({ to: user ? dashboardForRole(user.role) : '/login' } as never)
    } catch (error) {
      const { message, fieldErrors: errs } = extractMessage(error, 'Could not create your account. Please try again.')
      setFieldErrors(errs)
      toast.error(message)
    }
  }

  return (
    <PublicScaffold
      title="Register as a Client"
      intro="Individuals and organisations register here, verify their account, then submit security service requests from the client portal. Submitting a request does not instantly book a guard."
    >
      <div className="mt-6 flex gap-2" role="tablist" aria-label="Account type">
        {(['individual', 'organisation'] as const).map((t) => (
          <button
            key={t} type="button" role="tab" aria-selected={accountType === t}
            onClick={() => setAccountType(t)}
            className={`rounded-full px-4 py-2 text-sm font-semibold capitalize ${accountType === t ? 'bg-black text-white' : 'border'}`}
          >
            {t}
          </button>
        ))}
      </div>

      <form onSubmit={onSubmit} className="mt-6 space-y-4 rounded-lg border bg-white p-6">
        {accountType === 'individual' ? (
          <>
            <Field id="fullName" label="Full name" required type="text" autoComplete="name" value={values.fullName ?? ''} onChange={set('fullName')} />
            <Field id="email" label="Email address" required type="email" autoComplete="email" value={values.email ?? ''} onChange={set('email')} />
            <Field id="phone" label="Phone" required type="tel" autoComplete="tel" value={values.phone ?? ''} onChange={set('phone')} />
            <Field id="password" label="Password" required type="password" autoComplete="new-password" value={values.password ?? ''} onChange={set('password')} />
            <Field id="city" label="City" required type="text" value={values.city ?? ''} onChange={set('city')} />
            <Field id="province" label="Province" type="text" value={values.province ?? ''} onChange={set('province')} />
            <Field id="addressLine" label="Address line (optional)" type="text" value={values.addressLine ?? ''} onChange={set('addressLine')} />
          </>
        ) : (
          <>
            <Field id="organisationName" label="Organisation name" required type="text" autoComplete="organization" value={values.organisationName ?? ''} onChange={set('organisationName')} />
            <Field id="contactName" label="Contact name" required type="text" autoComplete="name" value={values.contactName ?? ''} onChange={set('contactName')} />
            <Field id="email" label="Email address" required type="email" autoComplete="email" value={values.email ?? ''} onChange={set('email')} />
            <Field id="phone" label="Phone" required type="tel" autoComplete="tel" value={values.phone ?? ''} onChange={set('phone')} />
            <Field id="password" label="Password" required type="password" autoComplete="new-password" value={values.password ?? ''} onChange={set('password')} />
            <Field id="city" label="City" required type="text" value={values.city ?? ''} onChange={set('city')} />
            <Field id="businessRegistrationNumber" label="Business registration number (optional)" type="text" value={values.businessRegistrationNumber ?? ''} onChange={set('businessRegistrationNumber')} />
            <Field id="industry" label="Industry (optional)" type="text" value={values.industry ?? ''} onChange={set('industry')} />
            <Field id="websiteUrl" label="Website (optional)" type="url" value={values.websiteUrl ?? ''} onChange={set('websiteUrl')} />
            <Field id="province" label="Province" type="text" value={values.province ?? ''} onChange={set('province')} />
            <Field id="addressLine" label="Address line (optional)" type="text" value={values.addressLine ?? ''} onChange={set('addressLine')} />
            <Field id="billingLegalName" label="Billing legal name (optional)" type="text" value={values.billingLegalName ?? ''} onChange={set('billingLegalName')} />
            <Field id="billingEmail" label="Billing email (optional)" type="email" value={values.billingEmail ?? ''} onChange={set('billingEmail')} />
            <Field id="billingAddress" label="Billing address (optional)" type="text" value={values.billingAddress ?? ''} onChange={set('billingAddress')} />
          </>
        )}
        {Object.values(fieldErrors).map((m, i) => (
          <p key={i} className="text-sm text-red-600">{m}</p>
        ))}
        <button type="submit" disabled={pending} className="rounded-lg bg-black px-6 py-3 font-semibold text-white disabled:opacity-50">
          {pending ? 'Creating account…' : 'Create account'}
        </button>
      </form>
      <p className="mt-6 text-sm text-neutral-600">
        Already registered? <Link to="/login" className="underline">Log in</Link>
      </p>
    </PublicScaffold>
  )
}
