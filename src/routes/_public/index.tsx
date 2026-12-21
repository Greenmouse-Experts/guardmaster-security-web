import { Link, createFileRoute } from '@tanstack/react-router'
import { services, site } from '#/lib/site'

export const Route = createFileRoute('/_public/')({ component: Home })

function Home() {
  return (
    <>
      <section className="bg-neutral-100">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 md:grid-cols-2">
          <div>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl">{site.tagline}</h1>
            <ul className="mt-6 grid grid-cols-2 gap-2 text-sm">
              {services.map((s) => (
                <li key={s.slug}>○ {s.name}</li>
              ))}
            </ul>
            <Link to="/register/client" className="mt-8 inline-block rounded-lg bg-black px-6 py-3 font-semibold text-white">
              Request A Security Guard Service
            </Link>
            <p className="mt-4 text-sm">{site.licence}</p>
          </div>
          <img
            src="/images/marketing/banner-professional-security.jpeg"
            alt="Guardmaster Securityhaus guards in a modern lobby"
            className="w-full self-center rounded-lg object-contain"
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-2xl font-bold">How it works</h2>
        <ol className="mt-6 grid gap-6 md:grid-cols-4">
          {['Register and choose a service', 'Our team reviews and approves your request', 'A vetted guard is assigned or dispatched', 'Track the assignment to completion'].map((t, i) => (
            <li key={t} className="rounded-lg border p-5">
              <span className="text-3xl font-bold text-neutral-500">{i + 1}</span>
              <p className="mt-2 font-medium">{t}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-black py-12 text-center text-white">
        <h2 className="text-2xl font-bold">Are you a licensed security guard?</h2>
        <Link to="/register/guard" className="mt-4 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-black">
          Register as a Guard
        </Link>
      </section>
    </>
  )
}
