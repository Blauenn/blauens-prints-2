import ImageCard from "#/components/routes/print/ImageCard"
import ImageDetails from "#/components/routes/print/ImageDetails"
import ImageKeywords from "#/components/routes/print/ImageKeywords"
import PrintDetailsIdentical from "#/components/routes/print/PrintDetailsIdentical"
import PrintsRecipients from "#/components/routes/print/PrintsRecipients"
import type { PrintJobDetails } from "#/data/prints.server"
import { usePrintDetails } from "#/hooks/usePrintDetails"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/prints/$id")({
  component: RouteComponent,
})

function RouteComponent() {
  const { id } = Route.useParams()

  const { data, isPending, isError } = usePrintDetails(Number(id))

  if (isPending) return <p>Loading print...</p>
  if (isError) return <p>Something went wrong.</p>
  if (!data) return <p>Print not found.</p>

  const image = data.image
  const { keywords } = image
  const printJobs = data.printJobs

  function hasDifferentPrintDetails(printJobs: PrintJobDetails[]) {
    const first = printJobs[0]

    if (!first) return false

    return printJobs.some(
      (job) =>
        job.printJob.printLabId !== first.printJob.printLabId ||
        job.printJob.size !== first.printJob.size ||
        job.printJob.paperType !== first.printJob.paperType ||
        job.printJob.sentToLabAt !== first.printJob.sentToLabAt ||
        job.printJob.receivedFromLabAt !== first.printJob.receivedFromLabAt,
    )
  }

  const hasDifferentDetails = hasDifferentPrintDetails(printJobs)

  return (
    <div className="grid lg:grid-cols-2 gap-4">
      {/* Image with category and number */}
      <ImageCard image={image} />

      <div className="grid md:grid-cols-2 gap-4">
        {/* Print recipients */}
        <PrintsRecipients
          printJobs={printJobs}
          hasDifferentDetails={hasDifferentDetails}
        />

        {/* Print details (All identical) */}
        <PrintDetailsIdentical image={image} printJobs={printJobs} />

        {/* Image technical details */}
        <ImageDetails image={image} />

        {/* Keywords */}
        {keywords && <ImageKeywords keywords={keywords} />}
      </div>
    </div>
  )
}
