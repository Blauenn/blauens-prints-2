import { usePrints } from "#/hooks/usePrints"
import { Masonry } from "masonic"

export default function PrintsList() {
  const { data: prints, isPending, isError } = usePrints()

  if (isPending) {
    return <p>Loading prints...</p>
  }

  if (isError) {
    return <p>Something went wrong.</p>
  }

  // No Wiwi-prints, newest images first
  const filteredPrints = prints.filter((print) => print.image.categoryId !== 1)
  const sortedPrints = filteredPrints.toSorted(
    (a, b) =>
      new Date(b.image.datetimeOriginal!).getTime() -
      new Date(a.image.datetimeOriginal!).getTime(),
  )

  return (
    <Masonry
      items={sortedPrints}
      render={({ data: print }) => (
        <div className="bg-surface text-foreground rounded-md overflow-hidden">
          <div
            className={`w-full rounded-md p-2 ${
              print.image.width && print.image.height
                ? print.image.width > print.image.height
                  ? "aspect-3/2"
                  : "aspect-2/3"
                : "aspect-square"
            }`}
          >
            {/* Category + number */}
            <div className="flex items-center justify-between mb-1 opacity-50">
              <p className="text-[12px] font-semibold">
                {print.image.categoryId}
              </p>
              <p className="text-[12px] font-semibold">{print.image.number}</p>
            </div>

            {/* Image */}
            {(print.image.thumbnailUrl ?? print.image.imageUrl) ? (
              <img
                src={print.image.thumbnailUrl ?? print.image.imageUrl!}
                alt={print.image.filename}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-foreground/50">
                No image available
              </div>
            )}
          </div>

          {/* Names */}
          <div className="p-4">
            <ul className="list-inside list-none">
              {print.printJobs.map((job) => (
                <li key={job.printJob.id} className="font-bold wrap-break-word">
                  {job.person.facebook || job.person.instagram}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
      columnWidth={150}
      columnGutter={8}
      rowGutter={8}
      itemKey={(print) => print.image.id}
    />
  )
}
