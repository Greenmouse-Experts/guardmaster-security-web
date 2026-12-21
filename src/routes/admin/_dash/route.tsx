import { createFileRoute } from '@tanstack/react-router'
import { RequireAuth } from '#/components/require-auth'
import { DashboardShell, type NavItem } from '#/components/dashboard-shell'
import { useAuthStore } from '#/stores/auth'

export const Route = createFileRoute('/admin/_dash')({ component: AdminLayout })

const nav: NavItem[] = [
  { label: 'Overview', to: '/admin' },
  { label: 'Requests', to: '/admin/requests' },
  { label: 'Guards', to: '/admin/guards' },
  { label: 'Clients', to: '/admin/clients' },
  { label: 'Services', to: '/admin/services' },
  { label: 'Payments', to: '/admin/payments' },
  { label: 'Reports', to: '/admin/reports' },
]

function AdminLayout() {
  const role = useAuthStore((s) => s.user?.role)
  return (
    <RequireAuth roles={['admin', 'super_admin']}>
      <DashboardShell
        title={role === 'super_admin' ? 'Super Admin' : 'Administration'}
        nav={role === 'super_admin' ? [...nav, { label: 'Super Admin', to: '/admin/super' }] : nav}
      />
    </RequireAuth>
  )
}
