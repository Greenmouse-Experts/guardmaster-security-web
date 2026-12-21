import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/guard/reports/')({
  component: () => (
    <ScaffoldPage
      title="Report History"
      description="Submitted shift reports and their review status."
      columns={["Report", "Shift date", "Submitted", "Status"]}
    />
  ),
})
