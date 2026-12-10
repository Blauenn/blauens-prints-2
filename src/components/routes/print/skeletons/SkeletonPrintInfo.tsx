import SkeletonImageCard from "./SkeletonImageCard"
import SkeletonImageDetails from "./SkeletonImageDetail"
import SkeletonImageKeywords from "./SkeletonImageKeywords"
import SkeletonPrintDetailsIdentical from "./SkeletonPrintDetailsIdentical"
import SkeletonPrintsRecipients from "./SkeletonPrintsRecipients"

export default function SkeletonPrintInfo() {
  return (
    <div className="grid sm:flex md:grid md:grid-cols-2 gap-4 animate-pulse">
      {/* Image with category and number */}
      <div className="basis-3/5 flex flex-col gap-4">
        <SkeletonImageCard />

        <div className="hidden sm:flex flex-col gap-4">
          <SkeletonImageDetails />
        </div>
      </div>

      <div className="basis-2/5 flex flex-col gap-4">
        {/* Print recipients */}
        <SkeletonPrintsRecipients />

        {/* Print details */}
        <SkeletonPrintDetailsIdentical />

        <div className="sm:hidden flex flex-col gap-4">
          <SkeletonImageDetails />
        </div>

        {/* Keywords */}
        <SkeletonImageKeywords />
      </div>
    </div>
  )
}
