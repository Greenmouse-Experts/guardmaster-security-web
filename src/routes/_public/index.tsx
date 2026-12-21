import { useEffect, useRef, useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import Autoplay from 'embla-carousel-autoplay'
import {
  ArrowRight,
  Award,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  Eye,
  FileText,
  Flag,
  HandHeart,
  Handshake,
  IdCard,
  Mail,
  MapPin,
  QrCode,
  Shield,
  ShieldCheck,
  User,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '#/components/ui/carousel'
import { usePublicServices } from '#/api/public/hooks'
import { services, site } from '#/lib/site'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '#/components/ui/accordion'

export const Route = createFileRoute('/_public/')({ component: Home })

const slideTwoHighlights = [
  'Flexible Scheduling',
  'Site-Specific Coverage',
  'Clear Quotes',
]

const slideThreeFeatures = [
  'Verified Guards',
  'Instant Booking',
  'Flexible Options',
  '24/7 Support',
  'Secure Payments',
  'Trusted Platform',
]

const SLIDE_COUNT = 3

type Step = { icon: LucideIcon; title: string; description: string }

const clientSteps: Step[] = [
  {
    icon: User,
    title: 'Create Your Client Account',
    description: 'Enter your contact and organization details.',
  },
  {
    icon: CalendarDays,
    title: 'Request Security Coverage',
    description: 'Share the location, dates, hours and duties.',
  },
  {
    icon: ClipboardCheck,
    title: 'Review Your Quote',
    description: 'Approve the scope and quote to confirm coverage.',
  },
]

const guardSteps: Step[] = [
  {
    icon: IdCard,
    title: 'Create Your Guard Profile',
    description: 'Add your contact details, experience and availability.',
  },
  {
    icon: Award,
    title: 'Submit Your Ontario Licence',
    description: 'Provide your licence details for review.',
  },
  {
    icon: Mail,
    title: 'Hear From Our Team',
    description: "We'll contact you about next steps and suitable assignments.",
  },
]

const whyChooseUs: Step[] = [
  {
    icon: ShieldCheck,
    title: 'Registered, Licenced And Insured',
    description:
      'Guardmaster Securityhaus is a registered, licenced and insured agency. We hold Ontario Licenced Security Agency #30000044',
  },
  {
    icon: IdCard,
    title: 'Ontario Licenced Guards',
    description:
      'For our Guards, we use a documented process covering identity and background checks, licensing, fitness, training, communication skills, site-specific briefing, and performance monitoring.',
  },
  {
    icon: MapPin,
    title: 'Coverage For Your Site',
    description:
      'Tell us about your assignment, property, site, workplace or event. We carefully design and scope your coverage.',
  },
  {
    icon: FileText,
    title: 'Clear Quotes',
    description: 'Review the proposed duties, schedule and price before confirming.',
  },
  {
    icon: ClipboardList,
    title: 'A Report After Every Shift',
    description:
      'See what was completed, what happened on site, and what needs follow-up in a clear shift report.',
  },
  {
    icon: CalendarDays,
    title: 'Flexible Scheduling',
    description: 'Tell us whether you need coverage for one assignment or on a recurring basis.',
  },
]

type Faq = { id: string; question: string; answer: string }

const clientFaqs: Faq[] = [
  {
    id: 'what-is-guardmaster-securityhaus',
    question: 'What Is Guardmaster Securityhaus?',
    answer: 'We are a Windsor-based security guard agency. Ontario security agency licence #30000044.',
  },
  {
    id: 'what-security-services-do-you-provide',
    question: 'What Security Services Do You Provide?',
    answer:
      'We provide licensed guards for site, concierge, event, mobile patrol, corporate and residential security, scoped to your property, schedule and duties.',
  },
  {
    id: 'how-do-i-book-a-guard',
    question: 'How Do I Book A Guard?',
    answer:
      'Create a free client account, tell us about your site and schedule, and review your quote. Once you approve the quote, we confirm coverage and complete the final assignment — no instant bookings.',
  },
  {
    id: 'how-much-does-security-coverage-cost',
    question: 'How Much Does Security Coverage Cost?',
    answer:
      'Pricing depends on the site, schedule and duties involved. Every request is reviewed by Guardmaster and quoted clearly before you confirm — the full price is shown before you commit.',
  },
  {
    id: 'how-do-you-verify-your-guards',
    question: 'How Do You Verify Your Guards?',
    answer:
      'Guards go through a documented process covering identity and background checks, Ontario licensing, fitness, training, communication skills and site-specific briefing before they are matched with assignments.',
  },
  {
    id: 'where-do-you-provide-coverage',
    question: 'Where Do You Provide Coverage?',
    answer:
      'We are based in Windsor and provide licensed guard coverage across Ontario, matched to your site and requirements.',
  },
  {
    id: 'can-i-arrange-recurring-coverage',
    question: 'Can I Arrange Recurring Coverage?',
    answer:
      'Yes. Tell us whether you need coverage for a single assignment or on a recurring schedule, and we will scope and quote it accordingly.',
  },
  {
    id: 'will-i-receive-a-shift-report',
    question: 'Will I Receive A Shift Report?',
    answer:
      'Yes. After every shift you receive a clear report covering what was completed, what happened on site, and anything that needs follow-up.',
  },
]

const guardFaqs: Faq[] = [
  {
    id: 'how-do-i-register-as-a-guard',
    question: 'How Do I Register As A Guard?',
    answer:
      'Create your free guard profile with your contact details, experience and availability, then submit your Ontario licence for review. Our team will contact you about next steps.',
  },
  {
    id: 'what-licence-do-i-need',
    question: 'What Licence Do I Need?',
    answer:
      'You need a valid Ontario security guard licence. We verify licence details during registration before you can be matched with assignments.',
  },
  {
    id: 'what-information-do-i-need-to-provide',
    question: 'What Information Do I Need To Provide?',
    answer:
      'Your contact details, experience, availability and Ontario licence details — plus photo ID when requested during verification.',
  },
  {
    id: 'how-are-guards-matched-with-assignments',
    question: 'How Are Guards Matched With Assignments?',
    answer:
      'Guardmaster reviews your profile, licence and availability, then matches you with suitable assignments and sends you an offer to accept or decline.',
  },
  {
    id: 'does-it-cost-anything-to-register',
    question: 'Does It Cost Anything To Register?',
    answer: 'No. Registering as a guard is free.',
  },
  {
    id: 'can-i-choose-which-assignments-i-accept',
    question: 'Can I Choose Which Assignments I Accept?',
    answer:
      'Yes. Assignments are sent as offers — you can accept or decline each one based on your availability and preferences.',
  },
  {
    id: 'how-do-i-update-my-availability',
    question: 'How Do I Update My Availability?',
    answer:
      'Update your availability in your guard profile at any time so we only match you with assignments that fit your schedule.',
  },
  {
    id: 'who-can-i-contact-for-help',
    question: 'Who Can I Contact For Help?',
    answer: 'Email us at hello@guardmastersecurity.ca and our team will get back to you.',
  },
]

const coreValues: Step[] = [
  {
    icon: Handshake,
    title: 'Discretion & Trust',
    description: 'We handle sensitive information with care and act with integrity.',
  },
  {
    icon: ClipboardCheck,
    title: 'Professionalism & Excellence',
    description: 'We prepare our guards for each assignment and hold them to clear standards.',
  },
  {
    icon: HandHeart,
    title: 'Personalized Care',
    description: 'We listen to each client and tailor coverage to their site and priorities.',
  },
  {
    icon: Shield,
    title: 'Proactive Protection',
    description: 'We look for emerging risks and communicate concerns early.',
  },
]

const partners = [
  'Bark Professional',
  'Association of Chartered Loss Prevention Specialists of Canada',
  'Guardmaster Institute',
  'VirtualGuarding.com',
  'Ontario — Security Agency Licence #30000044',
  'Society for Professional Background Screeners',
  'The Security Institute',
]

function ImagePlaceholder({ label = 'Image coming soon' }: { label?: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="flex min-h-72 items-center justify-center bg-neutral-200 lg:min-h-full"
    >
      <span className="text-sm font-medium text-neutral-500">{label}</span>
    </div>
  )
}

function QrPlaceholder() {
  return (
    <div
      role="img"
      aria-label="QR code coming soon"
      className="flex h-20 w-20 shrink-0 items-center justify-center border border-dashed border-neutral-400 bg-white/70"
    >
      <QrCode className="h-8 w-8 text-neutral-500" aria-hidden="true" />
    </div>
  )
}

function ProcessStepCard({ step, index }: { step: Step; index: number }) {
  const Icon = step.icon
  return (
    <li className="flex gap-5 rounded-2xl border border-[#e6ddcf] bg-white p-6">
      <div className="flex items-center">
        <Icon className="h-10 w-10 text-neutral-900" strokeWidth={1.5} aria-hidden="true" />
      </div>
      <div className="w-px shrink-0 bg-[#e6ddcf]" aria-hidden="true" />
      <div>
        <span
          className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f1ead9] text-sm font-semibold text-neutral-900"
          aria-hidden="true"
        >
          {index + 1}
        </span>
        <h4 className="mt-3 font-semibold text-neutral-900">{step.title}</h4>
        <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">{step.description}</p>
      </div>
    </li>
  )
}

function WhyCard({ item }: { item: Step }) {
  const Icon = item.icon
  return (
    <li className="flex gap-5 rounded-2xl border border-[#e6ddcf] bg-white p-6">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#f7f0e3]">
        <Icon className="h-7 w-7 text-neutral-900" strokeWidth={1.5} aria-hidden="true" />
      </div>
      <div className="w-px shrink-0 bg-[#e6ddcf]" aria-hidden="true" />
      <div>
        <h3 className="font-bold text-neutral-900">{item.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-neutral-700">{item.description}</p>
      </div>
    </li>
  )
}

function Home() {
  const { data } = usePublicServices()
  const liveNames = (data?.items ?? []).map((s) => s.name).filter(Boolean)
  const serviceNames = liveNames.length > 0 ? liveNames : services.map((s) => s.name)

  const [api, setApi] = useState<CarouselApi>()
  const [selectedIndex, setSelectedIndex] = useState(0)
  const autoplayRef = useRef(
    Autoplay({
      delay: 7000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    }),
  )

  useEffect(() => {
    if (!api) return
    const handleSelect = () => setSelectedIndex(api.selectedScrollSnap())
    handleSelect()
    api.on('select', handleSelect)
    api.on('reInit', handleSelect)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      autoplayRef.current.stop()
    }
    return () => {
      api.off('select', handleSelect)
      api.off('reInit', handleSelect)
    }
  }, [api])

  return (
    <>
      <section aria-label="Featured Guardmaster highlights" className="relative bg-neutral-100">
        <Carousel
          setApi={setApi}
          opts={{ loop: true, align: 'start' }}
          plugins={[autoplayRef.current]}
          className="w-full"
        >
          <CarouselContent className="ml-0">
            {/* Slide 1 */}
            <CarouselItem className="pl-0">
              <div className="relative flex min-h-[540px] items-center overflow-hidden bg-neutral-100 md:min-h-[600px]">
                <img
                  src="/images/home/slide_1.png"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[72%_top] md:object-right-top"
                />
                <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 pb-24 md:py-20 md:pb-24">
                  <div className="max-w-lg rounded-2xl bg-white/90 p-6 md:max-w-xl md:rounded-none md:bg-transparent md:p-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-600">
                      {site.licence}
                    </p>
                    <h1 className="mt-2 text-4xl font-bold leading-tight text-neutral-900 md:text-5xl">
                      {site.tagline}
                    </h1>
                    <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2 text-sm text-neutral-800 sm:grid-cols-2">
                      {serviceNames.map((name) => (
                        <li key={name} className="flex items-center gap-2">
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-black"
                            aria-hidden="true"
                          />
                          <span>{name}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <Link
                        to="/book-guard"
                        className="inline-block rounded-full bg-black px-6 py-3 font-semibold text-white transition hover:bg-neutral-800"
                      >
                        Request A Security Guard Service
                      </Link>
                      <Link
                        to="/services"
                        className="inline-block rounded-full border border-black bg-white px-6 py-3 font-semibold text-neutral-900 transition hover:bg-neutral-100"
                      >
                        Browse Services
                      </Link>
                    </div>
                    <p className="mt-4 text-sm text-neutral-700">
                      Every request is reviewed and quoted by Guardmaster before a guard is assigned
                      — no instant bookings.
                    </p>
                  </div>
                </div>
              </div>
            </CarouselItem>

            {/* Slide 2 */}
            <CarouselItem className="pl-0">
              <div className="relative flex min-h-[540px] items-center overflow-hidden bg-neutral-100 md:min-h-[600px]">
                <img
                  src="/images/home/slide_2.png"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[72%_top] md:object-[70%_20%]"
                />
                <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 pb-24 md:py-20 md:pb-24">
                  <div className="max-w-lg rounded-2xl bg-white/92 p-6 shadow-sm md:p-8">
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-600">
                      Security Services
                    </p>
                    <h2 className="mt-2 text-4xl font-bold leading-tight text-neutral-900 md:text-5xl">
                      Security Coverage Planned Around Your Needs
                    </h2>
                    <p className="mt-5 text-base leading-relaxed text-neutral-800 md:text-lg">
                      From mobile patrols and concierge services to event, corporate and residential
                      security, Guardmaster helps you define the right coverage for your site,
                      schedule and security requirements.
                    </p>
                    <ul className="mt-6 flex flex-wrap gap-3 text-sm font-medium text-neutral-900">
                      {slideTwoHighlights.map((item) => (
                        <li
                          key={item}
                          className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 bg-neutral-50 px-3.5 py-1.5"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-black" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8">
                      <Link
                        to="/services"
                        className="inline-block rounded-full bg-black px-6 py-3 font-semibold text-white transition hover:bg-neutral-800"
                      >
                        Explore Our Security Services
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>

            {/* Slide 3 */}
            <CarouselItem className="pl-0">
              <div className="relative flex min-h-[540px] items-center overflow-hidden bg-neutral-100 md:min-h-[600px]">
                <img
                  src="/images/home/slide_3.png"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[70%_top] md:object-[72%_15%]"
                />
                <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 pb-24 md:py-20 md:pb-24">
                  <div className="max-w-lg rounded-2xl bg-white/92 p-6 shadow-sm md:p-8">
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-600">
                      Quick. Reliable. Professional.
                    </p>
                    <h2 className="mt-2 text-4xl font-bold leading-tight text-neutral-900 md:text-5xl">
                      Find &amp; Book Trusted Security Personnel
                    </h2>
                    <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm font-medium text-neutral-900">
                      {slideThreeFeatures.map((feature) => (
                        <li key={feature} className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-black" aria-hidden="true" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8">
                      <Link
                        to="/book-guard"
                        className="inline-block rounded-full bg-black px-6 py-3 font-semibold text-white transition hover:bg-neutral-800"
                      >
                        Request a Security Guard Service
                      </Link>
                    </div>
                    <p className="mt-4 text-sm font-semibold text-neutral-800">
                      Your Safety, Our Priority
                    </p>
                  </div>
                </div>
              </div>
            </CarouselItem>
          </CarouselContent>

          {/* Controls */}
          <div className="pointer-events-none absolute inset-x-0 bottom-6 z-20">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4">
              <div
                className="pointer-events-auto flex items-center gap-2"
                role="tablist"
                aria-label="Choose slide"
              >
                {Array.from({ length: SLIDE_COUNT }, (_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={selectedIndex === idx}
                    aria-label={`Show slide ${idx + 1} of ${SLIDE_COUNT}`}
                    onClick={() => api?.scrollTo(idx)}
                    className={`h-2.5 cursor-pointer rounded-full transition-all ${
                      selectedIndex === idx
                        ? 'w-8 bg-black'
                        : 'w-2.5 bg-black/30 hover:bg-black/55'
                    }`}
                  />
                ))}
              </div>
              <div className="pointer-events-auto flex items-center gap-2">
                <CarouselPrevious
                  size="icon"
                  className="static translate-y-0 border-neutral-300 bg-white/90 text-neutral-900 backdrop-blur-xs hover:bg-white"
                />
                <CarouselNext
                  size="icon"
                  className="static translate-y-0 border-neutral-300 bg-white/90 text-neutral-900 backdrop-blur-xs hover:bg-white"
                />
              </div>
            </div>
          </div>
        </Carousel>
      </section>

      {/* Matched guards intro — image placeholder, photo to be added later */}
      <section aria-labelledby="match-guards-heading" className="bg-[#faf6ef]">
        <div className="grid lg:grid-cols-2">
          <div className="flex items-center justify-center px-4 py-16 md:py-24">
            <div className="w-full max-w-xl">
              <h2
                id="match-guards-heading"
                className="text-3xl font-bold leading-tight text-neutral-900 md:text-[2.75rem]"
              >
                We Match Clients with Licenced, Verified, Trained, And Validated Security Guards
              </h2>
              <Link
                to="/book-guard"
                className="mt-8 inline-flex items-center gap-3 rounded-xl bg-neutral-900 px-8 py-4 text-lg font-semibold text-white transition hover:bg-neutral-800"
              >
                Book A Guard
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <ImagePlaceholder label="Security guards image coming soon" />
        </div>
      </section>

      {/* How our process works — clients and guards */}
      <section aria-labelledby="how-process-heading" className="bg-[#faf6ef] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4">
          <h2
            id="how-process-heading"
            className="text-center text-3xl font-bold text-neutral-900 md:text-4xl"
          >
            How Our Process Works
          </h2>

          <div className="mt-12 flex items-center gap-4 md:gap-8">
            <span className="h-px flex-1 bg-[#d8cbb2]" aria-hidden="true" />
            <h3 className="text-xl font-semibold text-neutral-900 md:text-2xl">
              Need A Security Guard Service?
            </h3>
            <span className="h-px flex-1 bg-[#d8cbb2]" aria-hidden="true" />
          </div>
          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {clientSteps.map((step, i) => (
              <ProcessStepCard key={step.title} step={step} index={i} />
            ))}
          </ol>
          <div className="mt-8 flex justify-center">
            <Link
              to="/register/client"
              className="inline-block rounded-xl bg-neutral-900 px-8 py-3.5 font-semibold text-white transition hover:bg-neutral-800"
            >
              Register As A Client
            </Link>
          </div>

          <div className="mt-16 flex items-center gap-4 md:gap-8">
            <span className="h-px flex-1 bg-[#d8cbb2]" aria-hidden="true" />
            <h3 className="text-center text-xl font-semibold text-neutral-900 md:text-2xl">
              Are You A Licensed Security Guard?
            </h3>
            <span className="h-px flex-1 bg-[#d8cbb2]" aria-hidden="true" />
          </div>
          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {guardSteps.map((step, i) => (
              <ProcessStepCard key={step.title} step={step} index={i} />
            ))}
          </ol>
          <div className="mt-8 flex justify-center">
            <Link
              to="/register/guard"
              className="inline-block rounded-xl bg-neutral-900 px-8 py-3.5 font-semibold text-white transition hover:bg-neutral-800"
            >
              Register As A Guard
            </Link>
          </div>
        </div>
      </section>

      {/* Why clients choose Guardmaster Securityhaus */}
      <section aria-labelledby="why-choose-heading" className="bg-[#faf6ef] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4">
          <h2
            id="why-choose-heading"
            className="text-center text-3xl font-bold text-neutral-900 md:text-4xl"
          >
            Why Clients Choose Guardmaster Securityhaus
          </h2>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((item) => (
              <WhyCard key={item.title} item={item} />
            ))}
          </ul>
        </div>
      </section>

      {/* For clients — image placeholder, photo to be added later */}
      <section aria-labelledby="ready-to-book-heading" className="bg-[#faf6ef]">
        <div className="grid lg:grid-cols-2">
          <div className="flex items-center justify-center px-4 py-16 md:py-24">
            <div className="w-full max-w-xl">
              <p className="text-lg font-medium text-neutral-800">For Clients</p>
              <h2
                id="ready-to-book-heading"
                className="mt-3 text-3xl font-bold leading-tight text-neutral-900 md:text-[2.75rem]"
              >
                Ready to Book A Guard?
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-neutral-800 md:text-xl">
                Create a free client account, choose your guard and see the full price before you
                confirm.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  to="/book-guard"
                  className="inline-flex items-center gap-3 rounded-xl bg-neutral-900 px-8 py-4 text-lg font-semibold text-white transition hover:bg-neutral-800"
                >
                  Book A Guard
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
                <QrPlaceholder />
              </div>
            </div>
          </div>
          <ImagePlaceholder label="Client booking image coming soon" />
        </div>
      </section>

      {/* For guards — image placeholder, photo to be added later */}
      <section aria-labelledby="next-assignment-heading" className="bg-[#faf6ef]">
        <div className="grid lg:grid-cols-2">
          <ImagePlaceholder label="Guard image coming soon" />
          <div className="flex items-center justify-center px-4 py-16 md:py-24">
            <div className="w-full max-w-xl">
              <p className="text-lg font-medium text-neutral-800">For Guards</p>
              <h2
                id="next-assignment-heading"
                className="mt-3 text-3xl font-bold leading-tight text-neutral-900 md:text-[2.75rem]"
              >
                Find Your Next Assignment
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-neutral-800 md:text-xl">
                Licensed Ontario security guards can register for free. Share your experience and
                availability so we can match you with suitable assignments.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  to="/register/guard"
                  className="inline-flex items-center gap-3 rounded-xl bg-neutral-900 px-8 py-4 text-lg font-semibold text-white transition hover:bg-neutral-800"
                >
                  Register As A Guard
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
                <QrPlaceholder />
              </div>
              <p className="mt-6 text-neutral-800">
                Have your Ontario security guard licence and photo ID ready.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-heading" className="bg-[#faf6ef] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4">
          <h2
            id="faq-heading"
            className="text-center text-3xl font-bold text-neutral-900 md:text-4xl"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-center text-neutral-700 md:text-lg">
            Booking and registration with Guardmaster Securityhaus.
          </p>

          <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <h3 className="text-2xl font-bold text-neutral-900">For Clients</h3>
              <Accordion
                defaultValue={['what-is-guardmaster-securityhaus']}
                className="mt-5 gap-3"
              >
                {clientFaqs.map((faq) => (
                  <AccordionItem
                    key={faq.id}
                    value={faq.id}
                    className="rounded-xl border border-[#e6ddcf] bg-white px-5"
                  >
                    <AccordionTrigger className="py-4 text-base font-semibold text-neutral-900 hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="border-t border-[#e6ddcf] pt-4 pb-5 text-sm leading-relaxed text-neutral-700">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-neutral-900">For Guards</h3>
              <Accordion className="mt-5 gap-3">
                {guardFaqs.map((faq) => (
                  <AccordionItem
                    key={faq.id}
                    value={faq.id}
                    className="rounded-xl border border-[#e6ddcf] bg-white px-5"
                  >
                    <AccordionTrigger className="py-4 text-base font-semibold text-neutral-900 hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="border-t border-[#e6ddcf] pt-4 pb-5 text-sm leading-relaxed text-neutral-700">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>

          <p className="mt-12 text-center">
            <a
              href={`mailto:${site.email}`}
              className="text-neutral-900 underline underline-offset-4 transition hover:text-neutral-600"
            >
              {site.email}
            </a>
          </p>
        </div>
      </section>

      {/* Mission & vision — image placeholder, photo to be added later */}
      <section aria-label="Our mission, vision and core values" className="bg-[#faf6ef]">
        <div className="grid lg:grid-cols-2">
          <ImagePlaceholder label="Guardmaster lobby image coming soon" />
          <div className="flex items-center bg-[#15181b] px-4 py-16 md:py-24 lg:px-16">
            <div className="mx-auto w-full max-w-xl lg:mx-0">
              <div className="flex items-stretch gap-6 md:gap-8">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center self-center rounded-full bg-[#f3ead9] md:h-20 md:w-20">
                  <Flag
                    className="h-8 w-8 text-neutral-900 md:h-9 md:w-9"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>
                <div className="w-px shrink-0 bg-white/25" aria-hidden="true" />
                <div>
                  <h3 className="text-2xl font-bold text-white md:text-[2rem]">Mission</h3>
                  <p className="mt-2 leading-relaxed text-neutral-300">
                    We provide licensed security guards and plan each assignment around the people,
                    property and operations our clients need to protect.
                  </p>
                </div>
              </div>

              <div className="my-8 h-px bg-[#cbbf9f]/60 md:my-10" aria-hidden="true" />

              <div className="flex items-stretch gap-6 md:gap-8">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center self-center rounded-full bg-[#f3ead9] md:h-20 md:w-20">
                  <Eye
                    className="h-8 w-8 text-neutral-900 md:h-9 md:w-9"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>
                <div className="w-px shrink-0 bg-white/25" aria-hidden="true" />
                <div>
                  <h3 className="text-2xl font-bold text-white md:text-[2rem]">Vision</h3>
                  <p className="mt-2 leading-relaxed text-neutral-300">
                    To be a trusted security partner for Ontario businesses and communities, known
                    for professional guards, clear communication and dependable service.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-16 md:py-24">
          <h3 className="text-center text-3xl font-bold text-neutral-900 md:text-4xl">
            Core Values
          </h3>
          <div className="mx-auto mt-4 h-px w-24 bg-[#cbbf9f]" aria-hidden="true" />
          <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {coreValues.map((value, i) => {
              const Icon = value.icon
              return (
                <li
                  key={value.title}
                  className={`px-2 text-center lg:px-8 ${i > 0 ? 'lg:border-l lg:border-[#ddd2bd]' : ''}`}
                >
                  <Icon
                    className="mx-auto h-10 w-10 text-neutral-900"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <h4 className="mt-4 font-bold text-neutral-900">{value.title}</h4>
                  <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-neutral-700">
                    {value.description}
                  </p>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Partnerships marquee — logos to be added later */}
      <section
        aria-labelledby="partners-heading"
        className="overflow-hidden bg-[#faf6ef] py-16 md:py-24"
      >
        <h2
          id="partners-heading"
          className="px-4 text-center text-3xl font-bold text-neutral-900 md:text-4xl"
        >
          Our Certification, Partnerships And Affiliation
        </h2>
        <div className="mt-10 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
            {[0, 1].map((copy) => (
              <div key={copy} aria-hidden={copy === 1} className="flex gap-5 pr-5">
                {partners.map((partner) => (
                  <div
                    key={partner}
                    role="img"
                    aria-label={partner}
                    className="flex h-44 w-72 shrink-0 items-center justify-center rounded-2xl border border-[#e6ddcf] bg-white px-6 text-center text-sm font-medium text-neutral-500"
                  >
                    {partner}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
