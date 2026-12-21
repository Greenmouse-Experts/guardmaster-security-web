import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/admin/_dash/requests/')({
  component: () => (
    <ScaffoldPage
      title="Request Queue"
      description="Search and filter client requests by status; open a request to review, edit where authorised, and approve or reject with a reason."
      columns={["Reference", "Client", "Service", "Status", "Submitted"]}
    />
  ),
})
