import { createFileRoute } from '@tanstack/react-router'
import { RequireAuth } from '#/components/require-auth'
import { DashboardShell, type NavItem } from '#/components/dashboard-shell'
import { useAuthStore } from '#/stores/auth'

export const Route = createFileRoute('/admin/_dash')({ component: AdminLayout })

/**
 * Permission-aware admin navigation (spec §2.2). Permission keys are the backend's
 * real codes (probed 2026-12-21: `guards.read`, `requests.manage`, …). When a permissions list is present, items without their
 * permission are hidden (hiding is not access control; the backend enforces).
 * The Super Admin holds the full permission set and sees every module.
 */
const nav: NavItem[] = [
  { label: 'Overview', to: '/admin' },
  { label: 'Requests', to: '/admin/requests', permission: 'requests.manage' },
  { label: 'Quotes', to: '/admin/quotes', permission: 'quotes.manage' },
  { label: 'Shortlists', to: '/admin/shortlists', permission: 'requests.manage' },
  { label: 'Assignments', to: '/admin/assignments', permission: 'assignments.dispatch' },
  { label: 'Shifts', to: '/admin/shifts', permission: 'bookings.manage' },
  { label: 'Site Briefs', to: '/admin/site-briefs', permission: 'bookings.manage' },
  { label: 'Shift Reports', to: '/admin/shift-reports', permission: 'shift_reports.review' },
  { label: 'Incidents', to: '/admin/incidents', permission: 'incidents.manage' },
  { label: 'Verification', to: '/admin/verification', permission: ['guards.verify', 'clients.verify'] },
  { label: 'Guards', to: '/admin/guards', permission: 'guards.read' },
  { label: 'Clients', to: '/admin/clients', permission: 'clients.read' },
  { label: 'Services', to: '/admin/services', permission: 'services.manage' },
  { label: 'Payments', to: '/admin/payments', permission: 'finance.read' },
  { label: 'Payouts', to: '/admin/payouts', permission: 'finance.payouts.manage' },
  { label: 'Complaints', to: '/admin/complaints', permission: 'tickets.manage' },
  { label: 'Reports', to: '/admin/reports', permission: 'analytics.read' },
  { label: 'Notifications', to: '/admin/notifications' },
  { label: 'Content', to: '/admin/content', permission: 'cms.manage' },
  { label: 'Team', to: '/admin/team', permission: 'staff.manage' },
  { label: 'Roles', to: '/admin/roles', permission: 'staff.manage' },
  { label: 'Settings', to: '/admin/settings', permission: 'settings.manage' },
  { label: 'Audit Logs', to: '/admin/audit-logs', permission: 'audit.read' },
]

function AdminLayout() {
  const role = useAuthStore((s) => s.user?.role)
  return (
    <RequireAuth roles={['admin', 'super_admin']}>
      <DashboardShell title={role === 'super_admin' ? 'Super Admin Workspace' : 'Administration'} nav={nav} />
    </RequireAuth>
  )
}
