import { createFileRoute } from '@tanstack/react-router'
import { ComingSoon } from '#/components/dashboard-shell'

export const Route = createFileRoute('/admin/_dash/requests')({
  component: () => <ComingSoon title="Requests" note="Review, approve, assign or dispatch client requests." />,
})
