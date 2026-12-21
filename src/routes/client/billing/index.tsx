import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/client/billing/')({
  component: () => (
    <ScaffoldPage
      title="Billing"
      description="Invoices, payment records and transaction history as provided by Guardmaster."
      columns={["Invoice", "Amount", "Status", "Issued"]}
    />
  ),
})
