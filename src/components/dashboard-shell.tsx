import type { ReactNode } from 'react'
import { Link, Outlet, useNavigate, type LinkProps } from '@tanstack/react-router'
import { logout } from '#/api/auth/api'
import { endSession, useAuthStore } from '#/stores/auth'
import { site } from '#/lib/site'

export interface NavItem {
  label: string
  to: LinkProps['to']
  /** Optional granular permission (spec §2.2). Hidden only when the signed-in
   *  user carries a permissions list that does not include it. Hiding a menu
   *  item is never the access control — the backend enforces permissions. */
  permission?: string
}

export function DashboardShell({ title, nav }: { title: string; nav: NavItem[] }) {
  const user = useAuthStore((s) => s.user)
  const permissions = user?.permissions
  const visibleNav = permissions
    ? nav.filter((n) => !n.permission || permissions.includes('*') || permissions.includes(n.permission))
    : nav
  const navigate = useNavigate()
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="border-b bg-black p-4 text-white md:flex md:w-64 md:shrink-0 md:flex-col md:border-b-0">
        <p className="text-sm font-bold uppercase">{site.name}</p>
        <p className="mb-4 text-xs text-white/60">{title}</p>
        <nav className="flex gap-2 overflow-x-auto md:max-h-[calc(100vh-10rem)] md:flex-col md:overflow-x-visible md:overflow-y-auto">
          {visibleNav.map((n) => (
            <Link
              key={n.label}
              to={n.to}
              activeOptions={{ exact: true }}
              className="rounded px-3 py-2 text-sm whitespace-nowrap hover:bg-white/10"
              activeProps={{ className: 'bg-white/20 font-semibold' }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="flex-1 bg-neutral-50">
        <div className="flex items-center justify-between border-b bg-white px-6 py-3 text-sm">
          <span>{user?.email ?? 'Signed in'}</span>
          <button
            className="underline"
            onClick={() => {
              // Revoke the server session best-effort, but always clear locally and leave.
              void logout().catch(() => undefined)
              endSession()
              navigate({ to: '/' })
            }}
          >
            Sign out
          </button>
        </div>
        <div className="p-6">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export function PageHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold">{title}</h1>
      {children && <p className="mt-1 text-sm text-neutral-600">{children}</p>}
    </div>
  )
}

export function StatCards({ items }: { items: Array<string | { label: string; value?: string }> }) {
  const cards = items.map((i) => (typeof i === 'string' ? { label: i } : i))
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((c) => (
        <div key={c.label} className="rounded-lg border bg-white p-4">
          <p className="text-sm text-neutral-600">{c.label}</p>
          <p className="mt-2 text-2xl font-semibold">{c.value ?? '—'}</p>
        </div>
      ))}
    </div>
  )
}

export function ComingSoon({ title, note }: { title: string; note: string }) {
  return (
    <>
      <PageHeading title={title}>{note}</PageHeading>
      <div className="rounded-lg border border-dashed bg-white p-10 text-center text-sm text-neutral-500">
        Planned — no data yet.
      </div>
    </>
  )
}
