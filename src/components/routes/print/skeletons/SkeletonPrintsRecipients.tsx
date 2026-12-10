import SkeletonDetailLineStacked from "./SkeletonDetailLineStacked"

export default function SkeletonPrintsRecipients() {
  const skeletons = Array.from({ length: 3 }, (_, index) => index)

  return (
    <div className="bg-surface rounded-md shadow-md px-4 py-6 animate-pulse">
      <div className="ml-1 text-foreground mb-4">
        <SkeletonDetailLineStacked noContent />
      </div>

      <div className="grid min-[500px]:grid-cols-2 sm:grid-cols-1 md:grid-cols-2 gap-4">
        {skeletons.map((item) => (
          <div key={item} className="break-inside-avoid mb-4`">
            <SkeletonPrintRecipientCard />
          </div>
        ))}
      </div>
    </div>
  )
}

function SkeletonPrintRecipientCard() {
  return (
    <div className="rounded-md bg-foreground/5 p-4 flex flex-col gap-3">
      <div className="w-32 h-4 rounded bg-foreground/10" />
      <div className="w-24 h-3 rounded bg-foreground/10" />
    </div>
  )
}
