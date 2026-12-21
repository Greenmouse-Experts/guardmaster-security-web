import { useState, type FormEvent } from 'react'
import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import { toast } from 'sonner'
import { useResetPassword } from '#/api/auth/hooks'
import { extractMessage } from '#/api/extract-message'
import { PublicScaffold } from '#/components/scaffold'

export const Route = createFileRoute('/_public/reset-password')({
  validateSearch: (s: Record<string, unknown>): { email?: string } =>
    typeof s.email === 'string' && s.email ? { email: s.email } : {},
  component: ResetPasswordPage,
})

const inputCls = 'w-full rounded border px-3 py-2 text-sm'

function ResetPasswordPage() {
  const { email: emailFromSearch } = Route.useSearch()
  const [email, setEmail] = useState(emailFromSearch ?? '')
  const [code, setCode] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const reset = useResetPassword()
  const navigate = useNavigate()

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (newPassword !== confirmPassword) {
      toast.error('New password and confirmation do not match.')
      return
    }
    try {
      const res = await reset.mutateAsync({ email, code, newPassword })
      toast.success(extractMessage(res, 'Password reset. Please log in with your new password.').message)
      await navigate({ to: '/login' })
    } catch (error) {
      toast.error(extractMessage(error, 'Could not reset your password. Check the code and try again.').message)
    }
  }

  return (
    <PublicScaffold
      title="Reset Password"
      intro="Enter the 6-digit code emailed to you, your account email, and a new password."
    >
      <form onSubmit={onSubmit} className="mt-6 max-w-md space-y-4">
        <div>
          <label htmlFor="reset-email" className="mb-1 block text-sm font-medium">Email address</label>
          <input
            id="reset-email" name="email" type="email" autoComplete="email" required
            value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="reset-code" className="mb-1 block text-sm font-medium">6-digit reset code</label>
          <input
            id="reset-code" name="code" inputMode="numeric" autoComplete="one-time-code" required minLength={6} maxLength={6}
            value={code} onChange={(e) => setCode(e.target.value)} className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="reset-new" className="mb-1 block text-sm font-medium">New password</label>
          <input
            id="reset-new" name="newPassword" type="password" autoComplete="new-password" required minLength={8}
            value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="reset-confirm" className="mb-1 block text-sm font-medium">Confirm new password</label>
          <input
            id="reset-confirm" name="confirmPassword" type="password" autoComplete="new-password" required
            value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className={inputCls}
          />
        </div>
        <button
          type="submit" disabled={reset.isPending}
          className="rounded-lg bg-black px-6 py-3 font-semibold text-white disabled:opacity-50"
        >
          {reset.isPending ? 'Resetting…' : 'Reset password'}
        </button>
      </form>
      <p className="mt-6 text-sm">
        No code yet?{' '}
        <Link to="/forgot-password" className="underline">Request a reset code</Link>
      </p>
    </PublicScaffold>
  )
}
