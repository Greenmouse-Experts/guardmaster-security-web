import { createFileRoute } from '@tanstack/react-router'
import { DetailScaffold } from '#/components/scaffold'

export const Route = createFileRoute('/client/shortlist/$id')({ component: Detail })

function Detail() {
  const { id } = Route.useParams()
  return (
    <DetailScaffold
      title="Guard Shortlist"
      description="Review the permitted profiles Guardmaster has shortlisted and submit a preference where offered. Your preference is not a direct appointment — Guardmaster completes suitability checks and final assignment."
      reference={id}
      referenceLabel={"Reference"}
      backTo={"/client/bookings"}
      backLabel={"Bookings"}
      sections={["Shortlisted guard profiles (approved attributes only: experience, training/certifications, verification status)"]}
    >
      
    </DetailScaffold>
  )
}
