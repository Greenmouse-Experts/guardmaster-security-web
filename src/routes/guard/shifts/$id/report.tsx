import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldForm } from '#/components/scaffold'

export const Route = createFileRoute('/guard/shifts/$id/report')({
  component: () => (
    <ScaffoldForm title="Shift Report" description="Record attendance/coverage, duties performed, observations and handover notes for this shift. Save a draft or submit for Guardmaster review." fields={[{"name": "attendance", "label": "Attendance / coverage", "type": "textarea", "required": true}, {"name": "duties", "label": "Duties performed", "type": "textarea", "required": true}, {"name": "observations", "label": "Observations", "type": "textarea"}, {"name": "handover", "label": "Handover notes", "type": "textarea"}]} submitLabel="Submit report" />
  ),
})
