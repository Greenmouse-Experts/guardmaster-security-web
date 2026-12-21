import { createFileRoute } from '@tanstack/react-router'
import { RequireAuth } from '#/components/require-auth'
import { DashboardShell, type NavItem } from '#/components/dashboard-shell'

export const Route = createFileRoute('/guard')({ component: Layout })

const nav: NavItem[] = [
  { label: 'Overview', to: '/guard' },
  { label: 'Profile', to: '/guard/profile' },
  { label: 'Verification', to: '/guard/verification' },
  { label: 'Availability', to: '/guard/availability' },
  { label: 'Offers', to: '/guard/offers' },
  { label: 'Shifts', to: '/guard/shifts' },
  { label: 'Reports', to: '/guard/reports' },
  { label: 'Report Incident', to: '/guard/incidents/new' },
  { label: 'Earnings', to: '/guard/earnings' },
  { label: 'Notifications', to: '/guard/notifications' },
]

function Layout() {
  return (
    <RequireAuth roles={['guard']}>
      <DashboardShell title="Guard Portal" nav={nav} />
    </RequireAuth>
  )
}
