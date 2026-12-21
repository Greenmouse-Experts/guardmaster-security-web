import { createFileRoute } from '@tanstack/react-router'
import { DetailScaffold } from '#/components/scaffold'

export const Route = createFileRoute('/client/requests/$id')({ component: Detail })

function Detail() {
  const { id } = Route.useParams()
  return (
    <DetailScaffold
      title="Request Details"
      description="Request timeline, details, quote progress and current status."
      reference={id}
      referenceLabel={"Reference"}
      backTo={"/client/requests"}
      backLabel={"My requests"}
      sections={["Site / location and schedule", "Quote status and documents", "Change or cancellation requests"]}
    >
      
    </DetailScaffold>
  )
}
