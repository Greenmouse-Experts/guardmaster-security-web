import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/admin/_dash/quotes/')({
  component: () => (
    <ScaffoldPage
      title="Quote Management"
      description="Draft, review, issue and revise quotes; track client responses. Pricing rules are confirmed by Guardmaster — no amounts are invented here."
      columns={["Quote", "Request", "Client", "Status", "Validity"]}
    />
  ),
})
