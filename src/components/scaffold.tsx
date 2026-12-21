import type { FormEvent, ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import { AlertTriangle, ShieldAlert } from 'lucide-react'
import { PageHeading } from '#/components/dashboard-shell'
import { getStatusMeta, type StatusDomain } from '#/lib/statuses'
import { legalPages } from '#/lib/content'

const toneClasses: Record<string, string> = {
  neutral: 'bg-neutral-100 text-neutral-700',
  info: 'bg-blue-100 text-blue-800',
  success: 'bg-emerald-100 text-emerald-800',
  warning: 'bg-amber-100 text-amber-800',
  danger: 'bg-red-100 text-red-800',
}

export function StatusBadge({ domain, value }: { domain: StatusDomain; value: string }) {
  const meta = getStatusMeta(domain, value)
  return (
    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${toneClasses[meta.tone]}`}>
      {meta.label}
    </span>
  )
}

export function EmptyState({ title, message }: { title?: string; message: string }) {
  return (
    <div className="rounded-lg border border-dashed bg-white p-8 text-center">
      {title && <p className="font-medium">{title}</p>}
      <p className="mt-1 text-sm text-neutral-500">{message}</p>
    </div>
  )
}

export function PendingNotice({ children }: { children: ReactNode }) {
  return (
    <div className="mb-6 flex gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900" role="status">
      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
      <div>{children}</div>
    </div>
  )
}

export function RestrictedNotice({ children }: { children?: ReactNode }) {
  return (
    <div className="flex gap-3 rounded-lg border border-neutral-200 bg-neutral-50 p-4 text-sm text-neutral-700" role="note">
      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
      <div>
        {children ??
          'Access-controlled information. Sensitive details (site access instructions, identity documents, payroll data) '
            + 'are only shown to assigned or specifically authorised users and are enforced by the backend.'}
      </div>
    </div>
  )
}

export interface StatCardSpec {
  label: string
  value?: string
}

export function StatCardGrid({ cards }: { cards: StatCardSpec[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((c) => (
        <div key={c.label} className="rounded-lg border bg-white p-4">
          <p className="text-sm text-neutral-600">{c.label}</p>
          <p className="mt-2 text-2xl font-semibold">{c.value ?? '—'}</p>
        </div>
      ))}
    </div>
  )
}

/** List-page scaffold: heading, optional KPI cards, a table skeleton with
 *  search/filter affordances disabled until the API exists, and an empty state. */
export function ScaffoldPage({
  title,
  description,
  cards,
  columns,
  emptyMessage = 'No records yet. Data will appear here once the API is connected.',
  children,
}: {
  title: string
  description?: string
  cards?: StatCardSpec[]
  columns?: string[]
  emptyMessage?: string
  children?: ReactNode
}) {
  return (
    <>
      <PageHeading title={title}>{description}</PageHeading>
      {cards && (
        <div className="mb-6">
          <StatCardGrid cards={cards} />
        </div>
      )}
      {children}
      {columns && (
        <div className="overflow-x-auto rounded-lg border bg-white">
          <div className="flex flex-wrap items-center gap-3 border-b p-3">
            <span className="sr-only">Search (pending API)</span>
            <input
              disabled
              placeholder="Search — available once the API is connected"
              className="w-64 rounded border bg-neutral-50 px-3 py-2 text-sm disabled:opacity-60"
            />
            <button disabled className="rounded border px-3 py-2 text-sm disabled:opacity-60">
              Filters
            </button>
          </div>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b bg-neutral-50 text-neutral-600">
                {columns.map((col) => (
                  <th key={col} className="px-4 py-3 font-medium">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={columns.length} className="px-4 py-8 text-center text-neutral-500">
                  {emptyMessage}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}

/** Detail-page scaffold: record reference, summary placeholder, status
 *  timeline placeholder and an optional back link. */
export function DetailScaffold({
  title,
  description,
  reference,
  referenceLabel = 'Reference',
  status,
  backTo,
  backLabel,
  sections,
  children,
}: {
  title: string
  description?: string
  reference: string
  referenceLabel?: string
  status?: ReactNode
  backTo?: string
  backLabel?: string
  sections?: string[]
  children?: ReactNode
}) {
  return (
    <>
      {backTo && (
        <Link to={backTo as never} className="text-sm underline">
          ← {backLabel ?? 'Back'}
        </Link>
      )}
      <div className="mt-2">
        <PageHeading title={title}>
          {description}
        </PageHeading>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-lg border bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-neutral-600">
                {referenceLabel}: <span className="font-mono font-medium text-neutral-900">{reference}</span>
              </p>
              {status}
            </div>
            <div className="mt-4">
              <EmptyState message="Record details will load from the API. No data is shown in this scaffold." />
            </div>
          </section>
          {sections && (
            <section className="rounded-lg border bg-white p-5">
              <h2 className="font-semibold">Sections</h2>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-neutral-700">
                {sections.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </section>
          )}
          {children}
        </div>
        <aside className="space-y-6">
          <section className="rounded-lg border bg-white p-5">
            <h2 className="font-semibold">Status timeline</h2>
            <p className="mt-2 text-sm text-neutral-500">Backend-provided status history will appear here.</p>
          </section>
          <RestrictedNotice />
        </aside>
      </div>
    </>
  )
}

export interface FormFieldSpec {
  name: string
  label: string
  type?: 'text' | 'email' | 'tel' | 'date' | 'number' | 'password' | 'textarea' | 'select'
  required?: boolean
  hint?: string
}

/** Disabled form skeleton for routes whose API/form behaviour is not built
 *  yet. Fields mirror the spec; nothing is submitted. */
export function ScaffoldForm({
  title,
  description,
  fields,
  submitLabel = 'Submit',
  notice,
  children,
}: {
  title?: string
  description?: string
  fields: FormFieldSpec[]
  submitLabel?: string
  notice?: ReactNode
  children?: ReactNode
}) {
  return (
    <div className="mx-auto w-full max-w-2xl">
      {title && <PageHeading title={title}>{description}</PageHeading>}
      {notice ?? (
        <PendingNotice>
          Form scaffold — submission is not connected yet. Fields follow the approved specification and will be
          validated against the API when it is built.
        </PendingNotice>
      )}
      <form
        className="space-y-4 rounded-lg border bg-white p-6"
        onSubmit={(e: FormEvent) => e.preventDefault()}
      >
        <fieldset disabled className="space-y-4 disabled:opacity-70">
          {fields.map((f) => (
            <div key={f.name}>
              <label htmlFor={f.name} className="mb-1 block text-sm font-medium">
                {f.label}
                {f.required && <span aria-hidden className="text-red-600"> *</span>}
              </label>
              {f.type === 'textarea' ? (
                <textarea id={f.name} name={f.name} rows={4} className="w-full rounded border px-3 py-2 text-sm" />
              ) : f.type === 'select' ? (
                <select id={f.name} name={f.name} className="w-full rounded border px-3 py-2 text-sm">
                  <option value="">Select…</option>
                </select>
              ) : (
                <input id={f.name} name={f.name} type={f.type ?? 'text'} className="w-full rounded border px-3 py-2 text-sm" />
              )}
              {f.hint && <p className="mt-1 text-xs text-neutral-500">{f.hint}</p>}
            </div>
          ))}
          {children}
        </fieldset>
        <button type="submit" disabled className="rounded-lg bg-black px-5 py-2.5 font-semibold text-white disabled:opacity-50">
          {submitLabel}
        </button>
      </form>
    </div>
  )
}

export function PublicScaffold({
  title,
  intro,
  children,
}: {
  title: string
  intro?: string
  children?: ReactNode
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold">{title}</h1>
      {intro && <p className="mt-4 text-neutral-700">{intro}</p>}
      {children}
    </div>
  )
}

export function LegalPage({ slug }: { slug: string }) {
  const page = legalPages[slug]
  if (!page) return null
  return (
    <PublicScaffold title={page.title} intro={page.summary}>
      <PendingNotice>
        Draft scaffold — final text requires client and legal approval before publication (spec §13.15). No policy
        clauses are published here yet.
      </PendingNotice>
      <h2 className="mt-8 text-xl font-semibold">Planned contents</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-neutral-700">
        {page.topics.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </PublicScaffold>
  )
}
