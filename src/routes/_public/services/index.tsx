import { Link, createFileRoute } from '@tanstack/react-router'
import { services } from '#/lib/site'

export const Route = createFileRoute('/_public/services/')({ component: Services })

function Services() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <h1 className="text-3xl font-bold">Our Security Services</h1>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }} className="rounded-lg border p-5 hover:shadow">
            <img src={s.image} alt="" className="mb-3 aspect-square w-full rounded object-cover" />
            <h2 className="font-semibold">{s.name}</h2>
            <p className="mt-2 text-sm text-neutral-600">{s.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
