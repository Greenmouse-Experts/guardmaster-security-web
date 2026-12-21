import { createFileRoute } from '@tanstack/react-router'
import { DetailScaffold } from '#/components/scaffold'

export const Route = createFileRoute('/admin/_dash/guards/$id')({ component: Detail })

function Detail() {
  const { id } = Route.useParams()
  return (
    <DetailScaffold
      title="Guard Profile"
      description="Profile, services, verification, assignments and performance. Sensitive records are restricted and access is audited."
      reference={id}
      referenceLabel={"Reference"}
      backTo={"/admin/guards"}
      backLabel={"Guards"}
      sections={["Profile and selected services", "Verification and licence details", "Assignments and performance"]}
    >
      
    </DetailScaffold>
  )
}
