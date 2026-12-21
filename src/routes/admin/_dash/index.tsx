import { createFileRoute } from '@tanstack/react-router'
import { PageHeading, StatCards } from '#/components/dashboard-shell'

export const Route = createFileRoute('/admin/_dash/')({
  component: () => (
    <>
      <PageHeading title="Administrative Dashboard">Requests, guards and operations at a glance.</PageHeading>
      <StatCards items={['Pending requests', 'Active assignments', 'Guards awaiting KYC', 'Revenue this month']} />
    </>
  ),
})
