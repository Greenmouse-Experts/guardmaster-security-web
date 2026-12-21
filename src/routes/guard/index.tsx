import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/guard/')({
  component: () => (
    <ScaffoldPage
      title="Guard Dashboard"
      description="Verification and licence status, assignment offers, upcoming shifts and earnings."
      cards={[
        { label: 'Verification status' },
        { label: 'Licence expiry / renewal' },
        { label: 'New assignment offers' },
        { label: 'Upcoming shifts' },
        { label: 'Earnings summary' },
      ]}
      columns={['Offer / Shift', 'Site', 'Schedule', 'Status']}
    >
      <ul className="mb-6 list-disc space-y-1 pl-5 text-sm text-neutral-700">
        <li>Profile completion and review notices</li>
        <li>Assignment offers with response deadlines where provided by Guardmaster</li>
        <li>Approved site-brief access for assigned shifts</li>
        <li>Reports awaiting submission or review, and recent notifications</li>
      </ul>
    </ScaffoldPage>
  ),
})
