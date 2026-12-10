import {
  CheckCircleIcon,
  EnvelopeIcon,
  XCircleIcon,
} from "@phosphor-icons/react"

import type { getPrintDetails } from "#/data/prints.server"
import { isDateBeforeCapture } from "#/utils/data"

type PrintDetails = NonNullable<Awaited<ReturnType<typeof getPrintDetails>>>

type PrintJob = PrintDetails["printJobs"][number]

type Props = {
  job: PrintJob
  printJobs: PrintJob[]
  hasDifferentDetails: boolean
  dateTimeOriginal: string | null
  allDelivered: boolean
}

export default function PrintRecipientCard({
  job,
  printJobs,
  hasDifferentDetails,
  dateTimeOriginal,
  allDelivered,
}: Props) {
  const { deliveredAt, receivedFromLabAt, sentToLabAt } = job.printJob

  let status
  let statusStyles

  if (deliveredAt) {
    const isNotDocumented = isDateBeforeCapture(dateTimeOriginal, deliveredAt)

    const deliveredDate = new Date(deliveredAt).toLocaleDateString()

    // Only dim delivered prints...
    // when there's more than 1 person and not all is delivered
    statusStyles = `bg-green-400/5 
      ${printJobs.length > 1 && !allDelivered && "opacity-60"}`

    status = (
      <div className="flex items-center gap-2 md:gap-3 mb-2 text-green-600 font-semibold opacity-50">
        <CheckCircleIcon weight="fill" className="text-lg" />
        <div className="w-full flex items-center justify-between">
          <p className="text-[12px] md:text-sm">Delivered</p>
          <p className="text-[12px] md:text-sm">
            {!isNotDocumented ? deliveredDate : "N/A"}
          </p>
        </div>
      </div>
    )
  } else if (receivedFromLabAt || sentToLabAt) {
    statusStyles = "bg-highlight/20"

    status = (
      <div className="flex items-center gap-2 md:gap-3 mb-2 text-foreground font-semibold opacity-50">
        <EnvelopeIcon weight="duotone" className="text-lg" />
        <p className="text-[12px] md:text-sm">Not yet delivered</p>
      </div>
    )
  } else {
    statusStyles = "bg-foreground/5"

    status = (
      <div className="flex items-center gap-2 md:gap-3 mb-2 text-red-400 font-semibold opacity-50">
        <XCircleIcon weight="fill" className="text-lg" />
        <p className="text-[12px] md:text-sm">Not yet printed</p>
      </div>
    )
  }

  return (
    <div
      className={`flex flex-col ${statusStyles} text-foreground rounded-md shadow-md px-5 py-4`}
    >
      {/* Delivery status */}
      {status}

      {/* Person */}
      <h1 className="text-md md:text-lg font-black">
        {job.person.facebook ?? job.person.instagram}
      </h1>

      {/* Print information */}
      {hasDifferentDetails && (
        <div className="flex flex-wrap gap-2 text-[12px] mt-4">
          <p className="bg-foreground text-surface font-semibold rounded-md px-2 py-1">
            {job.printLab?.name}
          </p>
          <p className="bg-foreground text-surface font-semibold rounded-md px-2 py-1">
            {job.printJob.size}
          </p>
          <p className="bg-foreground text-surface font-semibold rounded-md px-2 py-1">
            {job.printJob.paperType}
          </p>
        </div>
      )}
    </div>
  )
}
