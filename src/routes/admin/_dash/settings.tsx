import { useState, type FormEvent } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { toast } from 'sonner'
import { useListSettings, useSetSettingsByKey } from '#/api/admin/core/hooks'
import { PageHeading } from '#/components/dashboard-shell'
import { DataTable, adminInputCls, adminLabelCls, fmtVal, toastError, toastOk } from '#/components/admin-ui'

export const Route = createFileRoute('/admin/_dash/settings')({ component: AdminSettingsPage })

type Row = Record<string, unknown>

function AdminSettingsPage() {
  const query = useListSettings()
  const upsert = useSetSettingsByKey()
  const [selected, setSelected] = useState<Row | null>(null)
  const [valueText, setValueText] = useState('')
  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')

  function selectRow(row: Row) {
    setSelected(row)
    setValueText(typeof row.value === 'string' ? row.value : JSON.stringify(row.value ?? '', null, 2))
    setCategory(String(row.category ?? ''))
    setDescription(String(row.description ?? ''))
  }

  async function onSave(e: FormEvent) {
    e.preventDefault()
    if (!selected) return
    let value: unknown = valueText
    const trimmed = valueText.trim()
    if ((trimmed.startsWith('{') && trimmed.endsWith('}')) || (trimmed.startsWith('[') && trimmed.endsWith(']'))) {
      try {
        value = JSON.parse(trimmed)
      } catch {
        toast.error('Value looks like JSON but could not be parsed.')
        return
      }
    } else if (trimmed === 'true' || trimmed === 'false') {
      value = trimmed === 'true'
    } else if (trimmed !== '' && !Number.isNaN(Number(trimmed))) {
      value = Number(trimmed)
    }
    try {
      const res = await upsert.mutateAsync({
        key: String(selected.key),
        body: { value: value as Record<string, unknown>, category: category || undefined, description: description || undefined },
      })
      toastOk(res, 'Setting saved.')
      query.refetch()
    } catch (err) {
      toastError(err, 'Could not save the setting.')
    }
  }

  return (
    <>
      <PageHeading title="Platform Settings">
        Booking, notification, cancellation/refund and financial configuration. Unconfirmed policies stay unset
        until Guardmaster approves them — values here come from the API, never invented defaults.
      </PageHeading>
      <DataTable
        columns={[
          { key: 'key', label: 'Setting key' },
          { key: 'value', label: 'Value', render: (r) => fmtVal(r.value) },
          { key: 'category', label: 'Category' },
          { key: 'description', label: 'Description' },
        ]}
        rows={query.data?.items as Array<Record<string, unknown>> | undefined}
        isLoading={query.isLoading}
        isError={query.isError}
        error={query.error}
        onRetry={() => query.refetch()}
        emptyMessage="No settings returned."
        selectedId={selected ? String(selected.key) : undefined}
        onSelect={selectRow}
      />

      {selected && (
        <section className="mt-6 rounded-lg border bg-white p-5">
          <h2 className="font-semibold">Edit — <span className="font-mono text-sm">{String(selected.key)}</span></h2>
          <form onSubmit={onSave} className="mt-3 space-y-4">
            <div>
              <label htmlFor="set-value" className={adminLabelCls}>Value (plain text, number, true/false, or JSON object/array)</label>
              <textarea id="set-value" rows={4} value={valueText} onChange={(e) => setValueText(e.target.value)} className={`${adminInputCls} font-mono text-xs`} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="set-cat" className={adminLabelCls}>Category</label>
                <input id="set-cat" value={category} onChange={(e) => setCategory(e.target.value)} className={adminInputCls} />
              </div>
              <div>
                <label htmlFor="set-desc" className={adminLabelCls}>Description</label>
                <input id="set-desc" value={description} onChange={(e) => setDescription(e.target.value)} className={adminInputCls} />
              </div>
            </div>
            <button type="submit" disabled={upsert.isPending} className="rounded-lg bg-black px-5 py-2.5 font-semibold text-white disabled:opacity-50">
              {upsert.isPending ? 'Saving…' : 'Save setting'}
            </button>
          </form>
        </section>
      )}
    </>
  )
}
