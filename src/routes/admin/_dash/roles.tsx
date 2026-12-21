import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/admin/_dash/roles')({
  component: () => (
    <ScaffoldPage
      title="Roles and Permissions"
      description="Permission-based administration (spec §2.2): configure roles by module and action (view/create/edit/approve/reject/assign/dispatch/reassign/export/configure). No fixed job-title hierarchy is assumed."
      columns={["Role", "Modules", "Actions", "Users"]}
    />
  ),
})
