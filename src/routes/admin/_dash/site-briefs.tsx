import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/admin/_dash/site-briefs')({
  component: () => (
    <ScaffoldPage
      title="Site Briefs"
      description="Review brief completeness and manage restricted assignment instructions. Keys, badges and access codes stay restricted to assigned, authorised users."
      columns={["Brief", "Booking", "Completeness", "Status"]}
    />
  ),
})
