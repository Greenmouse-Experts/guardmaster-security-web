import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/admin/_dash/payouts')({
  component: () => (
    <ScaffoldPage
      title="Guard Payouts"
      description="Payout records and statuses for marketplace guard earnings."
      columns={["Payout", "Guard", "Amount", "Status", "Date"]}
    />
  ),
})
