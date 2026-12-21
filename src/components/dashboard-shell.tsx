import type { ReactNode } from 'react'
import { Link, Outlet, useNavigate, type LinkProps } from '@tanstack/react-router'
import { endSession, useAuthStore } from '#/stores/auth'
import { site } from '#/lib/site'

export interface NavItem {
  label: string
  to: LinkProps['to']
}

export function DashboardShell({ title, nav }: { title: string; nav: NavItem[] }) {
  const user = useAuthStore((s) => s.user)
  const navigate = useNavigate()
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="border-b bg-black p-4 text-white md:w-60 md:border-b-0">
        <p className="text-sm font-bold uppercase">{site.name}</p>
        <p className="mb-4 text-xs text-white/60">{title}</p>
        <nav className="flex gap-2 overflow-x-auto md:flex-col">
          {nav.map((n) => (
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

export function StatCards({ items }: { items: string[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((label) => (
        <div key={label} className="rounded-lg border bg-white p-4">
          <p className="text-sm text-neutral-600">{label}</p>
          <p className="mt-2 text-2xl font-semibold">—</p>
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
