import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/client/requests/')({
  component: () => (
    <ScaffoldPage
      title="My Requests"
      description="Submitted service requests and their administrative review status."
      cards={[{"label": "Open requests"}, {"label": "Pending review"}, {"label": "Approved"}, {"label": "Rejected"}]}
      columns={["Reference", "Service", "Status", "Submitted"]}
    />
  ),
})
