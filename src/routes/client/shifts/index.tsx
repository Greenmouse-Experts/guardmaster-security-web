import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/client/shifts/')({
  component: () => (
    <ScaffoldPage
      title="Shifts"
      description="Upcoming and past shifts for your confirmed bookings."
      columns={["Date", "Site", "Guard (where permitted)", "Status"]}
    />
  ),
})
