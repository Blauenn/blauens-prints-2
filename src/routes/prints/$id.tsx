import PrintInfo from "#/components/routes/print/PrintInfo"
import SkeletonPrintInfo from "#/components/routes/print/skeletons/SkeletonPrintInfo"
import ReturnButton from "#/components/ui/ReturnButton"
import { printDetailsQueryOptions } from "#/data/prints.functions"
import { usePrintDetails } from "#/hooks/print/usePrintDetails"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/prints/$id")({
  loader: ({ params, context }) =>
    context.queryClient.query(printDetailsQueryOptions(Number(params.id))),
  pendingMs: 0,
  pendingComponent: () => <SkeletonPrintInfo />,
  component: RouteComponent,
})

function RouteComponent() {
  const { id } = Route.useParams()

  const { data, isError } = usePrintDetails(Number(id))

  if (isError) return <p>Something went wrong.</p>

  if (data) {
    const image = data.image
    const printJobs = data.printJobs

    return (
      <>
        <ReturnButton className="md:hidden mb-8" />

        <PrintInfo image={image} printJobs={printJobs} />
      </>
    )
  }
}
