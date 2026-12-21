import { Link, createFileRoute } from '@tanstack/react-router'
import {
  Award,
  CheckCircle2,
  Clock,
  Eye,
  Handshake,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react'
import { usePublicSiteInfo } from '#/api/public/hooks'
import { site } from '#/lib/site'

export const Route = createFileRoute('/_public/about')({ component: About })

const missionGoals = [
  'Deliver visible deterrence and rapid response capabilities',
  'Strengthen loss prevention and asset protection controls',
  'Enhance situational awareness and incident management readiness',
  'Promote professionalism, courtesy, and ethical conduct in every engagement',
]

const advantages = [
  {
    title: 'Certified Security Experts',
    description:
      'Our fully licensed and rigorously trained professionals bring proven experience, tactical knowledge, and unwavering professionalism to every security assignment.',
    icon: ShieldCheck,
  },
  {
    title: 'Trust Is Our Foundation',
    description:
      'We cultivate long-term client partnerships built on integrity, discretion, and dependable service—upholding strict confidentiality at every level of engagement.',
    icon: Handshake,
  },
  {
    title: 'Excellence Is the Standard',
    description:
      'We operate with a results-focused mindset, committed to delivering exceptional security outcomes without compromise.',
    icon: Award,
  },
  {
    title: 'Customized Security Solutions',
    description:
      'For corporate organizations and private families alike, we design security strategies tailored to your lifestyle, risk exposure, and operational requirements.',
    icon: SlidersHorizontal,
  },
  {
    title: 'Proactive by Design',
    description:
      'Our forward-thinking approach identifies potential threats early, implementing strategic solutions that consistently go beyond client expectations.',
    icon: Eye,
  },
  {
    title: 'Always Ready, Always Responsive',
    description:
      'With 24/7 protection, rapid response capabilities, and adaptive operations, we remain agile and prepared to meet evolving security demands.',
    icon: Clock,
  },
]

function About() {
  const { data: siteInfo } = usePublicSiteInfo()
  const coreValues = siteInfo?.coreValues ?? []
  return (
    <div>
      {/* Hero / Introduction */}
      <section className="bg-neutral-100">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-neutral-600">
              {site.licence}
            </p>
            <h1 className="mt-2 text-4xl font-bold leading-tight md:text-5xl">About Us</h1>
            <p className="mt-5 leading-relaxed text-neutral-700">
              Guardmaster Securityhaus™ is a professional and modern private security and risk
              management firm, registered and licensed in Ontario, Canada. We specialize in Mobile
              Patrol Security, Retail and Residential Security, Concierge Security, Corporate
              Protection Services, Private Investigation, Event Security, and Strategic Loss
              Prevention solutions. As a trusted security partner, we are setting higher operational
              standards across the industry by delivering disciplined, intelligence led, and client
              focused protective services that safeguard people, property, and organizational
              reputation in today’s complex risk environment.
            </p>
            <p className="mt-4 leading-relaxed text-neutral-700">
              Guardmaster Securityhaus operates with a professional governance structure supported
              by rigorous training, strict operational protocols, and a culture of accountability.
              We combine field experience with strategic risk awareness, ensuring that every
              assignment reflects both operational precision and business understanding. Our
              services are not designed merely to provide visible presence, but to deliver
              measurable risk reduction, enhanced safety, and confidence to our clients across
              retail, residential, corporate, and public settings.
            </p>
          </div>
          <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
            <img
              src="/images/about/office-signage.png"
              alt="Guardmaster Securityhaus office signage"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
              Our Mission
            </p>
            <h2 className="mt-2 text-3xl font-bold leading-snug">
              Advancing Professional Security Practice Through Operational Excellence
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="leading-relaxed text-neutral-700">
              At Guardmaster Securityhaus, our mission is to elevate the standards of private
              security service delivery through professionalism, vigilance, and integrity. We are
              committed to protecting our clients’ assets, reputation, and people through proactive
              risk mitigation, disciplined execution, and continuous improvement.
            </p>
            <p className="mt-5 font-medium text-neutral-900">
              Our comprehensive security services are built to:
            </p>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {missionGoals.map((goal) => (
                <li
                  key={goal}
                  className="flex items-start gap-2.5 rounded-lg border bg-neutral-50 p-3.5 text-sm text-neutral-800"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-black" aria-hidden="true" />
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 leading-relaxed text-neutral-700">
              Guardmaster Securityhaus™ is the trusted operational security partner, providing
              dependable protection, measurable risk reduction, and professional service excellence
              across diverse sectors of the Canadian security industry.
            </p>
          </div>
        </div>
      </section>

      {/* Advantage */}
      <section className="border-y bg-neutral-50">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold">The Guardmaster Securityhaus Advantage</h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {advantages.map(({ title, description, icon: Icon }) => (
              <div key={title} className="rounded-xl border bg-white p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-black text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-700">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Leadership */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-3xl font-bold">Our Corporate Leadership</h2>
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-xl border bg-neutral-100">
              <img
                src="/images/about/leadership-coo.png"
                alt="Dr. Adegbenga William Koko, Team Lead and Chief Operations Officer"
                className="aspect-square w-full object-cover object-top"
              />
            </div>
            <div className="mt-4">
              <h3 className="text-xl font-bold">Dr. Adegbenga William Koko</h3>
              <p className="mt-1 text-sm font-medium text-neutral-700">
                Team Lead &amp; Chief Operations Officer
              </p>
              <p className="mt-2 text-xs leading-relaxed text-neutral-500">
                PhD, MSc, MBA, CA, CFE, CFI, CAMS, CFCS, LPC, ChLPS, CPSM, CPO, CPOI, CBRM, ABCP,
                C-CSP, MSyI, MCMI, CMgr, CPP®
              </p>
            </div>
          </div>

          <div className="space-y-4 leading-relaxed text-neutral-700 lg:col-span-8">
            <p>
              Guardmaster Securityhaus is a professionally-managed business, led by Dr. Adegbenga
              William Koko, as the Team Lead and Chief Operations Officer. Dr. Koko is an
              accomplished corporate security, enterprise risk, business continuity management, and
              loss prevention expert, with over 15 years of progressive experience spanning corporate
              security operations, auditing, regulatory compliance, financial forensics, corporate
              investigations, and anti-money laundering. As a distinguished professional in the
              corporate security space, consultant, and thought leader, he is dedicated to shaping
              the next generation of security and risk professionals through immersive professional
              education and strategic advisory.
            </p>
            <p>
              Dual-licensed in the Province of Ontario, Canada by the Ministry of the Solicitor
              General as a security professional and private investigator. As a corporate security
              trainer and instructor, he also leads the development and delivery of Guardmaster
              Institute’s cutting-edge professional training and certification programs in the
              corporate security management, loss prevention and asset protection domains.
            </p>
            <p>
              Adegbenga serves as an Accredited Trainer and Faculty Member with the Global
              Compliance Institute (GCI), Australia, where he delivers specialized professional
              certification training in anti-money laundering (AML), counter-terrorist financing
              (CTF), and regulatory compliance frameworks. He is also an accredited trainer by the
              CPD Group, UK. His international reputation as a subject matter expert is further
              strengthened by his exceptional academic and professional accomplishments.
            </p>
            <p>
              He holds a Doctor of Philosophy (PhD) Degree in Management, a Master of Science (MSc)
              in International Security &amp; Risk Management, a Master of Business Administration
              (MBA) in Finance &amp; Corporate Strategy, and a Bachelor’s degree (BBA) in Corporate
              Security Management. In addition to these, he also holds Postgraduate Certificates in
              Forensic Accounting, Emergency Management, Supply Chain Management, Global Logistics,
              and Risk Management. Adegbenga is an alumnus of the University of West London, UK; SMC
              University, Switzerland; Obafemi Awolowo University, Nigeria; Seneca College of
              Applied Arts and Technology, Canada; Algonquin College of Applied Arts and Technology,
              Canada; Texila American University, Guyana; and York University, Canada.
            </p>
            <p>
              His professional credentials reflect a rare depth of multidisciplinary expertise. He is
              an ASIS Board-Certified Protection Professional (CPP), ISO-KLG Switzerland Certified
              Physical Security Manager (CPSM) &amp; Certified Chief Security Officer (CSO),
              International Foundation for Protection Officers (IFPO) Certified Protection Officer
              (CPO) &amp; Certified Protection Officer Instructor (CPOI). He is also a Certified
              Anti-Money Laundering Specialist (CAMS), Certified Financial Crime Specialist (CFCS),
              Certified Business Resilience Manager (CBRM), Certified Business Continuity Specialist
              (CBCS), Associate Business Continuity Professional (ABCP), Certified Fraud Examiner
              (CFE), Certified Compliance Manager (CCM), Certified Forensic Investigator (CFI),
              Chartered Loss Prevention Specialist (ChLPS), Loss Prevention Certified (LPC),
              Chartered Manager (CMgr), Chartered Accountant (CA), ISC2 Certified in Cybersecurity
              (CC), Certified Converged Security Professional (CSP), Converged Security Leader
              (CSL), Chartered Converged Security Professional (C-CSP), and Professional Strategic
              Risk Manager (M.ISRM).
            </p>
          </div>
        </div>
      </section>

      {/* Core values (live from /public/site-info when available) */}
      {coreValues.length > 0 && (
        <section className="border-t bg-neutral-50">
          <div className="mx-auto max-w-7xl px-4 py-14">
            <h2 className="text-3xl font-bold">Our Core Values</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {coreValues.map((value) => (
                <li key={value} className="rounded-xl border bg-white p-5 font-medium">
                  {value}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-black py-14 text-center text-white">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-2xl font-bold md:text-3xl">
            Partner with an Ontario licensed security agency
          </h2>
          <p className="mt-3 text-sm text-white/75">
            Every request is reviewed and quoted by Guardmaster before a guard is assigned.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/book-guard"
              className="inline-block rounded-lg bg-white px-6 py-3 font-semibold text-black hover:bg-neutral-200"
            >
              Request A Security Guard Service
            </Link>
            <Link
              to="/services"
              className="inline-block rounded-lg border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
