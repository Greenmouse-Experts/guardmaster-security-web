import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/client/quotes/')({
  component: () => (
    <ScaffoldPage
      title="Quotes"
      description="Quotes sent by Guardmaster for your requests, with charges, scope breakdown and validity."
      columns={["Quote", "Request", "Status", "Validity", "Updated"]}
    />
  ),
})
