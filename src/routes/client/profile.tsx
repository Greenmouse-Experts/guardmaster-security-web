import { createFileRoute } from '@tanstack/react-router'
import { ComingSoon } from '#/components/dashboard-shell'

export const Route = createFileRoute('/client/profile')({
  component: () => <ComingSoon title="Profile" note="Account and organisation details." />,
})
