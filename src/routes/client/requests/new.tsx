import { createFileRoute } from '@tanstack/react-router'
import { ComingSoon } from '#/components/dashboard-shell'

export const Route = createFileRoute('/client/requests/new')({
  component: () => <ComingSoon title="New Request" note="Submit a security service request." />,
})
