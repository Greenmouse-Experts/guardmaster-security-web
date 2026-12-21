import { Link } from '@tanstack/react-router'
import { services, site } from '#/lib/site'

export function SiteFooter() {
  return (
    <footer className="bg-black text-sm text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <p className="font-bold uppercase">{site.name}</p>
          <p className="mt-2 text-white/70">{site.licence}</p>
          <p className="mt-1 text-white/70">
            <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="hover:underline">{site.phone}</a>
          </p>
        </div>
        <nav aria-label="Services">
          <p className="font-semibold">Services</p>
          <ul className="mt-2 space-y-1 text-white/70">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to="/services/$slug" params={{ slug: s.slug }} className="hover:underline">{s.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company">
          <p className="font-semibold">Company</p>
          <ul className="mt-2 space-y-1 text-white/70">
            <li><Link to="/about" className="hover:underline">About Us</Link></li>
            <li><Link to="/services" className="hover:underline">Our Services</Link></li>
            <li><Link to="/service-areas" className="hover:underline">Service Areas</Link></li>
            <li><Link to="/faqs" className="hover:underline">FAQs</Link></li>
            <li><Link to="/blogs" className="hover:underline">Blogs</Link></li>
            <li><Link to="/academy" className="hover:underline">Academy</Link></li>
            <li><Link to="/jobcentre" className="hover:underline">JobCentre</Link></li>
            <li><Link to="/contact" className="hover:underline">Contact Us</Link></li>
            <li><Link to="/book-guard" className="hover:underline">Book a Guard</Link></li>
          </ul>
        </nav>
        <nav aria-label="Account and legal">
          <p className="font-semibold">Account &amp; Legal</p>
          <ul className="mt-2 space-y-1 text-white/70">
            <li><Link to="/register/guard" className="hover:underline">Register as a Guard</Link></li>
            <li><Link to="/register/client" className="hover:underline">Register as a Client</Link></li>
            <li><Link to="/login" className="hover:underline">Log In</Link></li>
            <li><Link to="/privacy" className="hover:underline">Privacy Notice</Link></li>
            <li><Link to="/terms" className="hover:underline">General Terms</Link></li>
            <li><Link to="/booking-terms" className="hover:underline">Booking Terms</Link></li>
            <li><Link to="/cancellation-refund" className="hover:underline">Cancellation &amp; Refund Policy</Link></li>
          </ul>
        </nav>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-white/50">
        © {new Date().getFullYear()} {site.name}™. All rights reserved.
      </p>
    </footer>
  )
}
