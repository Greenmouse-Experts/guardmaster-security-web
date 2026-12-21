import { useState, type FormEvent } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { toast } from 'sonner'
import { dashboardForRole, useLogin } from '#/api/auth/hooks'
import { extractMessage } from '#/api/extract-message'

const inputCls = 'w-full rounded border px-3 py-2 text-sm'

export function LoginForm({ redirect }: { redirect?: string }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const login = useLogin()
  const navigate = useNavigate()

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setFieldErrors({})
    try {
      const user = await login.mutateAsync({ email, password })
      toast.success('Signed in')
      await navigate({ to: (redirect ?? dashboardForRole(user.role)) as never })
    } catch (error) {
      const { message, fieldErrors: errs } = extractMessage(error, 'Could not sign in. Please try again.')
      setFieldErrors(errs)
      toast.error(message)
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate={false}>
      <div>
        <label htmlFor="login-email" className="mb-1 block text-sm font-medium">Email address</label>
        <input
          id="login-email" name="email" type="email" autoComplete="email" required
          value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls}
          aria-invalid={Boolean(fieldErrors.email)}
        />
        {fieldErrors.email && <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>}
      </div>
      <div>
        <label htmlFor="login-password" className="mb-1 block text-sm font-medium">Password</label>
        <input
          id="login-password" name="password" type="password" autoComplete="current-password" required
          value={password} onChange={(e) => setPassword(e.target.value)} className={inputCls}
          aria-invalid={Boolean(fieldErrors.password)}
        />
        {fieldErrors.password && <p className="mt-1 text-xs text-red-600">{fieldErrors.password}</p>}
      </div>
      <button
        type="submit" disabled={login.isPending}
        className="w-full rounded-lg bg-black px-6 py-3 font-semibold text-white disabled:opacity-50"
      >
        {login.isPending ? 'Signing in…' : 'Log In'}
      </button>
    </form>
  )
}
