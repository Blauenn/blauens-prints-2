import type { getPrintDetails } from "#/data/prints.server"
import {
  CheckCircleIcon,
  EnvelopeIcon,
  XCircleIcon,
} from "@phosphor-icons/react"

type PrintDetails = NonNullable<Awaited<ReturnType<typeof getPrintDetails>>>

type Props = {
  printJobs: PrintDetails["printJobs"]
  hasDifferentDetails: boolean
}

export default function PrintsRecipients({
  printJobs,
  hasDifferentDetails,
}: Props) {
  return (
    <div className="flex flex-col gap-3">
      {printJobs.map((job) => {
        const { deliveredAt, receivedFromLabAt, sentToLabAt } = job.printJob

        let status

        if (deliveredAt) {
          const deliveredDate = new Date(deliveredAt).toLocaleDateString()

          status = (
            <div className="flex items-center gap-3 mb-2 text-green-600 font-semibold opacity-50">
              <CheckCircleIcon weight="fill" className="text-xl" />
              <div className="w-full flex items-center justify-between">
                <p>Delivered</p>
                <p>{deliveredDate}</p>
              </div>
            </div>
          )
        } else if (receivedFromLabAt || sentToLabAt) {
          status = (
            <div className="flex items-center gap-3 mb-2 text-foreground font-semibold opacity-50">
              <EnvelopeIcon weight="duotone" className="text-2xl" />
              <p>Not yet delivered</p>
            </div>
          )
        } else {
          status = (
            <div className="flex items-center gap-3 mb-2 text-red-400 font-semibold opacity-50">
              <XCircleIcon weight="fill" className="text-xl" />
              <p>Not yet printed</p>
            </div>
          )
        }

        return (
          <div
            key={job.printJob.id}
            className="flex flex-col gap-0.5 bg-surface text-foreground rounded-md shadow-md p-5"
          >
            {/* Delivery status */}
            {status}

            {/* Person */}
            <h1 className="text-2xl font-black">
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
      })}
    </div>
  )
}
