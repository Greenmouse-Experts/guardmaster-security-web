import { createFileRoute } from '@tanstack/react-router'
import { DetailScaffold } from '#/components/scaffold'

export const Route = createFileRoute('/client/bookings/$id')({ component: Detail })

function Detail() {
  const { id } = Route.useParams()
  return (
    <DetailScaffold
      title="Booking Details"
      description="Approved scope, confirmed coverage and assignment updates. Request changes or cancellation here."
      reference={id}
      referenceLabel={"Reference"}
      backTo={"/client/bookings"}
      backLabel={"Bookings"}
      sections={["Approved scope and coverage", "Assignment updates", "Change / cancellation request"]}
    >
      
    </DetailScaffold>
  )
}
