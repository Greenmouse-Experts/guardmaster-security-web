import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { services } from '#/lib/site'

export const Route = createFileRoute('/_public/services/$slug')({
  loader: ({ params }) => {
    const service = services.find((s) => s.slug === params.slug)
    if (!service) throw notFound()
    return service
  },
  notFoundComponent: () => <p className="p-12 text-center">Service not found.</p>,
  component: ServiceDetail,
})

function ServiceDetail() {
  const service = Route.useLoaderData()
  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3)
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Link to="/services" className="text-sm underline">← All services</Link>
      <h1 className="mt-4 text-3xl font-bold">{service.name}</h1>
      <p className="mt-4 text-neutral-700">{service.summary}</p>
      {service.image && (
        <img src={service.image} alt={service.name} className="mt-6 w-full rounded-lg object-cover" />
      )}
      <h2 className="mt-10 text-xl font-semibold">Who this is for</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-neutral-700">
        {service.useCases.map((u) => <li key={u}>{u}</li>)}
      </ul>
      <h2 className="mt-8 text-xl font-semibold">Typical duties</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-neutral-700">
        {service.duties.map((d) => <li key={d}>{d}</li>)}
      </ul>
      <h2 className="mt-8 text-xl font-semibold">Information needed for a quote</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-neutral-700">
        <li>Site or event location and access details</li>
        <li>Schedule, start date and duration</li>
        <li>Number of guards and any role or experience requirements</li>
        <li>Initial instructions and authorised contacts</li>
      </ul>
      <Link to="/book-guard" className="mt-8 inline-block rounded-lg bg-black px-6 py-3 font-semibold text-white">
        Request this service
      </Link>
      <h2 className="mt-12 text-xl font-semibold">Related services</h2>
      <ul className="mt-3 space-y-1 text-neutral-700">
        {related.map((s) => (
          <li key={s.slug}>
            <Link to="/services/$slug" params={{ slug: s.slug }} className="underline">{s.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
