import { Link, createFileRoute } from '@tanstack/react-router'
import { PublicScaffold } from '#/components/scaffold'

export const Route = createFileRoute('/_public/book-guard')({ component: BookGuard })

const steps = [
  'Choose a published service and submit a request with the site, schedule, duration and number of guards needed.',
  'Guardmaster reviews your request and prepares a quote for your approval.',
  'You accept, decline or request changes to the quote.',
  'Guardmaster prepares a shortlist where offered and completes the final assignment — clients do not appoint guards directly.',
  'Your booking is confirmed only when the approved confirmation conditions are met.',
]

function BookGuard() {
  return (
    <PublicScaffold
      title="Book a Guard"
      intro="Submitting a request does not instantly book a guard or guarantee availability. Every request is reviewed by Guardmaster, quoted, and only then assigned."
    >
      <ol className="mt-8 space-y-4">
        {steps.map((s, i) => (
          <li key={s} className="flex gap-4 rounded-lg border p-5">
            <span className="text-2xl font-bold text-neutral-400">{i + 1}</span>
            <p>{s}</p>
          </li>
        ))}
      </ol>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/register/client" className="rounded-lg bg-black px-6 py-3 font-semibold text-white">
          Register as a client
        </Link>
        <Link to="/login" className="rounded-lg border px-6 py-3 font-semibold">
          Log in to continue
        </Link>
        <Link to="/services" className="rounded-lg border px-6 py-3 font-semibold">
          Browse services
        </Link>
      </div>
      <p className="mt-6 text-sm text-neutral-600">
        Already registered? Log in and start a new request from your client portal. Pricing, minimum hours and
        confirmation triggers are confirmed by Guardmaster before any booking is confirmed.
      </p>
    </PublicScaffold>
  )
}
