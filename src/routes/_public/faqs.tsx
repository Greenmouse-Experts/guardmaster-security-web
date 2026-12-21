import { createFileRoute } from '@tanstack/react-router'
import { usePublicFaqs } from '#/api/public/hooks'
import type { PublicFaq } from '#/api/public/types'
import { faqGroups } from '#/lib/content'
import { PendingNotice, PublicScaffold } from '#/components/scaffold'

export const Route = createFileRoute('/_public/faqs')({ component: Faqs })

function FaqGroup({
  title,
  faqs,
  topics,
}: {
  title: string
  faqs: PublicFaq[]
  topics: string[]
}) {
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-bold">{title}</h2>
      {faqs.length > 0 ? (
        <div className="mt-4 space-y-3">
          {faqs.map((f) => (
            <details key={f.id ?? f.question} className="rounded-lg border p-4">
              <summary className="cursor-pointer font-medium">{f.question}</summary>
              <p className="mt-2 whitespace-pre-line text-neutral-700">{f.answer}</p>
            </details>
          ))}
        </div>
      ) : (
        <ul className="mt-4 list-disc space-y-2 pl-5 text-neutral-700">
          {topics.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      )}
    </section>
  )
}

function Faqs() {
  const clientFaqs = usePublicFaqs({ audience: 'CLIENT' })
  const guardFaqs = usePublicFaqs({ audience: 'GUARD' })
  const clientItems = clientFaqs.data?.items ?? []
  const guardItems = guardFaqs.data?.items ?? []
  const anyLive = clientItems.length > 0 || guardItems.length > 0
  const loading = clientFaqs.isLoading || guardFaqs.isLoading

  return (
    <PublicScaffold title="Frequently Asked Questions" intro="Separate guidance for clients and for security guards.">
      {!anyLive && !loading && (
        <PendingNotice>
          Published FAQ answers are not available right now (the live FAQ service is unreachable or has no approved
          answers yet). The topics below are planned questions only — no answers are published until approved
          (spec §13.15).
        </PendingNotice>
      )}
      {loading && <p className="mt-4 text-sm text-neutral-500">Loading FAQs…</p>}
      <FaqGroup
        title="For clients"
        faqs={clientItems}
        topics={faqGroups.find((g) => g.audience === 'Clients')?.topics ?? []}
      />
      <FaqGroup
        title="For guards"
        faqs={guardItems}
        topics={faqGroups.find((g) => g.audience === 'Guards')?.topics ?? []}
      />
    </PublicScaffold>
  )
}
