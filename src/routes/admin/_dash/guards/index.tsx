import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/admin/_dash/guards/')({
  component: () => (
    <ScaffoldPage
      title="Guards"
      description="Internal and marketplace guards with search and filters by type, verification and account status."
      columns={["Guard", "Type", "Verification", "Account", "Licence expiry"]}
    />
  ),
})
