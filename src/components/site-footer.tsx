import { Link } from '@tanstack/react-router'
import { services, site } from '#/lib/site'

export function SiteFooter() {
  return (
    <footer className="bg-black text-sm text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <p className="font-bold uppercase">{site.name}</p>
          <p className="mt-2 text-white/70">{site.licence}</p>
          <p className="mt-1 text-white/70">{site.phone}</p>
        </div>
        <div>
          <p className="font-semibold">Services</p>
          <ul className="mt-2 space-y-1 text-white/70">
            {services.slice(0, 5).map((s) => (
              <li key={s.slug}>
                <Link to="/services/$slug" params={{ slug: s.slug }}>{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold">Company</p>
          <ul className="mt-2 space-y-1 text-white/70">
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/blogs">Blogs</Link></li>
            <li><Link to="/register/guard">Join as a guard</Link></li>
          </ul>
        </div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-white/50">
        © {new Date().getFullYear()} {site.name}™. All rights reserved.
      </p>
    </footer>
  )
}
