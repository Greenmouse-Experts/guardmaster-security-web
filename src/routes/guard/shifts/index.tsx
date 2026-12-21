import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/guard/shifts/')({
  component: () => (
    <ScaffoldPage
      title="Shifts"
      description="Confirmed and upcoming shifts, active service and past shifts."
      columns={["Date", "Site", "Assignment", "Service status"]}
    />
  ),
})
