import { Link, createFileRoute } from '@tanstack/react-router'
import { isSafeRedirect } from '#/lib/redirect'
import { DevLogin } from '#/components/dev-login'

export const Route = createFileRoute('/_public/login')({
  validateSearch: (s: Record<string, unknown>): { redirect?: string } =>
    isSafeRedirect(s.redirect as string | undefined) ? { redirect: s.redirect as string } : {},
  component: Login,
})

function Login() {
  const { redirect } = Route.useSearch()
  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <h1 className="text-3xl font-bold">Log In</h1>
      <p className="mt-4 text-neutral-600">Email and password form (Planned). You will be redirected to your client, guard or admin workspace based on your account role.</p>
      <div className="mt-4 flex gap-4 text-sm">
        <Link to="/forgot-password" className="underline">Forgot password?</Link>
        <Link to="/register/client" className="underline">Register as a client</Link>
        <Link to="/register/guard" className="underline">Register as a guard</Link>
      </div>
      <DevLogin redirect={redirect} />
    </div>
  )
}
