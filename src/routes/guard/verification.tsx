import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/guard/verification')({
  component: () => (
    <ScaffoldPage
      title="Verification Status"
      description="Licence details, verification outcome and next steps. Only verified, validly licensed, eligible and available guards receive dispatched offers."
      columns={["Check", "Status", "Next step"]}
    />
  ),
})
