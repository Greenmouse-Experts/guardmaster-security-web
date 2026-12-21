import { createFileRoute } from '@tanstack/react-router'
import { ComingSoon } from '#/components/dashboard-shell'

export const Route = createFileRoute('/guard/profile')({
  component: () => <ComingSoon title="Profile" note="Profile, services offered and availability." />,
})
