import { createFileRoute } from '@tanstack/react-router'
import { DetailScaffold } from '#/components/scaffold'

export const Route = createFileRoute('/admin/_dash/clients/$id')({ component: Detail })

function Detail() {
  const { id } = Route.useParams()
  return (
    <DetailScaffold
      title="Client Profile"
      description="Profile, verification, requests and transaction history."
      reference={id}
      referenceLabel={"Reference"}
      backTo={"/admin/clients"}
      backLabel={"Clients"}
      sections={["Account and organisation details", "Verification status", "Requests and transaction history"]}
    >
      
    </DetailScaffold>
  )
}
