import { Link, createFileRoute } from '@tanstack/react-router'
import { PendingNotice, PublicScaffold } from '#/components/scaffold'

export const Route = createFileRoute('/_public/academy')({ component: AcademyPage })

function AcademyPage() {
  return (
    <PublicScaffold
      title="Academy"
      intro="Guardmaster Academy training and certification programs for security professionals."
    >
      <PendingNotice>
        Academy program details are being prepared and will be published here once confirmed — course lists,
        schedules and fees are not yet available.
      </PendingNotice>
      <p className="mt-4 text-neutral-700">
        Meanwhile, licensed guards can register on the marketplace and record their training and certifications in
        their profile for verification.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/register/guard" className="rounded-lg bg-black px-6 py-3 font-semibold text-white">
          Register as a Guard
        </Link>
        <Link to="/contact" className="rounded-lg border px-6 py-3 font-semibold">
          Ask about training
        </Link>
      </div>
    </PublicScaffold>
  )
}
