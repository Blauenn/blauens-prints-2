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

  // Components to be rendered
  const imageCard = <ImageCard image={image} />
  const recipients = (
    <PrintsRecipients
      printJobs={printJobs}
      hasDifferentDetails={hasDifferentDetails}
      dateTimeOriginal={datetimeOriginal}
    />
  )
  const printDetails = (
    <PrintDetailsIdentical image={image} printJobs={printJobs} />
  )
  const imageDetails = <ImageDetails image={image} />
  const imageKeywords =
    keywords && keywords.length > 1 ? (
      <ImageKeywords keywords={keywords} />
    ) : null

  return (
    <>
      {/* Smallest screen */}
      <div className="flex flex-col sm:hidden gap-2">
        {imageCard}
        {recipients}
        {printDetails}
        {imageDetails}
        {imageKeywords}
      </div>

      {/* SM */}
      <div className="hidden sm:flex lg:hidden gap-3">
        <div className="basis-5/12 flex flex-col gap-3">
          {imageCard}
          {imageKeywords}
        </div>

        <div className="basis-7/12 flex flex-col gap-3">
          {recipients}
          {printDetails}
          {imageDetails}
        </div>
      </div>

      {/* LG */}
      <div className="hidden lg:flex gap-4">
        <div className="basis-1/3 flex flex-col gap-4">{imageCard}</div>

        <div className="basis-1/3 flex flex-col gap-4">
          {recipients}
          {printDetails}
        </div>

        <div className="basis-1/3 flex flex-col gap-4">
          {imageDetails}
          {imageKeywords}
        </div>
      </div>
    </>
  )
}
