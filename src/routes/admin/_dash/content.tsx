import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/admin/_dash/content')({
  component: () => (
    <ScaffoldPage
      title="Content Management"
      description="Editable public content: service pages, blogs, FAQs and approved company information. Nothing unverified is published."
      columns={["Content", "Type", "Status", "Updated"]}
    />
  ),
})
