import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/admin/_dash/')({
  component: () => (
    <ScaffoldPage
      title="Operations Dashboard"
      description="Guard, client, request and assignment statistics with operational queues."
      cards={[
        { label: 'Registered guards' },
        { label: 'Verified guards' },
        { label: 'Unverified guards' },
        { label: 'Individual clients' },
        { label: 'Organisation clients' },
        { label: 'Pending requests' },
        { label: 'Approved requests' },
        { label: 'Active assignments' },
      ]}
    >
      <section className="rounded-lg border bg-white p-5">
        <h2 className="font-semibold">Operational queues</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-neutral-700">
          <li>Pending guard and client verification</li>
          <li>New requests awaiting review; quotes awaiting preparation or client response</li>
          <li>Shortlist and assignment actions; declined or unfulfilled assignments needing replacement coverage</li>
          <li>Site briefs awaiting completion, shift reports awaiting review, incidents and complaints requiring action</li>
        </ul>
        <p className="mt-3 text-sm text-neutral-500">
          Super Admins also see transaction and revenue totals, pending payouts, recent administrative activity,
          platform alerts and shortcuts to team, permissions and settings.
        </p>
      </section>
    </ScaffoldPage>
  ),
})
