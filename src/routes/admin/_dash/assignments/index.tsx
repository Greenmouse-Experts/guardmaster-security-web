import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/admin/_dash/assignments/')({
  component: () => (
    <ScaffoldPage
      title="Assignments"
      description="Assign internal guards directly, dispatch approved work to eligible marketplace guards, monitor responses and reassign where needed."
      columns={["Assignment", "Guard", "Type", "Status", "Schedule"]}
    />
  ),
})
