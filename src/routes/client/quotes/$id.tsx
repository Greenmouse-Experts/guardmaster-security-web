import { createFileRoute } from '@tanstack/react-router'
import { DetailScaffold } from '#/components/scaffold'

export const Route = createFileRoute('/client/quotes/$id')({ component: Detail })

function Detail() {
  const { id } = Route.useParams()
  return (
    <DetailScaffold
      title="Quote Details"
      description="Review the scope, line items, charges and validity, then accept, decline or request changes. A quote is not a confirmed booking."
      reference={id}
      referenceLabel={"Reference"}
      backTo={"/client/quotes"}
      backLabel={"Quotes"}
      sections={["Scope and line items", "Charges and taxes as provided by Guardmaster", "Validity period", "Accept / decline / request changes"]}
    >
      
    </DetailScaffold>
  )
}
