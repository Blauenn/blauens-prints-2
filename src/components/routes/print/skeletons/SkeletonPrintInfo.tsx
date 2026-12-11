import SkeletonImageCard from "./SkeletonImageCard"
import SkeletonImageDetails from "./SkeletonImageDetail"
import SkeletonImageKeywords from "./SkeletonImageKeywords"
import SkeletonPrintDetailsIdentical from "./SkeletonPrintDetailsIdentical"
import SkeletonPrintsRecipients from "./SkeletonPrintsRecipients"

export default function SkeletonPrintInfo() {
  return (
    <div className="animate-pulse">
      {/* Smallest screen */}
      <div className="flex flex-col gap-2 sm:hidden">
        <SkeletonImageCard />
        <SkeletonPrintsRecipients />
        <SkeletonPrintDetailsIdentical />
        <SkeletonImageDetails />
        <SkeletonImageKeywords />
      </div>

      {/* SM */}
      <div className="hidden sm:flex md:hidden gap-3">
        <div className="basis-[60%] flex flex-col gap-3">
          <SkeletonImageCard />
          <SkeletonImageKeywords />
        </div>

        <div className="basis-[40%] flex flex-col gap-3">
          <SkeletonPrintsRecipients />
          <SkeletonPrintDetailsIdentical />
          <SkeletonImageDetails />
        </div>
      </div>

      {/* MD */}
      <div className="hidden md:flex lg:hidden gap-3">
        <div className="basis-1/2 flex flex-col gap-3">
          <SkeletonImageCard />
          <SkeletonImageKeywords />
        </div>

        <div className="basis-1/2 flex flex-col gap-3">
          <SkeletonPrintsRecipients />
          <SkeletonPrintDetailsIdentical />
          <SkeletonImageDetails />
        </div>
      </div>

      {/* LG */}
      <div className="hidden lg:flex gap-4">
        <div className="basis-[40%] xl:basis-[36%] flex flex-col gap-4">
          <SkeletonImageCard />
        </div>

        <div className="basis-[30%] xl:basis-[32%] flex flex-col gap-4">
          <SkeletonPrintsRecipients />
          <SkeletonPrintDetailsIdentical />
        </div>

        <div className="basis-[30%] xl:basis-[32%] flex flex-col gap-4">
          <SkeletonImageDetails />
          <SkeletonImageKeywords />
        </div>
      </div>
    </div>
  )
}
