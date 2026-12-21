import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldForm } from '#/components/scaffold'

export const Route = createFileRoute('/client/support')({
  component: () => (
    <ScaffoldForm title="Support and Complaints" description="Submit a support request or complaint and track its handling." fields={[{"name": "topic", "label": "Topic", "type": "select", "required": true}, {"name": "bookingRef", "label": "Booking or request reference (if any)", "type": "text"}, {"name": "message", "label": "Message", "type": "textarea", "required": true}]} submitLabel="Submit request" />
  ),
})
