import { useState, type FormEvent } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import {
  useListAlerts,
  useListNotificationTemplates,
  useSetNotificationTemplatesByEventKey,
  useUpdateAlertsByAlertIdStatus,
} from '#/api/admin/core/hooks'
import { useCreateReadAll, useList as useOwnNotifications, useUpdateByNotificationIdRead } from '#/api/notifications/hooks'
import { PageHeading } from '#/components/dashboard-shell'
import { StatusBadge } from '#/components/scaffold'
import {
  DataTable,
  ListControls,
  adminInputCls,
  adminLabelCls,
  fmtDate,
  toastError,
  toastOk,
  validateListSearch,
} from '#/components/admin-ui'

export const Route = createFileRoute('/admin/_dash/notifications')({
  validateSearch: validateListSearch,
  component: AdminNotificationsPage,
})

function AdminNotificationsPage() {
  const search = Route.useSearch()
  const navigate = Route.useNavigate()
  const own = useOwnNotifications({ page: search.page, limit: search.limit })
  const alerts = useListAlerts({ page: search.page, limit: search.limit, status: search.status })
  const templates = useListNotificationTemplates()
  const markRead = useUpdateByNotificationIdRead()
  const markAllRead = useCreateReadAll()
  const alertStatus = useUpdateAlertsByAlertIdStatus()
  const upsertTemplate = useSetNotificationTemplatesByEventKey()
  const [tpl, setTpl] = useState<Record<string, string>>({ channel: 'EMAIL', isActive: 'true' })

  const update = (patch: Partial<typeof search>) =>
    navigate({ search: (prev) => ({ ...prev, ...patch, page: patch.page ?? 1 }), replace: true })
  const setTplField = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setTpl((v) => ({ ...v, [k]: e.target.value }))

  async function onSaveTemplate(e: FormEvent) {
    e.preventDefault()
    try {
      const res = await upsertTemplate.mutateAsync({
        eventKey: tpl.eventKey ?? '',
        body: {
          channel: tpl.channel ?? 'EMAIL',
          subjectTemplate: tpl.subjectTemplate || undefined,
          bodyTemplate: tpl.bodyTemplate || undefined,
          isActive: tpl.isActive === 'true',
        },
      })
      toastOk(res, 'Notification template saved.')
      templates.refetch()
    } catch (err) {
      toastError(err, 'Could not save the template.')
    }
  }

  return (
    <>
      <PageHeading title="Notifications">
        Your in-app notifications, permission-scoped operational alerts, and email/SMS templates.
      </PageHeading>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold">My notifications</h2>
          <button
            onClick={async () => {
              try {
                const res = await markAllRead.mutateAsync(undefined as never)
                toastOk(res, 'All notifications marked read.')
                own.refetch()
              } catch (err) {
                toastError(err, 'Could not mark all read.')
              }
            }}
            disabled={markAllRead.isPending}
            className="rounded border px-3 py-1.5 text-sm font-medium disabled:opacity-50"
          >
            Mark all read
          </button>
        </div>
        <DataTable
          columns={[
            { key: 'title', label: 'Title' },
            { key: 'type', label: 'Type' },
            {
              key: 'readAt',
              label: 'Read state',
              render: (r) => <StatusBadge domain="notification" value={r.readAt ? 'read' : 'unread'} />,
            },
            { key: 'createdAt', label: 'Received', render: (r) => fmtDate(r.createdAt) },
            {
              key: '__actions',
              label: '',
              render: (r) =>
                r.readAt ? null : (
                  <button
                    className="underline"
                    onClick={async () => {
                      try {
                        await markRead.mutateAsync({ notificationId: String(r.id) })
                        own.refetch()
                      } catch (err) {
                        toastError(err, 'Could not mark as read.')
                      }
                    }}
                  >
                    Mark read
                  </button>
                ),
            },
          ]}
          rows={own.data?.items as Array<Record<string, unknown>> | undefined}
          isLoading={own.isLoading}
          isError={own.isError}
          error={own.error}
          onRetry={() => own.refetch()}
          emptyMessage="No notifications."
        />
      </section>

      <section className="mt-10">
        <h2 className="mb-3 text-lg font-semibold">Operational alerts</h2>
        <ListControls
          status={search.status}
          onStatus={(s) => update({ status: s || undefined })}
          statusOptions={[
            { value: 'OPEN', label: 'Open' },
            { value: 'ACKNOWLEDGED', label: 'Acknowledged' },
            { value: 'RESOLVED', label: 'Resolved' },
          ]}
        />
        <DataTable
          columns={[
            { key: 'title', label: 'Alert' },
            { key: 'severity', label: 'Severity', render: (r) => <StatusBadge domain="incident" value={String(r.severity ?? '')} /> },
            { key: 'status', label: 'Status', render: (r) => <StatusBadge domain="incident" value={String(r.status ?? '')} /> },
            { key: 'createdAt', label: 'Created', render: (r) => fmtDate(r.createdAt) },
            {
              key: '__actions',
              label: '',
              render: (r) => (
                <span className="flex gap-2">
                  <button
                    className="underline"
                    onClick={async () => {
                      try {
                        const res = await alertStatus.mutateAsync({ alertId: String(r.id), body: { status: 'ACKNOWLEDGED' } })
                        toastOk(res, 'Alert acknowledged.')
                        alerts.refetch()
                      } catch (err) {
                        toastError(err, 'Could not acknowledge the alert.')
                      }
                    }}
                  >
                    Acknowledge
                  </button>
                  <button
                    className="underline"
                    onClick={async () => {
                      try {
                        const res = await alertStatus.mutateAsync({ alertId: String(r.id), body: { status: 'RESOLVED' } })
                        toastOk(res, 'Alert resolved.')
                        alerts.refetch()
                      } catch (err) {
                        toastError(err, 'Could not resolve the alert.')
                      }
                    }}
                  >
                    Resolve
                  </button>
                </span>
              ),
            },
          ]}
          rows={alerts.data?.items as Array<Record<string, unknown>> | undefined}
          isLoading={alerts.isLoading}
          isError={alerts.isError}
          error={alerts.error}
          onRetry={() => alerts.refetch()}
          emptyMessage="No alerts match these filters."
        />
      </section>

      <section className="mt-10">
        <h2 className="mb-3 text-lg font-semibold">Notification templates</h2>
        <DataTable
          columns={[
            { key: 'eventKey', label: 'Event key' },
            { key: 'channel', label: 'Channel' },
            { key: 'subjectTemplate', label: 'Subject' },
            { key: 'isActive', label: 'Active' },
          ]}
          rows={templates.data?.items as Array<Record<string, unknown>> | undefined}
          isLoading={templates.isLoading}
          isError={templates.isError}
          error={templates.error}
          onRetry={() => templates.refetch()}
          emptyMessage="No templates configured yet."
        />
        <form onSubmit={onSaveTemplate} className="mt-6 grid max-w-3xl gap-4 rounded-lg border bg-white p-5 sm:grid-cols-2">
          <div>
            <label htmlFor="nt-key" className={adminLabelCls}>Event key *</label>
            <input id="nt-key" required value={tpl.eventKey ?? ''} onChange={setTplField('eventKey')} className={adminInputCls} placeholder="e.g. QUOTE_SENT" />
          </div>
          <div>
            <label htmlFor="nt-channel" className={adminLabelCls}>Channel</label>
            <select id="nt-channel" value={tpl.channel ?? 'EMAIL'} onChange={setTplField('channel')} className={adminInputCls}>
              <option value="EMAIL">Email</option>
              <option value="SMS">SMS</option>
            </select>
          </div>
          <div>
            <label htmlFor="nt-subject" className={adminLabelCls}>Subject template</label>
            <input id="nt-subject" value={tpl.subjectTemplate ?? ''} onChange={setTplField('subjectTemplate')} className={adminInputCls} />
          </div>
          <div>
            <label htmlFor="nt-active" className={adminLabelCls}>Active</label>
            <select id="nt-active" value={tpl.isActive ?? 'true'} onChange={setTplField('isActive')} className={adminInputCls}>
              <option value="true">Yes</option>
              <option value="false">No</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="nt-body" className={adminLabelCls}>Body template</label>
            <textarea id="nt-body" value={tpl.bodyTemplate ?? ''} onChange={setTplField('bodyTemplate')} className={adminInputCls} rows={3} />
          </div>
          <div className="sm:col-span-2">
            <button type="submit" disabled={upsertTemplate.isPending} className="rounded-lg bg-black px-5 py-2.5 font-semibold text-white disabled:opacity-50">
              {upsertTemplate.isPending ? 'Saving…' : 'Create / update template'}
            </button>
          </div>
        </form>
      </section>
    </>
  )
}
