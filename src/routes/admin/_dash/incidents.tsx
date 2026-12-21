import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/admin/_dash/incidents')({
  component: () => (
    <ScaffoldPage
      title="Incidents"
      description="Triage incident notifications, assign an owner, record follow-up and close with an audit trail."
      columns={["Incident", "Site", "Severity", "Owner", "Status"]}
    />
  ),
})
