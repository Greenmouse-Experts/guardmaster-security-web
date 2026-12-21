import { createFileRoute } from '@tanstack/react-router'
import { ComingSoon } from '#/components/dashboard-shell'

export const Route = createFileRoute('/admin/_dash/guards')({
  component: () => <ComingSoon title="Guards" note="Internal and marketplace guards, KYC and verification." />,
})
