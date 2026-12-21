import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_public/about')({ component: About })

function About() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold">About Us</h1>
      <p className="mt-4">
        Guardmaster Securityhaus™ is a professional and modern private security and risk management
        firm, registered and licensed in Ontario, Canada.
      </p>
      <h2 className="mt-8 text-xl font-semibold">Our Mission</h2>
      <p className="mt-2">
        To elevate the standards of private security service delivery through professionalism,
        vigilance, and integrity.
      </p>
    </div>
  )
}
