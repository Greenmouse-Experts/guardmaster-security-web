import { createFileRoute } from '@tanstack/react-router'
import { RequireAuth } from '#/components/require-auth'
import { DashboardShell, type NavItem } from '#/components/dashboard-shell'
import { useAuthStore } from '#/stores/auth'

export const Route = createFileRoute('/admin/_dash')({ component: AdminLayout })

/**
 * Permission-aware admin navigation (spec §2.2). Permission keys are
 * `module:action` implementation suggestions — the backend supplies the real
 * list on the user. When a permissions list is present, items without their
 * permission are hidden (hiding is not access control; the backend enforces).
 * The Super Admin holds the full permission set and sees every module.
 */
const nav: NavItem[] = [
  { label: 'Overview', to: '/admin' },
  { label: 'Requests', to: '/admin/requests', permission: 'requests:view' },
  { label: 'Quotes', to: '/admin/quotes', permission: 'quotes:view' },
  { label: 'Shortlists', to: '/admin/shortlists', permission: 'shortlists:view' },
  { label: 'Assignments', to: '/admin/assignments', permission: 'assignments:view' },
  { label: 'Shifts', to: '/admin/shifts', permission: 'shifts:view' },
  { label: 'Site Briefs', to: '/admin/site-briefs', permission: 'site-briefs:view' },
  { label: 'Shift Reports', to: '/admin/shift-reports', permission: 'reports:view' },
  { label: 'Incidents', to: '/admin/incidents', permission: 'incidents:view' },
  { label: 'Verification', to: '/admin/verification', permission: 'verification:view' },
  { label: 'Guards', to: '/admin/guards', permission: 'guards:view' },
  { label: 'Clients', to: '/admin/clients', permission: 'clients:view' },
  { label: 'Services', to: '/admin/services', permission: 'services:view' },
  { label: 'Payments', to: '/admin/payments', permission: 'payments:view' },
  { label: 'Payouts', to: '/admin/payouts', permission: 'payouts:view' },
  { label: 'Complaints', to: '/admin/complaints', permission: 'support:view' },
  { label: 'Reports', to: '/admin/reports', permission: 'analytics:view' },
  { label: 'Notifications', to: '/admin/notifications', permission: 'notifications:view' },
  { label: 'Content', to: '/admin/content', permission: 'content:view' },
  { label: 'Team', to: '/admin/team', permission: 'team:view' },
  { label: 'Roles', to: '/admin/roles', permission: 'roles:configure' },
  { label: 'Settings', to: '/admin/settings', permission: 'settings:configure' },
  { label: 'Audit Logs', to: '/admin/audit-logs', permission: 'audit-logs:view' },
]

function AdminLayout() {
  const role = useAuthStore((s) => s.user?.role)
  return (
    <RequireAuth roles={['admin', 'super_admin']}>
      <DashboardShell title={role === 'super_admin' ? 'Super Admin Workspace' : 'Administration'} nav={nav} />
    </RequireAuth>
  )
}
