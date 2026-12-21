import { Link, createFileRoute } from '@tanstack/react-router'
import { usePublicServices } from '#/api/public/hooks'
import { services as seedServices } from '#/lib/site'

export const Route = createFileRoute('/_public/services/')({ component: Services })

function Services() {
  const { data, isLoading, isError } = usePublicServices()
  const apiItems = data?.items ?? []
  const usingApi = apiItems.length > 0
  const items = usingApi
    ? apiItems.map((s) => ({
        slug: s.slug,
        name: s.name,
        summary: s.shortDescription ?? s.description ?? '',
        image: s.imageUrl ?? seedServices.find((x) => x.slug === s.slug)?.image ?? '',
      }))
    : seedServices.map((s) => ({ slug: s.slug, name: s.name, summary: s.summary, image: s.image }))

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <h1 className="text-3xl font-bold">Our Security Services</h1>
      {isLoading && <p className="mt-4 text-sm text-neutral-500">Loading services…</p>}
      {!usingApi && !isLoading && (
        <p className="mt-2 text-sm text-neutral-500">
          Showing the current catalogue preview{isError ? ' — the live catalogue is unavailable right now' : ''}.
        </p>
      )}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((s) => (
          <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }} className="overflow-hidden rounded-lg border hover:shadow">
            {s.image && <img src={s.image} alt={`${s.name}: ${s.summary}`} className="aspect-square w-full rounded object-cover" />}
            <span className="block p-4">
              <span className="block font-semibold">{s.name}</span>
              {s.summary && <span className="mt-1 block text-sm text-neutral-600">{s.summary}</span>}
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
