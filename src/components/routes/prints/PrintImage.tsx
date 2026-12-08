import type { getPrints } from "#/data/prints.server"

type Props = {
  print: Awaited<ReturnType<typeof getPrints>>[number]
}

export default function PrintImage({ print }: Props) {
  return (
    <div className="bg-surface text-foreground rounded-md overflow-hidden shadow-md shadow-surface/25 hover:scale-102 transition-all duration-200 cursor-pointer">
      <div
        className={`w-full rounded-md ${
          print.image.width && print.image.height
            ? print.image.width > print.image.height
              ? "aspect-3/2"
              : "aspect-2/3"
            : "aspect-square"
        }`}
      >
        {/* Category + number */}
        <div className="flex items-center justify-between opacity-25 px-2 py-1.5">
          <p className="text-[11px] font-semibold">{print.category.name}</p>
          <p className="text-[11px] font-semibold">{print.image.number}</p>
        </div>

        {/* Image */}
        {(print.image.thumbnailUrl ?? print.image.imageUrl) ? (
          <img
            src={print.image.thumbnailUrl ?? print.image.imageUrl!}
            alt={print.image.filename}
            className="w-full h-full object-cover rounded-md bg-foreground/5"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-foreground/50 bg-foreground/5 rounded-md">
            No image available
          </div>
        )}
      </div>

      {/* Names */}
      <div className="flex items-center px-2 py-2 opacity-75">
        <p className="text-[11px] font-semibold">
          {print.printJobs
            .map((job) => job.person.facebook || job.person.instagram)
            .join(", ")}
        </p>
      </div>
    </div>
  )
}
