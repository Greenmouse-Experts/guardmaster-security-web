import { createFileRoute } from '@tanstack/react-router'
import { PageHeading, StatCards } from '#/components/dashboard-shell'

export const Route = createFileRoute('/guard/')({
  component: () => (
    <>
      <PageHeading title="Guard Dashboard">Assignments, earnings and verification status.</PageHeading>
      <StatCards items={['New dispatches', 'Active assignments', 'Earnings this month', 'KYC status']} />
    </>
  ),
})
