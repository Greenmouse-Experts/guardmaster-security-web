import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_public/register/client')({
  component: () => (
    <div className="mx-auto max-w-xl px-4 py-12">
      <h1 className="text-3xl font-bold">Register as a Client</h1>
      <p className="mt-4 text-neutral-600">Registration form (Planned).</p>
    </div>
  ),
})
