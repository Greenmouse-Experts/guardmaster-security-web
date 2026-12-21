import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/admin/_dash/shifts')({
  component: () => (
    <ScaffoldPage
      title="Shift Operations"
      description="Shift schedule, coverage and replacement needs across confirmed bookings."
      columns={["Date", "Site", "Guard", "Coverage status"]}
    />
  ),
})
