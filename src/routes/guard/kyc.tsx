import { createFileRoute, redirect } from '@tanstack/react-router'

// Legacy URL kept as a redirect to the spec route (frontend-spec §3).
export const Route = createFileRoute('/guard/kyc')({
  beforeLoad: () => {
    throw redirect({ to: '/guard/verification' })
  },
})
