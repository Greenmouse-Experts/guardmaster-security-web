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
  image: string
}

// Seed catalogue from the website concept; admins will manage this list later.
export const services: Service[] = [
  { slug: 'mobile-patrol-security', name: 'Mobile Patrol Security', summary: 'Visible patrols and rapid response across multiple sites.', image: '/images/services/mobile-patrol-security.png' },
  { slug: 'residential-security', name: 'Residential Security', summary: 'Protection for homes, condominiums and residential communities.', image: '/images/services/residential-security.png' },
  { slug: 'event-security', name: 'Event Security', summary: 'Crowd control, access management and safety for events.', image: '/images/services/event-security.png' },
  { slug: 'corporate-security', name: 'Corporate Security', summary: 'Professional protection for offices, staff and corporate assets.', image: '/images/services/corporate-security.png' },
  { slug: 'school-security', name: 'School Security', summary: 'Safe campuses through vigilant, courteous guarding.', image: '/images/services/school-security.png' },
  { slug: 'concierge-security', name: 'Concierge Security', summary: 'Front-desk presence combining hospitality with security.', image: '/images/services/concierge-security.png' },
  { slug: 'private-security', name: 'Private Security', summary: 'Discreet personal and private-property protection.', image: '/images/services/private-security.png' },
  { slug: 'loss-prevention-services', name: 'Loss Prevention Services', summary: 'Retail loss prevention and asset protection controls.', image: '/images/services/loss-prevention-services.png' },
  { slug: 'hospital-security', name: 'Hospital Security', summary: 'Calm, trained security for healthcare environments.', image: '/images/services/hospital-security.png' },
  { slug: 'construction-site-security', name: 'Construction Site Security', summary: 'Theft deterrence and access control for active sites.', image: '/images/services/construction-site-security.png' },
]

export const publicNav = [
  { label: 'Register As a Guard', to: '/register/guard' },
  { label: 'Register As A Client', to: '/register/client' },
  { label: 'Services', to: '/services' },
  { label: 'About Us', to: '/about' },
  { label: 'Blogs', to: '/blogs' },
  { label: 'Log In', to: '/login' },
] as const
