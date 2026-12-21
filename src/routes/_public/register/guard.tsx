import { createFileRoute } from '@tanstack/react-router'
import { PendingNotice, PublicScaffold } from '#/components/scaffold'

export const Route = createFileRoute('/_public/register/guard')({ component: RegisterGuard })

const requiredFields = [
  'Full legal name (must match your Ontario security licence)',
  'Email address and mobile number',
  'City or municipality',
  'Ontario individual security licence number, licence type (security guard or dual) and licence expiry date',
  'Security experience — years, assignment types and a brief duties summary (newly licensed applicants welcome)',
  'Assignment preferences (multiple selections allowed)',
  'Availability — earliest start date, available days, preferred shifts',
  'Service area — cities/areas and maximum travel distance',
  'Declaration of accuracy, privacy notice acknowledgement and licence-verification authorisation',
]

function RegisterGuard() {
  return (
    <PublicScaffold
      title="Register as a Guard"
      intro="Registration is free and does not guarantee an assignment. After registering, your profile is reviewed by Guardmaster and you will be contacted about the next verification steps."
    >
      <PendingNotice>
        Registration form scaffold — submission is not connected yet. A résumé upload is treated as required in the
        PRD but a conflicting source statement must be confirmed by the client before the form is finalised
        (spec §13.10). Sensitive documents, references and payroll details are collected later in verification,
        never in this initial form.
      </PendingNotice>
      <h2 className="mt-8 text-xl font-semibold">Information requested at registration</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-neutral-700">
        {requiredFields.map((f) => <li key={f}>{f}</li>)}
      </ul>
      <h2 className="mt-8 text-xl font-semibold">After registering</h2>
      <p className="mt-2 text-neutral-700">
        Your registration enters profile review. Only an active, validly licensed, verified, eligible and available
        marketplace guard can receive and accept dispatched assignments.
      </p>
    </PublicScaffold>
  )
}
