import { Link, createFileRoute } from '@tanstack/react-router'
import { usePublicService } from '#/api/public/hooks'
import { services as seedServices } from '#/lib/site'

export const Route = createFileRoute('/_public/services/$slug')({ component: ServiceDetail })

function ServiceDetail() {
  const { slug } = Route.useParams()
  const seed = seedServices.find((s) => s.slug === slug)
  const { data: api, isLoading, isError } = usePublicService(slug)

  const name = api?.name ?? seed?.name
  if (!name && !isLoading) {
    return <p className="p-12 text-center">Service not found.</p>
  }

  const useCases = api?.targetClientUseCase
    ? [api.targetClientUseCase]
    : (seed?.useCases ?? [])
  const duties = api?.typicalDuties?.length ? api.typicalDuties : (seed?.duties ?? [])
  const quoteRequirements = api?.quoteRequirements?.length
    ? api.quoteRequirements
    : [
        'Site or event location and access details',
        'Schedule, start date and duration',
        'Number of guards and any role or experience requirements',
        'Initial instructions and authorised contacts',
      ]
  const scopeOptions = api?.scopeOptions ?? []
  const related = seedServices.filter((s) => s.slug !== slug).slice(0, 3)
  const image = api?.imageUrl ?? seed?.image

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Link to="/services" className="text-sm underline">← All services</Link>
      <h1 className="mt-4 text-3xl font-bold">{name ?? 'Loading…'}</h1>
      <p className="mt-4 text-neutral-700">{api?.description ?? api?.shortDescription ?? seed?.summary ?? ''}</p>
      {isError && seed && (
        <p className="mt-2 text-sm text-neutral-500">Showing catalogue preview — live service details are unavailable right now.</p>
      )}
      {image && <img src={image} alt={name ?? ''} className="mt-6 w-full rounded-lg object-cover" />}
      {useCases.length > 0 && (
        <>
          <h2 className="mt-10 text-xl font-semibold">Who this is for</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-neutral-700">
            {useCases.map((u) => <li key={u}>{u}</li>)}
          </ul>
        </>
      )}
      {duties.length > 0 && (
        <>
          <h2 className="mt-8 text-xl font-semibold">Typical duties</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-neutral-700">
            {duties.map((d) => <li key={d}>{d}</li>)}
          </ul>
        </>
      )}
      {scopeOptions.length > 0 && (
        <>
          <h2 className="mt-8 text-xl font-semibold">Scope options</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-neutral-700">
            {scopeOptions.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </>
      )}
      <h2 className="mt-8 text-xl font-semibold">Information needed for a quote</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-neutral-700">
        {quoteRequirements.map((q) => <li key={q}>{q}</li>)}
      </ul>
      <Link to="/book-guard" className="mt-8 inline-block rounded-lg bg-black px-6 py-3 font-semibold text-white">
        Request this service
      </Link>
      {related.length > 0 && (
        <>
          <h2 className="mt-12 text-xl font-semibold">Related services</h2>
          <ul className="mt-3 space-y-1 text-neutral-700">
            {related.map((s) => (
              <li key={s.slug}>
                <Link to="/services/$slug" params={{ slug: s.slug }} className="underline">{s.name}</Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
