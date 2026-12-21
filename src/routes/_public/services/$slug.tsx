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
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Link to="/services" className="text-sm underline">← All services</Link>
      <h1 className="mt-4 text-3xl font-bold">{service.name}</h1>
      <p className="mt-4 text-neutral-700">{service.summary}</p>
      <Link to="/register/client" className="mt-8 inline-block rounded-lg bg-black px-6 py-3 font-semibold text-white">
        Request this service
      </Link>
    </div>
  )
}
