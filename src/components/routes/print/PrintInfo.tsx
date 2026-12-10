import type { PrintJobDetails } from "#/data/prints.server"
import type { images } from "#/db/schema"
import ImageCard from "./ImageCard"
import ImageDetails from "./ImageDetails"
import ImageKeywords from "./ImageKeywords"
import PrintDetailsIdentical from "./PrintDetailsIdentical"
import PrintsRecipients from "./PrintsRecipients"

type Props = {
  image: typeof images.$inferSelect
  printJobs: PrintJobDetails[]
}

export default function PrintInfo({ image, printJobs }: Props) {
  const { datetimeOriginal, keywords } = image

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
    <div className="grid sm:flex md:grid md:grid-cols-2  gap-4">
      {/* Image with category and number */}
      <div className="basis-3/5 flex flex-col gap-4">
        <ImageCard image={image} />

        <div className="hidden sm:flex flex-col gap-4">
          {/* Image technical details */}
          <ImageDetails image={image} />
        </div>
      </div>

      <div className="basis-2/5 flex flex-col gap-4">
        {/* Print recipients */}
        <PrintsRecipients
          printJobs={printJobs}
          hasDifferentDetails={hasDifferentDetails}
          dateTimeOriginal={datetimeOriginal}
        />

        {/* Print details (All identical) */}
        <PrintDetailsIdentical image={image} printJobs={printJobs} />

        <div className="sm:hidden flex flex-col gap-4">
          {/* Image technical details */}
          <ImageDetails image={image} />
        </div>

        {/* Keywords */}
        {keywords && keywords.length > 1 && (
          <ImageKeywords keywords={keywords} />
        )}
      </div>
    </div>
  )
}
