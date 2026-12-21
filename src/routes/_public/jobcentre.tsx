import { Link, createFileRoute } from '@tanstack/react-router'
import { PendingNotice, PublicScaffold } from '#/components/scaffold'

export const Route = createFileRoute('/_public/jobcentre')({ component: JobCentrePage })

function JobCentrePage() {
  return (
    <PublicScaffold
      title="JobCentre"
      intro="Security assignments and opportunities dispatched through the Guardmaster marketplace."
    >
      <PendingNotice>
        Live job listings are not published yet. Verified marketplace guards receive assignment offers through
        their guard portal — register to be considered for dispatch. No listings are shown here until the
        JobCentre feed is approved.
      </PendingNotice>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/register/guard" className="rounded-lg bg-black px-6 py-3 font-semibold text-white">
          Register as a Guard
        </Link>
        <Link to="/faqs" className="rounded-lg border px-6 py-3 font-semibold">
          Guard FAQs
        </Link>
      </div>
    </PublicScaffold>
  )
}
