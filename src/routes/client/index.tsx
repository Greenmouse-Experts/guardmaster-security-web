import { createFileRoute } from '@tanstack/react-router'
import { PageHeading, StatCards } from '#/components/dashboard-shell'

export const Route = createFileRoute('/client/')({
  component: () => (
    <>
      <PageHeading title="Client Dashboard">Track your security requests and assignments.</PageHeading>
      <StatCards items={['Open requests', 'Active assignments', 'Completed', 'Outstanding payments']} />
    </>
  ),
})
