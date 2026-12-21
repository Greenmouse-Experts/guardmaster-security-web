import { createFileRoute } from '@tanstack/react-router'
import { RequireAuth } from '#/components/require-auth'
import { DashboardShell, type NavItem } from '#/components/dashboard-shell'

export const Route = createFileRoute('/client')({ component: Layout })

const nav: NavItem[] = [
  { label: 'Overview', to: '/client' },
  { label: 'My Requests', to: '/client/requests' },
  { label: 'New Request', to: '/client/requests/new' },
  { label: 'Quotes', to: '/client/quotes' },
  { label: 'Bookings', to: '/client/bookings' },
  { label: 'Shifts', to: '/client/shifts' },
  { label: 'Reports', to: '/client/reports' },
  { label: 'Billing', to: '/client/billing' },
  { label: 'Support', to: '/client/support' },
  { label: 'Profile', to: '/client/profile' },
]

function Layout() {
  return (
    <RequireAuth roles={['client']}>
      <DashboardShell title="Client Portal" nav={nav} />
    </RequireAuth>
  )
}
