import { createFileRoute } from '@tanstack/react-router'
import { PendingNotice, PublicScaffold } from '#/components/scaffold'

export const Route = createFileRoute('/_public/register/client')({ component: RegisterClient })

function RegisterClient() {
  return (
    <PublicScaffold
      title="Register as a Client"
      intro="Individuals and organisations register here, then submit security service requests from the client portal."
    >
      <PendingNotice>
        Registration form scaffold — submission is not connected yet. The exact client registration field list must
        be approved before the form is finalised (spec §5.2). Organisation accounts provide organisation
        information and business verification documents; individuals provide personal account details. Verification
        status and additional-document requests are shown in the portal.
      </PendingNotice>
      <h2 className="mt-8 text-xl font-semibold">Choose your account type</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-neutral-700">
        <li><strong>Individual</strong> — personal account for private requests</li>
        <li><strong>Organisation</strong> — organisation profile, site and contact details, business verification</li>
      </ul>
      <p className="mt-4 text-neutral-700">
        After registering, submit a service request with the site, schedule, duration and number of guards. Guardmaster
        reviews each request and sends a quote — submitting a request does not instantly book a guard.
      </p>
    </PublicScaffold>
  )
}
