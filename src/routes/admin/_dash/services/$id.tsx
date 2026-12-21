import { createFileRoute } from '@tanstack/react-router'
import { DetailScaffold } from '#/components/scaffold'

export const Route = createFileRoute('/admin/_dash/services/$id')({ component: Detail })

function Detail() {
  const { id } = Route.useParams()
  return (
    <DetailScaffold
      title="Service Editor"
      description="Service content, inclusions, image and publication status."
      reference={id}
      referenceLabel={"Reference"}
      backTo={"/admin/services"}
      backLabel={"Service catalogue"}
      sections={["Title, summary, use cases and duties", "Image", "Publish / deactivate"]}
    >
      
    </DetailScaffold>
  )
}
