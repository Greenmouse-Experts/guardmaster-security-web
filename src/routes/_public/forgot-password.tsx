import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldForm } from '#/components/scaffold'

export const Route = createFileRoute('/_public/forgot-password')({
  component: () => (
    <ScaffoldForm title="Forgot Password" description="Enter the email address for your Guardmaster account and we will send password recovery instructions." fields={[{"name": "email", "label": "Email address", "type": "email", "required": true}]} submitLabel="Send recovery instructions" />
  ),
})
