import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/client/reports/')({
  component: () => (
    <ScaffoldPage
      title="Shift Reports"
      description="Released shift reports and permitted incident updates for your bookings. Reports are visible only after Guardmaster release."
      columns={["Report", "Booking", "Shift date", "Status"]}
    />
  ),
})
