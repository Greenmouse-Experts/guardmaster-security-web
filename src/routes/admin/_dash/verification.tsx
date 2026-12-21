import { createFileRoute } from '@tanstack/react-router'
import { useListClients, useListGuards } from '#/api/admin/people/hooks'
import { PageHeading } from '#/components/dashboard-shell'
import { StatusBadge } from '#/components/scaffold'
import { DataTable, fmtDate } from '#/components/admin-ui'

export const Route = createFileRoute('/admin/_dash/verification')({ component: VerificationQueuePage })

function VerificationQueuePage() {
  const guards = useListGuards({ page: 1, limit: 20, verificationStatus: 'PROFILE_UNDER_REVIEW' })
  const clients = useListClients({ page: 1, limit: 20, verificationStatus: 'PROFILE_UNDER_REVIEW' })

  return (
    <>
      <PageHeading title="Verification Queue">
        Guard and client profiles awaiting review. Open a record to record licence/KYB checks and save the verification decision.
      </PageHeading>

      <section className="mt-2">
        <h2 className="mb-3 text-lg font-semibold">Guards under review</h2>
        <DataTable
          columns={[
            { key: 'fullLegalName', label: 'Guard' },
            { key: 'guardType', label: 'Type' },
            { key: 'city', label: 'City' },
            {
              key: 'verificationStatus',
              label: 'Verification',
              render: (r) => <StatusBadge domain="guardVerification" value={String(r.verificationStatus ?? '')} />,
            },
            { key: 'createdAt', label: 'Submitted', render: (r) => fmtDate(r.createdAt) },
          ]}
          rows={guards.data?.items as Array<Record<string, unknown>> | undefined}
          isLoading={guards.isLoading}
          isError={guards.isError}
          error={guards.error}
          onRetry={() => guards.refetch()}
          emptyMessage="No guards are currently under review."
          rowHref={(r) => `/admin/guards/${String(r.id ?? r.guardProfileId)}`}
        />
      </section>

      <section className="mt-8">
        <h2 className="mb-3 text-lg font-semibold">Clients under review</h2>
        <DataTable
          columns={[
            { key: 'contactName', label: 'Client' },
            { key: 'clientType', label: 'Type' },
            { key: 'email', label: 'Email' },
            {
              key: 'verificationStatus',
              label: 'Verification',
              render: (r) => <StatusBadge domain="guardVerification" value={String(r.verificationStatus ?? '')} />,
            },
            { key: 'createdAt', label: 'Submitted', render: (r) => fmtDate(r.createdAt) },
          ]}
          rows={clients.data?.items as Array<Record<string, unknown>> | undefined}
          isLoading={clients.isLoading}
          isError={clients.isError}
          error={clients.error}
          onRetry={() => clients.refetch()}
          emptyMessage="No clients are currently under review."
          rowHref={(r) => `/admin/clients/${String(r.clientProfileId ?? r.id)}`}
        />
      </section>
    </>
  )
}
