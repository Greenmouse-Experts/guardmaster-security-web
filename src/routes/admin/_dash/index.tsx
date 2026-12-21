import { Link, createFileRoute } from '@tanstack/react-router'
import { useGetDashboardSummary, useListAlerts } from '#/api/admin/core/hooks'
import { extractMessage } from '#/api/extract-message'
import { PageHeading, StatCards } from '#/components/dashboard-shell'
import { money } from '#/components/admin-ui'

export const Route = createFileRoute('/admin/_dash/')({ component: AdminDashboard })

interface Summary {
  guards: { total: number; verified: number; unverified: number; internal: number; marketplace: number }
  clients: { total: number; organisation: number; individual: number }
  operations: { pendingRequests: number; confirmedBookings: number; activeShifts: number; openIncidents: number; openAlerts: number }
  finance: { totalSucceededPaymentsCents: number; totalClientServiceChargeRevenueCents: number; pendingGuardPayoutsCents: number }
}

function AdminDashboard() {
  const summary = useGetDashboardSummary()
  const alerts = useListAlerts({ page: 1, limit: 5, status: 'OPEN' })
  const data = summary.data as unknown as Summary | undefined

  if (summary.isLoading) {
    return (
      <>
        <PageHeading title="Operations Dashboard">Loading summary…</PageHeading>
        <div className="animate-pulse text-sm text-neutral-500">Loading…</div>
      </>
    )
  }
  if (summary.isError) {
    return (
      <>
        <PageHeading title="Operations Dashboard" />
        <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-sm" role="alert">
          <p className="font-medium text-red-800">Could not load the dashboard summary.</p>
          <p className="mt-1 text-red-700">{extractMessage(summary.error).message}</p>
          <button onClick={() => summary.refetch()} className="mt-3 rounded border px-3 py-1.5 font-medium">Retry</button>
        </div>
      </>
    )
  }

  const g = data?.guards
  const c = data?.clients
  const o = data?.operations
  const f = data?.finance

  return (
    <>
      <PageHeading title="Operations Dashboard">
        Guard, client, request and assignment statistics with operational queues.
      </PageHeading>
      <StatCards
        items={[
          { label: 'Registered guards', value: String(g?.total ?? '—') },
          { label: 'Verified guards', value: String(g?.verified ?? '—') },
          { label: 'Unverified guards', value: String(g?.unverified ?? '—') },
          { label: 'Internal guards', value: String(g?.internal ?? '—') },
          { label: 'Marketplace guards', value: String(g?.marketplace ?? '—') },
          { label: 'Individual clients', value: String(c?.individual ?? '—') },
          { label: 'Organisation clients', value: String(c?.organisation ?? '—') },
          { label: 'Pending requests', value: String(o?.pendingRequests ?? '—') },
        ]}
      />
      <div className="mt-6">
        <StatCards
          items={[
            { label: 'Confirmed bookings', value: String(o?.confirmedBookings ?? '—') },
            { label: 'Active shifts', value: String(o?.activeShifts ?? '—') },
            { label: 'Open incidents', value: String(o?.openIncidents ?? '—') },
            { label: 'Open alerts', value: String(o?.openAlerts ?? '—') },
            { label: 'Payments succeeded (total)', value: money(f?.totalSucceededPaymentsCents) },
            { label: 'Client service-charge revenue', value: money(f?.totalClientServiceChargeRevenueCents) },
            { label: 'Pending guard payouts', value: money(f?.pendingGuardPayoutsCents) },
          ]}
        />
      </div>

      <section className="mt-6 rounded-lg border bg-white p-5">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Operational queues</h2>
          <Link to="/admin/notifications" search={{ page: 1, limit: 20 }} className="text-sm underline">All notifications &amp; alerts</Link>
        </div>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-neutral-700">
          <li>
            <Link to="/admin/requests" search={{ page: 1, limit: 20, status: 'PENDING_ADMIN_REVIEW' }} className="underline">
              {o?.pendingRequests ?? '—'} requests pending administrative review
            </Link>
          </li>
          <li>
            <Link to="/admin/verification" className="underline">
              {g?.unverified ?? '—'} guards awaiting verification
            </Link>
          </li>
          <li>
            <Link to="/admin/incidents" search={{ page: 1, limit: 20 }} className="underline">
              {o?.openIncidents ?? '—'} open incidents
            </Link>
          </li>
          <li>
            <Link to="/admin/shifts" search={{ page: 1, limit: 20 }} className="underline">
              Shift coverage &amp; replacements ({o?.activeShifts ?? '—'} active shifts)
            </Link>
          </li>
        </ul>
        {(alerts.data?.items?.length ?? 0) > 0 && (
          <>
            <h3 className="mt-5 font-medium">Latest open alerts</h3>
            <ul className="mt-2 space-y-2 text-sm">
              {(alerts.data?.items ?? []).map((a) => (
                <li key={String(a.id)} className="rounded border p-3">
                  <span className="font-medium">{String(a.title ?? '')}</span>{' '}
                  <span className="text-neutral-500">({String(a.severity ?? '')} · {String(a.status ?? '')})</span>
                  {typeof a.message === 'string' && <p className="mt-1 text-neutral-600">{a.message}</p>}
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </>
  )
}
