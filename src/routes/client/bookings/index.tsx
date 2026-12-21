import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/client/bookings/')({
  component: () => (
    <ScaffoldPage
      title="Bookings"
      description="Confirmed and past bookings with approved scope and coverage."
      columns={["Booking", "Service", "Status", "Coverage"]}
    />
  ),
})
