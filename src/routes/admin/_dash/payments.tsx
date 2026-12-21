import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/admin/_dash/payments')({
  component: () => (
    <ScaffoldPage
      title="Transactions"
      description="Successful, pending, failed and refunded payments with search and filters."
      columns={["Transaction", "Client", "Amount", "Status", "Date"]}
    />
  ),
})
