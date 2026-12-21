import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/guard/notifications')({
  component: () => (
    <ScaffoldPage
      title="Notifications"
      description="Registration, verification, offer, shift, report and payout notifications with read/unread state."
      columns={["Notification", "Type", "Read status", "Received"]}
    />
  ),
})
