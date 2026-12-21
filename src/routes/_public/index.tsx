import { useEffect, useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react'
import { usePublicServices } from '#/api/public/hooks'
import { services, site } from '#/lib/site'

export const Route = createFileRoute('/_public/')({ component: Home })

const slideTwoHighlights = [
  'Flexible Scheduling',
  'Site-Specific Coverage',
  'Clear Quotes',
]

const SLIDE_COUNT = 2
const AUTO_ADVANCE_MS = 7000

function Home() {
  const { data } = usePublicServices()
  const liveNames = (data?.items ?? []).map((s) => s.name).filter(Boolean)
  const serviceNames = liveNames.length > 0 ? liveNames : services.map((s) => s.name)

  const [activeSlide, setActiveSlide] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDE_COUNT)
    }, AUTO_ADVANCE_MS)
    return () => window.clearInterval(timer)
  }, [paused])

  const goToPrev = () => setActiveSlide((prev) => (prev - 1 + SLIDE_COUNT) % SLIDE_COUNT)
  const goToNext = () => setActiveSlide((prev) => (prev + 1) % SLIDE_COUNT)

  return (
    <>
      <section
        aria-roledescription="carousel"
        aria-label="Featured Guardmaster highlights"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
        className="relative flex min-h-[540px] items-center overflow-hidden bg-neutral-100 md:min-h-[600px]"
      >
        {/* Background slide images */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 transition-opacity duration-700 ${
            activeSlide === 0 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src="/images/home/slide_1.png"
            alt=""
            className="h-full w-full object-cover object-[72%_top] md:object-right-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#f3f3f3]/95 via-[#f3f3f3]/80 to-[#f3f3f3]/15 md:from-[#f3f3f3]/90 md:via-[#f3f3f3]/45 md:to-transparent" />
        </div>

        <div
          aria-hidden="true"
          className={`absolute inset-0 transition-opacity duration-700 ${
            activeSlide === 1 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src="/images/home/slide_2.png"
            alt=""
            className="h-full w-full object-cover object-[72%_top] md:object-[70%_20%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/20 md:from-white/95 md:via-white/75 md:to-transparent" />
        </div>

        {/* Active slide content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 pb-24 md:py-20 md:pb-24">
          {activeSlide === 0 ? (
            <div className="max-w-xl" aria-roledescription="slide" aria-label="1 of 2">
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-600">
                {site.licence}
              </p>
              <h1 className="mt-2 text-4xl font-bold leading-tight text-neutral-900 md:text-5xl">
                {site.tagline}
              </h1>
              <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2 text-sm text-neutral-800 sm:grid-cols-2">
                {serviceNames.map((name) => (
                  <li key={name} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-black" aria-hidden="true" />
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/book-guard"
                  className="inline-block rounded-lg bg-black px-6 py-3 font-semibold text-white transition hover:bg-neutral-800"
                >
                  Request A Security Guard Service
                </Link>
                <Link
                  to="/services"
                  className="inline-block rounded-lg border border-black bg-white/80 px-6 py-3 font-semibold text-neutral-900 backdrop-blur-xs transition hover:bg-white"
                >
                  Browse Services
                </Link>
              </div>
              <p className="mt-4 text-sm text-neutral-700">
                Every request is reviewed and quoted by Guardmaster before a guard is assigned — no instant bookings.
              </p>
            </div>
          ) : (
            <div className="max-w-xl" aria-roledescription="slide" aria-label="2 of 2">
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-600">
                Security Services
              </p>
              <h1 className="mt-2 text-4xl font-bold leading-tight text-neutral-900 md:text-5xl">
                Security Coverage Planned Around Your Needs
              </h1>
              <p className="mt-5 text-base leading-relaxed text-neutral-800 md:text-lg">
                From mobile patrols and concierge services to event, corporate and residential
                security, Guardmaster helps you define the right coverage for your site, schedule
                and security requirements.
              </p>
              <ul className="mt-6 flex flex-wrap gap-3 text-sm font-medium text-neutral-900">
                {slideTwoHighlights.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 bg-white/90 px-3.5 py-1.5 backdrop-blur-xs"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-black" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link
                  to="/services"
                  className="inline-block rounded-lg bg-black px-6 py-3 font-semibold text-white transition hover:bg-neutral-800"
                >
                  Explore Our Security Services
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Carousel controls */}
        <div className="absolute inset-x-0 bottom-6 z-10">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4">
            <div className="flex items-center gap-2" role="tablist" aria-label="Choose slide">
              {[0, 1].map((idx) => (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={activeSlide === idx}
                  aria-label={`Show slide ${idx + 1} of ${SLIDE_COUNT}`}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-2.5 rounded-full transition-all ${
                    activeSlide === idx
                      ? 'w-8 bg-black'
                      : 'w-2.5 bg-black/30 hover:bg-black/55'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goToPrev}
                aria-label="Previous slide"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-300 bg-white/90 text-neutral-900 backdrop-blur-xs transition hover:bg-white"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goToNext}
                aria-label="Next slide"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-300 bg-white/90 text-neutral-900 backdrop-blur-xs transition hover:bg-white"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-2xl font-bold">How it works</h2>
        <ol className="mt-6 grid gap-6 md:grid-cols-4">
          {['Register and submit a service request', 'Guardmaster reviews your request and sends a quote', 'You approve the quote; Guardmaster completes the final assignment', 'Track your booking and released shift reports'].map((t, i) => (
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
