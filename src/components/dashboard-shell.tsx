import { useEffect, useState, type ReactNode } from 'react'
import { Link, Outlet, useLocation, useNavigate, type LinkProps } from '@tanstack/react-router'
import { Menu, X } from 'lucide-react'
import { logout } from '#/api/auth/api'
import { endSession, useAuthStore } from '#/stores/auth'
import { site } from '#/lib/site'

export interface NavItem {
  label: string
  to: LinkProps['to']
  /** Granular permission(s) — backend codes e.g. `requests.manage`.
   *  Hidden only when the signed-in user carries a permissions list that
   *  includes none of them. Hiding a menu item is never access control —
   *  the backend enforces permissions. */
  permission?: string | string[]
}

function hasPermission(permissions: string[] | undefined, required: NavItem['permission']): boolean {
  if (!permissions) return true
  if (!required) return true
  if (permissions.includes('*')) return true
  const list = Array.isArray(required) ? required : [required]
  return list.some((p) => permissions.includes(p))
}

export function DashboardShell({ title, nav }: { title: string; nav: NavItem[] }) {
  const user = useAuthStore((s) => s.user)
  const permissions = user?.permissions
  const visibleNav = nav.filter((n) => hasPermission(permissions, n.permission))
  const navigate = useNavigate()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  function onSignOut() {
    void logout().catch(() => undefined)
    endSession()
    navigate({ to: '/' })
  }

  function navList(onNavigate?: () => void) {
    return (
      <nav className="flex flex-col gap-1" aria-label={title}>
        {visibleNav.map((n) => (
          <Link
            key={n.label}
            to={n.to}
            onClick={onNavigate}
            activeOptions={{ exact: true }}
            className="rounded px-3 py-2 text-sm whitespace-nowrap hover:bg-white/10"
            activeProps={{ className: 'bg-white/20 font-semibold' }}
          >
            {n.label}
          </Link>
        ))}
      </nav>
    )
  }

  return (
    <div className="flex min-h-screen">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col overflow-y-auto bg-black p-4 text-white md:flex">
        <p className="text-sm font-bold uppercase">{site.name}</p>
        <p className="mb-4 text-xs text-white/60">{title}</p>
        {navList()}
        <div className="mt-auto border-t border-white/15 pt-3 text-sm">
          <p className="truncate px-3 text-white/70">{user?.email ?? 'Signed in'}</p>
          <button className="w-full rounded px-3 py-2 text-left hover:bg-white/10" onClick={onSignOut}>
            Sign out
          </button>
        </div>
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label={`${title} navigation`}>
          <button
            aria-label="Close navigation"
            className="absolute inset-0 h-full w-full cursor-default bg-black/60"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col overflow-y-auto bg-black p-4 text-white shadow-xl">
            <div className="mb-4 flex items-start justify-between gap-2">
              <div>
                <p className="text-sm font-bold uppercase">{site.name}</p>
                <p className="text-xs text-white/60">{title}</p>
              </div>
              <button aria-label="Close navigation" className="rounded p-1 hover:bg-white/10" onClick={() => setMobileOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            {navList(() => setMobileOpen(false))}
            <div className="mt-auto border-t border-white/15 pt-3 text-sm">
              <p className="truncate px-3 text-white/70">{user?.email ?? 'Signed in'}</p>
              <button className="w-full rounded px-3 py-2 text-left hover:bg-white/10" onClick={onSignOut}>
                Sign out
              </button>
            </div>
          </aside>
        </div>
      )}

      <div className="min-w-0 flex-1 bg-neutral-50">
        {/* Mobile top bar: hamburger + title (sidebar itself is the drawer) */}
        <div className="sticky top-0 z-30 flex items-center gap-3 border-b bg-black px-4 py-3 text-white md:hidden">
          <button
            aria-label="Open navigation"
            aria-expanded={mobileOpen}
            className="rounded p-1 hover:bg-white/10"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold uppercase">{site.name}</p>
            <p className="truncate text-xs text-white/60">{title}</p>
          </div>
        </div>
        <div className="hidden items-center justify-between border-b bg-white px-6 py-3 text-sm md:flex">
          <span>{user?.email ?? 'Signed in'}</span>
          <button className="underline" onClick={onSignOut}>
            Sign out
          </button>
        </div>
        <div className="p-4 sm:p-6">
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
