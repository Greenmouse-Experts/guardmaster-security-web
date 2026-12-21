import { useState, type FormEvent } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import {
  useCreateRbacRoles,
  useGetRbacPermissions,
  useGetRbacRoles,
  useSetRbacRolesByRoleIdPermissions,
} from '#/api/admin/people/hooks'
import { PageHeading } from '#/components/dashboard-shell'
import { DataTable, adminInputCls, adminLabelCls, toastError, toastOk } from '#/components/admin-ui'

export const Route = createFileRoute('/admin/_dash/roles')({ component: AdminRolesPage })

type Row = Record<string, unknown>

function AdminRolesPage() {
  const roles = useGetRbacRoles()
  const permissions = useGetRbacPermissions()
  const createRole = useCreateRbacRoles()
  const setPermissions = useSetRbacRolesByRoleIdPermissions()
  const [selected, setSelected] = useState<Row | null>(null)
  const [selectedCodes, setSelectedCodes] = useState<string[]>([])
  const [form, setForm] = useState<Record<string, string>>({})
  const [createCodes, setCreateCodes] = useState<string[]>([])

  const catalog = (permissions.data?.items ?? []) as Row[]
  const roleRows = roles.data?.items ?? []
  const grouped = new Map<string, Row[]>()
  for (const perm of catalog) {
    const mod = String(perm.module ?? 'other')
    grouped.set(mod, [...(grouped.get(mod) ?? []), perm])
  }

  const toggle = (setter: React.Dispatch<React.SetStateAction<string[]>>) => (code: string) =>
    setter((prev) => (prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]))

  function selectRole(role: Row) {
    setSelected(role)
    const codes =
      (role.permissions as Row[] | undefined)?.map((p) => String(p.code ?? p)) ??
      (Array.isArray(role.permissionCodes) ? (role.permissionCodes as string[]) : [])
    setSelectedCodes(codes)
  }

  async function onCreate(e: FormEvent) {
    e.preventDefault()
    try {
      const res = await createRole.mutateAsync({
        body: { slug: form.slug ?? '', name: form.name ?? '', permissionCodes: createCodes, description: form.description || undefined },
      })
      toastOk(res, 'Role created.')
      roles.refetch()
    } catch (err) {
      toastError(err, 'Could not create the role (Super Admin only).')
    }
  }

  async function onReplacePermissions(e: FormEvent) {
    e.preventDefault()
    if (!selected) return
    try {
      const res = await setPermissions.mutateAsync({ roleId: String(selected.id), body: { permissionCodes: selectedCodes } })
      toastOk(res, 'Role permissions replaced.')
      roles.refetch()
    } catch (err) {
      toastError(err, 'Could not replace role permissions.')
    }
  }

  return (
    <>
      <PageHeading title="Roles & Permissions">
        Permission-based administration: roles are configured by module and action using the platform permission
        codes below. No fixed job-title hierarchy is assumed; the Super Admin role holds the full set.
      </PageHeading>

      <DataTable
        columns={[
          { key: 'name', label: 'Role' },
          { key: 'slug', label: 'Slug' },
          { key: 'description', label: 'Description' },
          {
            key: 'permissions',
            label: 'Permissions',
            render: (r) =>
              Array.isArray(r.permissions)
                ? `${(r.permissions as Row[]).length} assigned`
                : Array.isArray(r.permissionCodes)
                  ? `${(r.permissionCodes as string[]).length} assigned`
                  : '—',
          },
        ]}
        rows={roleRows as Array<Record<string, unknown>>}
        isLoading={roles.isLoading}
        isError={roles.isError}
        error={roles.error}
        onRetry={() => roles.refetch()}
        emptyMessage="No roles yet."
        selectedId={selected ? String(selected.id) : undefined}
        onSelect={selectRole}
      />

      {selected && (
        <section className="mt-6 rounded-lg border bg-white p-5">
          <h2 className="font-semibold">Permissions for {String(selected.name)}</h2>
          <form onSubmit={onReplacePermissions} className="mt-3 space-y-4">
            {[...grouped.entries()].map(([mod, perms]) => (
              <fieldset key={mod}>
                <legend className="text-sm font-medium capitalize">{mod}</legend>
                <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {perms.map((perm) => {
                    const code = String(perm.code)
                    return (
                      <label key={code} className="flex items-start gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={selectedCodes.includes(code)}
                          onChange={() => toggle(setSelectedCodes)(code)}
                        />
                        <span>
                          <span className="font-mono">{code}</span>
                          {typeof perm.description === 'string' && <span className="block text-xs text-neutral-500">{perm.description}</span>}
                        </span>
                      </label>
                    )
                  })}
                </div>
              </fieldset>
            ))}
            <button type="submit" disabled={setPermissions.isPending} className="rounded-lg bg-black px-5 py-2.5 font-semibold text-white disabled:opacity-50">
              {setPermissions.isPending ? 'Saving…' : 'Replace role permissions'}
            </button>
          </form>
        </section>
      )}

      <section className="mt-8 max-w-3xl rounded-lg border bg-white p-5">
        <h2 className="font-semibold">Create role (Super Admin only)</h2>
        <form onSubmit={onCreate} className="mt-3 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="role-slug" className={adminLabelCls}>Slug *</label>
              <input id="role-slug" required value={form.slug ?? ''} onChange={(e) => setForm((v) => ({ ...v, slug: e.target.value }))} className={adminInputCls} placeholder="compliance-verifier" />
            </div>
            <div>
              <label htmlFor="role-name" className={adminLabelCls}>Name *</label>
              <input id="role-name" required value={form.name ?? ''} onChange={(e) => setForm((v) => ({ ...v, name: e.target.value }))} className={adminInputCls} />
            </div>
          </div>
          <div>
            <label htmlFor="role-desc" className={adminLabelCls}>Description</label>
            <input id="role-desc" value={form.description ?? ''} onChange={(e) => setForm((v) => ({ ...v, description: e.target.value }))} className={adminInputCls} />
          </div>
          <fieldset>
            <legend className={adminLabelCls}>Permissions</legend>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {catalog.map((perm) => {
                const code = String(perm.code)
                return (
                  <label key={code} className="flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={createCodes.includes(code)} onChange={() => toggle(setCreateCodes)(code)} />
                    <span className="font-mono">{code}</span>
                  </label>
                )
              })}
            </div>
          </fieldset>
          <button type="submit" disabled={createRole.isPending} className="rounded-lg border px-5 py-2.5 font-semibold disabled:opacity-50">
            {createRole.isPending ? 'Creating…' : 'Create role'}
          </button>
        </form>
      </section>
    </>
  )
}
