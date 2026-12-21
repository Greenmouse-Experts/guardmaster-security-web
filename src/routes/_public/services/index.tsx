import { Link, createFileRoute } from '@tanstack/react-router'
import { usePublicServices } from '#/api/public/hooks'
import { services as seedServices } from '#/lib/site'

export const Route = createFileRoute('/_public/services/')({
  validateSearch: (s: Record<string, unknown>): { search?: string } =>
    typeof s.search === 'string' && s.search.trim() ? { search: s.search.trim() } : {},
  component: Services,
})

function Services() {
  const { search } = Route.useSearch()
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
  const q = (search ?? '').toLowerCase()
  const visibleItems = q
    ? items.filter((s) => `${s.name} ${s.summary} ${s.slug}`.toLowerCase().includes(q))
    : items

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <h1 className="text-3xl font-bold">Our Security Services</h1>
      {isLoading && <p className="mt-4 text-sm text-neutral-500">Loading services…</p>}
      {!usingApi && !isLoading && (
        <p className="mt-2 text-sm text-neutral-500">
          Showing the current catalogue preview{isError ? ' — the live catalogue is unavailable right now' : ''}.
        </p>
      )}
      {search && (
        <p className="mt-3 text-sm text-neutral-600" role="status">
          {visibleItems.length} result{visibleItems.length === 1 ? '' : 's'} for “{search}” ·{' '}
          <Link to="/services" className="underline">Clear search</Link>
        </p>
      )}
      {search && visibleItems.length === 0 && !isLoading && (
        <p className="mt-8 text-neutral-600">No services match “{search}”. Try a different search or browse all services above.</p>
      )}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((s) => (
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
