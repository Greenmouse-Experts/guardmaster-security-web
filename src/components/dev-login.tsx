import { useNavigate } from '@tanstack/react-router'
import { persistSession, type UserRole } from '#/stores/auth'

const dashboards: Record<string, string> = {
  client: '/client',
  guard: '/guard',
  admin: '/admin',
  // Super Admin uses the admin workspace with elevated permissions (spec §2.4/§3.4).
  super_admin: '/admin',
}

/** Development-only role switcher until the backend auth exists. */
export function DevLogin({ redirect }: { redirect?: string }) {
  const navigate = useNavigate()
  if (!import.meta.env.DEV) return null
  const roles: UserRole[] = ['client', 'guard', 'admin', 'super_admin']
  return (
    <div className="mt-8 rounded border border-dashed p-4 text-sm">
      <p className="mb-2 font-semibold">Dev sign-in (no backend yet)</p>
      <div className="flex flex-wrap gap-2">
        {roles.map((role) => (
          <button
            key={role}
            className="rounded border px-3 py-1 hover:bg-neutral-100"
            onClick={() => {
              persistSession('dev-token', {
                id: `dev-${role}`,
                email: `${role}@example.com`,
                role,
                // Dev only: super admin carries the full permission set; other
                // roles omit permissions until the backend supplies them.
                ...(role === 'super_admin' ? { permissions: ['*'] } : {}),
              })
              navigate({ to: (redirect ?? dashboards[role]) as never })
            }}
          >
            {role}
          </button>
        ))}
      </div>
    </div>
  )
}
