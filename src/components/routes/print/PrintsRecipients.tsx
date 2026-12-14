import type { getPrintDetails } from "#/data/prints.server"
import { PackageIcon } from "@phosphor-icons/react"
import DetailLineStacked from "./DetailLineStacked"
import PrintRecipientCard from "./PrintRecipientCard"
import { Masonry } from "masonic"

type PrintDetails = NonNullable<Awaited<ReturnType<typeof getPrintDetails>>>

type Props = {
  printJobs: PrintDetails["printJobs"]
  hasDifferentDetails: boolean
  dateTimeOriginal: string | null
  isWiwiPrints?: boolean
}

export default function PrintsRecipients({
  printJobs,
  hasDifferentDetails,
  dateTimeOriginal,
  isWiwiPrints = false,
}: Props) {
  const sortedPrintJobs = printJobs.toSorted(
    (a, b) =>
      Number(!!a.printJob.deliveredAt) - Number(!!b.printJob.deliveredAt),
  )

  const allDelivered = printJobs.every(
    (job) => job.printJob.deliveredAt !== null,
  )

  return (
    <div
      className={`w-full bg-surface rounded-md shadow-md px-4 ${printJobs.length > 1 ? "pt-6 pb-2" : "py-6"}`}
    >
      <div className="ml-1 text-foreground mb-4">
        <DetailLineStacked
          icon={<PackageIcon weight="duotone" className="text-xl" />}
          label="Print deliveries"
        />
      </div>

      {printJobs.length > 1 ? (
        <Masonry
          items={sortedPrintJobs}
          render={({ data: job }) => (
            <PrintRecipientCard
              job={job}
              printJobs={printJobs}
              hasDifferentDetails={hasDifferentDetails}
              dateTimeOriginal={dateTimeOriginal}
              allDelivered={allDelivered}
              isWiwiPrints={isWiwiPrints}
            />
          )}
          columnWidth={220}
          columnGutter={16}
          rowGutter={16}
          itemKey={(job) => job.printJob.id}
        />
      ) : (
        <PrintRecipientCard
          job={sortedPrintJobs[0]}
          printJobs={printJobs}
          hasDifferentDetails={hasDifferentDetails}
          dateTimeOriginal={dateTimeOriginal}
          allDelivered={allDelivered}
          isWiwiPrints={isWiwiPrints}
        />
      )}
    </div>
  )
}
