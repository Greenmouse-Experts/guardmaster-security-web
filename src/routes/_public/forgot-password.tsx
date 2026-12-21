import { useState, type FormEvent } from 'react'
import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import { toast } from 'sonner'
import { useForgotPassword } from '#/api/auth/hooks'
import { extractMessage } from '#/api/extract-message'
import { PublicScaffold } from '#/components/scaffold'

export const Route = createFileRoute('/_public/forgot-password')({ component: ForgotPasswordPage })

function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const forgot = useForgotPassword()
  const navigate = useNavigate()

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    try {
      const res = await forgot.mutateAsync({ email })
      toast.success(extractMessage(res, 'If an account exists for that email, a reset code has been sent.').message)
      await navigate({ to: '/reset-password', search: { email } })
    } catch (error) {
      toast.error(extractMessage(error, 'Could not send a reset code. Please try again.').message)
    }
  }

  return (
    <PublicScaffold
      title="Forgot Password"
      intro="Enter the email address for your Guardmaster account. We will email you a 6-digit reset code."
    >
      <form onSubmit={onSubmit} className="mt-6 max-w-md space-y-4">
        <div>
          <label htmlFor="forgot-email" className="mb-1 block text-sm font-medium">Email address</label>
          <input
            id="forgot-email" name="email" type="email" autoComplete="email" required
            value={email} onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded border px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit" disabled={forgot.isPending}
          className="rounded-lg bg-black px-6 py-3 font-semibold text-white disabled:opacity-50"
        >
          {forgot.isPending ? 'Sending…' : 'Send reset code'}
        </button>
      </form>
      <p className="mt-6 text-sm">
        Remembered it?{' '}
        <Link to="/login" className="underline">Back to log in</Link>
      </p>
    </PublicScaffold>
  )
}
