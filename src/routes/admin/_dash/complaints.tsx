import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/admin/_dash/complaints')({
  component: () => (
    <ScaffoldPage
      title="Complaints and Support"
      description="Review and manage client complaints and support requests."
      columns={["Reference", "Client", "Topic", "Status", "Updated"]}
    />
  ),
})
