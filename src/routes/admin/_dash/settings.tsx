import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/admin/_dash/settings')({
  component: () => (
    <ScaffoldPage
      title="Platform Settings"
      description="Booking, notification, cancellation/refund and financial configuration. Unconfirmed policies (spec §13) stay unset until Guardmaster approves them."
      columns={["Setting group", "Status"]}
    />
  ),
})
