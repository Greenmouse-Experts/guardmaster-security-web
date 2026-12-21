import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/admin/_dash/audit-logs')({
  component: () => (
    <ScaffoldPage
      title="Audit Logs"
      description="Filter administrative and system activity by actor, action and date, including role and permission changes and high-risk record access."
      columns={["Time", "Actor", "Action", "Record"]}
    />
  ),
})
