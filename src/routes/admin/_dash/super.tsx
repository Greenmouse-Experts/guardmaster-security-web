import { createFileRoute } from '@tanstack/react-router'
import { ComingSoon } from '#/components/dashboard-shell'

export const Route = createFileRoute('/admin/_dash/super')({
  component: () => <ComingSoon title="Super Admin" note="Admin users, permissions, platform configuration and audit logs." />,
})
