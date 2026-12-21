export const site = {
  name: 'Guardmaster Securityhaus',
  phone: '+1 437 545 1684',
  email: 'hello@guardmastersecurity.ca',
  licence: 'Ontario Licenced Security Agency # 30000044',
  tagline: 'Book Ontario Licenced Security Guards, Direct',
}

export interface ServiceArea {
  area: string
  locations: string
}

export const serviceAreas: ServiceArea[] = [
  {
    area: '1. Windsor and Immediate Area',
    locations:
      'Windsor, LaSalle, Tecumseh, Lakeshore, and Amherstburg. This is our primary service area.',
  },
  {
    area: '2. Additional Essex County Locations',
    locations:
      'Essex, Kingsville, and Leamington, including nearby communities such as Harrow, Cottam, and Ruthven.',
  },
  {
    area: '3. Chatham and Area',
    locations:
      'Chatham, Wallaceburg, Blenheim, Tilbury, Dresden, Ridgetown, and surrounding communities.',
  },
  {
    area: '4. London and Area',
    locations:
      'London is our main service location in this area. Requests in St. Thomas, Strathroy, and nearby communities are reviewed based on the schedule and staffing required.',
  },
  {
    area: '5. Sarnia, Woodstock, and Waterloo Region',
    locations:
      'Sarnia area: Sarnia, Point Edward, and Corunna. Woodstock area: Woodstock, Ingersoll, and Tillsonburg. Waterloo Region: Kitchener, Waterloo, and Cambridge.',
  },
  {
    area: '6. Hamilton and Area',
    locations:
      'Hamilton, Ancaster, Dundas, Stoney Creek, Waterdown, and Binbrook. Coverage is arranged according to the assignment and local guard availability.',
  },
  {
    area: '7. Toronto and the Greater Toronto Area',
    locations:
      'Toronto, including Etobicoke, North York, and Scarborough, as well as Mississauga, Brampton, Vaughan, Markham, Richmond Hill, and Pickering. Coverage is reviewed by location, schedule, and staffing requirements.',
  },
]

export interface Service {
  slug: string
  name: string
  summary: string
  image: string
  /** Seed catalogue copy pending the admin-managed catalogue (spec §6, §12).
   *  Replace with approved API/CMS content before launch. */
  useCases: string[]
  duties: string[]
}

// Seed catalogue from the website concept; admins will manage this list later.
export const services: Service[] = [
  {
    slug: 'mobile-patrol-security',
    name: 'Mobile Patrol Security',
    summary: 'Visible patrols and rapid response across multiple sites.',
    image: '/images/services/mobile-patrol-security.png',
    useCases: ['Multi-site properties needing periodic checks', 'Perimeter and lot monitoring outside staffed hours'],
    duties: ['Scheduled and random patrols with checkpoint reporting', 'Lock-up, alarm response and incident escalation'],
  },
  {
    slug: 'residential-security',
    name: 'Residential Security',
    summary: 'Protection for homes, condominiums and residential communities.',
    image: '/images/services/residential-security.png',
    useCases: ['Condominiums and gated communities', 'Private residences needing a consistent guard presence'],
    duties: ['Access control and visitor management', 'Common-area patrols and incident reporting'],
  },
  {
    slug: 'event-security',
    name: 'Event Security',
    summary: 'Crowd control, access management and safety for events.',
    image: '/images/services/event-security.png',
    useCases: ['Public and private events of varying size', 'Venues needing entry screening and crowd management'],
    duties: ['Ticket and credential checks', 'Crowd monitoring and safe egress support'],
  },
  {
    slug: 'corporate-security',
    name: 'Corporate Security',
    summary: 'Professional protection for offices, staff and corporate assets.',
    image: '/images/services/corporate-security.png',
    useCases: ['Offices and corporate campuses', 'Reception and loading-dock coverage'],
    duties: ['Lobby access control and visitor escort procedures', 'Patrols, alarm response and incident reporting'],
  },
  {
    slug: 'school-security',
    name: 'School Security',
    summary: 'Safe campuses through vigilant, courteous guarding.',
    image: '/images/services/school-security.png',
    useCases: ['Schools and campuses', 'After-hours and event coverage'],
    duties: ['Entry screening and visitor sign-in', 'Perimeter patrols and emergency-response support'],
  },
  {
    slug: 'concierge-security',
    name: 'Concierge Security',
    summary: 'Front-desk presence combining hospitality with security.',
    image: '/images/services/concierge-security.png',
    useCases: ['Residential hotel-style buildings', 'Corporate front desks needing a service-first presence'],
    duties: ['Concierge and parcel handling', 'Access control with a hospitality standard'],
  },
  {
    slug: 'private-security',
    name: 'Private Security',
    summary: 'Discreet personal and private-property protection.',
    image: '/images/services/private-security.png',
    useCases: ['Individuals needing close, discreet protection', 'Private properties and estates'],
    duties: ['Personal protection within approved scope', 'Property checks and access management'],
  },
  {
    slug: 'loss-prevention-services',
    name: 'Loss Prevention Services',
    summary: 'Retail loss prevention and asset protection controls.',
    image: '/images/services/loss-prevention-services.png',
    useCases: ['Retail stores and distribution points', 'High-shrinkage environments'],
    duties: ['Floor presence and deterrence', 'Incident documentation and recovery support within legal scope'],
  },
  {
    slug: 'hospital-security',
    name: 'Hospital Security',
    summary: 'Calm, trained security for healthcare environments.',
    image: '/images/services/hospital-security.png',
    useCases: ['Hospitals and clinics', 'Facilities needing de-escalation-capable guards'],
    duties: ['Access control and wayfinding support', 'De-escalation and incident response assistance'],
  },
  {
    slug: 'construction-site-security',
    name: 'Construction Site Security',
    summary: 'Theft deterrence and access control for active sites.',
    image: '/images/services/construction-site-security.png',
    useCases: ['Active construction sites', 'Sites storing equipment and materials overnight'],
    duties: ['Gate access control and delivery checks', 'Night patrols and theft reporting'],
  },
]

/** Primary public navigation, second header row (per approved header design). */
export const publicNav = [
  { label: 'About Us', to: '/about' },
  { label: 'Our Services', to: '/services' },
  { label: 'Service Areas', to: '/service-areas' },
  { label: 'FAQs', to: '/faqs' },
  { label: 'Blogs', to: '/blogs' },
  { label: 'Academy', to: '/academy' },
  { label: 'JobCentre', to: '/jobcentre' },
  { label: 'Contact Us', to: '/contact' },
] as const

/** Header account CTAs, first row (Book a Guard remains in footer/page CTAs). */
export const publicCtas = [
  { label: 'Register As A Guard', to: '/register/guard' },
  { label: 'Register As A Client', to: '/register/client' },
  { label: 'Log In', to: '/login' },
] as const
