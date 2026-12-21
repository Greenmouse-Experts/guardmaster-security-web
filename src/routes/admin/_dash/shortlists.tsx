import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/admin/_dash/shortlists')({
  component: () => (
    <ScaffoldPage
      title="Guard Shortlists"
      description="Match eligible guards to approved requests and prepare the curated shortlist a client may express a preference from. Final assignment remains with Guardmaster."
      columns={["Request", "Eligible guards", "Shortlist status", "Updated"]}
    />
  ),
})
