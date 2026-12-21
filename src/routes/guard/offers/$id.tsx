import { createFileRoute } from '@tanstack/react-router'
import { DetailScaffold } from '#/components/scaffold'

export const Route = createFileRoute('/guard/offers/$id')({ component: Detail })

function Detail() {
  const { id } = Route.useParams()
  return (
    <DetailScaffold
      title="Offer Details"
      description="Review the permitted assignment details, then accept or decline. Acceptance requires an active, valid licence and eligibility at dispatch time."
      reference={id}
      referenceLabel={"Reference"}
      backTo={"/guard/offers"}
      backLabel={"Assignment offers"}
      sections={["Assignment schedule and site (permitted details)", "Duties and instructions provided by Guardmaster", "Accept / decline actions"]}
    >
      
    </DetailScaffold>
  )
}
