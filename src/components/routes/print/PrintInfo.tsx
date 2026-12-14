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
  const { categoryId, datetimeOriginal, width, height, keywords } = image

  const isWiwiPrints = categoryId == 1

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

  let verticalImage = true
  if (width && height) {
    if (width < height) {
      verticalImage = true
    } else {
      verticalImage = false
    }
  }

  // Components to be rendered
  const imageCard = <ImageCard image={image} verticalImage={verticalImage} />
  const recipients = (
    <PrintsRecipients
      printJobs={printJobs}
      hasDifferentDetails={hasDifferentDetails}
      dateTimeOriginal={datetimeOriginal}
      isWiwiPrints={isWiwiPrints}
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

      {verticalImage ? (
        <>
          {/* SM */}
          <div className="hidden sm:flex md:hidden gap-3">
            <div className="basis-[60%] flex flex-col gap-3">
              {imageCard}
              {imageKeywords}
            </div>

            <div className="basis-[40%] flex flex-col gap-3">
              {recipients}
              {printDetails}
              {imageDetails}
            </div>
          </div>

          {/* MD */}
          <div className="hidden md:flex lg:hidden gap-3">
            <div className="basis-1/2 flex flex-col gap-3">
              {imageCard}
              {imageKeywords}
            </div>

            <div className="basis-1/2 flex flex-col gap-3">
              {recipients}
              {printDetails}
              {imageDetails}
            </div>
          </div>

          {/* LG */}
          <div className="hidden lg:flex gap-4">
            <div className="basis-[40%] xl:basis-[36%] flex flex-col gap-4">
              {imageCard}
            </div>

            <div className="basis-[30%] xl:basis-[32%] flex flex-col gap-4">
              {recipients}
              {printDetails}
            </div>

            <div className="basis-[30%] xl:basis-[32%] flex flex-col gap-4">
              {imageDetails}
              {imageKeywords}
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Horizontal image */}
          {/* SM */}
          <div className="hidden sm:flex flex-col md:hidden gap-3">
            <div className="basis-[60%] flex flex-col gap-3">{imageCard}</div>

            <div className="basis-[40%] flex flex-col gap-3">
              {recipients}
              {printDetails}
              {imageDetails}
              {imageKeywords}
            </div>
          </div>

          {/* MD */}
          <div className="hidden md:flex xl:hidden gap-3">
            <div className="basis-[60%] flex flex-col gap-3">
              {imageCard}
              {recipients}
              {imageKeywords}
            </div>

            <div className="basis-[40%] flex flex-col gap-3">
              {printDetails}
              {imageDetails}
            </div>
          </div>

          {/* XL */}
          <div className="hidden xl:flex gap-4">
            <div className="basis-[60%] flex flex-col gap-4">
              {imageCard}
              {recipients}
            </div>

            <div className="basis-[40%] flex flex-col gap-4">
              {printDetails}
              {imageDetails}
              {imageKeywords}
            </div>
          </div>
        </>
      )}
    </>
  )
}
