import { createFileRoute } from '@tanstack/react-router'
import { ComingSoon } from '#/components/dashboard-shell'

export const Route = createFileRoute('/guard/assignments')({
  component: () => <ComingSoon title="Assignments" note="Accept or decline dispatches and update service progress." />,
})
