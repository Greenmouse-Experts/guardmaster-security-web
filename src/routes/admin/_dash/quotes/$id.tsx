import { createFileRoute } from '@tanstack/react-router'
import { DetailScaffold } from '#/components/scaffold'

export const Route = createFileRoute('/admin/_dash/quotes/$id')({ component: Detail })

function Detail() {
  const { id } = Route.useParams()
  return (
    <DetailScaffold
      title="Quote Editor"
      description="Scope, line items, charges and validity. Sending a quote does not confirm a booking."
      reference={id}
      referenceLabel={"Reference"}
      backTo={"/admin/quotes"}
      backLabel={"Quotes"}
      sections={["Scope and line items", "Charges, taxes and service charges as configured", "Validity and status history", "Send / revise"]}
    >
      
    </DetailScaffold>
  )
}
