import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/admin/_dash/notifications')({
  component: () => (
    <ScaffoldPage
      title="Notification Centre"
      description="Operational alerts and user notification visibility."
      columns={["Notification", "Audience", "Type", "Status"]}
    />
  ),
})
