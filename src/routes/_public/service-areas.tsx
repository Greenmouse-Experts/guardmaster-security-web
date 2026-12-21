import { Link, createFileRoute } from '@tanstack/react-router'
import { serviceAreas } from '#/lib/site'
import { PublicScaffold } from '#/components/scaffold'

export const Route = createFileRoute('/_public/service-areas')({ component: ServiceAreasPage })

function ServiceAreasPage() {
  return (
    <PublicScaffold
      title="Service Areas"
      intro="Guardmaster Securityhaus provides licensed security personnel across the following Ontario areas. Coverage is confirmed per request based on schedule and guard availability."
    >
      <ol className="mt-8 space-y-4">
        {serviceAreas.map((a) => (
          <li key={a.area} className="rounded-lg border p-5">
            <h2 className="font-semibold">{a.area}</h2>
            <p className="mt-1 text-neutral-700">{a.locations}</p>
          </li>
        ))}
      </ol>
      <p className="mt-8 text-neutral-700">
        Don't see your area?{' '}
        <Link to="/book-guard" className="underline">Submit a request</Link> and Guardmaster will confirm whether
        coverage can be arranged for your site and schedule.
      </p>
    </PublicScaffold>
  )
}
