import { createFileRoute } from '@tanstack/react-router'
import { isSafeRedirect } from '#/lib/redirect'
import { DevLogin } from '#/components/dev-login'
import { LoginForm } from '#/components/login-form'

export const Route = createFileRoute('/admin/login')({
  validateSearch: (s: Record<string, unknown>): { redirect?: string } =>
    isSafeRedirect(s.redirect as string | undefined) ? { redirect: s.redirect as string } : {},
  component: AdminLogin,
})

function AdminLogin() {
  const { redirect } = Route.useSearch()
  return (
    <main className="mx-auto max-w-md p-8">
      <h1 className="text-2xl font-bold">Admin Log In</h1>
      <p className="mt-2 text-sm text-neutral-600">Sign in with your Guardmaster staff account.</p>
      <LoginForm redirect={redirect} />
      <DevLogin redirect={redirect} />
    </main>
  )
}
