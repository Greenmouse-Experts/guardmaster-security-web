import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { Menu, X } from 'lucide-react'
import { publicNav, site } from '#/lib/site'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link to="/" aria-label={site.name}>
          <img src="/images/logos/logo-horizontal.png" alt={site.name} className="h-10 w-auto" />
        </Link>
        <nav className="hidden items-center gap-6 text-sm lg:flex">
          {publicNav.map((i) => (
            <Link key={i.to} to={i.to} className="hover:underline" activeProps={{ className: 'font-semibold' }}>
              {i.label}
            </Link>
          ))}
          <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="rounded-full border border-black px-4 py-2">
            {site.phone}
          </a>
        </nav>
        <button className="lg:hidden" aria-label="Toggle menu" onClick={() => setOpen((o) => !o)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-3 border-t px-4 py-4 text-sm lg:hidden">
          {publicNav.map((i) => (
            <Link key={i.to} to={i.to} onClick={() => setOpen(false)}>
              {i.label}
            </Link>
          ))}
          <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
        </nav>
      )}
    </header>
  )
}
