import { Link, createFileRoute } from '@tanstack/react-router'
import { MapPin } from 'lucide-react'
import { serviceAreas, services, site } from '#/lib/site'

export const Route = createFileRoute('/_public/services/')({ component: Services })

function Services() {
  return (
    <div>
      {/* Services Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <h1 className="text-3xl font-bold">Our Security Services</h1>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.slug}
              to="/services/$slug"
              params={{ slug: s.slug }}
              className="overflow-hidden rounded-lg border hover:shadow"
            >
              <img
                src={s.image}
                alt={`${s.name}: ${s.summary}`}
                className="aspect-square w-full rounded object-cover"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* Our Service Locations */}
      <section id="locations" className="border-t bg-neutral-50">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wide text-neutral-600">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Our Service Locations
            </p>
            <h2 className="mt-2 text-3xl font-bold">
              Security Guard Services in Windsor and Across Ontario
            </h2>
            <p className="mt-4 leading-relaxed text-neutral-700">
              Guardmaster Securityhaus is based in Windsor, Ontario. Our primary service area
              includes Windsor and Essex County, with coverage available by arrangement in Chatham
              and area, London and area, Sarnia, Woodstock, Waterloo Region, Hamilton, and the
              Greater Toronto Area.
            </p>
            <p className="mt-3 leading-relaxed text-neutral-700">
              Whether you need mobile patrols at a residential property, entry coverage for an
              event, or guards for an ongoing construction project, tell us where the assignment is,
              when coverage is needed, and what duties the guards will perform. We’ll review your
              requirements and confirm what coverage we can arrange before you book.
            </p>
          </div>

          <h3 className="mt-10 text-xl font-semibold">Service Areas</h3>
          <div className="mt-4 overflow-x-auto rounded-xl border bg-white">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="border-b bg-neutral-100 text-neutral-900">
                <tr>
                  <th className="px-5 py-3.5 font-semibold md:w-1/3">Service Area</th>
                  <th className="px-5 py-3.5 font-semibold">Locations</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {serviceAreas.map((item) => (
                  <tr key={item.area} className="align-top">
                    <td className="px-5 py-4 font-medium text-neutral-900">{item.area}</td>
                    <td className="px-5 py-4 leading-relaxed text-neutral-700">{item.locations}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10 rounded-xl border bg-white p-6 md:flex md:items-center md:justify-between md:gap-8 md:p-8">
            <div className="max-w-2xl">
              <h3 className="text-xl font-semibold">Need Coverage At More Than One Site?</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                Include each site address and its required hours in your request. We can review
                coverage for a single event, a recurring schedule, or several properties with
                different staffing needs. If your community is outside the areas listed above, send
                us the assignment details and we’ll confirm whether coverage is available.
              </p>
              <p className="mt-3 text-sm text-neutral-700">
                Email{' '}
                <a href={`mailto:${site.email}`} className="font-medium underline">
                  {site.email}
                </a>{' '}
                · Phone{' '}
                <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="font-medium underline">
                  {site.phone}
                </a>
              </p>
            </div>
            <Link
              to="/book-guard"
              className="mt-5 inline-block shrink-0 rounded-lg bg-black px-6 py-3 font-semibold text-white hover:bg-neutral-800 md:mt-0"
            >
              Request A Security Guard Service
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
