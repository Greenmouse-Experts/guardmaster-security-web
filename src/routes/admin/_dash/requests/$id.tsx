import { createFileRoute } from '@tanstack/react-router'
import { DetailScaffold } from '#/components/scaffold'

export const Route = createFileRoute('/admin/_dash/requests/$id')({ component: Detail })

function Detail() {
  const { id } = Route.useParams()
  return (
    <DetailScaffold
      title="Request Review"
      description="Review the request, clarify requirements with the client where needed, then approve or reject with a reason."
      reference={id}
      referenceLabel={"Reference"}
      backTo={"/admin/requests"}
      backLabel={"Request queue"}
      sections={["Request details and client information", "Approve / reject with reason", "Quote preparation hand-off"]}
    >
      
    </DetailScaffold>
  )
}
