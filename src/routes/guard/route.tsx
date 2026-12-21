import { createFileRoute } from '@tanstack/react-router'
import { RequireAuth } from '#/components/require-auth'
import { DashboardShell, type NavItem } from '#/components/dashboard-shell'

export const Route = createFileRoute('/guard')({ component: Layout })

const nav: NavItem[] = [
  { label: 'Overview', to: '/guard' },
  { label: 'Assignments', to: '/guard/assignments' },
  { label: 'Earnings', to: '/guard/earnings' },
  { label: 'KYC & Documents', to: '/guard/kyc' },
  { label: 'Profile', to: '/guard/profile' },
]

function Layout() {
  return (
    <RequireAuth roles={['guard']}>
      <DashboardShell title="Guard Portal" nav={nav} />
    </RequireAuth>
  )
}
