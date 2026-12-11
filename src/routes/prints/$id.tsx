import PrintInfo from "#/components/routes/print/PrintInfo"
import SkeletonPrintInfo from "#/components/routes/print/skeletons/SkeletonPrintInfo"
import { usePrintDetails } from "#/hooks/print/usePrintDetails"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/prints/$id")({
  component: RouteComponent,
})

function RouteComponent() {
  const { id } = Route.useParams()

  const { data, isPending, isError } = usePrintDetails(Number(id))

  if (isPending) {
    return <SkeletonPrintInfo />
  }

  if (isError) return <p>Something went wrong.</p>
  if (!data) return <p>Print not found.</p>

  const image = data.image
  const printJobs = data.printJobs

  return <PrintInfo image={image} printJobs={printJobs} />
}
