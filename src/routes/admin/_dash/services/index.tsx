import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/admin/_dash/services/')({
  component: () => (
    <ScaffoldPage
      title="Service Catalogue"
      description="Create, edit, publish and deactivate published security services. Deactivated services cannot be selected for new requests."
      columns={["Service", "Status", "Updated"]}
    />
  ),
})
