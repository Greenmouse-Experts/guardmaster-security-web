import { useState, type FormEvent } from 'react'
import { useNavigate, createFileRoute } from '@tanstack/react-router'
import { PageHeading } from '#/components/admin-ui'
import { adminInputCls, adminLabelCls } from '#/components/admin-ui'

export const Route = createFileRoute('/admin/_dash/quotes/')({ component: AdminQuotesPage })

function AdminQuotesPage() {
  const [quoteId, setQuoteId] = useState('')
  const navigate = useNavigate()

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    const id = quoteId.trim()
    if (id) navigate({ to: '/admin/quotes/$id', params: { id } })
  }

  return (
    <>
      <PageHeading title="Quote Management">
        Draft, review, issue and revise quotes; track client responses. Quotes are created from a request — there is
        no admin quotes list endpoint, so open a quote from the request queue or by ID.
      </PageHeading>
      <section className="max-w-xl rounded-lg border bg-white p-5">
        <h2 className="font-semibold">Open a quote by ID</h2>
        <form onSubmit={onSubmit} className="mt-3 flex items-end gap-3">
          <div className="flex-1">
            <label htmlFor="quote-id" className={adminLabelCls}>Quote ID</label>
            <input id="quote-id" value={quoteId} onChange={(e) => setQuoteId(e.target.value)} className={adminInputCls} placeholder="UUID" required />
          </div>
          <button type="submit" className="rounded-lg bg-black px-5 py-2.5 font-semibold text-white">Open</button>
        </form>
        <p className="mt-3 text-sm text-neutral-600">
          Tip: open a request from the <a className="underline" href="/admin/requests">request queue</a> to create or revise its quotes.
        </p>
      </section>
    </>
  )
}
