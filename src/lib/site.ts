export const site = {
  name: 'Guardmaster Securityhaus',
  phone: '+1 437 545 1684',
  licence: 'Ontario Licenced Security Agency # 30000044',
  tagline: 'Book Ontario Licenced Security Guards, Direct',
}

export interface Service {
  slug: string
  name: string
  summary: string
}

// Seed catalogue from the website concept; admins will manage this list later.
export const services: Service[] = [
  { slug: 'mobile-patrol-security', name: 'Mobile Patrol Security', summary: 'Visible patrols and rapid response across multiple sites.' },
  { slug: 'residential-security', name: 'Residential Security', summary: 'Protection for homes, condominiums and residential communities.' },
  { slug: 'event-security', name: 'Event Security', summary: 'Crowd control, access management and safety for events.' },
  { slug: 'corporate-security', name: 'Corporate Security', summary: 'Professional protection for offices, staff and corporate assets.' },
  { slug: 'school-security', name: 'School Security', summary: 'Safe campuses through vigilant, courteous guarding.' },
  { slug: 'concierge-security', name: 'Concierge Security', summary: 'Front-desk presence combining hospitality with security.' },
  { slug: 'private-security', name: 'Private Security', summary: 'Discreet personal and private-property protection.' },
  { slug: 'loss-prevention-services', name: 'Loss Prevention Services', summary: 'Retail loss prevention and asset protection controls.' },
  { slug: 'hospital-security', name: 'Hospital Security', summary: 'Calm, trained security for healthcare environments.' },
  { slug: 'construction-site-security', name: 'Construction Site Security', summary: 'Theft deterrence and access control for active sites.' },
]

export const publicNav = [
  { label: 'Register As a Guard', to: '/register/guard' },
  { label: 'Register As A Client', to: '/register/client' },
  { label: 'Services', to: '/services' },
  { label: 'About Us', to: '/about' },
  { label: 'Blogs', to: '/blogs' },
  { label: 'Log In', to: '/login' },
] as const
