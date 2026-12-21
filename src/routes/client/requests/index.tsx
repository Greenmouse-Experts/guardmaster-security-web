import { createFileRoute } from '@tanstack/react-router'
import { ComingSoon } from '#/components/dashboard-shell'

export const Route = createFileRoute('/client/requests/')({
  component: () => <ComingSoon title="My Requests" note="Status tracking for submitted requests." />,
})
