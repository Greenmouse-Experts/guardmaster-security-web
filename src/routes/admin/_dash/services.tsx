import { createFileRoute } from '@tanstack/react-router'
import { ComingSoon } from '#/components/dashboard-shell'

export const Route = createFileRoute('/admin/_dash/services')({
  component: () => <ComingSoon title="Services" note="Upload, publish and manage the service catalogue." />,
})
