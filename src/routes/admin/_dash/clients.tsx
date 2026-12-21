import { createFileRoute } from '@tanstack/react-router'
import { ComingSoon } from '#/components/dashboard-shell'

export const Route = createFileRoute('/admin/_dash/clients')({
  component: () => <ComingSoon title="Clients" note="Individual and organisation client accounts." />,
})
