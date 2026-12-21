import { createFileRoute } from '@tanstack/react-router'
import { DetailScaffold } from '#/components/scaffold'

export const Route = createFileRoute('/admin/_dash/assignments/$id')({ component: Detail })

function Detail() {
  const { id } = Route.useParams()
  return (
    <DetailScaffold
      title="Assignment Detail"
      description="Guard responses, schedule, site brief access and action history."
      reference={id}
      referenceLabel={"Reference"}
      backTo={"/admin/assignments"}
      backLabel={"Assignments"}
      sections={["Dispatch / direct assignment history", "Guard accept / decline responses", "Reassign / cancel actions"]}
    >
      
    </DetailScaffold>
  )
}
