import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/admin/_dash/reports')({
  component: () => (
    <ScaffoldPage
      title="Reports and Analytics"
      description="Operational, guard, client, quote, booking, incident and financial reports. Exports appear only where the API and your permissions allow."
      columns={["Report", "Scope", "Updated"]}
    />
  ),
})
