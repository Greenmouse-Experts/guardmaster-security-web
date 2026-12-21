import { createFileRoute } from '@tanstack/react-router'
import { faqGroups } from '#/lib/content'
import { PendingNotice, PublicScaffold } from '#/components/scaffold'

export const Route = createFileRoute('/_public/faqs')({ component: Faqs })

function Faqs() {
  return (
    <PublicScaffold title="Frequently Asked Questions" intro="Separate guidance for clients and for security guards.">
      <PendingNotice>
        Final FAQ answers require policy approval before publication (spec §13.15). The topics below are planned
        questions only — no answers are published in this scaffold.
      </PendingNotice>
      {faqGroups.map((group) => (
        <section key={group.audience} className="mt-10">
          <h2 className="text-2xl font-bold">For {group.audience.toLowerCase()}</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-neutral-700">
            {group.topics.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>
      ))}
    </PublicScaffold>
  )
}
