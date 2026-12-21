import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/admin/_dash/clients/')({
  component: () => (
    <ScaffoldPage
      title="Clients"
      description="Individual and organisation client accounts with verification status."
      columns={["Client", "Type", "Verification", "Requests"]}
    />
  ),
})
