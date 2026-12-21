import { createFileRoute } from '@tanstack/react-router'
import { ComingSoon } from '#/components/dashboard-shell'

export const Route = createFileRoute('/admin/_dash/payments')({
  component: () => <ComingSoon title="Payments" note="Transactions, commissions and payouts." />,
})
