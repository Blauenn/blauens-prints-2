import HorizontalLine from "#/components/ui/HorizontalLine"
import SkeletonDetailLine from "./SkeletonDetailLine"
import SkeletonDetailLineStacked from "./SkeletonDetailLineStacked"

export default function SkeletonPrintDetailsIdentical() {
  return (
    <div className="flex flex-col gap-2 bg-surface text-foreground rounded-md shadow-md p-5 animate-pulse">
      {/* Print lab */}
      <div>
        <SkeletonDetailLineStacked />
      </div>

      <HorizontalLine className="my-3" />

      {/* Paper size */}
      <SkeletonDetailLine />

      {/* Paper type */}
      <SkeletonDetailLine />

      <HorizontalLine className="my-2" />

      {/* Sent to lab date */}
      <SkeletonDetailLine />

      {/* Received from lab date */}
      <SkeletonDetailLine />
    </div>
  )
}
