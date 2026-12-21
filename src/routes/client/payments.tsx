import { createFileRoute } from '@tanstack/react-router'
import { ComingSoon } from '#/components/dashboard-shell'

export const Route = createFileRoute('/client/payments')({
  component: () => <ComingSoon title="Payments" note="Invoices and payment history." />,
})
