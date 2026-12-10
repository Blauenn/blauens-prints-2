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
}

export default function PrintsRecipients({
  printJobs,
  hasDifferentDetails,
  dateTimeOriginal,
}: Props) {
  const sortedPrintJobs = printJobs.toSorted(
    (a, b) =>
      Number(!!a.printJob.deliveredAt) - Number(!!b.printJob.deliveredAt),
  )

  const allDelivered = printJobs.every(
    (job) => job.printJob.deliveredAt !== null,
  )

  return (
    <div className="bg-surface rounded-md shadow-md px-4 py-6">
      <div className="ml-1 text-foreground mb-4">
        <DetailLineStacked
          icon={<PackageIcon weight="duotone" className="text-xl" />}
          label="Print deliveries"
        >
          <p className="text-lg font-black tracking-wide"></p>
        </DetailLineStacked>
      </div>

      <Masonry
        items={sortedPrintJobs}
        render={({ data: job }) => (
          <PrintRecipientCard
            job={job}
            printJobs={printJobs}
            hasDifferentDetails={hasDifferentDetails}
            dateTimeOriginal={dateTimeOriginal}
            allDelivered={allDelivered}
          />
        )}
        columnWidth={220}
        columnGutter={16}
        rowGutter={printJobs.length > 1 ? 16 : 0}
        itemKey={(job) => job.printJob.id}
      />
    </div>
  )
}
