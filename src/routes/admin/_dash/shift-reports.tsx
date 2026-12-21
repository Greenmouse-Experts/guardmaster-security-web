import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/admin/_dash/shift-reports')({
  component: () => (
    <ScaffoldPage
      title="Shift Report Review"
      description="Review submitted reports, request clarification or mark reviewed. Clients only see reports after release."
      columns={["Report", "Guard", "Shift date", "Status"]}
    />
  ),
})
