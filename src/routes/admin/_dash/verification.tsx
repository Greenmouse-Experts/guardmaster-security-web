import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/admin/_dash/verification')({
  component: () => (
    <ScaffoldPage
      title="Verification Queue"
      description="Review guard and client verification, and request additional documents. Sensitive documents stay restricted."
      columns={["Applicant", "Type", "Verification", "Submitted"]}
    />
  ),
})
