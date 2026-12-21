import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/client/')({
  component: () => (
    <ScaffoldPage
      title="Client Dashboard"
      description="Your requests, quotes awaiting action, upcoming shifts and support shortcuts."
      cards={[
        { label: 'Open requests' },
        { label: 'Quotes awaiting action' },
        { label: 'Confirmed bookings' },
        { label: 'Upcoming shifts' },
      ]}
      columns={['Reference', 'Service', 'Status', 'Updated']}
    >
      <ul className="mb-6 list-disc space-y-1 pl-5 text-sm text-neutral-700">
        <li>Recent requests and current request status</li>
        <li>Quote actions requiring attention</li>
        <li>Upcoming shifts and permitted assigned-guard information</li>
        <li>Recently released reports, invoices and payment activity</li>
      </ul>
    </ScaffoldPage>
  ),
})
