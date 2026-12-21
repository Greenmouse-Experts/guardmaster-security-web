import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/admin/_dash/team')({
  component: () => (
    <ScaffoldPage
      title="Admin Users"
      description="Create, edit and enable/disable administrative accounts. Access revocation is audited."
      columns={["User", "Role", "Account status", "Last active"]}
    />
  ),
})
