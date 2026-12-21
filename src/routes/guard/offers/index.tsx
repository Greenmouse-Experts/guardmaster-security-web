import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/guard/offers/')({
  component: () => (
    <ScaffoldPage
      title="Assignment Offers"
      description="Dispatched opportunities Guardmaster has sent you, with response status. Declining is always allowed."
      columns={["Offer", "Site", "Schedule", "Response deadline", "Status"]}
    />
  ),
})
