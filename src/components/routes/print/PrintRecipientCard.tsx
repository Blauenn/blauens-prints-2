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
  isWiwiPrints?: boolean
}

export default function PrintRecipientCard({
  job,
  printJobs,
  hasDifferentDetails,
  dateTimeOriginal,
  allDelivered,
  isWiwiPrints = false,
}: Props) {
  const { deliveredAt, receivedFromLabAt, sentToLabAt } = job.printJob

  const person = isWiwiPrints ? job.deliveredToPerson : job.person

  let status
  let statusStyles

  if (deliveredAt) {
    const isNotDocumented = isDateBeforeCapture(dateTimeOriginal, deliveredAt)

    const deliveredDate = new Date(deliveredAt).toLocaleDateString()

    // Only dim delivered prints...
    // when there's more than 1 person and not all is delivered
    statusStyles = `bg-green-400/5 ${printJobs.length > 1 && !allDelivered && "opacity-60"}`

    status = (
      <div className="flex items-center gap-2 md:gap-3 mb-2 text-green-600 font-semibold opacity-50">
        <CheckCircleIcon weight="fill" className="text-lg" />
        <div className="w-full flex items-center justify-between">
          <p className="text-[12px] md:text-sm">
            {isWiwiPrints ? "Given away" : "Delivered"}
          </p>
          <p className="text-[12px] md:text-sm">
            {!isNotDocumented ? deliveredDate : "N/A"}
          </p>
        </div>
      </div>
    )
  } else if (receivedFromLabAt || sentToLabAt) {
    statusStyles = isWiwiPrints ? "bg-purple-400/20" : "bg-highlight/20"

    status = (
      <div className="flex items-center gap-2 md:gap-3 mb-2 text-foreground font-semibold opacity-50">
        <EnvelopeIcon weight="duotone" className="text-lg" />
        <p className="text-[12px] md:text-sm">
          {isWiwiPrints ? "Not yet given away" : "Not yet delivered"}
        </p>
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

  const personClickableLinkStyles =
    "text-md md:text-lg font-black pb-0.5 border-b-2 border-foreground md:border-foreground/0 hover:border-foreground/100 transition-all duration-200 cursor-pointer"

  return (
    <div
      className={`w-full flex flex-col ${statusStyles} text-foreground rounded-md shadow-md px-5 py-4`}
    >
      {/* Delivery status */}
      {status}

      {/* Person */}
      <div>
        {person?.facebook ? (
          person.facebookHandle ? (
            <a
              href={`https://facebook.com/${person.facebookHandle}`}
              target="_blank"
              rel="nofollow noopener noreferrer"
              className={personClickableLinkStyles}
            >
              {person.facebook}
            </a>
          ) : (
            <p className="text-md md:text-lg font-black">{person.facebook}</p>
          )
        ) : person?.instagram ? (
          <a
            href={`https://instagram.com/${person.instagram}`}
            target="_blank"
            rel="nofollow noopener noreferrer"
            className={personClickableLinkStyles}
          >
            {person.instagram}
          </a>
        ) : isWiwiPrints ? (
          <div>
            {deliveredAt ? (
              <p className="text-md md:text-lg font-black opacity-75">
                Not documented
              </p>
            ) : (
              <p className="text-md font-bold italic opacity-90">
                You can request a random draw from Wiwi!
              </p>
            )}
          </div>
        ) : null}
      </div>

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
