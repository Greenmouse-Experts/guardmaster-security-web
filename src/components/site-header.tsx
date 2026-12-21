import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { Menu, X } from 'lucide-react'
import { publicCtas, publicNav, site } from '#/lib/site'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" aria-label={site.name}>
          <img src="/images/logos/logo-horizontal.png" alt={site.name} className="h-10 w-auto" />
        </Link>
        <nav className="hidden items-center gap-4 text-sm xl:flex" aria-label="Primary">
          {publicNav.map((i) => (
            <Link key={i.to} to={i.to} className="hover:underline" activeProps={{ className: 'font-semibold' }}>
              {i.label}
            </Link>
          ))}
        </nav>
        <nav className="hidden items-center gap-2 text-sm lg:flex" aria-label="Account">
          {publicCtas.map((i) => (
            <Link
              key={i.to}
              to={i.to}
              className={
                i.label === 'Book a Guard'
                  ? 'rounded-full bg-black px-4 py-2 font-semibold text-white hover:bg-neutral-800'
                  : 'rounded-full border border-black px-3 py-2 hover:bg-neutral-100'
              }
            >
              {i.label}
            </Link>
          ))}
          <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="px-2 font-medium whitespace-nowrap hover:underline">
            {site.phone}
          </a>
        </nav>
        <button className="lg:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-3 border-t px-4 py-4 text-sm lg:hidden" aria-label="Mobile">
          {[...publicNav, ...publicCtas].map((i) => (
            <Link key={i.to} to={i.to} onClick={() => setOpen(false)} activeProps={{ className: 'font-semibold' }}>
              {i.label}
            </Link>
          ))}
          <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
        </nav>
      )}
    </header>
  )
}
