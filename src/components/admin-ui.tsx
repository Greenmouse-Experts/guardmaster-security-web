import { useEffect, useState, type ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import { toast } from 'sonner'
import { extractMessage } from '#/api/extract-message'
import { PageHeading } from '#/components/dashboard-shell'
import { EmptyState } from '#/components/scaffold'
import type { NormalizedList } from '#/api/params'

export const adminInputCls = 'rounded border px-3 py-2 text-sm w-full'
export const adminLabelCls = 'mb-1 block text-sm font-medium'

export function money(cents: unknown): string {
  if (typeof cents !== 'number') return '—'
  return `$${(cents / 100).toFixed(2)}`
}

export function fmtDate(v: unknown): string {
  if (typeof v !== 'string' || !v) return '—'
  const d = new Date(v)
  return Number.isNaN(d.getTime()) ? v : d.toLocaleString()
}

export function fmtVal(v: unknown): string {
  if (v === null || v === undefined || v === '') return '—'
  if (typeof v === 'boolean') return v ? 'Yes' : 'No'
  if (typeof v === 'object') return JSON.stringify(v)
  return String(v)
}

/** Mask values whose key looks sensitive (SIN, banking, access codes…). */
export function maskSensitive(key: string, value: unknown): string {
  const k = key.toLowerCase()
  if (/(sin|accountnumber|transit|bank|accesscode|accesscodes|password|token)/.test(k) && value) {
    const s = String(value)
    return s.length > 4 ? `••••${s.slice(-4)}` : '••••'
  }
  return fmtVal(value)
}

export function toastError(error: unknown, fallback?: string) {
  const { message, fieldErrors } = extractMessage(error, fallback)
  toast.error(message)
  return fieldErrors
}

export function toastOk(data: unknown, fallback: string) {
  toast.success(extractMessage(data, fallback).message)
}

/**
 * Search + status controls writing to URL searchParams (never useState for
 * applied filters). The text input holds only transient typing state and
 * commits to the URL on submit/blur; page resets to 1 on filter change.
 */
export function ListControls({
  search,
  onSearch,
  status,
  onStatus,
  statusOptions,
  children,
}: {
  search?: string
  onSearch?: (q: string) => void
  status?: string
  onStatus?: (s: string) => void
  statusOptions?: Array<{ value: string; label: string }>
  children?: ReactNode
}) {
  const [draft, setDraft] = useState(search ?? '')
  useEffect(() => setDraft(search ?? ''), [search])
  return (
    <form
      className="mb-4 flex flex-wrap items-end gap-3"
      onSubmit={(e) => {
        e.preventDefault()
        onSearch?.(draft.trim())
      }}
    >
      {onSearch && (
        <div className="min-w-56 flex-1 sm:max-w-xs">
          <label htmlFor="list-search" className="sr-only">Search</label>
          <input
            id="list-search"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={() => onSearch(draft.trim())}
            placeholder="Search…"
            className="w-full rounded border px-3 py-2 text-sm"
          />
        </div>
      )}
      {statusOptions && onStatus && (
        <div>
          <label htmlFor="list-status" className="sr-only">Status</label>
          <select
            id="list-status"
            value={status ?? ''}
            onChange={(e) => onStatus(e.target.value)}
            className="rounded border px-3 py-2 text-sm"
          >
            <option value="">All statuses</option>
            {statusOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      )}
      {children}
      <button type="submit" className="rounded border px-3 py-2 text-sm font-medium hover:bg-neutral-100">
        Apply
      </button>
    </form>
  )
}

export function Pagination({
  meta,
  onPage,
}: {
  meta: NormalizedList<unknown> | undefined
  onPage: (page: number) => void
}) {
  const page = meta?.page ?? 1
  const totalPages = meta?.totalPages ?? 1
  if (!meta || totalPages <= 1) return null
  return (
    <div className="mt-4 flex items-center gap-3 text-sm">
      <button
        disabled={page <= 1}
        onClick={() => onPage(page - 1)}
        className="rounded border px-3 py-1.5 disabled:opacity-40"
      >
        ← Previous
      </button>
      <span>
        Page {page} of {totalPages}
        {typeof meta.totalItems === 'number' ? ` · ${meta.totalItems} records` : ''}
      </span>
      <button
        disabled={page >= totalPages}
        onClick={() => onPage(page + 1)}
        className="rounded border px-3 py-1.5 disabled:opacity-40"
      >
        Next →
      </button>
    </div>
  )
}

export interface Column<T> {
  key: string
  label: string
  render?: (row: T) => ReactNode
}

export function DataTable<T extends Record<string, unknown>>({
  columns,
  rows,
  isLoading,
  isError,
  error,
  onRetry,
  emptyMessage = 'No records yet.',
  rowHref,
  selectedId,
  onSelect,
}: {
  columns: Column<T>[]
  rows: T[] | undefined
  isLoading?: boolean
  isError?: boolean
  error?: unknown
  onRetry?: () => void
  emptyMessage?: string
  rowHref?: (row: T) => string
  selectedId?: string
  onSelect?: (row: T) => void
}) {
  if (isLoading) {
    return (
      <div className="rounded-lg border bg-white p-8 text-sm text-neutral-500" role="status">
        Loading…
      </div>
    )
  }
  if (isError) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-sm" role="alert">
        <p className="font-medium text-red-800">Could not load records.</p>
        <p className="mt-1 text-red-700">{extractMessage(error).message}</p>
        {onRetry && (
          <button onClick={onRetry} className="mt-3 rounded border px-3 py-1.5 text-sm font-medium">
            Retry
          </button>
        )}
      </div>
    )
  }
  if (!rows || rows.length === 0) {
    return <EmptyState message={emptyMessage} />
  }
  return (
    <div className="overflow-x-auto rounded-lg border bg-white">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b bg-neutral-50 text-neutral-600">
            {columns.map((c) => (
              <th key={c.key} className="px-4 py-3 font-medium whitespace-nowrap">{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => {
            const id = String(row.id ?? row.clientProfileId ?? row.key ?? i)
            const href = rowHref?.(row)
            const selected = selectedId !== undefined && selectedId === id
            return (
              <tr key={id} className={`border-b last:border-0 ${selected ? 'bg-amber-50' : ''} hover:bg-neutral-50`}>
                {columns.map((c, ci) => (
                  <td key={c.key} className="px-4 py-3">
                    {c.render ? (
                      c.render(row)
                    ) : ci === 0 && href ? (
                      <Link to={href as never} className="font-medium underline-offset-2 hover:underline">
                        {fmtVal(row[c.key])}
                      </Link>
                    ) : (
                      fmtVal(row[c.key])
                    )}
                  </td>
                ))}
                {(href || onSelect) && !columns.some((c) => c.key === '__actions') && (
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    {href ? (
                      <Link to={href as never} className="underline">View</Link>
                    ) : null}
                    {onSelect ? (
                      <button onClick={() => onSelect(row)} className="ml-3 underline">
                        {selected ? 'Selected' : 'Manage'}
                      </button>
                    ) : null}
                  </td>
                )}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

/** Recursively mask sensitive-looking values for display in JSON sections. */
export function maskSensitiveRecord(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(maskSensitiveRecord)
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([k, v]) => {
        if (/(sin|accountnumber|transit|bank|accesscode|accesscodes|password|token|postorders|credential)/i.test(k) && v) {
          const s = String(v)
          return [k, s.length > 4 ? `••••${s.slice(-4)}` : '••••']
        }
        return [k, maskSensitiveRecord(v)]
      }),
    )
  }
  return value
}

export function FieldGrid({ fields }: { fields: Array<[string, unknown]> }) {
  return (
    <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
      {fields.map(([label, value]) => (
        <div key={label}>
          <dt className="text-xs font-medium tracking-wide text-neutral-500 uppercase">{label}</dt>
          <dd className="mt-0.5 text-sm break-words">{maskSensitive(label, value)}</dd>
        </div>
      ))}
    </dl>
  )
}

export function JsonSection({ title, value }: { title: string; value: unknown }) {
  if (value === null || value === undefined) return null
  return (
    <section className="rounded-lg border bg-white p-5">
      <h2 className="mb-3 font-semibold">{title}</h2>
      <pre className="max-h-96 overflow-auto rounded bg-neutral-50 p-3 text-xs whitespace-pre-wrap">
        {JSON.stringify(value, null, 2)}
      </pre>
    </section>
  )
}

/** Standard list-page search validator: page/limit/search/status. */
export function validateListSearch(s: Record<string, unknown>): { page: number; limit: number; search?: string; status?: string } {
  const str = (k: string) => (typeof s[k] === 'string' && s[k] ? (s[k] as string) : undefined)
  const num = (k: string, fallback: number) => {
    const n = Number(s[k])
    return Number.isFinite(n) && n > 0 ? Math.floor(n) : fallback
  }
  return { page: num('page', 1), limit: num('limit', 20), search: str('search'), status: str('status') }
}

export { PageHeading }
