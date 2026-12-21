import { createFileRoute } from '@tanstack/react-router'
import { RequireAuth } from '#/components/require-auth'
import { DashboardShell, type NavItem } from '#/components/dashboard-shell'

export const Route = createFileRoute('/client')({ component: Layout })

const nav: NavItem[] = [
  { label: 'Overview', to: '/client' },
  { label: 'New Request', to: '/client/requests/new' },
  { label: 'My Requests', to: '/client/requests' },
  { label: 'Payments', to: '/client/payments' },
  { label: 'Profile', to: '/client/profile' },
]

function Layout() {
  return (
    <RequireAuth roles={['client']}>
      <DashboardShell title="Client Portal" nav={nav} />
    </RequireAuth>
  )
}
