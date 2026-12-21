import { createFileRoute } from '@tanstack/react-router'
import { PendingNotice, ScaffoldForm } from '#/components/scaffold'

export const Route = createFileRoute('/guard/incidents/new')({
  component: () => (
    <ScaffoldForm title="Report an Incident" description="Use this separate workflow for incidents — do not combine an incident with a routine shift report." fields={[{"name": "category", "label": "Category", "type": "select", "required": true}, {"name": "dateTime", "label": "Date and time", "type": "text", "required": true}, {"name": "description", "label": "Description", "type": "textarea", "required": true}, {"name": "immediateActions", "label": "Immediate actions taken", "type": "textarea", "required": true}, {"name": "personsNotified", "label": "Persons notified", "type": "textarea"}]} submitLabel="Submit incident notification"
      notice={<PendingNotice>This is not an emergency channel. Urgent escalation contacts and response expectations are to be confirmed by Guardmaster (spec §13.8) — in an emergency, contact emergency services / your site emergency contact first.</PendingNotice>} />
  ),
})
