import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_public/register/guard')({
  component: () => (
    <div className="mx-auto max-w-xl px-4 py-12">
      <h1 className="text-3xl font-bold">Register as a Guard</h1>
      <p className="mt-4 text-neutral-600">Registration form (Planned).</p>
    </div>
  ),
})
