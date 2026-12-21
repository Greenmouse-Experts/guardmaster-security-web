import { createFileRoute } from '@tanstack/react-router'
import { ScaffoldPage } from '#/components/scaffold'

export const Route = createFileRoute('/guard/earnings')({
  component: () => (
    <ScaffoldPage
      title="Earnings"
      description="Gross earnings, commission and net earnings as provided by Guardmaster, with payout history."
      columns={["Period", "Gross", "Commission", "Net", "Payout status"]}
    />
  ),
})
