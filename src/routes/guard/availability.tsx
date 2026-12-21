import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/guard/availability')({
  component: () => (
    <ScaffoldPage
      title="Availability and Service Area"
      description="Available days and shifts, earliest start date, service areas and maximum travel distance."
      columns={["Preference", "Value"]}
    />
  ),
})
