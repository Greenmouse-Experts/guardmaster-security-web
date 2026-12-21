import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldForm } from '#/components/scaffold'

export const Route = createFileRoute('/admin/_dash/guards/new')({
  component: () => (
    <ScaffoldForm title="Create Internal Guard" description="Internal guards are created and managed by Guardmaster administrators and assigned directly." fields={[{"name": "fullName", "label": "Full legal name", "type": "text", "required": true}, {"name": "email", "label": "Email address", "type": "email", "required": true}, {"name": "mobile", "label": "Mobile number", "type": "tel", "required": true}, {"name": "licenceNumber", "label": "Ontario security licence number", "type": "text", "required": true}, {"name": "licenceType", "label": "Licence type", "type": "select", "required": true}, {"name": "licenceExpiry", "label": "Licence expiry date", "type": "date", "required": true}]} submitLabel="Create internal guard" />
  ),
})
