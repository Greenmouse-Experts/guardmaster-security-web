import { useState, type FormEvent } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { useGetReportsFinancial, useGetReportsOperational } from '#/api/admin/core/hooks'
import { extractMessage } from '#/api/extract-message'
import { PageHeading } from '#/components/dashboard-shell'
import { JsonSection, adminInputCls, adminLabelCls } from '#/components/admin-ui'

export const Route = createFileRoute('/admin/_dash/reports')({
  validateSearch: (s: Record<string, unknown>): { from?: string; to?: string } => ({
    from: typeof s.from === 'string' && s.from ? s.from : undefined,
    to: typeof s.to === 'string' && s.to ? s.to : undefined,
  }),
  component: AdminReportsPage,
})

function AdminReportsPage() {
  const search = Route.useSearch()
  const navigate = Route.useNavigate()
  const [from, setFrom] = useState(search.from ?? '')
  const [to, setTo] = useState(search.to ?? '')
  const operational = useGetReportsOperational({ from: search.from, to: search.to })
  const financial = useGetReportsFinancial({ from: search.from, to: search.to })

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    navigate({ search: { from: from || undefined, to: to || undefined }, replace: true })
  }

  return (
    <>
      <PageHeading title="Reports & Analytics">
        Operational analytics (quote conversion, shift completion, reassignments, shift reports, incidents, licence
        compliance) and financial revenue reporting. Exports appear only where the API and your permissions allow.
      </PageHeading>
      <form onSubmit={onSubmit} className="mb-6 flex max-w-xl items-end gap-3">
        <div className="flex-1">
          <label htmlFor="rep-from" className={adminLabelCls}>From</label>
          <input id="rep-from" type="date" value={from} onChange={(e) => setFrom(e.target.value)} className={adminInputCls} />
        </div>
        <div className="flex-1">
          <label htmlFor="rep-to" className={adminLabelCls}>To</label>
          <input id="rep-to" type="date" value={to} onChange={(e) => setTo(e.target.value)} className={adminInputCls} />
        </div>
        <button type="submit" className="rounded-lg bg-black px-5 py-2.5 font-semibold text-white">Apply</button>
      </form>

      {operational.isLoading ? (
        <p className="text-sm text-neutral-500" role="status">Loading operational report…</p>
      ) : operational.isError ? (
        <p className="text-sm text-red-700" role="alert">{extractMessage(operational.error).message}</p>
      ) : (
        <JsonSection title="Operational report" value={operational.data} />
      )}

      <div className="mt-6">
        {financial.isLoading ? (
          <p className="text-sm text-neutral-500" role="status">Loading financial report…</p>
        ) : financial.isError ? (
          <p className="text-sm text-red-700" role="alert">{extractMessage(financial.error).message}</p>
        ) : (
          <JsonSection title="Financial report (payments, service-charge vs commission revenue, earnings, payouts, refunds)" value={financial.data} />
        )}
      </div>
    </>
  )
}
