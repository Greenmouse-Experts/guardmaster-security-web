import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/guard/profile')({
  component: () => (
    <ScaffoldPage
      title="Profile"
      description="Personal and professional profile, licences, certifications, languages and selected services."
      emptyMessage="Profile sections will be editable when the guard API is connected."
      columns={["Section", "Status"]}
    />
  ),
})
