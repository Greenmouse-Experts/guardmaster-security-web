import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldForm } from '#/components/scaffold'

export const Route = createFileRoute('/client/requests/new')({
  component: () => (
    <ScaffoldForm
      title="New Service Request"
      description="Site/location, schedule, duration, number of guards and initial instructions. On submission the request receives a unique reference and enters Guardmaster administrative review — it is not an instant booking."
      fields={[
        { name: 'service', label: 'Service', type: 'select', required: true },
        { name: 'site', label: 'Site / location', type: 'text', required: true },
        { name: 'startDate', label: 'Start date', type: 'date', required: true },
        { name: 'schedule', label: 'Schedule (days and shifts)', type: 'text', required: true },
        { name: 'duration', label: 'Duration', type: 'text', required: true },
        { name: 'guardQuantity', label: 'Number of guards', type: 'number', required: true },
        { name: 'experienceNeeds', label: 'Role / experience needs', type: 'textarea' },
        { name: 'instructions', label: 'Initial instructions', type: 'textarea' },
      ]}
      submitLabel="Submit request"
    />
  ),
})
