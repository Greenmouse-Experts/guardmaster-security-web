import { useState, type FormEvent } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import {
  useCreateStaff,
  useGetRbacRoles,
  useListStaff,
  useUpdateStaffByUserId,
  useUpdateStaffByUserIdStatus,
} from '#/api/admin/people/hooks'
import { PageHeading } from '#/components/dashboard-shell'
import { StatusBadge } from '#/components/scaffold'
import { DataTable, adminInputCls, adminLabelCls, fmtDate, fmtVal, toastError, toastOk } from '#/components/admin-ui'

export const Route = createFileRoute('/admin/_dash/team')({ component: AdminTeamPage })

type Row = Record<string, unknown>
const splitCsv = (v: string) => v.split(',').map((s) => s.trim()).filter(Boolean)

function AdminTeamPage() {
  const staff = useListStaff()
  const roles = useGetRbacRoles()
  const createStaff = useCreateStaff()
  const updateStaff = useUpdateStaffByUserId()
  const updateStatus = useUpdateStaffByUserIdStatus()
  const [selected, setSelected] = useState<Row | null>(null)
  const [createForm, setCreateForm] = useState<Record<string, string>>({})
  const [editForm, setEditForm] = useState<Record<string, string>>({})

  const roleOptions = (roles.data?.items ?? []) as Row[]
  const setCreate = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setCreateForm((v) => ({ ...v, [k]: e.target.value }))
  const setEdit = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setEditForm((v) => ({ ...v, [k]: e.target.value }))

  async function onCreate(e: FormEvent) {
    e.preventDefault()
    try {
      const res = await createStaff.mutateAsync({
        body: {
          email: createForm.email ?? '',
          fullName: createForm.fullName ?? '',
          password: createForm.password ?? '',
          jobTitle: createForm.jobTitle || undefined,
          roleId: createForm.roleId || undefined,
          extraPermissions: splitCsv(createForm.extraPermissions ?? ''),
        },
      })
      toastOk(res, 'Staff account created.')
      staff.refetch()
    } catch (err) {
      toastError(err, 'Could not create the staff account (Super Admin only).')
    }
  }

  async function onUpdate(e: FormEvent) {
    e.preventDefault()
    if (!selected) return
    try {
      const res = await updateStaff.mutateAsync({
        userId: String(selected.id),
        body: {
          fullName: editForm.fullName || undefined,
          jobTitle: editForm.jobTitle || undefined,
          roleId: editForm.roleId || undefined,
          extraPermissions: editForm.extraPermissions ? splitCsv(editForm.extraPermissions) : undefined,
          revokedPermissions: editForm.revokedPermissions ? splitCsv(editForm.revokedPermissions) : undefined,
        },
      })
      toastOk(res, 'Staff account updated.')
      staff.refetch()
    } catch (err) {
      toastError(err, 'Could not update the staff account.')
    }
  }

  async function onStatus(row: Row, status: string) {
    try {
      const res = await updateStatus.mutateAsync({ userId: String(row.id), body: { status } })
      toastOk(res, `Account ${status.toLowerCase()}.`)
      staff.refetch()
    } catch (err) {
      toastError(err, 'Could not update the account status.')
    }
  }

  return (
    <>
      <PageHeading title="Admin Users">
        Create, edit and enable/disable administrative accounts. Access revocation is audited. Creating staff
        requires the Super Admin role.
      </PageHeading>

      <DataTable
        columns={[
          { key: 'fullName', label: 'Name' },
          { key: 'email', label: 'Email' },
          { key: 'role', label: 'Role', render: (r) => fmtVal(r.roleName ?? r.role) },
          { key: 'jobTitle', label: 'Job title' },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge domain="guardAccount" value={String(r.status ?? '')} /> },
          { key: 'lastLoginAt', label: 'Last login', render: (r) => fmtDate(r.lastLoginAt) },
          {
            key: '__actions',
            label: '',
            render: (r) => (
              <span className="flex gap-2">
                <button className="underline" onClick={() => onStatus(r, 'ACTIVE')}>Activate</button>
                <button className="underline" onClick={() => onStatus(r, 'SUSPENDED')}>Suspend</button>
                <button className="underline" onClick={() => onStatus(r, 'DEACTIVATED')}>Deactivate</button>
              </span>
            ),
          },
        ]}
        rows={staff.data?.items as Array<Record<string, unknown>> | undefined}
        isLoading={staff.isLoading}
        isError={staff.isError}
        error={staff.error}
        onRetry={() => staff.refetch()}
        emptyMessage="No staff accounts."
        selectedId={selected ? String(selected.id) : undefined}
        onSelect={(r) => {
          setSelected(r)
          setEditForm({
            fullName: String(r.fullName ?? ''),
            jobTitle: String(r.jobTitle ?? ''),
            roleId: String(r.roleId ?? ''),
            extraPermissions: Array.isArray(r.extraPermissions) ? (r.extraPermissions as string[]).join(', ') : '',
            revokedPermissions: Array.isArray(r.revokedPermissions) ? (r.revokedPermissions as string[]).join(', ') : '',
          })
        }}
      />

      {selected && (
        <section className="mt-6 rounded-lg border bg-white p-5">
          <h2 className="font-semibold">Edit — {String(selected.email ?? '')}</h2>
          <form onSubmit={onUpdate} className="mt-3 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="tm-name" className={adminLabelCls}>Full name</label>
              <input id="tm-name" value={editForm.fullName ?? ''} onChange={setEdit('fullName')} className={adminInputCls} />
            </div>
            <div>
              <label htmlFor="tm-job" className={adminLabelCls}>Job title</label>
              <input id="tm-job" value={editForm.jobTitle ?? ''} onChange={setEdit('jobTitle')} className={adminInputCls} />
            </div>
            <div>
              <label htmlFor="tm-role" className={adminLabelCls}>Role</label>
              <select id="tm-role" value={editForm.roleId ?? ''} onChange={setEdit('roleId')} className={adminInputCls}>
                <option value="">No assigned role</option>
                {roleOptions.map((role) => (
                  <option key={String(role.id)} value={String(role.id)}>{String(role.name)}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="tm-extra" className={adminLabelCls}>Extra permissions (comma-separated codes)</label>
              <input id="tm-extra" value={editForm.extraPermissions ?? ''} onChange={setEdit('extraPermissions')} className={adminInputCls} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="tm-revoked" className={adminLabelCls}>Revoked permissions (comma-separated codes)</label>
              <input id="tm-revoked" value={editForm.revokedPermissions ?? ''} onChange={setEdit('revokedPermissions')} className={adminInputCls} />
            </div>
            <div className="sm:col-span-2">
              <button type="submit" disabled={updateStaff.isPending} className="rounded-lg bg-black px-5 py-2.5 font-semibold text-white disabled:opacity-50">
                {updateStaff.isPending ? 'Saving…' : 'Save staff account'}
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="mt-8 max-w-3xl rounded-lg border bg-white p-5">
        <h2 className="font-semibold">Create staff account (Super Admin only)</h2>
        <form onSubmit={onCreate} className="mt-3 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cs-email" className={adminLabelCls}>Email *</label>
            <input id="cs-email" type="email" required value={createForm.email ?? ''} onChange={setCreate('email')} className={adminInputCls} />
          </div>
          <div>
            <label htmlFor="cs-name" className={adminLabelCls}>Full name *</label>
            <input id="cs-name" required value={createForm.fullName ?? ''} onChange={setCreate('fullName')} className={adminInputCls} />
          </div>
          <div>
            <label htmlFor="cs-pass" className={adminLabelCls}>Password *</label>
            <input id="cs-pass" type="password" required minLength={8} value={createForm.password ?? ''} onChange={setCreate('password')} className={adminInputCls} />
          </div>
          <div>
            <label htmlFor="cs-job" className={adminLabelCls}>Job title</label>
            <input id="cs-job" value={createForm.jobTitle ?? ''} onChange={setCreate('jobTitle')} className={adminInputCls} />
          </div>
          <div>
            <label htmlFor="cs-role" className={adminLabelCls}>Role</label>
            <select id="cs-role" value={createForm.roleId ?? ''} onChange={setCreate('roleId')} className={adminInputCls}>
              <option value="">No assigned role</option>
              {roleOptions.map((role) => (
                <option key={String(role.id)} value={String(role.id)}>{String(role.name)}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="cs-extra" className={adminLabelCls}>Extra permissions (comma-separated)</label>
            <input id="cs-extra" value={createForm.extraPermissions ?? ''} onChange={setCreate('extraPermissions')} className={adminInputCls} />
          </div>
          <div className="sm:col-span-2">
            <button type="submit" disabled={createStaff.isPending} className="rounded-lg bg-black px-5 py-2.5 font-semibold text-white disabled:opacity-50">
              {createStaff.isPending ? 'Creating…' : 'Create staff account'}
            </button>
          </div>
        </form>
      </section>
    </>
  )
}

