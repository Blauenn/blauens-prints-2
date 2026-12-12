import { Categories } from "#/constants/categories"
import type { getPrints } from "#/data/prints.server"
import { usePrintsStore } from "#/stores/usePrintsStore"
import { CheckCircleIcon, ImageBrokenIcon } from "@phosphor-icons/react"
import { Link } from "@tanstack/react-router"

type Props = {
  print: Awaited<ReturnType<typeof getPrints>>[number]
}

export default function PrintImage({ print }: Props) {
  const dimDelivered = usePrintsStore((state) => state.dimDelivered)
  const imageOnly = usePrintsStore((state) => state.imageOnly)

  const allDelivered = print.printJobs.every(
    (job) => job.printJob.deliveredAt !== null,
  )

  return (
    <Link to="/prints/$id" params={{ id: String(print.image.id) }}>
      <div
        className={`${dimDelivered && allDelivered && "opacity-40"}
	  @container bg-surface text-foreground rounded-md overflow-hidden shadow-md shadow-surface/25 hover:scale-102 transition-all duration-200 cursor-pointer`}
      >
        <div
          className={`w-full relative rounded-md ${
            print.image.width && print.image.height
              ? print.image.width > print.image.height
                ? "aspect-3/2"
                : "aspect-2/3"
              : "aspect-square"
          }`}
        >
          {/* Category + number */}
          {!imageOnly && (
            <div className="flex items-center justify-between opacity-50 px-2 py-1.5">
              <p className="text-[11px] font-semibold">
                <span className="hidden @[160px]:inline">
                  {print.category.name}
                </span>
                <span className="@[160px]:hidden">
                  {Categories[print.category.id - 1].name_short}
                </span>
              </p>
              <p className="text-[11px] font-semibold">{print.image.number}</p>
            </div>
          )}

          {/* Image */}
          {(print.image.thumbnailUrl ?? print.image.imageUrl) ? (
            <img
              src={print.image.thumbnailUrl ?? print.image.imageUrl!}
              alt={print.image.filename}
              className="w-full h-full object-cover rounded-md bg-foreground/5"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-foreground/5 rounded-md">
              <div className="flex flex-col items-center justify-center gap-2 opacity-25 px-4">
                <ImageBrokenIcon size={32} weight="duotone" />
                <p className="text-sm text-center font-semibold text-foreground">
                  No image available
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Names */}
        {!imageOnly && (
          <div className="flex flex-col px-2 py-2">
            {print.printJobs.map((job) => (
              <div
                key={job.printJob.personId}
                className={`${job.printJob.deliveredAt && "opacity-40"}
	      flex items-center gap-1`}
              >
                {job.printJob.deliveredAt && (
                  <CheckCircleIcon
                    weight="fill"
                    className="text-[13px] mb-px opacity-80 text-green-400"
                  />
                )}
                <p
                  className={`text-[11px] font-semibold opacity-80
		${job.printJob.deliveredAt && "text-green-400"}
		`}
                >
                  {job.person.facebook || job.person.instagram}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </Link>
  )
}
