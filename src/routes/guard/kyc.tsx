import { createFileRoute } from '@tanstack/react-router'
import { ComingSoon } from '#/components/dashboard-shell'

export const Route = createFileRoute('/guard/kyc')({
  component: () => <ComingSoon title="KYC & Documents" note="Upload and track verification documents." />,
})
