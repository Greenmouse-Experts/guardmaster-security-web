import { createFileRoute } from '@tanstack/react-router'
import { DetailScaffold } from '#/components/scaffold'

export const Route = createFileRoute('/guard/shifts/$id/')({ component: Detail })

function Detail() {
  const { id } = Route.useParams()
  return (
    <DetailScaffold
      title="Shift Details"
      description="Schedule, approved site brief and assignment instructions for this shift."
      reference={id}
      referenceLabel={"Reference"}
      backTo={"/guard/shifts"}
      backLabel={"Shifts"}
      sections={["Approved site brief (assigned personnel only)", "Check-in procedure", "Start / complete service actions"]}
    >
      
    </DetailScaffold>
  )
}
