import {
  PrinterIcon,
  FrameCornersIcon,
  ImageIcon,
  BoxArrowUpIcon,
  BoxArrowDownIcon,
} from "@phosphor-icons/react"

import type { getPrintDetails } from "#/data/prints.server"
import DetailLine from "./DetailLine"
import HorizontalLine from "#/components/ui/HorizontalLine"
import DetailLineStacked from "./DetailLineStacked"

type PrintDetails = NonNullable<Awaited<ReturnType<typeof getPrintDetails>>>

type Props = {
  image: PrintDetails["image"]
  printJobs: PrintDetails["printJobs"]
}

export default function PrintDetailsIdentical({ image, printJobs }: Props) {
  const firstJob = printJobs[0]

  if (!firstJob) return null

  const sentToLabAtDate = firstJob.printJob.sentToLabAt
    ? new Date(firstJob.printJob.sentToLabAt)
    : null

  const receivedFromLabAtDate = firstJob.printJob.receivedFromLabAt
    ? new Date(firstJob.printJob.receivedFromLabAt)
    : null

  const isBeforeImageDate = (date: Date) =>
    image.datetimeOriginal != null && date < new Date(image.datetimeOriginal)

  const iconSize = "text-xl"

  return (
    <div className="w-full flex flex-col gap-2 bg-surface text-foreground rounded-md shadow-md p-5">
      {/* Print lab */}
      <div>
        <DetailLineStacked
          icon={<PrinterIcon weight="duotone" className="text-xl" />}
          label="Print shop"
        >
          <p className="text-lg font-black tracking-wide">
            {firstJob.printLab?.name}
          </p>
        </DetailLineStacked>
      </div>

      <HorizontalLine className="my-3" />

      {/* Paper size */}
      <DetailLine
        icon={<FrameCornersIcon weight="duotone" className={`${iconSize}`} />}
        label="Paper size"
        value={firstJob.printJob.size}
      />

      {/* Paper type */}
      <DetailLine
        icon={<ImageIcon weight="duotone" className={`${iconSize}`} />}
        label="Paper type"
        value={firstJob.printJob.paperType}
      />

      <HorizontalLine className="my-2" />

      {/* Sent to lab date */}
      {sentToLabAtDate && (
        <DetailLine
          icon={<BoxArrowUpIcon weight="duotone" className={`${iconSize}`} />}
          label="Sent"
          value={
            isBeforeImageDate(sentToLabAtDate)
              ? "Date not documented"
              : sentToLabAtDate.toLocaleString("en-GB", {
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: false,
                })
          }
        />
      )}

      {/* Received from lab date */}
      {receivedFromLabAtDate && (
        <DetailLine
          icon={<BoxArrowDownIcon weight="duotone" className={`${iconSize}`} />}
          label="Received"
          value={
            isBeforeImageDate(receivedFromLabAtDate)
              ? "Date not documented"
              : receivedFromLabAtDate.toLocaleString("en-GB", {
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: false,
                })
          }
        />
      )}
    </div>
  )
}
