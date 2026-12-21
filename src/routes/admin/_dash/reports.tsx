import { createFileRoute } from '@tanstack/react-router'
import { ComingSoon } from '#/components/dashboard-shell'

export const Route = createFileRoute('/admin/_dash/reports')({
  component: () => <ComingSoon title="Reports" note="Operational and financial reporting." />,
})
