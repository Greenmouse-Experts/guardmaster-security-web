import { createFileRoute } from '@tanstack/react-router'
import { LegalPage } from '#/components/scaffold'

export const Route = createFileRoute('/_public/booking-terms')({
  component: () => <LegalPage slug="booking-terms" />,
})
